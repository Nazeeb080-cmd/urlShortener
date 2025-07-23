import userModel from "../models/user.model.js";

export const addUrlToUser = async (userId, shortUrlId) => {
  await userModel.findByIdAndUpdate(
    userId,
    { $addToSet: { userUrls: shortUrlId } }, // store just the ObjectId
    { new: true }
  );
};
