const jwt = require("jsonwebtoken");

const JWTMiddleware = (req, res, next) => {
  //let token = "Bearer ertyuioiuytrertyuiuy"
  //using split method - [Bearer ertyuioiuytrertyuiuy] -- first index -token

  let token = req.headers.authorization.split(" ")[1];
  if (token) {
    try {
      let decoded = jwt.verify(token, process.env.jwtSecret);
      console.log(decoded);
      if (decoded) {
        //token iscreated by encoding email and userType, decoded data contains the email, which might be needed in controller
        req.userMail = decoded.email;
        next();
      } else {
        res.status(401).json({ message: "Invalid token, please login again" });
      }
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({ message: "Something went wrong while validating token" });
    }
  } else {
    req.status(400).json({ message: "token is missing" });
  }
};

module.exports = JWTMiddleware;
