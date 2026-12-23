const express = require("express");
const { protect } = require("../middlewares/authMiddleware.js");
const { admin } = require("../middlewares/adminAuth.js");

const{createorder,getorder,updateOrderStatus,getOrderById} = require("../controllers/orderController.js")

const router = express.Router();

router.route("/").post(protect,createorder).get(protect,admin,getorder);
router.route("/myorder").get(protect, getOrderById);
router.route("/:id/status").put(protect,admin,updateOrderStatus);

module.exports = router;
