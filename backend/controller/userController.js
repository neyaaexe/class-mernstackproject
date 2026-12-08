const User = require("../models/user")

const { PutObjectCommand } = require("@aws-sdk/client-s3");
const crypto = require("crypto");
const s3 = require("../config/s3");

const { GetObjectCommand } = require("@aws-sdk/client-s3");

const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");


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

const uploadProfilePhoto = async (req, res) => {
  try {
    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image"
      });
    }

    // Generate a unique filename
    const fileExtension = req.file.mimetype.split("/")[1];
    const fileName = `profile-photos/${req.user.id}/${crypto.randomUUID()}.${fileExtension}`;

    // Upload image to S3
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: fileName,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    });

    await s3.send(command);
    const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
            profilePhotoKey: fileName
        },
        {
            new: true
        }
    );
    if (!updatedUser) {
        return res.status(404).json({
        success: false,
        message: "User not found"
    });
}
    return res.status(200).json({
      success: true,
      message: "Profile photo uploaded successfully",
      imageKey: fileName
    });

  } catch (error) {
    console.error("Profile photo upload error:", error);

   next(error)
  }
};



const getProfilePhoto = async (req, res) => {
  try {
    // Find the authenticated user's document
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Check whether the user has uploaded a photo
    if (!user.profilePhotoKey) {
      return res.status(404).json({
        success: false,
        message: "Profile photo not found"
      });
    }

    // Create a command to retrieve the S3 object
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: user.profilePhotoKey
    });

    // Generate a temporary URL valid for one hour
    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600
    });

    return res.status(200).json({
      success: true,
      message: "Profile photo retrieved successfully",
      imageUrl
    });

  } catch (error) {
    console.error("Profile photo retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile photo"
    });
  }
};

module.exports = {getusers,getById, updateprofile, uploadProfilePhoto, getProfilePhoto}