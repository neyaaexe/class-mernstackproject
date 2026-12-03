const express = require("express")
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const { registerUser, loginUser, getusers } = require("../controller/userController");


router.get("/getUsers", authmiddleware,(req, res)=>{
    res.status(200).json({
        success: true,
        message: "Profile accessed successfully",
        user: req.user
    })
})
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)

router.post("/login", loginUser);
router.post("/register", registerUser);

module.exports=router;
