
import { useEffect, useMemo, useState } from "react";
import {
    Users,
    Search,
    RefreshCw,
    ShieldCheck,
    UserRound,
    UserCheck,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Mail,
} from "lucide-react";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const usersPerPage = 8;

    // Fetch All Users
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const userInfo = JSON.parse(
                localStorage.getItem("userInfo")
            );

            const token = userInfo?.token;
        
            const res = await fetch("/api/auth/user", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await res.json();

            setUsers(data.users || data);
        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Statistics
    const totalUsers = users.length;

    const totalAdmins = users.filter(
        (user) => user.role === "admin"
    ).length;

    const totalCustomers = users.filter(
        (user) => user.role === "customer"
    ).length;

    // Search and Filter
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const matchesSearch =
                user.name?.toLowerCase().includes(search.toLowerCase()) ||
                user.email?.toLowerCase().includes(search.toLowerCase());

            const matchesRole =
                roleFilter === "all" || user.role === roleFilter;

            return matchesSearch && matchesRole;
        });
    }, [users, search, roleFilter]);

    // Pagination
    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    const startIndex = (currentPage - 1) * usersPerPage;

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + usersPerPage
    );

    // Reset pagination when filtering
    useEffect(() => {
        setCurrentPage(1);
    }, [search, roleFilter]);

    // Format Date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                        Users Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage and monitor your ShopNext customers and administrators.
                    </p>
                </div>

                <button
                    onClick={fetchUsers}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
                >
                    <RefreshCw
                        size={17}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh Users
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {/* Total Users */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total Users
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {totalUsers}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                            <Users size={25} />
                        </div>
                    </div>
                </div>

                {/* Customers */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total Customers
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {totalCustomers}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                            <UserCheck size={25} />
                        </div>
                    </div>
                </div>

                {/* Admins */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total Admins
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {totalAdmins}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                            <ShieldCheck size={25} />
                        </div>
                    </div>
                </div>

            </div>

            {/* Users Table Section */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Search and Filter */}
                <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">

                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            All Users
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {filteredUsers.length} users found
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        {/* Search */}
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search users..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-64"
                            />
                        </div>

                        {/* Role Filter */}
                        <select
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500"
                        >
                            <option value="all">All Roles</option>
                            <option value="customer">Customers</option>
                            <option value="admin">Admins</option>
                        </select>

                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full whitespace-nowrap text-left">

                        <thead className="bg-slate-50">
                            <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">

                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Email Address</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Joined Date</th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="py-16 text-center">
                                        <Loader2
                                            className="mx-auto animate-spin text-indigo-600"
                                            size={32}
                                        />

                                        <p className="mt-3 text-sm text-slate-500">
                                            Loading users...
                                        </p>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="4" className="py-16 text-center">
                                        <p className="font-medium text-red-500">
                                            {error}
                                        </p>

                                        <button
                                            onClick={fetchUsers}
                                            className="mt-3 text-sm font-semibold text-indigo-600 hover:underline"
                                        >
                                            Try Again
                                        </button>
                                    </td>
                                </tr>
                            ) : currentUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="py-16 text-center">
                                        <Users
                                            size={35}
                                            className="mx-auto text-slate-300"
                                        />

                                        <p className="mt-3 font-medium text-slate-600">
                                            No users found
                                        </p>

                                        <p className="mt-1 text-sm text-slate-400">
                                            Try changing your search or filter.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                currentUsers.map((user) => (
                                    <tr
                                        key={user._id}
                                        className="transition hover:bg-slate-50"
                                    >

                                        {/* User Name */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold uppercase text-indigo-600">
                                                    {user.name?.charAt(0) || "U"}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-slate-800">
                                                        {user.name}
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        ID: {user._id?.slice(-8)}
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        {/* Email */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Mail
                                                    size={15}
                                                    className="text-slate-400"
                                                />
                                                {user.email}
                                            </div>
                                        </td>

                                        {/* Role */}
                                        <td className="px-6 py-4">
                                            {user.role === "admin" ? (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-700">
                                                    <ShieldCheck size={14} />
                                                    Admin
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                                    <UserRound size={14} />
                                                    Customer
                                                </span>
                                            )}
                                        </td>

                                        {/* Joined Date */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <CalendarDays
                                                    size={15}
                                                    className="text-slate-400"
                                                />

                                                {formatDate(user.createdAt)}
                                            </div>
                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {!loading && !error && filteredUsers.length > 0 && (
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row">

                        <p className="text-sm text-slate-500">
                            Showing{" "}
                            <span className="font-semibold text-slate-800">
                                {startIndex + 1} - {Math.min(
                                    startIndex + usersPerPage,
                                    filteredUsers.length
                                )}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-slate-800">
                                {filteredUsers.length}
                            </span>{" "}
                            users
                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((prev) => prev - 1)}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <span className="px-3 text-sm font-semibold text-slate-700">
                                {currentPage} / {totalPages}
                            </span>

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((prev) => prev + 1)}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={18} />
                            </button>

                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default AdminUsers;
