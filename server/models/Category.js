const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    icon: String,
    label_en: String,
    label_hi: String,
    emoji: String,
    color: String,
  },
  { collection: 'categories' }
);

module.exports = mongoose.model('Category', categorySchema);
