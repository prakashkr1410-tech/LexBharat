const mongoose = require('mongoose');

const glossaryTermSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    term_en: String,
    term_hi: String,
    def_en: String,
    def_hi: String,
    example_en: String,
    example_hi: String,
  },
  { collection: 'glossary' }
);

module.exports = mongoose.model('GlossaryTerm', glossaryTermSchema);
