import userModel from "../models/user.model.js"

export const createuser=async({firstname,lastname,email,password})=>{
  if(!firstname,!email,!password){
    throw new Error('all credentials are required')
  }
  const newUser= await userModel.create({
    fullname:{
        firstname,
        lastname
    },
    email,
    password
  })
  return newUser
}