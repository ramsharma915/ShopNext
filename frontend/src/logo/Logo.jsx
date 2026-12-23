import { FaBagShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";


function Logo() {
    return (
        <Link
            to="/"
            className="inline-flex items-center gap-2 no-underline"
        >
            {/* Shopping Icon */}
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-blue-600 text-white">
                <FaBagShopping size={22} />
            </span>

            {/* Brand Name */}
            <span className="text-3xl font-bold text-gray-900">
                Shop<span className="text-blue-600">Next</span>
            </span>
        </Link>
    );
}

export default Logo;
