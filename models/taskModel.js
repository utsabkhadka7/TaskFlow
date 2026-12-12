
const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const getTasksCollection = () => {
    return getDB().collection("tasks");
};

// Create a new task
const createTask = async (taskData) => {
    const result = await getTasksCollection().insertOne(taskData);

    return {
        _id: result.insertedId,
        ...taskData
    };
};

// Get all tasks
const getAllTasks = async (filter = {}) => {
    return await getTasksCollection()
        .find(filter)
        .sort({ createdAt: -1 })
        .toArray();
};

// Get a task by ID
const getTaskById = async (id) => {
    return await getTasksCollection().findOne({
        _id: new ObjectId(id)
    });
};

// Update a task
const updateTask = async (id, updateData) => {
    const result = await getTasksCollection().findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
            $set: {
                ...updateData,
                updatedAt: new Date()
            }
        },
        { returnDocument: "after" }
    );

    return result;
};

// Delete a task
const deleteTask = async (id) => {
    return await getTasksCollection().deleteOne({
        _id: new ObjectId(id)
    });
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask
};
