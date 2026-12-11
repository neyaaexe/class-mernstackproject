
const TeamTask = require("../models/teamTask");
const TeamMember = require("../models/teamMember");

// CREATE TEAM TASK — LEADER ONLY
const createTeamTask = async (req, res, next) => {
    try {
        const { teamId, title, description, assignedTo, dueDate } = req.body;

        const leader = await TeamMember.findOne({
            team: teamId,
            user: req.user.id,
            role: "leader",
            status: "active"
        });

        if (!leader) {
            return res.status(403).json({
                success: false,
                message: "Only the team leader can assign tasks"
            });
        }

        const member = await TeamMember.findOne({
            team: teamId,
            user: assignedTo,
            status: "active"
        });

        if (!member) {
            return res.status(404).json({
                success: false,
                message: "Assigned user is not an active team member"
            });
        }

        const task = await TeamTask.create({
            team: teamId,
            title,
            description,
            assignedTo,
            assignedBy: req.user.id,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "Team task created successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// GET TEAM TASKS — ACTIVE MEMBERS
const getTeamTasks = async (req, res, next) => {
    try {
        const { teamId } = req.params;

        const membership = await TeamMember.findOne({
            team: teamId,
            user: req.user.id,
            status: "active"
        });

        if (!membership) {
            return res.status(403).json({
                success: false,
                message: "You are not an active member of this team"
            });
        }

        const now = new Date();

        await TeamTask.updateMany(
            {
                team: teamId,
                status: { $ne: "completed" },
                dueDate: { $lt: now }
            },
            { $set: { overdue: true } }
        );

        const tasks = await TeamTask.find({ team: teamId })
            .populate("assignedTo", "name email")
            .populate("assignedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK STATUS — ASSIGNED USER ONLY
const updateTeamTaskStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!["pending", "ongoing", "completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status"
            });
        }

        const task = await TeamTask.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const membership = await TeamMember.findOne({
            team: task.team,
            user: req.user.id,
            status: "active"
        });

        if (!membership) {
            return res.status(403).json({
                success: false,
                message: "You are not an active team member"
            });
        }

        if (task.assignedTo.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can only update tasks assigned to you"
            });
        }

        task.status = status;

        if (status === "completed") {
            task.completedAt = new Date();
        } else {
            task.completedAt = null;
        }

        task.overdue =
            status !== "completed" && task.dueDate < new Date();

        await task.save();

        res.status(200).json({
            success: true,
            message: "Task status updated successfully",
            data: task
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TEAM TASK — LEADER ONLY
const deleteTeamTask = async (req, res, next) => {
    try {
        const task = await TeamTask.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const leader = await TeamMember.findOne({
            team: task.team,
            user: req.user.id,
            role: "leader",
            status: "active"
        });

        if (!leader) {
            return res.status(403).json({
                success: false,
                message: "Only the team leader can delete tasks"
            });
        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: "Team task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTeamTask,
    getTeamTasks,
    updateTeamTaskStatus,
    deleteTeamTask
};
