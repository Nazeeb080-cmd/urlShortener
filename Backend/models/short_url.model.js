import mongoose from "mongoose";
const short_urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
   required:true,
    unique: true,
  },
  shortUrl: {
    type: String,
   required:true,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  clicks: {
    type: Number,
    required: true,
    default: 0,
  },

  
});

const short_url = mongoose.model("short_url", short_urlSchema);
export default short_url;
