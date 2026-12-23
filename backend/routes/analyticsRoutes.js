const express = require("express");
const {protect} = require("../middlewares/authMiddleware");
const {admin} = require("../middlewares/adminAuth");
const {getAdminStates} = require("../controllers/analyticsControllers.js");

const router = express.Router();

router.get("/",protect,admin,getAdminStates);

module.exports = router;
