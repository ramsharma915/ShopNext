const mongoose = require("mongoose");

const ConnectDB = async (req,res)=>{
    try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("mongoDB connected!!");
    } catch (error) {
        console.error("connection failed",error.message);
    }
}

module.exports = ConnectDB;
