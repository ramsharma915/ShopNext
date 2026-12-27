
import { useEffect, useMemo, useState } from "react";
import {
    Users,
    Search,
    RefreshCw,
    ShieldCheck,
    UserRound,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Mail,
    UsersRound,
    Filter,
    ArrowUpRight,
    UserPlus,
} from "lucide-react";

const USERS_PER_PAGE = 8;

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    // FETCH USERS
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const userInfo = JSON.parse(
                localStorage.getItem("userInfo") || "null"
            );

            const token = userInfo?.token;

            if (!token) {
                throw new Error("Authentication token not found.");
            }

            const res = await fetch("/api/auth/user", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch users.");
            }

            const data = await res.json();

            setUsers(Array.isArray(data) ? data : data.users || []);
        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // STATISTICS
    const totalUsers = users.length;

    const totalAdmins = users.filter(
        (user) => user.role === "admin"
    ).length;

    // SEARCH AND FILTER
    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const searchValue = search.toLowerCase();

            const matchesSearch =
                user.name?.toLowerCase().includes(searchValue) ||
                user.email?.toLowerCase().includes(searchValue);

            const matchesRole =
                roleFilter === "all" || user.role === roleFilter;

            return matchesSearch && matchesRole;
        });
    }, [users, search, roleFilter]);

    // PAGINATION
    const totalPages = Math.ceil(
        filteredUsers.length / USERS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * USERS_PER_PAGE;

    const currentUsers = filteredUsers.slice(
        startIndex,
        startIndex + USERS_PER_PAGE
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [search, roleFilter]);

    // DATE FORMAT
    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "N/A";

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // STAT CARDS
    const stats = [
        {
            title: "Total Users",
            value: totalUsers,
            description: "Total registered accounts",
            icon: UsersRound,
            iconStyle: "bg-indigo-50 text-indigo-600",
            accent: "from-indigo-500 to-blue-500",
        },
        {
            title: "Administrators",
            value: totalAdmins,
            description: "Users with admin access",
            icon: ShieldCheck,
            iconStyle: "bg-purple-50 text-purple-600",
            accent: "from-purple-500 to-pink-500",
        },
    ];

    return (
        <div className="min-h-screen bg-[#f8f9fc] px-4 py-6 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* PAGE HEADER */}
                <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                            <span className="text-xs font-bold uppercase tracking-[2px] text-indigo-600">
                                ShopNext Administration
                            </span>
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Users Management
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Monitor and manage all registered accounts.
                        </p>
                    </div>

                    <button
                        onClick={fetchUsers}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Data
                    </button>

                </div>

                {/* STATISTICS */}
                <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.title}
                                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-100/40"
                            >
                                <div className="flex items-center justify-between">

                                    <div>
                                        <p className="text-sm font-semibold text-slate-500">
                                            {stat.title}
                                        </p>

                                        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
                                            {stat.value}
                                        </h2>

                                        <p className="mt-2 text-xs text-slate-400">
                                            {stat.description}
                                        </p>
                                    </div>

                                    <div className={`rounded-2xl p-4 ${stat.iconStyle} transition duration-300 group-hover:scale-110`}>
                                        <Icon size={28} />
                                    </div>
                                </div>

                                <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${stat.accent}`} />
                            </div>
                        );
                    })}

                </div>

                {/* USERS TABLE */}
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

                    {/* TABLE HEADER */}
                    <div className="border-b border-slate-100 p-5 sm:p-6">

                        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                            <div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                                        <Users size={20} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">
                                            All Users
                                        </h2>
                                        <p className="mt-0.5 text-xs text-slate-400">
                                            User accounts and access information
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* SEARCH AND FILTER */}
                            <div className="flex flex-col gap-3 sm:flex-row">

                                <div className="relative">
                                    <Search
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Search name or email..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 sm:w-72"
                                    />
                                </div>

                                <div className="relative">
                                    <Filter
                                        size={16}
                                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <select
                                        value={roleFilter}
                                        onChange={(e) => setRoleFilter(e.target.value)}
                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-9 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 sm:w-40"
                                    >
                                        <option value="all">All Roles</option>
                                        <option value="customer">Customers</option>
                                        <option value="admin">Admins</option>
                                    </select>
                                </div>

                            </div>
                        </div>

                        {/* FILTER SUMMARY */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                            <p className="text-sm text-slate-500">
                                Showing{" "}
                                <span className="font-bold text-slate-900">
                                    {filteredUsers.length}
                                </span>{" "}
                                registered accounts
                            </p>

                            {(search || roleFilter !== "all") && (
                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setRoleFilter("all");
                                    }}
                                    className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
                                >
                                    Clear filters
                                </button>
                            )}

                        </div>
                    </div>

                    {/* TABLE */}
                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[750px] text-left">

                            <thead>
                                <tr className="bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    <th className="px-6 py-5">User Information</th>
                                    <th className="px-6 py-5">Email Address</th>
                                    <th className="px-6 py-5">Account Role</th>
                                    <th className="px-6 py-5">Joined Date</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center">
                                            <Loader2
                                                size={35}
                                                className="mx-auto animate-spin text-indigo-600"
                                            />
                                            <p className="mt-4 text-sm font-medium text-slate-500">
                                                Loading users...
                                            </p>
                                        </td>
                                    </tr>

                                ) : error ? (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center">
                                            <p className="font-semibold text-red-500">
                                                {error}
                                            </p>

                                            <button
                                                onClick={fetchUsers}
                                                className="mt-3 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
                                            >
                                                Try Again
                                            </button>
                                        </td>
                                    </tr>

                                ) : currentUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center">
                                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                                <Users size={30} />
                                            </div>

                                            <h3 className="mt-4 font-bold text-slate-700">
                                                No users found
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-400">
                                                Try another name, email or role.
                                            </p>
                                        </td>
                                    </tr>

                                ) : (
                                    currentUsers.map((user) => (
                                        <tr
                                            key={user._id}
                                            className="group transition duration-200 hover:bg-indigo-50/40"
                                        >
                                            {/* USER */}
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3.5">

                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold uppercase text-white shadow-md shadow-indigo-200">
                                                        {user.name?.charAt(0) || "U"}
                                                    </div>

                                                    <div>
                                                        <p className="font-bold text-slate-800 transition group-hover:text-indigo-700">
                                                            {user.name || "Unknown User"}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-400">
                                                            ID: {user._id?.slice(-8)}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            {/* EMAIL */}
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Mail
                                                        size={15}
                                                        className="shrink-0 text-slate-400"
                                                    />
                                                    {user.email}
                                                </div>
                                            </td>

                                            {/* ROLE */}
                                            <td className="px-6 py-5">
                                                {user.role === "admin" ? (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700">
                                                        <ShieldCheck size={14} />
                                                        Administrator
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                                        <UserRound size={14} />
                                                        Customer
                                                    </span>
                                                )}
                                            </td>

                                            {/* DATE */}
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-slate-500">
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

                    {/* PAGINATION */}
                    {!loading && !error && filteredUsers.length > 0 && (
                        <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-slate-50/50 px-5 py-5 sm:flex-row sm:items-center sm:px-6">

                            <p className="text-sm text-slate-500">
                                Showing{" "}
                                <span className="font-bold text-slate-800">
                                    {startIndex + 1} -{" "}
                                    {Math.min(
                                        startIndex + USERS_PER_PAGE,
                                        filteredUsers.length
                                    )}
                                </span>{" "}
                                of{" "}
                                <span className="font-bold text-slate-800">
                                    {filteredUsers.length}
                                </span>{" "}
                                users
                            </p>

                            <div className="flex items-center gap-2">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((prev) => prev - 1)}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={19} />
                                </button>

                                <div className="flex h-10 min-w-24 items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white shadow-md shadow-indigo-200">
                                    {currentPage} / {totalPages}
                                </div>

                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage((prev) => prev + 1)}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronRight size={19} />
                                </button>

                            </div>
                        </div>
                    )}

                </div>

                {/* FOOTER */}
                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                    <ShieldCheck size={14} />
                    <span>ShopNext Admin Panel · User Management</span>
                </div>

            </div>
        </div>
    );
};

export default AdminUsers;
