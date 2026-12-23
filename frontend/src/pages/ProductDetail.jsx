import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";
import { AuthContext } from "../context/AuthContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");
  const [wishlist, setWishlist] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch Product Details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/product/${id}`);

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        // Adjust this if your API returns a different response structure.
        const productData = data.product || data;

        setProduct(productData);
        setSelectedImage(
          productData.images?.[0] || productData.image
        );
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Add to Cart
  const handleAddToCart = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          productId: product._id,
          quantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add product");
      }

      setMessage("Product added to cart successfully!");

      setTimeout(() => setMessage(""), 2500);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Product Not Found
        </h2>
        <Link
          to="/shop"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const images =
    product.images?.length > 0
      ? product.images
      : [product.image].filter(Boolean);

  const price = Number(product.price || 0);
  const originalPrice = Number(product.originalPrice || 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-blue-600">
            Shop
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium">
            {product.name}
          </span>
        </div>

        {/* Product Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 bg-white p-5 md:p-10 rounded-2xl shadow-sm">

          {/* Product Images */}
          <div>
            <div className="relative bg-gray-100 rounded-2xl overflow-hidden h-[350px] md:h-[500px] flex items-center justify-center">

              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-contain p-6"
              />

              <button
                onClick={() => setWishlist(!wishlist)}
                className="absolute top-5 right-5 bg-white p-3 rounded-full shadow hover:scale-110 transition"
              >
                <Heart
                  size={22}
                  className={
                    wishlist
                      ? "fill-red-500 text-red-500"
                      : "text-gray-600"
                  }
                />
              </button>
            </div>

            {/* Thumbnail Images */}
            {images.length > 1 && (
              <div className="flex gap-4 mt-5 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(image)}
                    className={`w-20 h-20 shrink-0 rounded-xl border-2 overflow-hidden ${
                      selectedImage === image
                        ? "border-blue-600"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col">

            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              {product.category?.name || product.category || "ShopNext Collection"}
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400"
                  />
                ))}
              </div>

              <span className="text-sm text-gray-500">
                {product.rating || "No ratings yet"}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-6">
              <span className="text-3xl font-bold text-gray-900">
                ₹{price.toLocaleString("en-IN")}
              </span>

              {originalPrice > price && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{originalPrice.toLocaleString("en-IN")}
                  </span>

                  <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                    {Math.round(
                      ((originalPrice - price) / originalPrice) * 100
                    )}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <div className="mt-7">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Product Description
              </h3>

              <p className="text-gray-600 leading-7">
                {product.description || "No description available."}
              </p>
            </div>

            {/* Stock Status */}
            <div className="mt-6">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium">
                  ✓ In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-red-600 font-medium">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <h3 className="font-semibold text-gray-800 mb-3">
                Quantity
              </h3>

              <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  disabled={quantity <= 1}
                  className="p-3 hover:bg-gray-100 disabled:opacity-40"
                >
                  <Minus size={18} />
                </button>

                <span className="px-5 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(product.stock, prev + 1)
                    )
                  }
                  disabled={quantity >= product.stock}
                  className="p-3 hover:bg-gray-100 disabled:opacity-40"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <button
                onClick={() => setWishlist(!wishlist)}
                className="border border-gray-300 p-4 rounded-xl hover:bg-gray-100 transition"
              >
                <Heart
                  size={22}
                  className={wishlist ? "fill-red-500 text-red-500" : ""}
                />
              </button>
            </div>

            {/* Feedback */}
            {message && (
              <p className="mt-4 text-sm font-medium text-blue-600">
                {message}
              </p>
            )}

            {/* Benefits */}
            <div className="border-t mt-8 pt-6 space-y-5">

              <div className="flex items-center gap-4">
                <Truck className="text-blue-600" size={25} />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Free Delivery
                  </h4>
                  <p className="text-sm text-gray-500">
                    Free shipping on eligible orders.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <ShieldCheck className="text-blue-600" size={25} />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Secure Payment
                  </h4>
                  <p className="text-sm text-gray-500">
                    Your payments are protected.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <RotateCcw className="text-blue-600" size={25} />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    Easy Returns
                  </h4>
                  <p className="text-sm text-gray-500">
                    Hassle-free return experience.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Back to Shop */}
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-8 text-blue-600 font-semibold hover:underline"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default ProductDetails;
