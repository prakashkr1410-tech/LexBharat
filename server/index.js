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

app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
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
