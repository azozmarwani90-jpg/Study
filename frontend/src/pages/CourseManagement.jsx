import React, { useState } from 'react';

function CourseManagement() {
  const [courses, setCourses] = useState([
    { _id: '1', course_name: 'Software Engineering', course_code: 'CS401', credit_hours: 3 },
  ]);
  const [newCourse, setNewCourse] = useState({ course_name: '', course_code: '', credit_hours: '' });

  const handleAddCourse = (e) => {
    e.preventDefault();
    setCourses([...courses, { ...newCourse, _id: Date.now().toString() }]);
    setNewCourse({ course_name: '', course_code: '', credit_hours: '' });
  };

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Course Management</h1>

      <div className="bg-white p-4 shadow rounded mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Course</h2>
        <form onSubmit={handleAddCourse} className="space-y-4">
          <div>
            <label className="block mb-1">Course Name</label>
            <input type="text" className="w-full border p-2 rounded" value={newCourse.course_name} onChange={e => setNewCourse({...newCourse, course_name: e.target.value})} required />
          </div>
          <div className="flex space-x-4">
            <div className="flex-1">
              <label className="block mb-1">Course Code</label>
              <input type="text" className="w-full border p-2 rounded" value={newCourse.course_code} onChange={e => setNewCourse({...newCourse, course_code: e.target.value})} required />
            </div>
            <div className="flex-1">
              <label className="block mb-1">Credit Hours</label>
              <input type="number" className="w-full border p-2 rounded" value={newCourse.credit_hours} onChange={e => setNewCourse({...newCourse, credit_hours: e.target.value})} required />
            </div>
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Course</button>
        </form>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h2 className="text-xl font-semibold mb-2">My Courses</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2">Course Name</th>
              <th className="py-2">Code</th>
              <th className="py-2">Credits</th>
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course._id} className="border-b">
                <td className="py-2">{course.course_name}</td>
                <td className="py-2">{course.course_code}</td>
                <td className="py-2">{course.credit_hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CourseManagement;
