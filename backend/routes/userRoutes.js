const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { getusers, updateprofile } = require("../controller/userController");

router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.patch(
    "/updateprofile",
    authmiddleware,
    authorizedrole("user"),
    updateprofile
)

module.exports = router;