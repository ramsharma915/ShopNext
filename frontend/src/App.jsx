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
function App() {
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchProducts())
    },[dispatch])
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/verify-otp" element={<VerifyOtp />} />
                <Route path="/shop" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<Faq />} />
                <Route path="/shipping" element={<Shipping />} />
                <Route path="/returns" element={<Return />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/checkout" element={<Checkout />} />

            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
