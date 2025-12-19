# Senior Assistant

A web application designed to assist seniors with daily tasks, reminders, and emergency SOS.

## Features

- User authentication (register/login)
- Task management (add, edit, delete, mark complete)
- Reminders with notifications
- Emergency SOS
- Profile management
- Responsive design with accessibility features

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js, MongoDB, JWT
- Database: MongoDB

## Setup Instructions

1. Install Node.js and MongoDB on your system.

2. Clone or download the project files.

3. Navigate to the `backend` folder:
   ```
   cd backend
   ```

4. Install dependencies:
   ```
   npm install
   ```

5. Set up environment variables:
   - Create a `.env` file in the `backend` folder with:
     ```
     MONGO_URI=mongodb://localhost:27017/senior-assistant
     JWT_SECRET=your-secret-key-here
     PORT=5000
     ```

6. Start MongoDB service.

7. Start the backend server:
   ```
   npm run dev
   ```

8. Open the frontend by opening `index.html` in a web browser.

9. Register a new user or login.

## API Endpoints

- POST /api/auth/register - Register user
- POST /api/auth/login - Login user
- GET /api/tasks - Get user tasks
- POST /api/tasks - Create task
- PUT /api/tasks/:id - Update task
- DELETE /api/tasks/:id - Delete task
- GET /api/reminders - Get user reminders
- POST /api/reminders - Create reminder
- PUT /api/reminders/:id - Update reminder
- DELETE /api/reminders/:id - Delete reminder
- POST /api/sos - Send SOS alert

## Notes

- The SOS feature currently logs the alert; for real notifications, integrate with SMS/email services.
- Reminders use browser notifications; grant permission when prompted.
- The app uses localStorage for some client-side data like contacts and logs.