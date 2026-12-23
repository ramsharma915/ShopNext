
import { Link } from "react-router-dom";
import { FaBagShopping } from "react-icons/fa6";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaGithub,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="w-full bg-gray-900 text-gray-300">

            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">

                {/* Footer Main Content */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">

                        <Link
                            to="/"
                            className="mb-4 inline-flex items-center gap-2 no-underline"
                        >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                                <FaBagShopping size={21} />
                            </span>

                            <span className="text-2xl font-bold text-white">
                                Shop<span className="text-blue-500">Next</span>
                            </span>
                        </Link>

                        <p className="max-w-sm text-sm leading-7 text-gray-400">
                            Discover the latest trends and shop your
                            favorite products at the best prices.
                        </p>

                        {/* Social Links */}
                        <div className="mt-5 flex items-center gap-5">

                            <a href="#" aria-label="Facebook" className="transition-colors hover:text-blue-500">
                                <FaFacebookF size={18} />
                            </a>

                            <a href="#" aria-label="Instagram" className="transition-colors hover:text-pink-500">
                                <FaInstagram size={18} />
                            </a>

                            <a href="#" aria-label="Twitter" className="transition-colors hover:text-sky-400">
                                <FaTwitter size={18} />
                            </a>

                            <a href="#" aria-label="GitHub" className="transition-colors hover:text-white">
                                <FaGithub size={18} />
                            </a>

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/" className="transition-colors hover:text-blue-400">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/shop" className="transition-colors hover:text-blue-400">
                                    Shop
                                </Link>
                            </li>

                            <li>
                                <Link to="/cart" className="transition-colors hover:text-blue-400">
                                    Cart
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" className="transition-colors hover:text-blue-400">
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Customer Service
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/contact" className="transition-colors hover:text-blue-400">
                                    Contact Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/faq" className="transition-colors hover:text-blue-400">
                                    FAQs
                                </Link>
                            </li>

                            <li>
                                <Link to="/shipping" className="transition-colors hover:text-blue-400">
                                    Shipping Policy
                                </Link>
                            </li>

                            <li>
                                <Link to="/returns" className="transition-colors hover:text-blue-400">
                                    Return Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            Get In Touch
                        </h3>

                        <ul className="space-y-3 break-words text-sm text-gray-400">
                            <li>Email: support@shopnext.com</li>
                            <li>Phone: +91 98765 43210</li>
                            <li>Location: India</li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-700 pt-6 text-center sm:flex-row">

                    <p className="text-xs leading-6 text-gray-500 sm:text-sm">
                        © {new Date().getFullYear()} ShopNext. All rights reserved.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500 sm:gap-6 sm:text-sm">
                        <Link to="/privacy" className="transition-colors hover:text-white">
                            Privacy Policy
                        </Link>

                        <Link to="/terms" className="transition-colors hover:text-white">
                            Terms & Conditions
                        </Link>
                    </div>

                </div>

            </div>
        </footer>
    );
}

export default Footer;
