import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./app.css";
import Login from './components/Login';
import Register from './components/SignUp';
import Products from './pages/Product';
import Cart from './pages/Cart'
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from './redux/ProductSlice';
import VerifyOtp from './components/VerifyOtp'
import About from './pages/About';
import Contact  from './pages/Contact';
import  Faq from './pages/Faq';
import Shipping from './pages/Shipping';
import Return from './pages/Return';
import Profile from './pages/Profile';
import MyOrders from './pages/MyOrder';
import ProductDetails from './pages/ProductDetail';
import Checkout from './pages/CheckOut';
import AdminDashboard from './admin/AdminDashboard';
import AdminRoute from './routes/AdminRoute';
import UserRoute from './routes/UserRoute';
function App() {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchProducts())
    },[dispatch])
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<UserRoute><Home /></UserRoute>} />
                <Route path="/login" element={<UserRoute><Login /></UserRoute>} />
                <Route path="/register" element={<UserRoute><Register /></UserRoute>} />
                <Route path="/verify-otp" element={<UserRoute><VerifyOtp /></UserRoute>} />
                <Route path="/shop" element={<UserRoute><Products /></UserRoute>} />
                <Route path="/cart" element={<UserRoute><Cart /></UserRoute>} />
                <Route path="/about" element={<UserRoute><About /></UserRoute>} />
                <Route path="/contact" element={<UserRoute><Contact /></UserRoute>} />
                <Route path="/faq" element={<UserRoute><Faq /></UserRoute>} />
                <Route path="/shipping" element={<UserRoute><Shipping /></UserRoute>} />
                <Route path="/returns" element={<UserRoute><Return /></UserRoute>} />
                <Route path="/profile" element={<UserRoute><Profile /></UserRoute>} />
                <Route path="/my-orders" element={<UserRoute><MyOrders /></UserRoute>} />
                <Route path="/products/:id" element={<UserRoute><ProductDetails /></UserRoute>} />
                <Route path="/checkout" element={<UserRoute><Checkout /></UserRoute>} />
                <Route path="/admin/dashboard" element={<AdminRoute>< AdminDashboard/></AdminRoute>} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
