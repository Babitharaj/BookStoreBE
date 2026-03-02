const mongoose = require("mongoose");

//Schenma -fields in the collection

const userSchema = mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  proPic: {
    type: String,
    default: "",
  },
  bio: {
    type: String,
    default: "Book store user",
  },
  userType: {
    type: String,
    default: "User",
  },
});

//Model - representaion of collection
//model name should be plural and small letters (eg. "users")
const userModel = mongoose.model("users", userSchema);

//es moduling exporting
module.exports = userModel;
