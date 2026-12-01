const express = require("express")
const router = express.Router();


const { registerUser, loginUser, getusers } = require("../controller/userController");

router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/getusers",getusers);
module.exports=router;
