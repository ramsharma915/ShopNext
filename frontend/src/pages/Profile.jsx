import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { User, Mail, Phone, MapPin, Package, LogOut, Edit, Save, X } from "lucide-react";

function Profile() {
    const { user, logout } = useContext(AuthContext);

    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        address: user?.address || ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = () => {
        // Connect your update profile API here.
        setIsEditing(false);
    };

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Please login to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">

            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        My Profile
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Manage your personal information and account settings.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Sidebar */}
                    <div className="bg-white rounded-2xl shadow-sm border p-6 h-fit">

                        <div className="flex flex-col items-center text-center">

                            <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                                <User size={42} className="text-indigo-600" />
                            </div>

                            <h2 className="text-xl font-bold text-gray-900">
                                {user.name}
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                {user.email}
                            </p>

                            <span className="mt-4 px-4 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                                Active Member
                            </span>

                        </div>

                        <hr className="my-6" />

                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                        >
                            <Edit size={18} />
                            Edit Profile
                        </button>

                        <button
                            onClick={() => window.location.href = "/my-orders"}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700"
                        >
                            <Package size={18} />
                            My Orders
                        </button>

                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>

                    </div>

                    {/* Profile Details */}
                    <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border p-6 md:p-8">

                        <div className="flex items-center justify-between mb-8">

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Personal Information
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    Your account details
                                </p>
                            </div>

                            {!isEditing && (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2 text-sm font-semibold"
                                >
                                    <Edit size={16} />
                                    Edit
                                </button>
                            )}

                        </div>

                        <div className="space-y-6">

                            {/* Name */}
                            <div>
                                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                                    Full Name
                                </label>

                                <div className="flex items-center gap-3 border rounded-xl px-4 py-3">
                                    <User size={18} className="text-gray-400" />

                                    <input
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        className="w-full outline-none bg-transparent disabled:text-gray-500"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                                    Email Address
                                </label>

                                <div className="flex items-center gap-3 border rounded-xl px-4 py-3">
                                    <Mail size={18} className="text-gray-400" />

                                    <input
                                        name="email"
                                        value={formData.email}
                                        disabled
                                        className="w-full outline-none bg-transparent text-gray-500"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                                    Phone Number
                                </label>

                                <div className="flex items-center gap-3 border rounded-xl px-4 py-3">
                                    <Phone size={18} className="text-gray-400" />

                                    <input
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        placeholder="Enter phone number"
                                        className="w-full outline-none bg-transparent disabled:text-gray-500"
                                    />
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                                    Address
                                </label>

                                <div className="flex items-center gap-3 border rounded-xl px-4 py-3">
                                    <MapPin size={18} className="text-gray-400" />

                                    <input
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        disabled={!isEditing}
                                        placeholder="Enter your address"
                                        className="w-full outline-none bg-transparent disabled:text-gray-500"
                                    />
                                </div>
                            </div>

                        </div>

                        {/* Action Buttons */}
                        {isEditing && (
                            <div className="flex justify-end gap-3 mt-8">

                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg border text-gray-600 hover:bg-gray-50"
                                >
                                    <X size={17} />
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSave}
                                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                                >
                                    <Save size={17} />
                                    Save Changes
                                </button>

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;
