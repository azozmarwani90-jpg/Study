const mongoose = require('mongoose');

const GradeSchema = new mongoose.Schema({
  course_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  assessment_name: { type: String, required: true },
  score: { type: Number, required: true },
  weight: { type: Number, required: true },
});

module.exports = mongoose.model('Grade', GradeSchema);
