const User = require("../models/user")
const dotenv=require("dotenv")
dotenv.config();
const getusers = async(req,res)=>
{
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"users fetched successfully",
            data:users
        })
    }
       
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:"failed to fetch users",
            data:error.message
        })
    }
}

const getById=async(req,res)=>
{
    try{
        const user = await User.findById().select("-password")
        return res.status(200).json({
            success:true,
            message:"the id has been gotten successfully",
            data:user
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:response.error
        })
    }
}

module.exports={getusers,getById}