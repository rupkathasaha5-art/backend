import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser=asyncHandler(async (req,res,next)=>{
    //steps to register a user:
    // get user details from frontend
    // validation - not empty
    // check if user already exists: username, email
    // check for images, check for avatar
    // upload them to cloudinary, avatar
    // create user object - create entry in db
    // remove password and refresh token field from response
    // check for user creation
    // return res



    // get user details from frontend
    const {fullName,email,username,password}=req.body//req.body = form data / JSON data(only text fields) sent from frontend or Postman to your backend
    console.log("email:",email);

    if (!req.files) {
       throw new ApiError(400, "Files are required");
    }


    const avatarLocalPath = req.files?.avatar[0]?.path;
    const coverImageLocalPath = req.files?.coverImage[0]?.path;

    //checks for empty fields
    if(
        [fullName,email,username,password].some((field)=>field?.trim()==="")//.some() checks whether at least ONE element in an array satisfies a condition
    ){
        throw new ApiError(400,"All fields are required")//throw immediately stops execution,jumps to the nearest error handler(in Express → goes to your errorHandler middleware
    }

    //checks if the user already exists
    const existingUser=await User.findOne({//findOne() is used to find a single document in a MongoDB collection that matches a given condition
        $or: [{username},{email}]
    })
    if(existingUser){
        throw new ApiError(409,"User with email or username already exists")
    }



    //check for images, check for avatar
    if(!avatarLocalPath){
        throw new ApiError(400,"Avatar file is required")
    }


    //upload on Cloudinary
//const avatar = await uploadOnCloudinary(avatarLocalPath);

    //const avatar=await uploadOnCloudinary(avatarLocalPath);
    let coverImage;
    if (coverImageLocalPath) {
       coverImage = await uploadOnCloudinary(coverImageLocalPath);
    }
    let avatar;
try {
  avatar = await uploadOnCloudinary(avatarLocalPath);
  console.log("Avatar upload result:", avatar);
} catch (err) {
  throw new ApiError(500, err.message || "Avatar upload failed");
}

if (!avatar || !avatar.secure_url) {
  throw new ApiError(500, "Avatar is null");
}



    //create user object - create entry in db
    const user = await User.create({
        fullName,
        avatar: avatar.secure_url,
        coverImage: coverImage?.url || "",
        email, 
        password,
        username: username?.toLowerCase()
    })



    //check if user was created
    const createdUser=await User.findById(user._id).select(" -password -refreshToken ")

         

    //return res
    return res.status(201).json(
        new ApiResponse(201,createdUser,"User registered successfully")
    )
})

export {
    registerUser
};