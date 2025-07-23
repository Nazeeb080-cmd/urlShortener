import { validationResult } from "express-validator";
import { createuser } from "../services/user.services.js";
import userModel from "../models/user.model.js";
import {urlFindingService} from "../services/url_shortener.service.js";

export const userRegisterController=async(req,res,next)=>{
const errors=validationResult(req)
if(!errors.isEmpty()){
    res.status(400).json({errors:errors.array()})
}

const {fullname,email,password}=req.body;
const existingUser=await userModel.findOne({email})
if(existingUser){
    return res.status(401).json({message:'user already exists'})
}

const hashPassword= await userModel.hashPassword(password);
const newUser= await createuser({firstname:fullname.firstname,lastname:fullname.lastname,email:email,password:hashPassword})


return res.status(200).json({newUser})

}
export const userLoginController=async(req,res,next)=>{
const errors=validationResult(req)
if(!errors.isEmpty()){
  return  res.status(400).json({errors:errors.array()})
}

const {email,password}=req.body;
const user=await userModel.findOne({email}).select('password').select("fullname")
if(!user){
   return res.status(401).json({message:'invalid credentials'})
}

const isMatch=await user.comparePassword(password)
if(!isMatch){
    return res.status(401).json({message:'invalid credentials'})
}
const token=await user.createAuthToken()
res.cookie('token',token,{
    httpOnly:true,
    secure:process.env.NODE_ENV==='production',
    sameSite:'Lax',
    maxAge:24*60*60*1000 //24 hours
})
return res.status(200).json({user,token})

}
export const userUrlsController=async(req,res,next)=>{
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(401).json({errors:errors.array()})
    } 
    const userId=req.user
    const response=await urlFindingService(userId._id)
  



return res.status(200).json({urlList:response})

}
export const userLogoutController=async(req,res,next)=>{
  
    res.clearCookie('token',{ //name of token is passed , not its value
        httpOnly:true,
        secure:process.env.NODE_ENV==='production',
        sameSite:'Lax',
    })
    res.status(200).json({message:"logout successful"})
}
export const currentUserController=async(req,res,next)=>{
    return res.status(200).json({user:req.user})
}