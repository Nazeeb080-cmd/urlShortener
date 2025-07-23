import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
  fullname: {
    firstname: {
      type: String,
      required: true,
      minLength: [3, "firstname should be min 3 characters"],
    },
    lastname: {
      type: String,
      validate: {
        validator: function (v) {
          return !v || v.length >= 3;
        },
      },
      message: "lastname should be min 3 characters",
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    minLength: [5, "email should be min 5 characters"],
  },
  password: {
    type: String,
    required: true,
    minLength: [5, "password should be atleast 5 characters long"],
  },
  userUrls: [{
     type: mongoose.Schema.Types.ObjectId,
      ref: "short_url",
  }]
});

userSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password, 10);
};
userSchema.methods.createAuthToken = function () {
  return jwt.sign({ _id: this._id }, process.env.SECRET_KEY, {
    expiresIn: "24h",
  });
};
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("user", userSchema);
export default userModel;
