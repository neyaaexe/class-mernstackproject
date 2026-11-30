const express = require("express")
const router = express.Router();


const{registerUser}=require("../controller/userController")

router.post("/register",registerUser);

router.post("/register", (req, res, next) => {
    console.log("REGISTER ROUTE HIT");
    next();
}, registerUser);
module.exports=router;
