
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import {
    ArrowLeft,
    Package,
    User,
    MapPin,
    CreditCard,
    CalendarDays,
    Truck,
    Clock,
    CheckCircle,
    Loader2,
    ShoppingBag,
    Mail,
    IndianRupee,
    ChevronDown
} from "lucide-react";

const OrderUpdateStatus = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState("");

    const statuses = ["pending", "shipped", "delivered"];

    // Get JWT Token
    const getToken = () => {
        const userInfo = JSON.parse(
            localStorage.getItem("userInfo") || "{}"
        );

        return userInfo.token;
    };

    // Fetch Order Details
    const fetchOrder = async () => {
        try {
            setLoading(true);

            const response = await fetch("/api/orders", {
                headers: {
                    Authorization: `Bearer ${getToken()}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to fetch orders.");
            }

            const foundOrder = data.find(
                (item) => item._id === id
            );

            if (!foundOrder) {
                throw new Error("Order not found.");
            }

            setOrder(foundOrder);
            setSelectedStatus(foundOrder.status);

        } catch (error) {
            console.error("FETCH ORDER ERROR:", error);
            toast.error(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
    }, [id]);

    // Update Order Status
    const handleUpdateStatus = async () => {
        if (!order || !selectedStatus) return;

        if (selectedStatus === order.status) {
            toast.info("Please select a new status.");
            return;
        }

        try {
            setUpdating(true);

            const response = await fetch(
                `/api/orders/${id}/status`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${getToken()}`
                    },
                    body: JSON.stringify({
                        status: selectedStatus
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Status update failed."
                );
            }

            setOrder((prev) => ({
                ...prev,
                status: selectedStatus
            }));

            toast.success("Order status updated successfully!");

        } catch (error) {
            console.error("UPDATE STATUS ERROR:", error);
            toast.error(error.message);
            setSelectedStatus(order.status);

        } finally {
            setUpdating(false);
        }
    };

    // Date Format
    const formatDate = (date) => {
        if (!date) return "N/A";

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
                return "bg-green-50 text-green-700 border-green-200";

            default:
                return "bg-gray-50 text-gray-600 border-gray-200";
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2
                        size={40}
                        className="animate-spin text-blue-600 mx-auto"
                    />
                    <p className="text-gray-500 mt-4">
                        Loading order details...
                    </p>
                </div>
            </div>
        );
    }

    // Order Not Found
    if (!order) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-5">
                <div className="bg-white rounded-2xl border p-10 text-center max-w-md w-full">
                    <Package
                        size={45}
                        className="mx-auto text-gray-300 mb-4"
                    />

                    <h2 className="text-xl font-bold text-gray-800">
                        Order Not Found
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Unable to find this order.
                    </p>

                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="mt-6 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700"
                    >
                        Back to Orders
                    </button>
                </div>
            </div>
        );
    }

    const totalProducts = order.items?.reduce(
        (total, item) => total + Number(item.quantity),
        0
    ) || 0;

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-8">

                    <button
                        onClick={() => navigate("/admin/orders")}
                        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-semibold text-sm mb-6"
                    >
                        <ArrowLeft size={18} />
                        Back to Orders
                    </button>

                    <p className="text-blue-600 text-sm font-semibold mb-2">
                        ADMIN / ORDERS / UPDATE STATUS
                    </p>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Update Order Status
                    </h1>

                    <p className="text-gray-500 text-sm mt-2">
                        View order information and manage its delivery status.
                    </p>

                </div>

                {/* Order Overview */}
                <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm mb-6">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Order ID
                            </p>

                            <h2 className="text-xl font-bold text-gray-900 break-all">
                                #{order._id}
                            </h2>

                            <p className="flex items-center gap-2 text-sm text-gray-500 mt-3">
                                <CalendarDays size={16} />
                                {formatDate(order.createdAt)}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500 mb-2">
                                Current Status
                            </p>

                            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold capitalize ${getStatusStyle(order.status)}`}>
                                {order.status === "pending" && <Clock size={17} />}
                                {order.status === "shipped" && <Truck size={17} />}
                                {order.status === "delivered" && <CheckCircle size={17} />}
                                {order.status}
                            </span>
                        </div>

                    </div>

                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Content */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Customer Details */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <User size={21} />
                                </div>

                                <h2 className="font-bold text-gray-900">
                                    Customer Information
                                </h2>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <p className="text-xs text-gray-400 mb-2">
                                        Customer Name
                                    </p>

                                    <p className="font-semibold text-gray-800">
                                        {order.user?.name || "Unknown"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400 mb-2">
                                        Email Address
                                    </p>

                                    <p className="flex items-center gap-2 text-sm font-semibold text-gray-800 break-all">
                                        <Mail size={15} className="text-gray-400 shrink-0" />
                                        {order.user?.email || "N/A"}
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* Products */}
                        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">

                            <div className="p-5 sm:p-6 border-b border-gray-100 flex items-center gap-3">
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                                    <ShoppingBag size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Ordered Products
                                    </h2>

                                    <p className="text-xs text-gray-400 mt-1">
                                        {order.items?.length || 0} Different Products
                                    </p>
                                </div>
                            </div>

                            <div className="divide-y divide-gray-100">

                                {order.items?.map((item, index) => (
                                    <div
                                        key={item._id || index}
                                        className="flex items-center justify-between gap-4 p-5"
                                    >

                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                                                <Package size={23} />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold text-gray-800 text-sm">
                                                    {item.name || item.productId?.name || "Product"}
                                                </h3>

                                                <p className="text-xs text-gray-400 mt-2">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-bold text-gray-900 text-sm">
                                                ₹{Number(item.price) * Number(item.quantity)}
                                            </p>

                                            <p className="text-xs text-gray-400 mt-1">
                                                ₹{item.price} / item
                                            </p>
                                        </div>

                                    </div>
                                ))}

                            </div>

                        </div>

                        {/* Delivery Address */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-5">
                                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                                    <MapPin size={21} />
                                </div>

                                <h2 className="font-bold text-gray-900">
                                    Delivery Address
                                </h2>
                            </div>

                            <div className="bg-gray-50 rounded-xl p-5">

                                <h3 className="font-bold text-gray-800">
                                    {order.address?.fullname || "N/A"}
                                </h3>

                                <p className="text-sm text-gray-600 mt-2">
                                    {order.address?.street || "N/A"}
                                </p>

                                <p className="text-sm text-gray-600 mt-1">
                                    {order.address?.city || "N/A"}
                                </p>

                                <p className="text-sm text-gray-600 mt-1">
                                    PIN Code: {order.address?.postalCode || "N/A"}
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Right Content */}
                    <div className="space-y-6">

                        {/* Status Update Card */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                    <Truck size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Update Status
                                    </h2>

                                    <p className="text-xs text-gray-400 mt-1">
                                        Change delivery status
                                    </p>
                                </div>
                            </div>

                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                Select Status
                            </label>

                            <div className="relative">

                                <select
                                    value={selectedStatus}
                                    onChange={(e) => setSelectedStatus(e.target.value)}
                                    disabled={updating}
                                    className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 pr-10 outline-none focus:border-blue-500 capitalize"
                                >
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    size={18}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                />

                            </div>

                            <button
                                onClick={handleUpdateStatus}
                                disabled={
                                    updating ||
                                    selectedStatus === order.status
                                }
                                className="w-full mt-5 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
                            >
                                {updating ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={19} />
                                        Update Order
                                    </>
                                )}
                            </button>

                            <p className="text-xs text-gray-400 text-center mt-4">
                                Your changes will be saved in the database.
                            </p>

                        </div>

                        {/* Payment Summary */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm">

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                                    <CreditCard size={21} />
                                </div>

                                <h2 className="font-bold text-gray-900">
                                    Payment Summary
                                </h2>
                            </div>

                            <div className="flex justify-between items-center mb-5">
                                <span className="text-sm text-gray-500">
                                    Payment Method
                                </span>

                                <span className="text-sm font-semibold text-gray-800">
                                    {order.paymentId === "COD"
                                        ? "Cash on Delivery"
                                        : order.paymentId || "N/A"}
                                </span>
                            </div>

                            <div className="flex justify-between items-center mb-5">
                                <span className="text-sm text-gray-500">
                                    Total Items
                                </span>

                                <span className="font-semibold text-gray-800">
                                    {totalProducts}
                                </span>
                            </div>

                            <div className="border-t border-gray-100 pt-5 flex justify-between items-center">
                                <span className="font-bold text-gray-800">
                                    Total Amount
                                </span>

                                <span className="flex items-center text-xl font-bold text-blue-600">
                                    <IndianRupee size={19} />
                                    {order.totalAmounts}
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default OrderUpdateStatus;
