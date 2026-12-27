const Order = require("../models/Order");
const sendEmail = require("../utils/sendEmail")

const createorder = async (req, res) => {
    try {
        const { totalAmounts, items, address, paymentId } = req.body;
        if (!items || items.length == 0 || !totalAmounts || !address || !paymentId  ) {
            return res.status(400).json({ message: "invalid order data." });
        } else {
            const order = new Order({
                user: req.user._id,
                items,
                address,
                totalAmounts,
                paymentId,
            });
            await order.save();
            // await sendEmail(req.user._id, "Order Created", "Your order has been created successfully.");
            return res.status(200).json({ message: "your order created.", order });
        }
    } catch (error) {
        console.error("Order Error:", error);
        
        return res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
}

const getorder = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate("user", "name email")
            .populate("items.productId", "name price");

        res.status(200).json(orders);

    } catch (error) {
        console.error("GET ALL ORDERS ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

const getOrderById = async (req, res) => {
    try {
        res.status(200).json(await Order.find({ user: req.user._id }).populate("items.productId", "name price"));
    } catch (error) {
        res.status(500).json({ message: "Error fetching order." });
    }
}

const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const orderStatus = await Order.findById(req.params.id);

        if (!orderStatus) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        orderStatus.status = status;

        await orderStatus.save();

        res.status(200).json({
            message: "Order status updated successfully!",
            orderStatus
        });

    } catch (error) {
        console.error("UPDATE ORDER STATUS ERROR:", error);

        res.status(500).json({
            message: "Error updating order status.",
            error: error.message
        });
    }
};


module.exports = { getOrderById, getorder, createorder, updateOrderStatus };
