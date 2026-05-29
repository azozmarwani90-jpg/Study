const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course_name: { type: String, required: true },
  course_code: { type: String, required: true },
  credit_hours: { type: Number, required: true },
  instructor_name: { type: String },
});

module.exports = mongoose.model('Course', CourseSchema);
