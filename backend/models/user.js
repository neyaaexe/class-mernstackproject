const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name : {
        type:String,
        required:true,
        trim:true,
        minlength:[3,"name must be at least 3 characters long"]
    } ,
    email : {
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
    },
    password : {
        type:String,
        required:true,
        minlength:[8,"password must be at least 8 characters long"]
    },
    age:{
        type:Number,
        required:true,
        min:[18,"age must be at least 18"],
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports = mongoose.model("User",userSchema);