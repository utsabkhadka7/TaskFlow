# TaskFlow REST API

## Project Overview

TaskFlow is a REST API for a To-Do List application. It allows users to create, view, update, and delete tasks using Node.js and MongoDB.

## Technologies Used

- Node.js
- MongoDB
- Postman
- JavaScript

## Features

- Create a task
- View all tasks
- View a task by ID
- Update a task
- Delete a task
- Basic input validation and error handling

## Installation and Setup

1. Install the project dependencies:

```bash
npm install
```

2. Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=taskflow
```

3. Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

For database setup instructions, see `docs/DATABASE_SETUP.md`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## API Testing

The API endpoints are tested using Postman. MongoDB Compass can be used to view the stored task records.

## Conclusion

TaskFlow demonstrates basic REST API development using Node.js and MongoDB, including CRUD operations, validation, and error handling.