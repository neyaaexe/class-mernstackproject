const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { getusers, updateprofile,uploadProfilePhoto,getById, getProfilePhoto } = require("../controller/userController");
const upload=require('@aws-sdk/client-s3')

router.get(
    "/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

router.get("/getById",
    authmiddleware,
    getById
)

router.patch(
    "/updateprofile",
    authmiddleware,
    authorizedrole("user"),
    updateprofile
)

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single('profilePhoto'),
    uploadProfilePhoto
)

route.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
)


module.exports = router;