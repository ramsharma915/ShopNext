const express = require("express");
const router = express.Router();
const {registerUser,loginUser,getUsers,verifyOTP} = require("../controllers/authController.js");
const {protect} = require("../middlewares/authMiddleware.js");
const { admin } = require("../middlewares/adminAuth.js");


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/user",protect,admin, getUsers);
router.post("/verify-otp",verifyOTP);

module.exports = router;
