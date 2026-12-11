
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTeamTask,
    getTeamTasks,
    updateTeamTaskStatus,
    deleteTeamTask
} = require("../controller/teamTaskController");

// Create a team task
router.post("/create", authmiddleware, createTeamTask);

// Get all tasks belonging to a team
router.get("/:teamId", authmiddleware, getTeamTasks);

// Update task status
router.patch("/:id/status", authmiddleware, updateTeamTaskStatus);

// Delete a team task
router.delete("/:id", authmiddleware, deleteTeamTask);

module.exports = router;
