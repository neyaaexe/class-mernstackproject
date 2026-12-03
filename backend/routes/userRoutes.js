const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { getusers } = require("../controller/userController");

router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

module.exports = router;