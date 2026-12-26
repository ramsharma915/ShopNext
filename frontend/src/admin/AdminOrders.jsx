
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
    ShoppingBag,
    Clock,
    Truck,
    CheckCircle,
    Search,
    RefreshCw,
    Package,
    IndianRupee,
    Loader2,
    ArrowUpRight,
    ClipboardList
} from "lucide-react";

const AdminOrders = () => {
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");

    // Get JWT Token
    const getToken = () => {
        const userInfo = JSON.parse(
            localStorage.getItem("userInfo") || "{}"
        );

        return userInfo.token;
    };

    // Fetch Orders
    const fetchOrders = async () => {
        try {
            setLoading(true);

            const response = await fetch("/api/orders", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch orders.");
            }

            setOrders(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error("FETCH ORDERS ERROR:", error);
            toast.error(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Search and Filter
    const filteredOrders = orders.filter((order) => {
        const customerName = order.user?.name || "";
        const customerEmail = order.user?.email || "";

        const searchValue = search.toLowerCase();

        const matchesSearch =
            (order._id || "").toLowerCase().includes(searchValue) ||
            customerName.toLowerCase().includes(searchValue) ||
            customerEmail.toLowerCase().includes(searchValue);

        const matchesStatus =
            filterStatus === "All" ||
            order.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Format Date
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Status Styling
    const getStatusStyle = (status) => {
        switch (status) {
            case "pending":
                return "bg-amber-50 text-amber-700 border-amber-200";

            case "shipped":
                return "bg-blue-50 text-blue-700 border-blue-200";

            case "delivered":
                return "bg-emerald-50 text-emerald-700 border-emerald-200";

            default:
                return "bg-gray-50 text-gray-600 border-gray-200";
        }
    };

    // Statistics
    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === "pending"
    ).length;

    const shippedOrders = orders.filter(
        (order) => order.status === "shipped"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "delivered"
    ).length;

    const statistics = [
        {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag,
            style: "bg-purple-50 text-purple-600"
        },
        {
            title: "Pending Orders",
            value: pendingOrders,
            icon: Clock,
            style: "bg-amber-50 text-amber-600"
        },
        {
            title: "Shipped Orders",
            value: shippedOrders,
            icon: Truck,
            style: "bg-blue-50 text-blue-600"
        },
        {
            title: "Delivered Orders",
            value: deliveredOrders,
            icon: CheckCircle,
            style: "bg-emerald-50 text-emerald-600"
        }
    ];

    // Loading Screen
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2
                        size={42}
                        className="animate-spin text-blue-600 mx-auto"
                    />

                    <p className="text-gray-500 mt-4 font-medium">
                        Loading orders...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                    <div>
                        <div className="flex items-center gap-2 text-sm text-blue-600 font-semibold mb-2">
                            <ClipboardList size={17} />
                            ADMIN / ORDERS
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                            Orders Management
                        </h1>

                        <p className="text-gray-500 text-sm mt-2">
                            Track, manage and monitor all customer orders.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="flex items-center justify-center gap-2 bg-white border border-gray-200 px-5 py-3 rounded-xl text-gray-700 font-semibold hover:bg-gray-100 hover:border-gray-300 transition"
                    >
                        <RefreshCw size={18} />
                        Refresh Orders
                    </button>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
                            >
                                <div className="flex items-center justify-between">

                                    <div>
                                        <p className="text-gray-500 text-sm font-medium">
                                            {item.title}
                                        </p>

                                        <h2 className="text-3xl font-bold text-gray-900 mt-3">
                                            {item.value}
                                        </h2>
                                    </div>

                                    <div className={`p-4 rounded-xl ${item.style}`}>
                                        <Icon size={25} />
                                    </div>

                                </div>
                            </div>
                        );
                    })}

                </div>

                {/* Orders Section */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

                    {/* Table Header */}
                    <div className="p-5 sm:p-6 border-b border-gray-100">

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    All Orders
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    Manage all your customer orders from here.
                                </p>
                            </div>

                            <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
                                {filteredOrders.length} Orders
                            </span>

                        </div>

                        {/* Search and Filter */}
                        <div className="flex flex-col md:flex-row gap-3 mt-6">

                            <div className="relative flex-1">

                                <Search
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search order ID, customer or email..."
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 transition"
                                />

                            </div>

                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="All">All Orders</option>
                                <option value="pending">Pending</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                            </select>

                        </div>

                    </div>

                    {/* Orders Table */}
                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">

                                <tr>
                                    <th className="px-6 py-4 font-semibold">
                                        Order ID
                                    </th>

                                    <th className="px-6 py-4 font-semibold">
                                        Customer
                                    </th>

                                    <th className="px-6 py-4 font-semibold">
                                        Order Date
                                    </th>

                                    <th className="px-6 py-4 font-semibold">
                                        Total Amount
                                    </th>

                                    <th className="px-6 py-4 font-semibold">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 font-semibold text-right">
                                        Details
                                    </th>
                                </tr>

                            </thead>

                            <tbody className="divide-y divide-gray-100">

                                {filteredOrders.length > 0 ? (

                                    filteredOrders.map((order) => (

                                        <tr
                                            key={order._id}
                                            onClick={() =>
                                                navigate(`/admin/orders/${order._id}/status`)
                                            }
                                            className="hover:bg-blue-50/50 transition cursor-pointer group"
                                        >

                                            {/* Order ID */}
                                            <td className="px-6 py-5 whitespace-nowrap">

                                                <span className="font-bold text-gray-800 text-sm">
                                                    #{order._id.slice(-8).toUpperCase()}
                                                </span>

                                            </td>

                                            {/* Customer */}
                                            <td className="px-6 py-5">

                                                <p className="font-semibold text-gray-800 text-sm">
                                                    {order.user?.name || "Unknown"}
                                                </p>

                                                <p className="text-xs text-gray-400 mt-1">
                                                    {order.user?.email || "No email"}
                                                </p>

                                            </td>

                                            {/* Date */}
                                            <td className="px-6 py-5 whitespace-nowrap">

                                                <span className="text-sm text-gray-600">
                                                    {order.createdAt
                                                        ? formatDate(order.createdAt)
                                                        : "N/A"}
                                                </span>

                                            </td>

                                            {/* Amount */}
                                            <td className="px-6 py-5 whitespace-nowrap">

                                                <span className="flex items-center font-bold text-gray-800 text-sm">
                                                    <IndianRupee size={14} />
                                                    {order.totalAmounts}
                                                </span>

                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-5 whitespace-nowrap">

                                                <span className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}>
                                                    {order.status}
                                                </span>

                                            </td>

                                            {/* Details */}
                                            <td className="px-6 py-5 text-right">

                                                <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 group-hover:text-blue-800">
                                                    View Details
                                                    <ArrowUpRight
                                                        size={17}
                                                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                                                    />
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="6" className="py-20 text-center">

                                            <Package
                                                size={48}
                                                className="mx-auto text-gray-300 mb-4"
                                            />

                                            <h3 className="font-bold text-gray-700">
                                                No Orders Found
                                            </h3>

                                            <p className="text-gray-400 text-sm mt-2">
                                                Try changing your search or filter.
                                            </p>

                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AdminOrders;
