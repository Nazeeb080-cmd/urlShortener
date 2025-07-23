import { validationResult } from "express-validator";
import { shortingUrl,  redirectToOriginalUrl,} from "../services/url_shortener.service.js";
import { addUrlToUser } from "../helpers/helper.js";

export const short_url = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { originalUrl } = req.query;

  try {
    const urlDoc = await shortingUrl(originalUrl); // returns document
    if (req.user) {
      await addUrlToUser(req.user._id, urlDoc._id); // pass only ObjectId
    }

    const fullShortUrl = `${process.env.BASE_URL}/${urlDoc.shortUrl}`;
    res.status(200).json({ shortUrl: fullShortUrl });
  } catch (error) {
    console.error("Error during URL shortening:", error.message);
    res.status(500).json({ message: "Error occurred while shortening the URL" });
  }
};
export const redirect_original = async (req, res, next) => {
  try {
    const { id } = req.params;
    const netUrl = await redirectToOriginalUrl(id);
    return res.redirect(`https://${netUrl.originalUrl}`);
      } 
  catch (error) {
    res.status(404).json({ message: "error occured while redirecting to url" });
  }
};
