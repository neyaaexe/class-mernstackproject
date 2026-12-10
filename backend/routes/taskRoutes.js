const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getMyTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");

// Create a task
router.post("/create", authmiddleware, createTask);

// Get logged-in user's tasks
router.get("/my-tasks", authmiddleware, getMyTasks);

// Update a task
router.patch("/:id", authmiddleware, updateTask);

// Delete a task
router.delete("/:id", authmiddleware, deleteTask);

module.exports = router;