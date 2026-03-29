const mongoose = require('mongoose');

const keySectionSchema = new mongoose.Schema(
  {
    section: String,
    title_en: String,
    title_hi: String,
    explanation_en: String,
    explanation_hi: String,
  },
  { _id: false }
);

const lawSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name_en: String,
    name_hi: String,
    category: { type: String, index: true },
    summary_en: String,
    summary_hi: String,
    key_sections: [keySectionSchema],
    practical_tip_en: String,
    practical_tip_hi: String,
    tags: [String],
  },
  { collection: 'laws' }
);

module.exports = mongoose.model('Law', lawSchema);
