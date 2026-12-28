const order = require("../models/Order");
const Product = require("../models/product");
const user = require("../models/User");

const getAdminStates = async (req, res) => {
    try {
        const totalOrders = await order.countDocuments({});
        const totalproducts = await Product.countDocuments({});
        const totalUsers = await user.countDocuments({});

        // Sirf delivered orders find honge
        const deliveredOrders = await order.find({
            status: "delivered"
        });

        // Delivered orders ka revenue calculate hoga
        const totalRevenues = deliveredOrders.reduce(
            (acc, item) => acc + Number(item.totalAmounts || 0),
            0
        );

        res.status(200).json({
            totalOrders,
            totalUsers,
            totalproducts,
            totalRevenues
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error.",
            error: error.message
        });
    }
};

module.exports = { getAdminStates };
