
require("dotenv").config();

const http = require("http");
const { ObjectId } = require("mongodb");
const { connectDB } = require("./config/db");

const {
    addTask,
    fetchTasks,
    fetchTask,
    editTask,
    removeTask
} = require("./routes/taskRoutes");

// Send JSON responses
const sendResponse = (res, statusCode, data) => {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
};

// Read JSON request data
const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(new Error("Invalid JSON data"));
            }
        });
    });
};

// Handle API requests
const server = http.createServer(async (req, res) => {
    try {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const path = url.pathname;
        const method = req.method;

        // POST: Create a task
        if (method === "POST" && path === "/api/tasks") {
            const data = await getRequestBody(req);
            const task = await addTask(data);

            return sendResponse(res, 201, {
                message: "Task created successfully",
                task
            });
        }

        // GET: Retrieve all tasks
        if (method === "GET" && path === "/api/tasks") {
            const tasks = await fetchTasks();

            return sendResponse(res, 200, tasks);
        }

        // GET, PATCH and DELETE: Work with one task
        const match = path.match(/^\/api\/tasks\/([a-fA-F0-9]{24})$/);

        if (match) {
            const id = match[1];

            if (!ObjectId.isValid(id)) {
                return sendResponse(res, 400, {
                    message: "Invalid task ID"
                });
            }

            // GET: Retrieve one task
            if (method === "GET") {
                const task = await fetchTask(id);

                if (!task) {
                    return sendResponse(res, 404, {
                        message: "Task not found"
                    });
                }

                return sendResponse(res, 200, task);
            }

            // PATCH: Update a task
            if (method === "PATCH") {
                const data = await getRequestBody(req);
                const task = await editTask(id, data);

                if (!task) {
                    return sendResponse(res, 404, {
                        message: "Task not found"
                    });
                }

                return sendResponse(res, 200, {
                    message: "Task updated successfully",
                    task
                });
            }

            // DELETE: Remove a task
            if (method === "DELETE") {
                const result = await removeTask(id);

                if (result.deletedCount === 0) {
                    return sendResponse(res, 404, {
                        message: "Task not found"
                    });
                }

                return sendResponse(res, 200, {
                    message: "Task deleted successfully"
                });
            }
        }

        // Route not found
        sendResponse(res, 404, {
            message: "API endpoint not found"
        });

    } catch (error) {
    console.error(error.message);

    const statusCode = error.statusCode || 500;

    sendResponse(res, statusCode, {
        message: error.message || "Internal server error"
    });
}
});

// Start the server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        server.listen(PORT, () => {
            console.log(`TaskFlow API running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
};

startServer();
