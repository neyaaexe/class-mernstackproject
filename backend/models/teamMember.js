
const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema({

    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    role: {
        type: String,
        enum: ["leader", "member"],
        default: "member"
    },

    status: {
        type: String,
        enum: ["active", "removed"],
        default: "active"
    },

    joinedAt: {
        type: Date,
        default: Date.now
    },

    removedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

// Prevent duplicate membership records for the same user and team.
teamMemberSchema.index(
    { team: 1, user: 1 },
    { unique: true }
);

module.exports = mongoose.model("TeamMember", teamMemberSchema);
