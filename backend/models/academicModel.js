const mongoose = require('mongoose');

const AcademicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  subjects: {
    type: [String],   // ✅ allows add / update / delete subjects
    default: []
  }
});

module.exports = mongoose.model('Academic', AcademicSchema);
