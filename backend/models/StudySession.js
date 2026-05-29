const mongoose = require('mongoose');

const StudySessionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  study_hours: { type: Number, required: true },
  date: { type: Date, required: true },
});

module.exports = mongoose.model('StudySession', StudySessionSchema);
