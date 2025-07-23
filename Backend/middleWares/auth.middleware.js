import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
export const authuser = async (req, res, next) => {
  const token = req.cookies.token 
  if(!token){
    console.warn("no user found, proceeding as guest")
  }
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const user =await userModel.findOne({_id:decoded._id});
    if (user) {
      req.user = user;
    }
  } catch (error) {
    console.warn('optional auth failed , proceeding as guest',error)
  }
  next();
};
export default authuser;