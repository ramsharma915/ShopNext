import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    IndianRupee,
    Clock,
    CheckCircle,
    Truck,
    AlertTriangle,
    Plus,
    ArrowUpRight,
    RefreshCw,
    Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [products, setProducts] = useState([]);
    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = JSON.parse(
        localStorage.getItem("userInfo") || "null"
    )?.token;

    // Fetch Dashboard Data
    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const headers = {
                Authorization: `Bearer ${token}`
            };

            const [orderRes, productRes, userRes] = await Promise.all([
                fetch("/api/orders/all", { headers }),
                fetch("/api/products", { headers }),
                fetch("/api/auth/users", { headers })
            ]);

            if (!orderRes.ok || !productRes.ok || !userRes.ok) {
                throw new Error("Failed to fetch dashboard data.");
            }

            const [orderData, productData, userData] = await Promise.all([
                orderRes.json(),
                productRes.json(),
                userRes.json()
            ]);

            setOrders(orderData.orders || orderData);
            setProducts(productData.products || productData);
            setUsers(userData.users || userData);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // Dashboard Calculations
    const totalRevenue = orders
        .filter(order => order.status === "delivered")
        .reduce((total, order) => total + Number(order.totalAmounts || 0), 0);

    const pendingOrders = orders.filter(
        order => order.status === "pending"
    ).length;

    const shippedOrders = orders.filter(
        order => order.status === "shipped"
    ).length;

    const deliveredOrders = orders.filter(
        order => order.status === "delivered"
    ).length;

    const lowStockProducts = products.filter(
        product => Number(product.stock) <= 5
    );

    const stats = [
        {
            title: "Total Revenue",
            value: `₹${totalRevenue.toLocaleString("en-IN")}`,
            icon: IndianRupee,
            color: "bg-green-100 text-green-600",
            description: "From delivered orders"
        },
        {
            title: "Total Orders",
            value: orders.length,
            icon: ShoppingCart,
            color: "bg-blue-100 text-blue-600",
            description: "All customer orders"
        },
        {
            title: "Total Products",
            value: products.length,
            icon: Package,
            color: "bg-purple-100 text-purple-600",
            description: "Available products"
        },
        {
            title: "Total Customers",
            value: users.length,
            icon: Users,
            color: "bg-orange-100 text-orange-600",
            description: "Registered customers"
        }
    ];

    const getStatusStyle = (status) => {
        switch (status) {
            case "pending":
                return "bg-yellow-100 text-yellow-700";
            case "shipped":
                return "bg-blue-100 text-blue-700";
            case "delivered":
                return "bg-green-100 text-green-700";
            case "cancelled":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <RefreshCw
                    size={30}
                    className="animate-spin text-indigo-600"
                />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div>
                        <div className="flex items-center gap-2 text-indigo-600 mb-2">
                            <LayoutDashboard size={20} />
                            <span className="font-semibold text-sm">
                                ADMIN PANEL
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Dashboard Overview
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Welcome back! Here's what's happening with ShopNext.
                        </p>
                    </div>

                    <button
                        onClick={fetchDashboardData}
                        className="flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
                        {error}
                    </div>
                )}

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                    {stats.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition"
                            >
                                <div className="flex justify-between items-start">

                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                                        <Icon size={24} />
                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        className="text-gray-400"
                                    />

                                </div>

                                <p className="text-gray-500 text-sm mt-5">
                                    {item.title}
                                </p>

                                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                                    {item.value}
                                </h2>

                                <p className="text-xs text-gray-400 mt-2">
                                    {item.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

                {/* Order Statistics */}
                <div className="bg-white rounded-2xl border shadow-sm p-6 mb-8">

                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                        Order Overview
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                        <div className="flex items-center gap-4 p-5 bg-yellow-50 rounded-xl">
                            <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-600">
                                <Clock size={24} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Pending Orders
                                </p>
                                <h3 className="text-2xl font-bold">
                                    {pendingOrders}
                                </h3>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 bg-blue-50 rounded-xl">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                                <Truck size={24} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Shipped Orders
                                </p>
                                <h3 className="text-2xl font-bold">
                                    {shippedOrders}
                                </h3>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-5 bg-green-50 rounded-xl">
                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                                <CheckCircle size={24} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Delivered Orders
                                </p>
                                <h3 className="text-2xl font-bold">
                                    {deliveredOrders}
                                </h3>
                            </div>
                        </div>

                    </div>

                </div>

                {/* Recent Orders + Low Stock */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                    {/* Recent Orders */}
                    <div className="xl:col-span-2 bg-white rounded-2xl border shadow-sm overflow-hidden">

                        <div className="p-6 flex items-center justify-between border-b">

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Recent Orders
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Latest customer purchases
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/admin/orders")}
                                className="text-indigo-600 font-semibold text-sm hover:text-indigo-800"
                            >
                                View All
                            </button>

                        </div>

                        {orders.length === 0 ? (
                            <div className="p-10 text-center text-gray-500">
                                No orders available.
                            </div>
                        ) : (

                            <div className="overflow-x-auto">

                                <table className="w-full text-left">

                                    <thead className="bg-gray-50 text-gray-500 text-sm">
                                        <tr>
                                            <th className="p-4">Order ID</th>
                                            <th className="p-4">Customer</th>
                                            <th className="p-4">Amount</th>
                                            <th className="p-4">Status</th>
                                            <th className="p-4">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y">

                                        {[...orders].reverse().slice(0, 5).map(order => (
                                            <tr
                                                key={order._id}
                                                className="hover:bg-gray-50"
                                            >

                                                <td className="p-4 font-medium text-gray-800">
                                                    #{order._id.slice(-7)}
                                                </td>

                                                <td className="p-4 text-sm text-gray-600">
                                                    {order.address?.fullname || order.user?.name || "Customer"}
                                                </td>

                                                <td className="p-4 font-semibold text-gray-800">
                                                    ₹{order.totalAmounts}
                                                </td>

                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td className="p-4">
                                                    <button
                                                        onClick={() => navigate(`/admin/orders/${order._id}`)}
                                                        className="text-indigo-600 hover:text-indigo-800"
                                                    >
                                                        <Eye size={19} />
                                                    </button>
                                                </td>

                                            </tr>
                                        ))}

                                    </tbody>

                                </table>

                            </div>
                        )}

                    </div>

                    {/* Low Stock Products */}
                    <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

                        <div className="p-6 border-b">
                            <div className="flex items-center gap-2">
                                <AlertTriangle className="text-orange-500" size={21} />

                                <h2 className="text-lg font-bold text-gray-900">
                                    Low Stock Alert
                                </h2>
                            </div>

                            <p className="text-sm text-gray-500 mt-2">
                                Products with 5 or fewer units
                            </p>
                        </div>

                        <div className="p-5 space-y-4">

                            {lowStockProducts.length === 0 ? (
                                <p className="text-center text-gray-500 py-5">
                                    All products are sufficiently stocked.
                                </p>
                            ) : (
                                lowStockProducts.slice(0, 5).map(product => (
                                    <div
                                        key={product._id}
                                        className="flex items-center justify-between gap-3"
                                    >

                                        <div className="min-w-0">
                                            <p className="font-semibold text-gray-800 text-sm truncate">
                                                {product.name}
                                            </p>

                                            <p className="text-xs text-gray-500 mt-1">
                                                Stock remaining
                                            </p>
                                        </div>

                                        <span className="shrink-0 bg-red-50 text-red-600 px-3 py-1 rounded-full text-sm font-bold">
                                            {product.stock}
                                        </span>

                                    </div>
                                ))
                            )}

                            <button
                                onClick={() => navigate("/admin/inventory")}
                                className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-indigo-50 text-indigo-600 font-semibold py-3 rounded-xl transition mt-3"
                            >
                                Manage Inventory
                                <ArrowUpRight size={17} />
                            </button>

                        </div>

                    </div>

                </div>

                {/* Quick Actions */}
                <div className="mt-8 bg-white rounded-2xl border shadow-sm p-6">

                    <h2 className="text-xl font-bold text-gray-900 mb-5">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                        <button
                            onClick={() => navigate("/admin/products/add")}
                            className="flex items-center justify-center gap-3 p-4 border rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition"
                        >
                            <Plus className="text-indigo-600" size={21} />
                            <span className="font-semibold text-gray-700">
                                Add Product
                            </span>
                        </button>

                        <button
                            onClick={() => navigate("/admin/orders")}
                            className="flex items-center justify-center gap-3 p-4 border rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition"
                        >
                            <ShoppingCart className="text-indigo-600" size={21} />
                            <span className="font-semibold text-gray-700">
                                Manage Orders
                            </span>
                        </button>

                        <button
                            onClick={() => navigate("/admin/users")}
                            className="flex items-center justify-center gap-3 p-4 border rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition"
                        >
                            <Users className="text-indigo-600" size={21} />
                            <span className="font-semibold text-gray-700">
                                View Customers
                            </span>
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;
