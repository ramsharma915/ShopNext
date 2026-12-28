import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  MapPin,
  ShoppingBag,
  Truck,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";

function Checkout() {
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [address, setAddress] = useState({
    fullname: "",
    street: "",
    city: "",
    postalCode: "",
  });

  // Calculate subtotal (display only)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 999 ? 0 : 50;

  const total = subtotal + shipping;
  const token = localStorage.getItem("token");
  // Handle input
  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };
  console.log(address);
  // Place Order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      setLoading(true);

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        credentials: "include",
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            productId: item.productId || item._id,
            quantity: item.quantity,
            name:item.name,
            price:item.price
          })),
          address,
          paymentId: "COD",
          totalAmounts:total
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Order placement failed");
      }

      toast.success("Order placed successfully!");

      navigate("/my-orders");

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

        <ShoppingBag size={65} className="text-gray-300 mb-4" />

        <h2 className="text-2xl font-bold text-gray-800">
          Your Cart is Empty
        </h2>

        <Link
          to="/shop"
          className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">

          <Link
            to="/cart"
            className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-5"
          >
            <ArrowLeft size={18} />
            Back to Cart
          </Link>

          <h1 className="text-3xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your shipping details and place your order.
          </p>

        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >

          {/* LEFT SECTION */}
          <div className="lg:col-span-2 space-y-6">

            {/* Shipping Address */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">

              <div className="flex items-center gap-3 mb-7">

                <div className="bg-blue-50 p-3 rounded-xl">
                  <MapPin className="text-blue-600" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Shipping Address
                  </h2>

                  <p className="text-sm text-gray-500">
                    Enter your delivery details.
                  </p>
                </div>

              </div>

              <div className="space-y-5">

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullname"
                    value={address.fullname}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Street */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Street Address
                  </label>

                  <input
                    type="text"
                    name="street"
                    value={address.street}
                    onChange={handleChange}
                    placeholder="House number, street, area"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Pincode */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Postal Code
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={address.postalCode}
                    onChange={handleChange}
                    placeholder="Enter 6 digit pincode"
                    pattern="[0-9]{6}"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">

              <div className="flex items-center gap-3 mb-6">

                <div className="bg-green-50 p-3 rounded-xl">
                  <Truck className="text-green-600" />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Payment Method
                  </h2>

                  <p className="text-sm text-gray-500">
                    Choose your payment option.
                  </p>
                </div>

              </div>

              <div className="border-2 border-blue-500 bg-blue-50/50 rounded-xl p-5 flex items-center gap-4">

                <input
                  type="radio"
                  checked
                  readOnly
                  className="w-5 h-5 accent-blue-600"
                />

                <div>
                  <h3 className="font-bold text-gray-800">
                    Cash on Delivery
                  </h3>

                  <p className="text-sm text-gray-500">
                    Pay when your order arrives.
                  </p>
                </div>

              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl">
                {error}
              </div>
            )}

          </div>

          {/* RIGHT SECTION */}
          <div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-6">

              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Order Summary
              </h2>

              {/* Cart Items */}
              <div className="space-y-5 max-h-80 overflow-y-auto">

                {cartItems.map((item) => (

                  <div
                    key={item.productId || item._id}
                    className="flex items-center gap-3"
                  >

                    <img
                      src={item.imagesUrl}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover bg-gray-100"
                    />

                    <div className="flex-1 min-w-0">

                      <h3 className="font-semibold text-sm truncate">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        Qty: {item.quantity}
                      </p>

                    </div>

                    <p className="font-bold text-sm">
                      ₹{item.price * item.quantity}
                    </p>

                  </div>

                ))}

              </div>

              <hr className="my-6" />

              {/* Price Details */}
              <div className="space-y-4 text-sm">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span className="text-green-600">
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

              </div>

              {/* Place Order */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-7 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold py-4 rounded-xl transition-all disabled:bg-gray-400 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >

                <ShoppingBag size={19} />

                {loading ? "Placing Order..." : "Place Order"}

              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
                <ShieldCheck size={17} className="text-green-600" />
                Secure Checkout
              </div>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Checkout;
