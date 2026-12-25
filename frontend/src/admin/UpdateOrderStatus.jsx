
import { useEffect, useState } from "react";
import {
    Package,
    RefreshCw,
    Truck,
    CheckCircle,
    Clock,
    XCircle
} from "lucide-react";

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");

    const token = JSON.parse(localStorage.getItem("userInfo"))?.token;

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/orders/all", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to fetch orders.");
            }

            const data = await response.json();

            setOrders(data.orders || data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = (id, status) => {
        setOrders(prev =>
            prev.map(order =>
                order._id === id
                    ? { ...order, selectedStatus: status }
                    : order
            )
        );
    };

    const updateStatus = async (id) => {
        try {
            setUpdatingId(id);

            const order = orders.find(item => item._id === id);

            const response = await fetch(`/api/orders/${id}/status`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    status: order.selectedStatus || order.status
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Status update failed.");
            }

            setOrders(prev =>
                prev.map(item =>
                    item._id === id
                        ? {
                            ...item,
                            status: data.orderStatus.status,
                            selectedStatus: data.orderStatus.status
                        }
                        : item
                )
            );

            alert("Order status updated successfully!");

        } catch (error) {
            alert(error.message);
        } finally {
            setUpdatingId(null);
        }
    };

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
                <RefreshCw className="animate-spin text-indigo-600" size={30} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Order Management
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage and track all customer orders.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl transition"
                    >
                        <RefreshCw size={18} />
                        Refresh Orders
                    </button>

                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

                    {[
                        {
                            title: "Total Orders",
                            value: orders.length,
                            icon: Package
                        },
                        {
                            title: "Pending",
                            value: orders.filter(o => o.status === "pending").length,
                            icon: Clock
                        },
                        {
                            title: "Shipped",
                            value: orders.filter(o => o.status === "shipped").length,
                            icon: Truck
                        },
                        {
                            title: "Delivered",
                            value: orders.filter(o => o.status === "delivered").length,
                            icon: CheckCircle
                        }
                    ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div key={index} className="bg-white p-5 rounded-2xl border shadow-sm">
                                <Icon className="text-indigo-600 mb-3" size={23} />

                                <p className="text-sm text-gray-500">
                                    {item.title}
                                </p>

                                <h2 className="text-2xl font-bold mt-1">
                                    {item.value}
                                </h2>
                            </div>
                        );
                    })}

                </div>

                {/* Orders Table */}
                <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">

                    <div className="p-6 border-b">
                        <h2 className="text-xl font-bold text-gray-900">
                            All Orders
                        </h2>
                    </div>

                    {error ? (
                        <div className="p-8 text-center text-red-600">
                            {error}
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="p-12 text-center">
                            <Package size={45} className="mx-auto text-gray-300 mb-4" />

                            <p className="text-gray-500">
                                No orders found.
                            </p>
                        </div>
                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50 text-gray-500 text-sm">
                                    <tr>
                                        <th className="p-4">Order ID</th>
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Amount</th>
                                        <th className="p-4">Payment</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Update Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y">

                                    {orders.map(order => {

                                        const selectedStatus =
                                            order.selectedStatus || order.status;

                                        return (
                                            <tr key={order._id} className="hover:bg-gray-50">

                                                <td className="p-4">
                                                    <span className="font-medium text-gray-800">
                                                        #{order._id.slice(-7)}
                                                    </span>
                                                </td>

                                                <td className="p-4">
                                                    <p className="font-semibold text-gray-800">
                                                        {order.address?.fullname || order.user?.name || "Customer"}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        {order.user?.email || ""}
                                                    </p>
                                                </td>

                                                <td className="p-4 font-semibold">
                                                    ₹{order.totalAmounts}
                                                </td>

                                                <td className="p-4 text-sm">
                                                    {order.paymentId === "COD" ? "Cash on Delivery" : order.paymentId}
                                                </td>

                                                <td className="p-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}>
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td className="p-4">

                                                    <div className="flex items-center gap-2">

                                                        <select
                                                            value={selectedStatus}
                                                            onChange={(e) =>
                                                                handleStatusChange(
                                                                    order._id,
                                                                    e.target.value
                                                                )
                                                            }
                                                            className="border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                                        >
                                                            <option value="pending">Pending</option>
                                                            <option value="shipped">Shipped</option>
                                                            <option value="delivered">Delivered</option>
                                                            <option value="cancelled">Cancelled</option>
                                                        </select>

                                                        <button
                                                            onClick={() => updateStatus(order._id)}
                                                            disabled={
                                                                updatingId === order._id ||
                                                                selectedStatus === order.status
                                                            }
                                                            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white px-3 py-2 rounded-lg text-sm transition"
                                                        >
                                                            {updatingId === order._id ? "Saving..." : "Save"}
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        );
                                    })}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}

export default AdminOrders;
