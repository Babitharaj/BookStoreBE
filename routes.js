const express = require("express");
const { registerUser, loginUser, googleLogin, getUserDetails, updateProfile, getAllUsers } = require("./Controllers/AuthController");
const JWTMiddleware = require("./Middlewares/JWTMiddlewares");

const multerConfig = require("./Middlewares/multerMiddleware");
const { addBook, getAllBooks, getLimitedBooks, getSingleBook, buyBook, getUserBookStatus, getPurchaseBook } = require("./Controllers/BookController");
const JWTAdminMiddleware = require("./Middlewares/JWTAdminMiddleware");


const router = express.Router();




//user
router.post("/registerUser", registerUser);
router.post("/loginUser",loginUser);
router.post("/googleLogin",googleLogin)
router.get("/getUserDetails",JWTMiddleware,getUserDetails)
router.put("/:id/updateUser",JWTMiddleware,multerConfig.single('proPic'),updateProfile)
router.get("/getAllUsers",JWTAdminMiddleware,getAllUsers)


//book

router.post('/addBook',JWTMiddleware,multerConfig.array('uploadImages'),addBook)
router.get('/getAllBooks',JWTMiddleware,getAllBooks)
router.get('/getLimitedBooks',getLimitedBooks)
router.get('/:id/getSingleBook',JWTMiddleware,getSingleBook)
router.patch('/:id/makePayment',JWTMiddleware,buyBook)

router.get('/getUserBookStatus',JWTMiddleware,getUserBookStatus)
router.get('/getPurchaseBook',JWTMiddleware,getPurchaseBook)


module.exports = router;

