import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaTruck,
    FaShieldAlt,
    FaHeadset,
    FaUndo,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import { Loader } from "lucide-react";

const categories = [
    {
        name: "Electronics",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
    },
    {
        name: "Fashion",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500",
    },
    {
        name: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
        name: "Footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
];

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 2499,
        oldPrice: 3299,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        oldPrice: 2799,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1799,
        oldPrice: 2499,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
        id: 4,
        name: "Classic Backpack",
        price: 1299,
        oldPrice: 1899,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    },
];

function Home() {
    
    const {products,loading} = useSelector((state)=>state.product);
    const featuredProduct = products.slice(0,4);
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="bg-blue-50">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">

                    <div>
                        <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
                            Welcome to ShopNext
                        </span>

                        <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
                            Discover Your
                            <span className="text-blue-600"> Style </span>
                            With Us
                        </h1>

                        <p className="mt-5 max-w-lg text-base leading-7 text-gray-600">
                            Explore the latest trends, discover amazing
                            products and enjoy a seamless shopping
                            experience with ShopNext.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                to="/shop"
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white no-underline transition hover:bg-blue-700"
                            >
                                Shop Now
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/about"
                                className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 no-underline transition hover:bg-white"
                            >
                                Learn More
                            </Link>
                        </div>

                        <div className="mt-10 flex gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
                                <p className="text-sm text-gray-500">Happy Customers</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">500+</h3>
                                <p className="text-sm text-gray-500">Products</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">4.8</h3>
                                <p className="text-sm text-gray-500">Customer Rating</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                            alt="ShopNext shopping collection"
                            className="h-[350px] w-full rounded-2xl object-cover shadow-xl md:h-[480px]"
                        />

                        <div className="absolute bottom-5 left-5 rounded-xl bg-white p-4 shadow-lg">
                            <p className="text-sm text-gray-500">Special Offer</p>
                            <h3 className="text-xl font-bold text-blue-600">
                                Up to 50% OFF
                            </h3>
                        </div>
                    </div>

                </div>
            </section>


            {/* Categories Section */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="mb-10 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-blue-600">Explore Collections</p>
                        <h2 className="mt-2 text-3xl font-bold text-gray-900">
                            Shop By Category
                        </h2>
                    </div>

                    <Link
                        to="/shop"
                        className="hidden items-center gap-2 font-semibold text-blue-600 no-underline sm:flex"
                    >
                        View All <FaArrowRight />
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                    {categories.map((category) => (
                        <Link
                            to="/shop"
                            key={category.name}
                            className="group overflow-hidden rounded-xl bg-gray-100 no-underline"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-110 md:h-60"
                                />
                            </div>

                            <h3 className="py-4 text-center font-semibold text-gray-900">
                                {category.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </section>


            {/* Featured Products */}
            <section className="bg-gray-50 py-16">

                <div className="mx-auto max-w-7xl px-6">

                    <div className="mb-10 flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-blue-600">Our Collection</p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                Featured Products
                            </h2>
                        </div>

                        <Link
                            to="/shop"
                            className="hidden items-center gap-2 font-semibold text-blue-600 no-underline sm:flex"
                        >
                            View All <FaArrowRight />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {loading?<Loader/>:(featuredProduct.map((product) => (
                            <ProductCard product={product} key={product._id}/>
                        )))}
                        
                    </div>
                </div>
            </section>


            {/* Offer Banner */}
            <section className="mx-auto max-w-7xl px-6 py-16">

                <div className="flex flex-col items-center justify-between gap-8 overflow-hidden rounded-2xl bg-blue-600 px-8 py-12 text-white md:flex-row md:px-16">

                    <div>
                        <span className="rounded-full bg-blue-500 px-4 py-2 text-sm">
                            Limited Time Offer
                        </span>

                        <h2 className="mt-5 text-3xl font-bold md:text-4xl">
                            Get 30% OFF on Your First Order
                        </h2>

                        <p className="mt-3 text-blue-100">
                            Discover amazing deals on your favorite products.
                        </p>
                    </div>

                    <Link
                        to="/shop"
                        className="shrink-0 rounded-lg bg-white px-7 py-3 font-semibold text-blue-600 no-underline transition hover:bg-gray-100"
                    >
                        Shop Now
                    </Link>

                </div>
            </section>


            {/* Why Choose Us */}
            <section className="bg-gray-50 py-16">

                <div className="mx-auto max-w-7xl px-6">

                    <div className="mb-12 text-center">
                        <p className="font-semibold text-blue-600">Our Benefits</p>
                        <h2 className="mt-2 text-3xl font-bold text-gray-900">
                            Why Choose ShopNext?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        {[
                            {
                                icon: <FaTruck />,
                                title: "Free Shipping",
                                desc: "Free delivery on eligible orders.",
                            },
                            {
                                icon: <FaShieldAlt />,
                                title: "Secure Payment",
                                desc: "Safe and secure payment experience.",
                            },
                            {
                                icon: <FaHeadset />,
                                title: "24/7 Support",
                                desc: "We are always here to help you.",
                            },
                            {
                                icon: <FaUndo />,
                                title: "Easy Returns",
                                desc: "Hassle-free returns on eligible products.",
                            },
                        ].map((item) => (
                            <div
                                key={item.title}
                                className="rounded-xl bg-white p-7 text-center shadow-sm"
                            >
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-600">
                                    {item.icon}
                                </div>

                                <h3 className="mt-5 font-bold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* Newsletter */}
            <section className="px-6 py-16">

                <div className="mx-auto max-w-3xl text-center">

                    <h2 className="text-3xl font-bold text-gray-900">
                        Subscribe to Our Newsletter
                    </h2>

                    <p className="mt-3 text-gray-500">
                        Get updates about new products and exclusive offers.
                    </p>

                    <form className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            required
                            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Subscribe
                        </button>
                    </form>

                </div>
            </section>

        </main>
    );
}

export default Home;
