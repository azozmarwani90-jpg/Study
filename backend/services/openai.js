const { OpenAI } = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key',
});

const generateStudySchedule = async (studyPreferences, tasks, courses) => {
  try {
    const prompt = `
      As a smart study schedule generator, create a weekly study plan for a student based on the following details:

      Study Preferences:
      - Available hours per day: ${studyPreferences.hoursPerDay}
      - Preferred study days: ${studyPreferences.preferredDays.join(', ')}

      Tasks/Deadlines:
      ${tasks.map(t => `- ${t.title} (Priority: ${t.priority}, Due: ${t.due_date})`).join('\n')}

      Courses:
      ${courses.map(c => `- ${c.course_name} (Credit Hours: ${c.credit_hours})`).join('\n')}

      Please provide a structured JSON schedule with tasks allocated to specific days and times based on priority and deadlines.
      Only return valid JSON in the format: { "schedule": [ { "day": "Monday", "tasks": [ { "title": "Task Name", "duration": "1 hour" } ] } ] }
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Use gpt-4o-mini or gpt-3.5-turbo
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error generating schedule with OpenAI:', error);
    throw new Error('Failed to generate study schedule');
  }
};

module.exports = {
  generateStudySchedule,
};
