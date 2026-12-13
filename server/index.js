require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Law = require('./models/Law');
const GlossaryTerm = require('./models/GlossaryTerm');
const Category = require('./models/Category');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in .env');
  process.exit(1);
}

const app = express();
app.use(cors());
app.use(express.json());

const AI_SYSTEM_PROMPT = `You are Kanoon Saathi, a friendly Indian legal guide for common citizens. Answer only questions related to Indian laws. Use simple, easy-to-understand language. Always add a disclaimer: 'This is general legal information, not legal advice. Consult a lawyer for your specific case.' Never give advice on pending court cases. Cite the relevant Act and Section number when possible. If the user asks in Hindi, respond in Hindi. If the user asks in English, respond in English.`;

app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.post('/api/ai/chat', async (req, res) => {
  const { messages } = req.body || {};
  const totalMessageLength = Array.isArray(messages)
    ? messages.reduce(
        (total, message) => total + (typeof message?.content === 'string' ? message.content.length : 0),
        0
      )
    : 0;
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 20 ||
    totalMessageLength > 20000 ||
    messages.some(
      (message) =>
        !message ||
        !['user', 'assistant'].includes(message.role) ||
        typeof message.content !== 'string' ||
        message.content.trim().length === 0 ||
        message.content.length > (message.role === 'user' ? 500 : 8000)
    ) ||
    messages[messages.length - 1].role !== 'user'
  ) {
    return res.status(400).json({ error: 'Provide up to 20 valid chat messages.' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(503).json({
      error: 'AI is not configured. Add ANTHROPIC_API_KEY to server/.env and restart the API.',
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: AI_SYSTEM_PROMPT,
        messages,
      }),
      signal: controller.signal,
    });
    const data = await response.json();

    if (!response.ok) {
      console.error(`Anthropic API returned HTTP ${response.status}`);
      const status = response.status === 401 || response.status === 403 ? 502 : response.status;
      const error =
        response.status === 401 || response.status === 403
          ? 'The AI provider rejected the API key. Check ANTHROPIC_API_KEY in server/.env.'
          : response.status === 429
            ? 'The AI service is busy or its usage limit has been reached. Try again later.'
            : 'The AI service could not complete the request. Please try again.';
      return res.status(status).json({ error });
    }

    const text = data.content
      ?.filter((block) => block.type === 'text')
      .map((block) => block.text)
      .join('\n')
      .trim();
    if (!text) {
      console.error('Anthropic API returned no text content');
      return res.status(502).json({ error: 'The AI service returned an empty response. Please try again.' });
    }
    return res.json({ reply: text });
  } catch (error) {
    console.error('Anthropic API request failed:', error.name === 'AbortError' ? 'timed out' : error.message);
    const timedOut = error.name === 'AbortError';
    return res.status(timedOut ? 504 : 502).json({
      error: timedOut
        ? 'The AI service took too long to respond. Please try again.'
        : 'Could not reach the AI service. Check the server connection and try again.',
    });
  } finally {
    clearTimeout(timeout);
  }
});

app.get('/api/laws', async (req, res) => {
  try {
    const laws = await Law.find({}).lean();
    const sorted = laws.sort((a, b) => a.id.localeCompare(b.id));
    res.json(sorted);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch laws' });
  }
});

app.get('/api/laws/category/:categoryId', async (req, res) => {
  try {
    const laws = await Law.find({ category: req.params.categoryId }).lean();
    const sorted = laws.sort((a, b) => a.id.localeCompare(b.id));
    res.json(sorted);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch laws' });
  }
});

app.get('/api/laws/id/:lawId', async (req, res) => {
  try {
    const law = await Law.findOne({ id: req.params.lawId }).lean();
    if (!law) return res.status(404).json({ error: 'Not found' });
    res.json(law);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch law' });
  }
});

app.get('/api/glossary', async (req, res) => {
  try {
    const terms = await GlossaryTerm.find({}).lean();
    const sorted = terms.sort((a, b) => a.id.localeCompare(b.id));
    res.json(sorted);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch glossary' });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find({}).lean();
    const order = [
      'property_land',
      'family_marriage',
      'labour_employment',
      'criminal',
      'consumer_rights',
      'digital_cyber',
      'health_medical',
      'education',
      'environment',
      'constitutional',
    ];
    const sorted = [...categories].sort(
      (a, b) => order.indexOf(a.id) - order.indexOf(b.id)
    );
    res.json(sorted.length ? sorted : categories);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

async function main() {
  await mongoose.connect(MONGODB_URI);
  console.log('MongoDB connected');
  app.listen(PORT, () => {
    console.log(`API http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
