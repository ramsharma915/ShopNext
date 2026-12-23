import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaShieldAlt, FaArrowLeft } from "react-icons/fa";

function Otp() {
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    
    const UserEmail = JSON.parse(localStorage.getItem("userSignUp"));
    console.log(UserEmail.email);
    const handleChange = (e) => {
        const value = e.target.value.replace(/\D/g, "");

        if (value.length <= 6) {
            setOtp(value);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();

        if (otp.length !== 6) {
            alert("Please enter a valid 6-digit OTP");
            return;
        }

        try {
            setLoading(true);

            // OTP verification API will be connected here.
            const res = await fetch(
                "http://localhost:2000/api/auth/verify-otp",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email:UserEmail.email,
                        otp:parseInt(otp),
                    })
                }
            );
            const data = await res.json();
            if (!res.ok) {
                alert(data.message);
                return;
            }
            navigate("/login");
        } catch (error) {
            console.error("OTP verification error:", error);
            navigate("/register");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* Logo */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-blue-600">
                        ShopNext
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Your shopping journey starts here!
                    </p>
                </div>

                {/* OTP Icon */}
                <div className="flex justify-center mb-5">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                        <FaShieldAlt className="text-blue-600 text-4xl" />
                    </div>
                </div>

                {/* Heading */}
                <div className="text-center mb-7">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Verify Your Email
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        We've sent a 6-digit verification code to your email address.
                    </p>
                </div>

                {/* OTP Form */}
                <form onSubmit={handleVerify} className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Enter Verification Code
                        </label>

                        <input
                            type="text"
                            value={otp}
                            onChange={handleChange}
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            required
                            className="w-full text-center tracking-[12px] text-xl font-semibold py-4 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    {/* Verify Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition duration-300"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Otp;
