# Smart Student Planner

## Project Overview

Smart Student Planner is a web-based application designed to help university students manage their academic life in one place. The system allows students to organize courses, track assignments, monitor deadlines, create study schedules, and analyze their academic progress through an intuitive dashboard.

The main goal of the project is to improve productivity, reduce missed deadlines, and help students manage their time more effectively.

## Main Features

1. **User Authentication**
   - Create a new account.
   - Log in securely.
   - Reset their password.
   - Manage their profile information.

2. **Course Management**
   - Add courses for the current semester.
   - Enter course information (name, code, instructor, credit hours).
   - View all registered courses in a dashboard.

3. **Assignment and Project Tracking**
   - Add assignments, quizzes, labs, and projects.
   - Set due dates and priority levels (High, Medium, Low).
   - Mark tasks as completed.
   - Highlights upcoming deadlines automatically.

4. **Smart Study Schedule Generator**
   - Generates weekly study plan based on upcoming deadlines, task priority, and available study time.
   - Students enter available study hours per day, preferred study days, and importance of each course.

5. **Academic Progress Dashboard**
   - Displays number of completed/pending tasks, upcoming deadlines, study hours completed, and progress percentage for each course.
   - Visual charts for easy understanding.

6. **GPA Calculator**
   - Enter grades for assessments.
   - Calculate expected course grades, semester GPA, and cumulative GPA.

7. **Notification System**
   - Reminders for assignments, exams, project deadlines, and study schedule.

8. **Analytics and Reports**
   - Weekly/monthly reports, most difficult courses, time spent studying.

## Technologies
- **Frontend**: HTML, CSS, JavaScript, React.js, Tailwind CSS, Chart.js, FullCalendar
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **AI**: OpenAI integration for Schedule Generator

## Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB

### Backend Setup
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory and configure it based on `backend/.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```
   *(The server will typically run on http://localhost:5000)*

### Frontend Setup
**Note:** Because the frontend uses Vite, you *cannot* run it by simply opening `index.html` in your browser or using a basic static file server like Live Server (which runs on port 5500). You **must** run it using the Vite development server.

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the URL provided by Vite (typically http://localhost:5173).
