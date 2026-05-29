const express = require('express');
const router = express.Router();
const { generateStudySchedule } = require('../services/openai');

router.post('/generate', async (req, res) => {
  try {
    const { studyPreferences, tasks, courses } = req.body;

    if (!studyPreferences || !tasks || !courses) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const schedule = await generateStudySchedule(studyPreferences, tasks, courses);
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
