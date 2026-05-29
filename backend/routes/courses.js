const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const jwt = require('jsonwebtoken');

// Middleware to authenticate
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

router.get('/', auth, async (req, res) => {
  try {
    const courses = await Course.find({ user_id: req.user.id });
    res.json(courses);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { course_name, course_code, credit_hours, instructor_name } = req.body;
    const newCourse = new Course({
      user_id: req.user.id,
      course_name,
      course_code,
      credit_hours,
      instructor_name
    });
    const course = await newCourse.save();
    res.json(course);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
