# TaskFlow – Database Setup Guide

## 1. Introduction

TaskFlow uses MongoDB as its database to store and manage task information. The application connects to MongoDB using the official MongoDB Node.js driver.

## 2. Prerequisites

Before running the application, make sure you have installed:

- Node.js
- MongoDB Community Server
- MongoDB Compass (optional, for viewing database records)

## 3. MongoDB Configuration

1. Install and start MongoDB Community Server.
2. Open MongoDB Compass.
3. Connect using the following connection string:

   `mongodb://127.0.0.1:27017`

4. The application uses the following database:

   **Database name:** `taskflow`

5. The collection used to store tasks is:

   **Collection name:** `tasks`

The database and collection are created automatically when the application first inserts a task.

## 4. Environment Variables

Create a `.env` file in the project's root directory and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017
DB_NAME=taskflow
```

These variables configure the server port and MongoDB connection.

## 5. Install Dependencies

Open a terminal in the TaskFlow project directory and run:

```bash
npm install
```

## 6. Run the Application

Start the development server using:

```bash
npm run dev
```

When the connection is successful, the terminal displays:

```text
MongoDB connected successfully!
TaskFlow API running at http://localhost:5000
```

## 7. Verify Database Connection

1. Open MongoDB Compass.
2. Connect to `mongodb://127.0.0.1:27017`.
3. Find the `taskflow` database.
4. Open the `tasks` collection.
5. Create a task using the POST endpoint in Postman.
6. Refresh the collection in Compass to view the inserted task.

## 8. Conclusion

The TaskFlow application uses MongoDB to store task records permanently. The database connection is configured through environment variables, allowing the application to communicate with MongoDB and perform CRUD operations on tasks.