import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Star, Heart, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";


function ProductCard({ product }) {
    const dispatch = useDispatch();
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const isLoginUser = Boolean(userInfo);
    // Wishlist State
    const [wishlist, setWishlist] = useState([]);

    // Get Cart Items
    const { cartItems } = useSelector((state) => state.cart);

    // Check Product Already Exists in Cart
    const isAdded = isLoginUser&&cartItems.some(
        (item) => item._id === product._id
    );

    // Wishlist Toggle
    const toggleWishlist = (id) => {
        setWishlist((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };
    
    const navigate = useNavigate()

    // Add To Cart
    const handleAddToCart = () => {
        if(!isLoginUser){
          navigate("/login");
          return;
        }
        dispatch(addToCart(product));
    };

    return (
        <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Product Image */}
            <div className="relative h-56 overflow-hidden bg-gray-100">

                <Link to={`/products/${product._id}`}>
                    <img
                        src={product.imagesUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </Link>

                {/* Discount */}
                {product.discount && (
                    <span className="absolute left-3 top-3 rounded-md bg-red-500 px-2 py-1 text-xs font-semibold text-white">
                        {product.discount}% OFF
                    </span>
                )}

                {/* Wishlist Button */}
                <button
                    onClick={() => toggleWishlist(product._id)}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-md transition hover:scale-110"
                >
                    <Heart
                        size={20}
                        className={
                            wishlist.includes(product._id)
                                ? "fill-red-500 text-red-500"
                                : "text-gray-600"
                        }
                    />
                </button>

            </div>

            {/* Product Details */}
            <Link to={`/products/${product._id}`}>
                <div className="p-4">

                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500">
                        {product.category}
                    </p>

                    <h2 className="truncate text-base font-semibold text-gray-800 group-hover:text-blue-600">
                        {product.name}
                    </h2>

                    <div className="mt-2 flex items-center gap-1 text-yellow-500">
                        <Star size={15} fill="currentColor" />

                        <span className="text-sm font-medium text-gray-700">
                            {product.rating || 4.5}
                        </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2">

                        <span className="text-lg font-bold text-gray-900">
                            ₹{product.price}
                        </span>

                        {product.oldPrice && (
                            <span className="text-sm text-gray-400 line-through">
                                ₹{product.oldPrice}
                            </span>
                        )}

                    </div>

                </div>
            </Link>

            {/* Add To Cart Button */}
            <div className="px-4 pb-4">

                <button
                    onClick={handleAddToCart}
                    className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-white transition-colors ${
                        isAdded
                            ? "bg-green-600 hover:bg-green-700"
                            : "bg-gray-900 hover:bg-blue-600"
                    }`}
                >

                    {isAdded ? (
                        <>
                            <Check size={17} />
                            Added to Cart
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={17} />
                            Add to Cart
                        </>
                    )}

                </button>

            </div>

        </div>
    );
}

export default ProductCard;
