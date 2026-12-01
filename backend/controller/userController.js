const User = require("../models/user")

const registerUser = async(req,res)=>
{
    try{
        const {name,email,password,age,role}=req.body
        const data = new User ({
            name,
            email,
            password,
            age,
            role
        })

        const existinguser = await User.findOne({email})
        console.log(existinguser)

        if(existinguser)
        {
            return res.status(409).json({
                success:false,
                message:"the user already exists",
                data:email
            })
        }

        await data.save()
        res.status(200).json({
            success:true,
            message:"data is stored successfully",
            data:data
        })

    }
    catch(error)
    {
        if(error.name === 'ValidationError') {
            res.status(400).json({
                success:false,
                message:"Validation failed",
                data:error.message
            })
        }
        if(error.code === 11000) {
            res.status(409).json({
                success:false,
                message:"the user already exists",
                data:error.message
            })
        }
        
        res.status(500).json({
            success:false ,
            message:"Registration failes ",
            data:error.message
        })
    }
}
module.exports={registerUser}