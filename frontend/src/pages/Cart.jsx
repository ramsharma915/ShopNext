import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaArrowLeft,
  FaShoppingBag,
  FaShieldAlt,
  FaTruck,
  FaTag,
} from "react-icons/fa";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/CartSlice";

function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  // Save cart data in localStorage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Free shipping above ₹999
  const shipping = subtotal === 0 || subtotal >= 999 ? 0 : 49;

  const total = subtotal + shipping;

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString("en-IN")}`;

  const navigate = useNavigate();

  // Authentication Check
  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");

    if (!userInfo) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // Prevent Cart from showing before redirect
  if (!localStorage.getItem("userInfo")) {
    return null;
  }
  // Empty Cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">

          <div className="w-28 h-28 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaShoppingBag size={45} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-3">
            Looks like you haven't added anything to your cart yet.
            Explore our collection and find something you love!
          </p>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-7 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-xl font-semibold transition"
          >
            <FaShoppingBag />
            Start Shopping
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition mb-5"
          >
            <FaArrowLeft size={12} />
            Continue Shopping
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Shopping Cart
              </h1>

              <p className="text-gray-500 mt-2">
                You have {totalItems} {totalItems === 1 ? "item" : "items"} in your cart.
              </p>
            </div>

            <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
              ShopNext Collection
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Products */}
          <div className="lg:col-span-2 space-y-5">

            {cartItems.map((item) => (

              <div
                key={item._id}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-5"
              >

                {/* Product Image */}
                <div className="w-full sm:w-36 h-40 sm:h-36 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">

                  <img
                    src={item.imagesUrl}
                    alt={item.name}
                    className="w-full h-full object-contain mix-blend-multiply p-3"
                  />

                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">

                  <div className="flex justify-between gap-3">

                    <div>
                      <p className="text-xs uppercase tracking-wider text-blue-600 font-semibold">
                        {item.category}
                      </p>

                      <h2 className="text-lg font-bold text-gray-800 mt-1">
                        {item.name}
                      </h2>

                      <p className="text-gray-500 text-sm mt-2">
                        Price: {formatPrice(item.price)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() =>
                        dispatch(removeFromCart(item._id))
                      }
                      className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition"
                      title="Remove item"
                    >
                      <FaTrash size={14} />
                    </button>

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">

                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(item._id))
                        }
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                      >
                        <FaMinus size={11} />
                      </button>

                      <span className="w-10 text-center font-semibold text-gray-800">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item._id))
                        }
                        className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                      >
                        <FaPlus size={11} />
                      </button>

                    </div>

                    {/* Item Total */}
                    <div className="text-right">

                      <p className="text-xs text-gray-400">
                        Item Total
                      </p>

                      <p className="text-lg font-bold text-gray-900">
                        {formatPrice(item.price * item.quantity)}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            ))}

            {/* Continue Shopping */}
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm mt-2"
            >
              <FaArrowLeft size={12} />
              Continue Shopping
            </Link>

          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">

              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Price Details */}
              <div className="space-y-4">

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold text-gray-900">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span className="font-semibold text-gray-900">
                    {shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-4">

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">
                      Total Amount
                    </span>

                    <span className="text-2xl font-bold text-blue-600">
                      {formatPrice(total)}
                    </span>
                  </div>

                </div>

              </div>

              {/* Shipping Offer */}
              <div className="mt-6 bg-green-50 border border-green-100 rounded-xl p-4">

                <div className="flex items-center gap-2 text-green-700 font-semibold text-sm">
                  <FaTruck />
                  {shipping === 0
                    ? "Congratulations! Free Shipping"
                    : `Add ${formatPrice(999 - subtotal)} for Free Shipping`}
                </div>

                {shipping !== 0 && (
                  <div className="w-full h-2 bg-green-100 rounded-full mt-3 overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full"
                      style={{
                        width: `${Math.min((subtotal / 999) * 100, 100)}%`,
                      }}
                    />
                  </div>
                )}

              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl mt-6 transition shadow-lg shadow-blue-100"
              >
                Proceed to Checkout
                <FaArrowLeft className="rotate-180" size={13} />
              </Link>

              {/* Secure Checkout */}
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mt-5">
                <FaShieldAlt />
                Secure Checkout
              </div>

              {/* Extra Benefits */}
              <div className="border-t border-gray-100 mt-5 pt-5 space-y-3">

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <FaTruck className="text-blue-500" />
                  Fast & Reliable Delivery
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <FaTag className="text-blue-500" />
                  Great Deals on Every Purchase
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Cart;
