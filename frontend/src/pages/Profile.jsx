
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Package,
    LogOut,
    ShieldCheck,
    ShoppingBag,
    ChevronRight
} from "lucide-react";

function Profile() {
    const { user, logout } = useContext(AuthContext);

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <p className="text-gray-600">Please login to view your profile.</p>
            </div>
        );
    }

    const accountDetails = [
        {
            label: "Full Name",
            value: user.name || "Not provided",
            icon: User,
        },
        {
            label: "Email Address",
            value: user.email || "Not provided",
            icon: Mail,
        },
        {
            label: "Phone Number",
            value: user.phone || "Not provided",
            icon: Phone,
        },
        {
            label: "Address",
            value: user.address || "Not provided",
            icon: MapPin,
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                {/* Page Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Account
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Welcome back, {user.name}!
                    </p>
                </div>

                {/* Profile Header */}
                <div className="bg-white rounded-2xl shadow-sm border overflow-hidden mb-8">

                    <div className="h-32 bg-gradient-to-r from-indigo-600 to-blue-500"></div>

                    <div className="px-6 pb-6">

                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12">

                            <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-md">
                                <div className="w-full h-full rounded-xl bg-indigo-100 flex items-center justify-center">
                                    <User size={45} className="text-indigo-600" />
                                </div>
                            </div>

                            <span className="flex items-center gap-2 text-sm font-semibold text-green-700 bg-green-50 px-4 py-2 rounded-full w-fit">
                                <ShieldCheck size={17} />
                                Active Account
                            </span>

                        </div>

                        <div className="mt-4">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {user.name}
                            </h2>

                            <p className="text-gray-500 mt-1">
                                {user.email}
                            </p>
                        </div>

                    </div>
                </div>

                {/* Account Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border p-6">

                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-gray-900">
                                Personal Information
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Your registered account details
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            {accountDetails.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={index}
                                        className="p-4 rounded-xl border bg-gray-50"
                                    >
                                        <div className="flex items-center gap-3 mb-3">

                                            <div className="w-9 h-9 rounded-lg bg-indigo-100 flex items-center justify-center">
                                                <Icon size={18} className="text-indigo-600" />
                                            </div>

                                            <p className="text-sm font-medium text-gray-500">
                                                {item.label}
                                            </p>

                                        </div>

                                        <p className="text-gray-900 font-semibold break-words">
                                            {item.value}
                                        </p>
                                    </div>
                                );
                            })}

                        </div>

                    </div>

                    {/* Account Actions */}
                    <div className="space-y-5">

                        <div className="bg-white rounded-2xl shadow-sm border p-6">

                            <h2 className="text-lg font-bold text-gray-900 mb-5">
                                Quick Links
                            </h2>

                            <button
                                onClick={() => window.location.href = "/my-orders"}
                                className="w-full flex items-center justify-between p-4 rounded-xl border hover:border-indigo-300 hover:bg-indigo-50 transition group"
                            >
                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                                        <Package size={20} className="text-indigo-600" />
                                    </div>

                                    <div className="text-left">
                                        <p className="font-semibold text-gray-800">
                                            My Orders
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            View your purchases
                                        </p>
                                    </div>

                                </div>

                                <ChevronRight size={20} className="text-gray-400 group-hover:text-indigo-600" />
                            </button>

                            <button
                                onClick={() => window.location.href = "/"}
                                className="w-full flex items-center justify-between p-4 rounded-xl border hover:border-indigo-300 hover:bg-indigo-50 transition group mt-3"
                            >
                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                        <ShoppingBag size={20} className="text-blue-600" />
                                    </div>

                                    <div className="text-left">
                                        <p className="font-semibold text-gray-800">
                                            Continue Shopping
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Explore products
                                        </p>
                                    </div>

                                </div>

                                <ChevronRight size={20} className="text-gray-400 group-hover:text-indigo-600" />
                            </button>

                        </div>

                        {/* Logout */}
                        <div className="bg-white rounded-2xl shadow-sm border p-6">

                            <h2 className="font-bold text-gray-900 mb-2">
                                Account Settings
                            </h2>

                            <p className="text-sm text-gray-500 mb-5">
                                Want to leave your account?
                            </p>

                            <button
                                onClick={logout}
                                className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold py-3 rounded-xl transition"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;
