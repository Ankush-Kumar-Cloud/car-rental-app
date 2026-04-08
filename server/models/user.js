import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({


  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password:{
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["owner", "user"],
    default: "owner"

  },

  image:{
    type: String,
    default: ''
  },


},{Timestamps: true})


export default mongoose.model("User", userSchema);
