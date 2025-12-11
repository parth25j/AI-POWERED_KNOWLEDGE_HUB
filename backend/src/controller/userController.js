import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../model/userModel.js";
import createHttpErrors from 'http-errors'
import {signToken} from '../utils/jwt.js'
import mongoose from "mongoose";

const registerUser = async (req, res,next) => {
  try {
    const { username, email, password,role } = req.body;
     console.log(username,email,password)

    if(!username || !email || !password){
        const error = createHttpErrors(400,"All fields are required")
        return next(error)
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
        const error = createHttpErrors(400,"User already exists")
      return next(error)
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
        _id: new mongoose.Types.ObjectId(),
        name: username,
        email: email,
        password: hashedPassword, 
        role: role || "user"      
    })



    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
     next(err);
  }
};



const login = async (req, res,next) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user){
        const error = createHttpErrors(400,"Invalid credentials")
        return next(error)
    } 

    const match = await bcrypt.compare(password, user.password);
    if (!match){
        const error = createHttpErrors(400,"Invalid credentials")
        return next(error)
    }
      
    const token = signToken(user);

    res.json({
      message: "Logged in",
      token,
      role: user.role,
      userId: user._id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export {registerUser,login}
