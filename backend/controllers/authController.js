const User = require("../models/User");
const bcrypt = require("bcryptjs");
const sendEmail = require("../utils/sendEmail")
const { createUserToken } = require("../service/auth");

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log("Complete Request Body:", req.body);
        // Check existing user
        let user = await User.findOne({ email });
        if (user && user.verified) {
            return res.status(400).json({
                success: false,
                message: "Email already registered. Please login."
            });
        }
        // Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // Generate OTP
        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log("otp sent successfully.");
        // OTP Expiry (5 minutes)
        const otpExpire = new Date(Date.now() + 5 * 60 * 1000);
        // Email Message
        const message = `Welcome to ShopNext, ${name}!
        Your OTP for registration is: ${otp}
        This OTP is valid for 5 minutes.
        Thank you for registering with ShopNext.`;
        // Create or update unverified user
        if (user) {
            user.name = name;
            user.password = hashedPassword;
            user.otp = otp;
            user.otpExpire = otpExpire;
        } else {
            user = new User({
                name,
                email,
                password: hashedPassword,
                otp,
                otpExpire,
                verified: false
            });
        }
        await user.save();
        // Send OTP Email
        await sendEmail(
            email,
            "ShopNext - Your OTP for registration",
            message
        );
        console.log("Otp sent on email successfully.")
        return res.status(200).json({
            success: true,
            message: "OTP sent successfully. Please verify your email."
        });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({
            success: false,
            message: "Server error!"
        });
    }
};

const verifyOTP = async (req, res) => {
    try {
        const { otp, email } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "user not found." });
        if (user.verified) return res.status(400).json({ message: "Email already verified." });
        if (!user.otp || user.otp !== Number(otp)) {
            return res.status(400).json({
                message: "INVALID OTP."
            })
        }
        if (!user.otpExpire || user.otpExpire.getTime() < Date.now()) {
            return res.status(400).json({ message: "OTP expired. Please request a new OTP." });
        }
        user.verified = true;
        user.otp = undefined;
        user.otpExpire = undefined;

        await user.save();

        return res.status(200).json({ message: "Email verified successfully. You can now log in." });
    } catch (error) {
        res.status(500).json({ message: "server error!!" })
    }

}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User Email not exists." });
        if (!user.verified) {
            return res.status(403).json({
                message: "Please verify your email using OTP first."
            });
        }
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: createUserToken(user._id)
            });
        } else {
            res.status(400).json({ message: `Invalid email and password.` });
        }
    } catch (error) {
        res.status(500).json({ message: "server error!!" })
    }
}

const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "server error!!" });
    }
}

module.exports = { registerUser, loginUser, getUsers, verifyOTP };
