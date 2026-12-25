import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

import Navbar from "./components/Navbar";
import AdminNavbar from "./admin/AdminNavbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from './components/Login';
import Register from './components/SignUp';
import Products from './pages/Product';
import Cart from './pages/Cart';
import VerifyOtp from './components/VerifyOtp';
import About from './pages/About';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Shipping from './pages/Shipping';
import Return from './pages/Return';
import Profile from './pages/Profile';
import MyOrders from './pages/MyOrder';
import ProductDetails from './pages/ProductDetail';
import Checkout from './pages/CheckOut';

import AdminDashboard from './admin/AdminDashboard';

import AdminRoute from './routes/AdminRoute';
import UserRoute from './routes/UserRoute';

import { fetchProducts } from './redux/ProductSlice';

import "./app.css";
import AdminFooter from './admin/AdminFooter';


function AppContent() {

    const dispatch = useDispatch();
    const location = useLocation();

    // Check admin route
    const isAdminRoute = location.pathname.startsWith("/admin");

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <>
            {/* Different Navbar */}
            {isAdminRoute ? <AdminNavbar /> : <Navbar />}

            <Routes>

                {/* Customer Routes */}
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


                {/* Admin Routes */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <AdminRoute>
                            <AdminDashboard />
                        </AdminRoute>
                    }
                />

            </Routes>

            {/* Customer Footer Only */}
             {isAdminRoute ? <AdminFooter /> : <Footer />}
        </>
    );
}


function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
