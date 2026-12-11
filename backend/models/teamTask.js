
const mongoose = require("mongoose");

const teamTaskSchema = new mongoose.Schema({

    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "ongoing", "completed"],
        default: "pending"
    },

    overdue: {
        type: Boolean,
        default: false
    },

    completedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model("TeamTask", teamTaskSchema);
