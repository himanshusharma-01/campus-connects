import User from '../models/user.model.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import jwt from 'jsonwebtoken';
import { generateToken } from '../utils/token.js';


export const register = asyncHandler(async (req,res)=>{
    const {name, email, password,college , role}  = req.body;

    // now we have to validate the data

    if(!name || !email || !password || !college || !role){
        throw new ApiError(400,'All fields are required');
    }
    // now er have to check weather the user is existing or not

    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new ApiError(400,'User already exists');
    }

5
    // hashing will be done in user.model.js

    // now we have to create the new user

    const user = User.create({
        name,
        email,
        password,
        college,
        role
    })

    await user.save(); 
    // now we have to return the response
    return res.status(201).json(
        new ApiResponse(201,
            {
                name : user.name,
                email : user.email,
                college : user.college,
                role : user.role
            },
            'User created successfully'
        )

    );


});

export const login = asyncHandler(async(req,res) =>{

    const {email,password} = req.body;
    if(!email || !password){
        throw new ApiError(400,'All fields are Required')
    }

    const user = await User.findOne({email}).select('+password');
    if(!user){
        throw new ApiError(400,'Invalid Credentials');
    }

    const isPasswordCorrect = await user.comparePassword(password);
    if(!isPasswordCorrect){
        throw new ApiError(400,'Invalid Credentials');
    }
    // generating token

    const token = generateToken({
        id : user._id,
        role : user.role
    })
    console.log(token);

    return res.status(200).json(    
        new ApiResponse(200,
            {
                token : token,
                user : {
                    id : user._id,
                    name : user.name,
                    email : user.email,
                    college : user.college,
                    role : user.role
                }
            },
            'Login successful'
        )
        
    );
    
    

});

