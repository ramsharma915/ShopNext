const order = require("../models/Order")
const Product = require("../models/product")
const user = require("../models/User")

const getAdminStates = async (req,res)=>{
    try{
        const totalOrders = await order.countDocuments({role:"user"});
        const totalproducts = await Product.countDocuments({});
        const totalUsers = await user.countDocuments({});
        const orders = await order.find({});
        const totalRevenues = orders.reduce((acc,order)=>acc+order.totalAmounts,0);
        res.json({totalOrders,totalUsers,totalproducts,totalRevenues:totalRevenues});
    }catch(error){
        res.status(500).json({msg:"server Error.",error});
    }
}

module.exports = {getAdminStates};
