const User = require("../models/user")
const dotenv=require("dotenv")
dotenv.config();
const getusers = async(req,res)=>
{
    try{
        const users = await User.find(req.user.id).select("-password")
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

const updateprofile=async (req,res,next)=>{
    try{
        const {id,email,name,age}=req.body
        const update={}

        if(id!==undefined) {
            return res.status(400).json({
                success:false,
                message:'need id to update'
            })
        }

        if(email!==undefined) update.email=email
        if(name!==undefined) update.name=name
        if(age!==undefined) update.age=age
        
        if(Object.keys(update).length===0)
        {
            return res.status(400).json({
                success:false,
                message:'the user details are undefined'
            })
        }

        console.log(update)

        const updateduser= await User.findByIdAndUpdate(
            id,
            update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        return res.status(200).json({
            success:true,
            message:"profile updated successfully",
            data:updateduser
        })

    }
    catch(error)
    {  
        if(error.code===11000)
        {
            return res.status(409).json({
                success:false,
                message:'the mongodb error'
            })
        }

       console.log("AUTH ERROR:", error.message)

    }
}

module.exports={getusers,getById,updateprofile}