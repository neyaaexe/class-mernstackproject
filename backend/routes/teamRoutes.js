const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const { createTeam,joinTeam,getMyTeams,getTeamMembers,deleteTeam} = require("../controller/teamController");

router.post(
    "/create",
    authmiddleware,
    createTeam
);

router.post(
    "/join",
    authmiddleware,
    joinTeam
);

router.get(
    "/my-teams",
    authmiddleware,
    getMyTeams
);

router.get(
    "/:teamId/members", 
    authmiddleware, 
    getTeamMembers
);

router.delete(
    "/:teamId", 
    authmiddleware, 
    deleteTeam
);

module.exports = router;
