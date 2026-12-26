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
import AdminProducts from './admin/AdminProducts'
import AdminRoute from './routes/AdminRoute';
import UserRoute from './routes/UserRoute';

import { fetchProducts } from './redux/ProductSlice';

import "./app.css";
import AdminFooter from './admin/AdminFooter';
import AdminOrders from './admin/AdminOrders';
import AdminUpdateStatus from './admin/AdminOrderStatusUpdate'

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

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/verify-otp" element={<VerifyOtp />} />

                <Route path="/shop" element={<UserRoute><Products /></UserRoute>} />

                <Route path="/cart" element={<UserRoute><Cart /></UserRoute>} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<UserRoute><Contact /></UserRoute>} />

                <Route path="/faq" element={<Faq />} />

                <Route path="/shipping" element={<Shipping />} />

                <Route path="/returns" element={<Return />} />

                <Route path="/profile" element={<UserRoute><Profile /></UserRoute>} />

                <Route path="/my-orders" element={<UserRoute><MyOrders /></UserRoute>} />

                <Route path="/products/:id" element={<ProductDetails />} />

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
                <Route
                    path="/admin/products"
                    element={
                        <AdminRoute>
                            <AdminProducts />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/admin/orders"
                    element={
                        <AdminRoute>
                            <AdminOrders />
                        </AdminRoute>
                    }
                />
                <Route
                    path="/admin/orders/:id/status"
                    element={
                        <AdminRoute>
                            <AdminUpdateStatus />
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
