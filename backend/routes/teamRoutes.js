const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const { createTeam,joinTeam,getMyTeams } = require("../controller/teamController");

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
module.exports = router;
