
const Team = require("../models/team");
const TeamMember = require("../models/teamMember");
const crypto = require("crypto");
const TeamTask = require("../models/teamTask");
const createTeam = async (req, res, next) => {

    let createdTeam;

    try {

        const { name, description } = req.body;

        // Validate team name
        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Team name is required"
            });
        }

        // Generate a unique joining code
        let joinCode;
        let existingTeam;

        do {
            joinCode = crypto.randomBytes(4).toString("hex").toUpperCase();

            existingTeam = await Team.findOne({ joinCode });

        } while (existingTeam);

        // Create the team
        createdTeam = await Team.create({
            name: name.trim(),
            description: description || "",
            joinCode,
            createdBy: req.user.id
        });

        // Automatically add creator as team leader
        await TeamMember.create({
            team: createdTeam._id,
            user: req.user.id,
            role: "leader"
        });

        return res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: {
                team: createdTeam,
                joinCode: createdTeam.joinCode
            }
        });

    }
    catch (error) {

        // Remove the team if membership creation failed
        if (createdTeam) {
            await Team.findByIdAndDelete(createdTeam._id);
        }

        next(error);
    }
};


const joinTeam = async (req, res, next) => {
    try {
        const { joinCode } = req.body;

        // Check whether the code was provided
        if (!joinCode || !joinCode.trim()) {
            return res.status(400).json({
                success: false,
                message: "Team joining code is required"
            });
        }

        // Find the team using its joining code
        const team = await Team.findOne({
            joinCode: joinCode.trim().toUpperCase()
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Invalid team joining code"
            });
        }

        // Check whether the user already has a membership
        const existingMembership = await TeamMember.findOne({
            team: team._id,
            user: req.user.id
        });

        if (existingMembership) {

            // Already an active member
            if (existingMembership.status === "active") {
                return res.status(409).json({
                    success: false,
                    message: "You are already a member of this team"
                });
            }

            // Reactivate a previously removed member
            existingMembership.status = "active";
            existingMembership.role = "member";
            existingMembership.joinedAt = new Date();
            existingMembership.removedAt = null;

            await existingMembership.save();

            return res.status(200).json({
                success: true,
                message: "You have rejoined the team successfully",
                data: team
            });
        }

        // Add the user as a team member
        await TeamMember.create({
            team: team._id,
            user: req.user.id,
            role: "member"
        });

        return res.status(200).json({
            success: true,
            message: "You joined the team successfully",
            data: team
        });

    }
    catch (error) {

        // Handle duplicate membership attempts
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You are already a member of this team"
            });
        }

        next(error);
    }
};


const getMyTeams = async (req, res, next) => {
    try {

        // Find all active team memberships of the logged-in user
        const memberships = await TeamMember.find({
            user: req.user.id,
            status: "active"
        }).populate(
            "team",
            "name description createdBy createdAt joinCode"
        );

        // Prepare team details for the frontend
        const teams = memberships
            .filter((membership) => membership.team)
            .map((membership) => ({
                _id: membership.team._id,
                name: membership.team.name,
                description: membership.team.description,
                createdBy: membership.team.createdBy,
                createdAt: membership.team.createdAt,
                role: membership.role,
                joinCode: membership.role === "leader"
                ? membership.team.joinCode
                : null
            }));

        return res.status(200).json({
            success: true,
            message: "Teams retrieved successfully",
            data: teams
        });

    }
    catch (error) {
        next(error);
    }
};

const getTeamMembers = async (req, res) => {
    try {
        const { teamId } = req.params;

        // Check whether the user belongs to this team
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

        // Get all active team members
        const members = await TeamMember.find({
            team: teamId,
            status: "active"
        }).populate("user", "name email");

        res.status(200).json({
            success: true,
            data: members
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteTeam = async (req, res) => {
    try {
        const { teamId } = req.params;

        // Check whether the team exists
        const team = await Team.findById(teamId);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        // Check whether the logged-in user is the team leader
        const membership = await TeamMember.findOne({
            team: teamId,
            user: req.user.id,
            role: "leader",
            status: "active"
        });

        if (!membership) {
            return res.status(403).json({
                success: false,
                message: "Only the team leader can delete this team"
            });
        }

        // Delete all tasks belonging to this team
        await TeamTask.deleteMany({
            team: teamId
        });

        // Delete all team membership records
        await TeamMember.deleteMany({
            team: teamId
        });

        // Finally, delete the team
        await Team.findByIdAndDelete(teamId);

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { createTeam,joinTeam ,getMyTeams,getTeamMembers,deleteTeam}


