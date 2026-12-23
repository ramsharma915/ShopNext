import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Package, CalendarDays, ChevronDown, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function MyOrders() {
    const { user } = useContext(AuthContext);

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch("/api/order/my-orders", {
                    method: "GET",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch orders");
                }

                const data = await response.json();
                setOrders(data);

            } catch (error) {
                console.error("Orders Error:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        } else {
            setLoading(false);
        }

    }, [user]);

    const getStatusStyle = (status) => {
        switch (status) {
            case "delivered":
                return "bg-green-100 text-green-700";

            case "shipped":
                return "bg-blue-100 text-blue-700";

            case "pending":
                return "bg-yellow-100 text-yellow-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    if (!user) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center px-4">
                <Package size={55} className="text-gray-300 mb-4" />

                <h2 className="text-2xl font-bold text-gray-800">
                    Please Login First
                </h2>

                <p className="text-gray-500 mt-2">
                    Login to view your order history.
                </p>

                <Link
                    to="/login"
                    className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
                >
                    Login Now
                </Link>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 text-lg">Loading your orders...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">

            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-5"
                    >
                        <ArrowLeft size={18} />
                        Continue Shopping
                    </Link>

                    <h1 className="text-3xl font-bold text-gray-900">
                        My Orders
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Track and manage your recent purchases.
                    </p>
                </div>

                {/* Order Count */}
                <div className="bg-white border rounded-xl p-5 mb-6 flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                        <ShoppingBag className="text-indigo-600" />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Total Orders</p>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {orders.length}
                        </h2>
                    </div>
                </div>

                {/* Empty Orders */}
                {orders.length === 0 ? (
                    <div className="bg-white border rounded-2xl p-12 text-center">

                        <Package size={65} className="mx-auto text-gray-300 mb-5" />

                        <h2 className="text-xl font-bold text-gray-800">
                            No Orders Yet!
                        </h2>

                        <p className="text-gray-500 mt-2">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/shop"
                            className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
                        >
                            Start Shopping
                        </Link>

                    </div>
                ) : (

                    <div className="space-y-5">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white border rounded-2xl overflow-hidden shadow-sm"
                            >

                                {/* Order Header */}
                                <div className="p-5 md:p-6 border-b">

                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">
                                                    Order ID
                                                </p>
                                                <p className="font-semibold text-sm mt-1">
                                                    #{order._id.slice(-8)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">
                                                    Order Date
                                                </p>
                                                <p className="font-semibold text-sm mt-1 flex items-center gap-2">
                                                    <CalendarDays size={15} />
                                                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">
                                                    Total Amount
                                                </p>
                                                <p className="font-bold text-indigo-600 mt-1">
                                                    ₹{order.totalAmounts}
                                                </p>
                                            </div>

                                        </div>

                                        <span className={`px-4 py-2 rounded-full text-xs font-bold uppercase w-fit ${getStatusStyle(order.status)}`}>
                                            {order.status}
                                        </span>

                                    </div>

                                </div>

                                {/* Product Preview */}
                                <div className="p-5 md:p-6">

                                    <div className="space-y-4">

                                        {order.items
                                            .slice(0, expandedOrder === order._id ? undefined : 2)
                                            .map((item, index) => (

                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between gap-4"
                                                >

                                                    <div className="flex items-center gap-4">

                                                        <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                                                            <Package size={28} className="text-gray-400" />
                                                        </div>

                                                        <div>
                                                            <h3 className="font-semibold text-gray-800">
                                                                {item.name || item.productId?.name || "Product"}
                                                            </h3>

                                                            <p className="text-sm text-gray-500 mt-1">
                                                                Quantity: {item.quantity}
                                                            </p>
                                                        </div>

                                                    </div>

                                                    <p className="font-semibold text-gray-800 whitespace-nowrap">
                                                        ₹{item.price * item.quantity}
                                                    </p>

                                                </div>

                                            ))}

                                    </div>

                                    {/* View Details */}
                                    {order.items.length > 2 && (
                                        <button
                                            onClick={() =>
                                                setExpandedOrder(
                                                    expandedOrder === order._id
                                                        ? null
                                                        : order._id
                                                )
                                            }
                                            className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mt-5 hover:text-indigo-800"
                                        >
                                            {expandedOrder === order._id
                                                ? "Show Less"
                                                : `View ${order.items.length - 2} More Products`}

                                            <ChevronDown
                                                size={17}
                                                className={`transition-transform ${expandedOrder === order._id ? "rotate-180" : ""}`}
                                            />
                                        </button>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default MyOrders;
