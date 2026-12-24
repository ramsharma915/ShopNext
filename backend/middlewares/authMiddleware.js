const User = require("../models/User");
const { tokenVerify } = require("../service/auth");

const protect = async (req, res, next) => {
    console.log(req.headers.authorization)
let token;
if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
) {
    try {
        token = req.headers.authorization.split(" ")[1];
        const decoded = tokenVerify(token);
        req.user = await User.findById(decoded.id).select("-password");
        if (!req.user) {
            return res.status(401).json({
                message: "User not found."
            });
        }
        return next();
    } catch (error) {
        return res.status(401).json({
            message: "Not authorized, invalid token."
        });
    }
}
return res.status(401).json({
    message: "Not authorized, no token."
});

};

module.exports = { protect };
