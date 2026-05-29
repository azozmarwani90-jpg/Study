import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Mock fetch for courses
    setCourses([
      { _id: '1', course_name: 'Software Engineering', credit_hours: 3 },
      { _id: '2', course_name: 'Database Systems', credit_hours: 4 },
    ]);
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Academic Progress Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-xl font-semibold mb-2">My Courses</h2>
          <ul>
            {courses.map(course => (
              <li key={course._id} className="mb-1 border-b pb-1">
                {course.course_name} ({course.credit_hours} credits)
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-xl font-semibold mb-2">Quick Stats</h2>
          <p>Total Courses: {courses.length}</p>
          <p>Pending Tasks: 3</p>
          <p>Upcoming Deadlines: 1</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
