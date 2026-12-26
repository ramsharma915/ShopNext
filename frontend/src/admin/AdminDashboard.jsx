import { useEffect, useState } from "react";
import {
    Package,
    ShoppingCart,
    Users,
    IndianRupee,
    Clock,
    CheckCircle,
    Truck,
    Plus,
    ArrowUpRight,
    RefreshCw,
    TrendingUp,
    Boxes,
    UserRound,
    ClipboardList,
    Sparkles
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
function AdminDashboard() {

    const navigate = useNavigate();
    const { products } = useSelector((state) => state.product);
    console.log(products.length);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(" ");
    const token = JSON.parse(
        localStorage.getItem("userInfo") || "null"
    )?.token;

    const fetchOrder = async (e) => {

        try {
            setLoading(true);

            const res = await fetch(
                "/api/orders",
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await res.json();
            if (!res.ok) {
                toast.error(data.message || "Failed Ordered data!");
                return;
            }
            setOrders(data);

        } catch (error) {
            setError(error);
        } finally {
            setLoading(false);
        }
    };
    console.log(error);
    const fetchUser = async (e) => {

        try {
            setLoading(true);

            const res = await fetch(
                "/api/auth/user",
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await res.json();
            if (!res.ok) {
                toast.error(data.message || "Failed User data!");
                return;
            }
            setUsers(data);

        } catch (error) {
            console.error("User data error:", error);
            toast.error("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
        fetchUser();

    }, [])

    // DASHBOARD CALCULATIONS

    const totalRevenue = orders
        .filter(order => order.status === "delivered")
        .reduce(
            (total, order) =>
                total + Number(order.totalAmounts || 0),
            0
        );

    const pendingOrders = orders.filter(
        order => order.status === "pending"
    ).length;

    const shippedOrders = orders.filter(
        order => order.status === "shipped"
    ).length;

    const deliveredOrders = orders.filter(
        order => order.status === "delivered"
    ).length;

    const cancelledOrders = orders.filter(
        order => order.status === "cancelled"
    ).length;


    // STATISTICS

    const stats = [
        {
            title: "Total Revenue",
            value: `₹${totalRevenue.toLocaleString("en-IN")}`,
            description: "Revenue from delivered orders",
            icon: IndianRupee,
            color: "bg-emerald-500",
            light: "bg-emerald-50 text-emerald-600"
        },
        {
            title: "Total Orders",
            value: orders.length,
            description: "All customer orders",
            icon: ShoppingCart,
            color: "bg-blue-500",
            light: "bg-blue-50 text-blue-600"
        },
        {
            title: "Total Products",
            value: products.length,
            description: "Products in your store",
            icon: Package,
            color: "bg-violet-500",
            light: "bg-violet-50 text-violet-600"
        },
        {
            title: "Total Customers",
            value: users.length,
            description: "Registered customers",
            icon: Users,
            color: "bg-orange-500",
            light: "bg-orange-50 text-orange-600"
        }
    ];


    // ORDER STATUS

    const orderStatuses = [
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock,
            color: "bg-amber-500",
            text: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            title: "Shipped Orders",
            value: shippedOrders,
            icon: Truck,
            color: "bg-blue-500",
            text: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Delivered Orders",
            value: deliveredOrders,
            icon: CheckCircle,
            color: "bg-emerald-500",
            text: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Cancelled Orders",
            value: cancelledOrders,
            icon: Boxes,
            color: "bg-red-500",
            text: "text-red-600",
            bg: "bg-red-50"
        }
    ];


    if (loading) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-slate-50">
                <RefreshCw
                    size={35}
                    className="animate-spin text-indigo-600"
                />
                <p className="text-gray-500 font-medium">
                    Loading dashboard...
                </p>
            </div>
        );
    }


    return (

        <div className="min-h-screen bg-slate-50 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">


                {/* WELCOME SECTION */}

                <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-indigo-800 rounded-3xl p-7 md:p-10 mb-8 shadow-xl">

                    <div className="absolute -right-10 -top-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>

                    <div className="absolute right-40 bottom-0 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">

                        <div>

                            <div className="inline-flex items-center gap-2 bg-white/10 text-indigo-200 px-4 py-2 rounded-full text-sm mb-5 border border-white/10">
                                <Sparkles size={16} />
                                SHOPNEXT ADMIN PANEL
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-white">
                                Welcome Back, Admin!
                            </h1>

                            <p className="text-indigo-200 mt-3 max-w-xl leading-relaxed">
                                Manage your store, monitor business performance
                                and keep everything running smoothly.
                            </p>

                        </div>

                    </div>

                </div>

                {/* STATISTICS CARDS */}

                <div className="flex items-center justify-between mb-5">

                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Business Overview
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Your store performance at a glance
                        </p>
                    </div>

                    <TrendingUp className="text-indigo-600" size={24} />

                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

                    {stats.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={index}
                                className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >

                                <div className="flex items-center justify-between">

                                    <div className={`w-13 h-13 p-3 rounded-xl ${item.light}`}>
                                        <Icon size={26} />
                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        className="text-slate-300 group-hover:text-indigo-600 transition"
                                    />

                                </div>

                                <p className="text-sm text-slate-500 mt-6">
                                    {item.title}
                                </p>

                                <h2 className="text-2xl font-bold text-slate-900 mt-2">
                                    {item.value}
                                </h2>

                                <p className="text-xs text-slate-400 mt-2">
                                    {item.description}
                                </p>

                            </div>

                        );

                    })}

                </div>


                {/* ORDER STATUS SECTION */}

                <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm mb-10">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">

                        <div>

                            <h2 className="text-xl font-bold text-slate-900">
                                Order Management
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Track the progress of customer orders
                            </p>

                        </div>

                        <button
                            onClick={() => navigate("/admin/orders")}
                            className="flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition"
                        >
                            Manage Orders
                            <ArrowUpRight size={18} />
                        </button>

                    </div>


                    {/* PROGRESS BAR */}

                    <div className="mb-8">

                        <div className="flex justify-between text-sm mb-3">

                            <span className="font-semibold text-slate-700">
                                Order Completion
                            </span>

                            <span className="text-slate-500">
                                {orders.length > 0
                                    ? Math.round((deliveredOrders / orders.length) * 100)
                                    : 0
                                }%
                            </span>

                        </div>

                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">

                            {orders.length > 0 && (
                                <>
                                    <div
                                        className="bg-emerald-500 h-full"
                                        style={{
                                            width: `${(deliveredOrders / orders.length) * 100}%`
                                        }}
                                    />

                                    <div
                                        className="bg-blue-500 h-full"
                                        style={{
                                            width: `${(shippedOrders / orders.length) * 100}%`
                                        }}
                                    />

                                    <div
                                        className="bg-amber-400 h-full"
                                        style={{
                                            width: `${(pendingOrders / orders.length) * 100}%`
                                        }}
                                    />

                                    <div
                                        className="bg-red-400 h-full"
                                        style={{
                                            width: `${(cancelledOrders / orders.length) * 100}%`
                                        }}
                                    />
                                </>
                            )}

                        </div>

                    </div>


                    {/* STATUS CARDS */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                        {orderStatuses.map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <div
                                    key={index}
                                    className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition"
                                >

                                    <div className={`p-3 rounded-xl ${item.bg} ${item.text}`}>
                                        <Icon size={24} />
                                    </div>

                                    <div>

                                        <p className="text-sm text-slate-500">
                                            {item.title}
                                        </p>

                                        <h3 className="text-2xl font-bold text-slate-900 mt-1">
                                            {item.value}
                                        </h3>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                </div>


                {/* QUICK ACTIONS */}

                <div>

                    <div className="mb-5">

                        <h2 className="text-xl font-bold text-slate-900">
                            Quick Actions
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            Quickly access your store management tools
                        </p>

                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">


                        {/* ADD PRODUCT */}

                        <button
                            onClick={() => navigate("/admin/products/add")}
                            className="group text-left bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all"
                        >

                            <div className="flex items-center justify-between">

                                <div className="bg-indigo-50 text-indigo-600 p-4 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition">
                                    <Plus size={27} />
                                </div>

                                <ArrowUpRight
                                    size={21}
                                    className="text-slate-300 group-hover:text-indigo-600 transition"
                                />

                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mt-5">
                                Add New Product
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                Add new products to your ShopNext store.
                            </p>

                        </button>


                        {/* MANAGE ORDERS */}

                        <button
                            onClick={() => navigate("/admin/orders")}
                            className="group text-left bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all"
                        >

                            <div className="flex items-center justify-between">

                                <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition">
                                    <ClipboardList size={27} />
                                </div>

                                <ArrowUpRight
                                    size={21}
                                    className="text-slate-300 group-hover:text-blue-600 transition"
                                />

                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mt-5">
                                Manage Orders
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                View customer orders and update their status.
                            </p>

                        </button>


                        {/* CUSTOMERS */}

                        <button
                            onClick={() => navigate("/admin/users")}
                            className="group text-left bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all"
                        >

                            <div className="flex items-center justify-between">

                                <div className="bg-orange-50 text-orange-600 p-4 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition">
                                    <UserRound size={27} />
                                </div>

                                <ArrowUpRight
                                    size={21}
                                    className="text-slate-300 group-hover:text-orange-600 transition"
                                />

                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mt-5">
                                Manage Customers
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                View and manage your registered customers.
                            </p>

                        </button>


                    </div>

                </div>


            </div>

        </div>

    );

}

export default AdminDashboard;
