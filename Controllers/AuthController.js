//import model from model file
const userModel = require("../Models/UserModel");
const jwt = require("jsonwebtoken");

//named exports in es moduling is like this
exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let email = req.body.email;
    let password = req.body.password;

    //
    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      res
        .status(409)
        .json({ message: "User with this email is already registered" });
    } else {
      let newUser = new userModel({ userName, email, password });
      await newUser.save();
      res.status(201).json({ message: "Successfully registered", newUser });
    }
  } catch (error) {
    console.log(error);
    //we can pass the error through response only in BE .so use this
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      //check password
      if (existingUser.password == password) {
        //login
        let payload = {
          email: existingUser.email,
          userType: existingUser.userType,
        };
        let token = jwt.sign(payload, process.env.jwtSecret);
        res.status(200).json({ message: "Successfully loggedin", token });
        console.log(token);
      } else {
        res.status(401).json({ message: "Invalid password" });
      }
    } else {
      res.status(404).json({
        message: "User with this email Id is not registered,please register",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, proPic } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      let payload = {
        email: existingUser.email,
        userType: existingUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "Successfully loggedin", token });
      console.log(token);
    } else {
      //register first,then login logic
      let newUser = new userModel({
        userName,
        email,
        proPic,
        password: "12345",
      });
      await newUser.save();
      let payload = {
        email: newUser.email,
        userType: newUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "Successfully loggedin", token });
      console.log(token);
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    let email = req.userMail;
    let userDetails = await userModel.findOne({ email: email });
    res.status(200).json(userDetails);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    let { id } = req.params;

    let { userName, password, bio } = req.body;
    let proPic = req.file.filename;
    let updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      { userName, password, bio, proPic },
      { new: true },
    );
    //{new:true}- for passing updated data to frontend
    res.status(200).json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getAllUsers=async(req,res)=>{
  try {
    let allUsers= await userModel.find({userType:"User"}).select('-password')
    res.status(200).json(allUsers)
    
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Something went wrong in the server"})
  }
}
