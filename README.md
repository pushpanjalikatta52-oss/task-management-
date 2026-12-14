# Task Management System

## Project Overview
The Task Management System is a backend REST API developed using Node.js, Express.js, and MongoDB. It helps users create, view, update, delete, search, and filter tasks efficiently.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman

## Features
- Create new tasks
- View all tasks
- View a task by ID
- Update existing tasks
- Delete tasks
- Search tasks by title
- Filter tasks by status and priority
- Sort tasks by creation date and due date
- Task statistics
- Input validation and error handling

## Task Details
Each task contains:
- Title
- Description
- Status (Pending, In Progress, Completed)
- Priority (Low, Medium, High)
- Due Date
- Created At
- Updated At

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Open the project folder:

   ```bash
   cd task-management-system
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root folder:

   ```env
   PORT=5000
   MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## API Base URL

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Get task statistics |

## Project Structure

```text
task-management-system/
├── config/
├── models/
├── controllers/
├── routes/
├── middleware/
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Testing
API endpoints can be tested using Postman.

## Database
MongoDB Atlas is used to store task information.

## Author
Task Management System – Milestone Project 3

## License
This project is created for educational purposes.
