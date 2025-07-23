import { nanoid } from "nanoid";
import short_url from "../models/short_url.model.js";
import user_Model from "../models/user.model.js";

export const shortingUrl = async (originalUrl) => {
  if (!originalUrl) {
    throw new Error("url not found");
  }

  const existing = await short_url.findOne({ originalUrl });
  if (existing) {
    console.log("short url already exist");
    return existing;
  } else {
    const shortUrl = nanoid(7);
    const docs = new short_url({ originalUrl, shortUrl });
    await docs.save();
    return docs;
  }
};
export const redirectToOriginalUrl = async (shortUrl) => {
  if (!shortUrl) {
    throw new Error("short url not found");
  }
  const findOriginalUrl = await short_url.findOneAndUpdate(
    { shortUrl },
    { $inc: { clicks: 1 } },
    { new: true }
  );
  if (!findOriginalUrl) {
    throw new Error("original url not found");
  }
  return findOriginalUrl;
};
export const urlFindingService = async (userId) => {
  const userDocs = await user_Model.find(userId);
  const urlsIdArr = userDocs[0].userUrls;
  const urls = await short_url.find({ _id: { $in: urlsIdArr } });
  return urls;
};
