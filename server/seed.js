/**
 * Loads laws, glossary, and categories from the Expo app src/data into MongoDB.
 * Run from server/: npm run seed
 */
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const Law = require('./models/Law');
const GlossaryTerm = require('./models/GlossaryTerm');
const Category = require('./models/Category');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('Set MONGODB_URI in server/.env');
  process.exit(1);
}

const dataDir = path.join(__dirname, '..', 'src', 'data');

const categoriesStatic = [
  { id: 'property_land', icon: 'home', label_en: 'Property & Land Laws', label_hi: 'संपत्ति और भूमि कानून', emoji: '🏠', color: '#FF6B00' },
  { id: 'family_marriage', icon: 'people', label_en: 'Family & Marriage Laws', label_hi: 'परिवार और विवाह कानून', emoji: '👨‍👩‍👧', color: '#E91E63' },
  { id: 'labour_employment', icon: 'briefcase', label_en: 'Labour & Employment Laws', label_hi: 'श्रम और रोज़गार कानून', emoji: '💼', color: '#4CAF50' },
  { id: 'criminal', icon: 'shield', label_en: 'Criminal Laws', label_hi: 'आपराधिक कानून', emoji: '🚓', color: '#F44336' },
  { id: 'consumer_rights', icon: 'cart', label_en: 'Consumer Rights', label_hi: 'उपभोक्ता अधिकार', emoji: '🛒', color: '#2196F3' },
  { id: 'digital_cyber', icon: 'globe', label_en: 'Digital & Cyber Laws', label_hi: 'डिजिटल और साइबर कानून', emoji: '🌐', color: '#9C27B0' },
  { id: 'health_medical', icon: 'medkit', label_en: 'Health & Medical Laws', label_hi: 'स्वास्थ्य और चिकित्सा कानून', emoji: '🏥', color: '#00BCD4' },
  { id: 'education', icon: 'book', label_en: 'Education Laws', label_hi: 'शिक्षा कानून', emoji: '📚', color: '#FF9800' },
  { id: 'environment', icon: 'leaf', label_en: 'Environment Laws', label_hi: 'पर्यावरण कानून', emoji: '🌿', color: '#4CAF50' },
  { id: 'constitutional', icon: 'options', label_en: 'Constitutional Rights', label_hi: 'संवैधानिक अधिकार', emoji: '⚖️', color: '#1A237E' },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);

  const lawsPath = path.join(dataDir, 'laws.json');
  const glossaryPath = path.join(dataDir, 'glossary.json');
  const laws = JSON.parse(fs.readFileSync(lawsPath, 'utf8'));
  const glossary = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));

  await Law.deleteMany({});
  await GlossaryTerm.deleteMany({});
  await Category.deleteMany({});

  await Law.insertMany(laws, { ordered: false });
  await GlossaryTerm.insertMany(glossary, { ordered: false });
  await Category.insertMany(categoriesStatic, { ordered: false });

  console.log(`Seeded ${laws.length} laws, ${glossary.length} glossary terms, ${categoriesStatic.length} categories.`);
  await mongoose.disconnect();
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
