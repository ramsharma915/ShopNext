const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const ConnectDB = require("./config/db");

const PORT = process.env.PORT || 2000;

// CORS
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", require("./routes/authRoutes.js"));
app.use("/api/products", require("./routes/productsRoutes.js"));
app.use("/api/orders", require("./routes/ordersRoutes.js"));
app.use("/api/analytics", require("./routes/analyticsRoutes.js"));

// Production
if (process.env.NODE_ENV === "production") {

    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("/{*splat}", (req, res) => {
        res.sendFile(
            path.join(__dirname, "../frontend/dist/index.html")
        );
    });

} else {

    app.get("/", (req, res) => {
        res.send("ShopNext API is running in Development mode...");
    });

}

ConnectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server started at port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Server startup failed:", error);
        process.exit(1);
    });
