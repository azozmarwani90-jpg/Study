import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

function Schedule() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Smart Study Schedule</h1>
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={[
          { title: 'Study Math', date: new Date().toISOString().split('T')[0] }
        ]}
      />
    </div>
  );
}

export default Schedule;
