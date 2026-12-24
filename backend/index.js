const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const ConnectDB = require("./config/db");


app.use(cors(
    {
        origin:["http://localhost:2000","http:127.0.0.1:2000",process.env.FRONTEND_URL],
        credentials:true
    }
));
ConnectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.send("Shopnest backend is working properly.");
});

app.use("/api/auth",require("./routes/authRoutes.js"));
app.use("/api/products",require("./routes/productsRoutes.js"));
app.use("/api/orders",require("./routes/ordersRoutes.js"));
app.use("/api/payment",require("./routes/paymentRoutes.js"));
app.use("/api/analytics",require("./routes/analyticsRoutes.js"));

if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    app.get('*', (req, res) => {
        res.sendFile(
            path.resolve(__dirname, '../frontend/dist/index.html')
        );
    });
} else {
    app.get('/', (req, res) => {
        res.send('ShopNext API is running in Development mode...');
    });
}

const PORT = process.env.PORT || 2000;
app.listen(PORT,()=>console.log(`server started at port: ${PORT}.`));

