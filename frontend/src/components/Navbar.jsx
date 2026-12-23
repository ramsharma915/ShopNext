import { useContext, useState } from "react";
import { IoMdSearch, IoMdMenu, IoMdClose } from "react-icons/io";
import Logo from "../logo/Logo";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Shop", path: "/shop" },
        { name: "Cart", path: "/cart" },
    ];

    const closeMenu = () => setIsOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
    };

    return (
        <nav className="sticky top-0 z-50 w-full bg-white shadow-sm">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">

                {/* Logo */}
                <Logo />

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">

                    <ul className="flex items-center gap-7">

                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    className="font-medium text-gray-700 hover:text-blue-600"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}

                        {user ? (
                            <>
                                <li>
                                    <Link
                                        to="/profile"
                                        className="font-medium text-gray-700 hover:text-blue-600"
                                    >
                                        Hi, {user.name}
                                    </Link>
                                </li>

                                {user.role === "ADMIN" && (
                                    <li>
                                        <Link
                                            to="/admin"
                                            className="font-medium text-gray-700 hover:text-blue-600"
                                        >
                                            Admin
                                        </Link>
                                    </li>
                                )}

                                <li>
                                    <button
                                        onClick={handleLogout}
                                        className="rounded-lg bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-600"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link
                                    to="/login"
                                    className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
                                >
                                    Login
                                </Link>
                            </li>
                        )}

                    </ul>

                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={isOpen}
                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                >
                    {isOpen ? (
                        <IoMdClose size={28} />
                    ) : (
                        <IoMdMenu size={28} />
                    )}
                </button>

            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="border-t border-gray-100 bg-white px-4 py-5 md:hidden">

                    <ul className="flex flex-col gap-4">

                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    onClick={closeMenu}
                                    className="block font-medium text-gray-700 hover:text-blue-600"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}

                        {user ? (
                            <>
                                <li>
                                    <Link
                                        to="/profile"
                                        onClick={closeMenu}
                                        className="block font-medium text-gray-700 hover:text-blue-600"
                                    >
                                        Hi, {user.name}
                                    </Link>
                                </li>

                                {user.role === "ADMIN" && (
                                    <li>
                                        <Link
                                            to="/admin"
                                            onClick={closeMenu}
                                            className="block font-medium text-gray-700 hover:text-blue-600"
                                        >
                                            Admin
                                        </Link>
                                    </li>
                                )}

                                <li>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                                    >
                                        Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="block rounded-lg bg-blue-600 px-4 py-2 text-center font-medium text-white hover:bg-blue-700"
                                >
                                    Login
                                </Link>
                            </li>
                        )}

                    </ul>
                </div>
            )}

        </nav>
    );
}

export default Navbar;
