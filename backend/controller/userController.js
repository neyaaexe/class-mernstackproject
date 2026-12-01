const User = require("../models/user")
const bcrypt = require("bcrypt")
const registerUser = async(req,res)=>
{
    try{
        const {name,email,password,age,role}=req.body
        const hashedpassword=await bcrypt.hash(password,10)
        const data = new User ({
            name,
            email,
            password : hashedpassword,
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

const loginUser = async(req,res)=>
{
    try{
       const {email,password}=req.body
       const existingemail = await User.findOne({email})
       if(!existingemail)
       {
        return res.status(404).json({
            success:false,
            message:"user not found",
            data:email
        })
       }
       if (password !== existingemail.password)
       {
        return res.status(401).json({
            success:false,
            message:"invalid password",
            data:email
        })
       }
       const hashedpassword = await bcrypt.hash(password,10)
       const validpassword = await bcrypt.compare(password, hashedpassword)
       if(!validpassword)
       {
        return res.status(401).json({
            success:false,
            message:"invalid password",
        })  
       }
    }

    catch(error){
        res.status(500).json({
            success:false,
            message:"login failed",
            data:error.response.data.message
        })
    }
}
module.exports={registerUser,loginUser}