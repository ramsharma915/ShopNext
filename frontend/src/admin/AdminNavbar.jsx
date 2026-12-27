
import { useState, useContext, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    ShoppingBag,
    Users,
    LogOut,
    Store,
    Menu,
    X,
    ChevronDown
} from "lucide-react";

import { AuthContext } from "../context/AuthContext";

function AdminNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const navigate = useNavigate();
    const { user, logout } = useContext(AuthContext);

    const navLinks = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Products",
            path: "/admin/products",
            icon: Package
        },
        {
            name: "Orders",
            path: "/admin/orders",
            icon: ShoppingBag
        },
        {
            name: "Users",
            path: "/admin/users",
            icon: Users
        },
    ];

    const profileRef = useRef(null);

    useEffect(() => {
        const closeProfile = (event) => {
            // Profile dropdown ke bahar click karne par close
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }
        };

        const closeOnScroll = () => {
            setProfileOpen(false);
        };

        document.addEventListener("mousedown", closeProfile);
        document.addEventListener("touchstart", closeProfile);
        window.addEventListener("scroll", closeOnScroll, true);

        return () => {
            document.removeEventListener("mousedown", closeProfile);
            document.removeEventListener("touchstart", closeProfile);
            window.removeEventListener("scroll", closeOnScroll, true);
        };
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    const linkClass = ({ isActive }) =>
        `flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
        ${isActive
            ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
            : "text-gray-400 hover:bg-slate-800 hover:text-white"
        }`;

    return (
        <nav className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                <div className="h-20 flex items-center justify-between">

                    {/* LOGO */}
                    <Link
                        to="/admin/dashboard"
                        className="flex items-center gap-3"
                    >
                        <div className="bg-indigo-600 p-2.5 rounded-xl">
                            <Store size={24} className="text-white" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-white">
                                ShopNext
                            </h1>
                            <p className="text-xs text-indigo-400 font-medium tracking-wider">
                                ADMIN PANEL
                            </p>
                        </div>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden lg:flex items-center gap-2">
                        {navLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className={linkClass}
                                >
                                    <Icon size={18} />
                                    {link.name}
                                </NavLink>
                            );
                        })}
                    </div>

                    {/* ADMIN PROFILE */}
                    <div ref={profileRef} className="hidden lg:block relative">

                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 transition"
                        >
                            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                                {user?.name?.charAt(0)?.toUpperCase() || "A"}
                            </div>

                            <div className="text-left">
                                <p className="text-sm font-semibold text-white">
                                    {user?.name || "Admin"}
                                </p>
                                <p className="text-xs text-gray-400">
                                    Administrator
                                </p>
                            </div>

                            <ChevronDown size={17} className="text-gray-400" />
                        </button>

                        {/* PROFILE DROPDOWN */}
                        {profileOpen && (
                            <div className="absolute right-0 top-14 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-xl p-2">

                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full p-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>

                            </div>
                        )}
                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden p-2 text-white hover:bg-slate-800 rounded-lg"
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>

                </div>

                {/* MOBILE NAVIGATION */}
                {menuOpen && (
                    <div className="lg:hidden pb-5 border-t border-slate-800 pt-4">

                        <div className="flex items-center gap-3 mb-4 p-3 bg-slate-900 rounded-xl">
                            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                                {user?.name?.charAt(0)?.toUpperCase() || "A"}
                            </div>

                            <div>
                                <p className="text-white font-semibold">
                                    {user?.name || "Admin"}
                                </p>
                                <p className="text-xs text-gray-400">
                                    Administrator
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            {navLinks.map((link) => {
                                const Icon = link.icon;

                                return (
                                    <NavLink
                                        key={link.path}
                                        to={link.path}
                                        onClick={() => setMenuOpen(false)}
                                        className={linkClass}
                                    >
                                        <Icon size={19} />
                                        {link.name}
                                    </NavLink>
                                );
                            })}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full mt-3 p-3 rounded-lg text-red-400 hover:bg-red-500/10 transition"
                        >
                            <LogOut size={19} />
                            Logout
                        </button>

                    </div>
                )}

            </div>
        </nav>
    );
}

export default AdminNavbar;
