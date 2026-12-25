import { Store, ShieldCheck } from "lucide-react";
import { FaGithub } from "react-icons/fa";
function AdminFooter() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 text-gray-400 mt-auto">

            <div className="max-w-7xl mx-auto px-5 py-6">

                <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Store size={20} className="text-white" />
                        </div>

                        <div>
                            <h2 className="text-white font-bold text-lg">
                                ShopNext
                                <span className="text-indigo-400"> Admin</span>
                            </h2>

                            <p className="text-xs text-gray-500">
                                Store Management Panel
                            </p>
                        </div>
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-center">
                        © {new Date().getFullYear()} ShopNext. All rights reserved.
                    </p>

                    {/* Security */}
                    <div className="flex items-center gap-2 text-sm">
                        <ShieldCheck size={18} className="text-green-400" />
                        <span>Admin Panel Secure</span>
                    </div>

                </div>

            </div>

        </footer>
    );
}

export default AdminFooter;
