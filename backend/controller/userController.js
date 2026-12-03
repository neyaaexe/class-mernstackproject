const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv=require("dotenv")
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
            return res.status(409).json({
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
       const {email,password,role,username}=req.body
       const existingemail = await User.findOne({email})
       if(!existingemail)
       {
        return res.status(404).json({
            success:false,
            message:"user not found",
            data:email
        })
       }

        const validpassword = await bcrypt.compare(password, existingemail.password);

        if(!validpassword)
        {
            return res.status(401).json({
                success:false,
                message:"invalid password",
                data:email
            })
        }

        const token = jwt.sign({
            id:existingemail._id,
            role:existingemail.role,
        },
        process.env.JWT_SECRET,
        {
           expiresIn:process.env.JWT_EXPIRES
        });

        return res.status(200).json({
             success:true,
             message:"login successful",
             token:token,
             user:{
                _id:existingemail._id,
                role:existingemail.role,
                email:existingemail.email,
                password:existingemail.password,
                token:token
             },

            data:existingemail
        })
    }

    catch(error){
        res.status(500).json({
            success:false,
            message:"login failed",
            data:error.message
        })
    }
}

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
module.exports={registerUser,loginUser,getusers}