
const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../models/taskModel");

// Create a task
const addTask = async (data) => {
    if (!data.title || !data.title.trim()) {
        throw Object.assign(
            new Error("Task title is required"),
            { statusCode: 400 }
        );
    }

    const task = {
        title: data.title.trim(),
        description: data.description || "",
        isCompleted: false,
        createdAt: new Date()
    };

    return await createTask(task);
};

// Get all tasks
const fetchTasks = async () => {
    return await getAllTasks();
};

// Get one task
const fetchTask = async (id) => {
    return await getTaskById(id);
};

// Update a task
const editTask = async (id, data) => {
    if (data.isCompleted !== undefined &&
        typeof data.isCompleted !== "boolean") {
        throw Object.assign(
            new Error("isCompleted must be true or false"),
            { statusCode: 400 }
        );
    }

    if (data.title !== undefined &&
        (typeof data.title !== "string" || !data.title.trim())) {
        throw Object.assign(
            new Error("Task title cannot be empty"),
            { statusCode: 400 }
        );
    }

    return await updateTask(id, data);
};

// Delete a task
const removeTask = async (id) => {
    return await deleteTask(id);
};

module.exports = {
    addTask,
    fetchTasks,
    fetchTask,
    editTask,
    removeTask
};
