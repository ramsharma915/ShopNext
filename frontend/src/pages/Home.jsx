import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaTruck,
    FaShieldAlt,
    FaHeadset,
    FaUndo,
    FaStar,
    FaBolt,
    FaShoppingBag,
    FaCheckCircle,
} from "react-icons/fa";

import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import { LoaderCircle, Sparkles } from "lucide-react";

const categories = [
    {
        name: "Electronics",
        subtitle: "Latest technology",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
    },
    {
        name: "Fashion",
        subtitle: "Style that defines you",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700",
    },
    {
        name: "Accessories",
        subtitle: "Complete your look",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    },
    {
        name: "Footwear",
        subtitle: "Step into comfort",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    },
];

const benefits = [
    {
        icon: <FaTruck />,
        title: "Free Shipping",
        desc: "Enjoy free delivery on eligible orders.",
    },
    {
        icon: <FaShieldAlt />,
        title: "Secure Shopping",
        desc: "Your shopping experience is safe with us.",
    },
    {
        icon: <FaHeadset />,
        title: "Customer Support",
        desc: "We're always here whenever you need us.",
    },
    {
        icon: <FaUndo />,
        title: "Easy Returns",
        desc: "Simple and hassle-free return experience.",
    },
];

function Home() {
    const { products, loading } = useSelector((state) => state.product);
    console.log(products);

    const featuredProduct = products.slice(0, 4);

    return (
        <main className="overflow-hidden bg-white text-gray-900">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#f5f7ff]">

                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
                <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">

                    {/* HERO CONTENT */}
                    <div className="z-10">

                        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-600 shadow-sm">
                            <Sparkles size={16} />
                            Welcome to ShopNext
                        </div>

                        <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                            Shopping Made
                            <span className="block text-blue-600">
                                Simple & Stylish.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
                            Discover products you'll love. Explore the latest
                            trends, enjoy amazing deals and experience shopping
                            like never before.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">

                            <Link
                                to="/shop"
                                className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/25 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
                            >
                                Explore Collection

                                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/about"
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
                            >
                                Discover More
                            </Link>

                        </div>

                        {/* TRUST POINTS */}
                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-600">

                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-blue-600" />
                                Quality Products
                            </div>

                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-blue-600" />
                                Great Prices
                            </div>

                        </div>

                        {/* STATS */}
                        <div className="mt-12 grid max-w-md grid-cols-3 border-t border-gray-200 pt-7">

                            <div>
                                <h3 className="text-2xl font-extrabold sm:text-3xl">
                                    10K+
                                </h3>
                                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    Happy Customers
                                </p>
                            </div>

                            <div className="border-l border-gray-200 pl-5">
                                <h3 className="text-2xl font-extrabold sm:text-3xl">
                                    500+
                                </h3>
                                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    Products
                                </p>
                            </div>

                            <div className="border-l border-gray-200 pl-5">
                                <div className="flex items-center gap-1">
                                    <h3 className="text-2xl font-extrabold sm:text-3xl">
                                        4.8
                                    </h3>
                                    <FaStar className="text-sm text-yellow-400" />
                                </div>
                                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    Customer Rating
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* HERO IMAGE */}
                    <div className="relative mx-auto w-full max-w-xl">

                        <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-blue-200/60 blur-2xl" />

                        <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-blue-900/10">

                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
                                alt="ShopNext shopping collection"
                                className="h-[350px] w-full object-cover sm:h-[450px] lg:h-[520px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                        </div>

                        {/* FLOATING OFFER CARD */}
                        <div className="absolute -bottom-6 left-4 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:-left-8 sm:p-6">

                            <div className="flex items-center gap-3">

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-blue-600">
                                    <FaBolt />
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-gray-500">
                                        Special Offers
                                    </p>

                                    <h3 className="text-2xl font-extrabold text-blue-600">
                                        Up to 50% OFF
                                    </h3>
                                </div>

                            </div>

                        </div>

                        {/* FLOATING LABEL */}
                        <div className="absolute right-4 top-5 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-gray-800 shadow-lg backdrop-blur">
                            ✨ New Collection
                        </div>

                    </div>

                </div>

            </section>


            {/* CATEGORIES SECTION */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">

                <div className="mb-10 flex items-end justify-between gap-4">

                    <div>
                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Explore Collections
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                            Shop By Category
                        </h2>

                        <p className="mt-3 text-gray-500">
                            Find exactly what you're looking for.
                        </p>
                    </div>

                    <Link
                        to="/shop"
                        className="hidden items-center gap-2 font-bold text-blue-600 transition hover:gap-3 sm:flex"
                    >
                        View All <FaArrowRight />
                    </Link>

                </div>

                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">

                    {categories.map((category) => (

                        <Link
                            to="/shop"
                            key={category.name}
                            className="group relative overflow-hidden rounded-2xl bg-gray-100"
                        >

                            <div className="overflow-hidden">

                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-64"
                                />

                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6">

                                <p className="text-xs font-medium text-gray-200 sm:text-sm">
                                    {category.subtitle}
                                </p>

                                <div className="mt-1 flex items-center justify-between">

                                    <h3 className="text-lg font-bold text-white sm:text-xl">
                                        {category.name}
                                    </h3>

                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                        <FaArrowRight size={13} />
                                    </div>

                                </div>

                            </div>

                        </Link>

                    ))}

                </div>

            </section>


            {/* FEATURED PRODUCTS */}
            <section className="bg-[#f7f8fc] py-20">

                <div className="mx-auto max-w-7xl px-5 sm:px-8">

                    <div className="mb-10 flex items-end justify-between gap-4">

                        <div>

                            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                                Handpicked For You
                            </p>

                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Featured Products
                            </h2>

                            <p className="mt-3 text-gray-500">
                                Explore some of our popular products.
                            </p>

                        </div>

                        <Link
                            to="/shop"
                            className="hidden items-center gap-2 font-bold text-blue-600 transition hover:gap-3 sm:flex"
                        >
                            View All <FaArrowRight />
                        </Link>

                    </div>

                    {/* PRODUCTS */}
                    {loading ? (

                        <div className="grid min-h-64 place-items-center">

                            <div className="flex flex-col items-center gap-4">

                                <LoaderCircle
                                    size={42}
                                    className="animate-spin text-blue-600"
                                />

                                <p className="font-medium text-gray-500">
                                    Loading amazing products...
                                </p>

                            </div>

                        </div>

                    ) : featuredProduct.length > 0 ? (

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                            {featuredProduct.map((product) => (

                                <ProductCard
                                    product={product}
                                    key={product._id}
                                />

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-2xl border border-dashed border-gray-300 bg-white py-20 text-center">

                            <FaShoppingBag className="mx-auto text-4xl text-gray-300" />

                            <h3 className="mt-5 text-xl font-bold">
                                No Products Available
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Check back later for exciting products.
                            </p>

                        </div>

                    )}

                    <div className="mt-10 text-center sm:hidden">

                        <Link
                            to="/shop"
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            View All Products <FaArrowRight />
                        </Link>

                    </div>

                </div>

            </section>


            {/* PROMOTIONAL BANNER */}
            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">

                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 px-7 py-14 text-white sm:px-12 lg:px-16">

                    {/* DECORATIVE CIRCLES */}
                    <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[40px] border-white/10" />

                    <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative z-10 flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">

                        <div className="max-w-2xl">

                            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
                                <FaBolt />
                                Limited Time Offer
                            </span>

                            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                                Something Special
                                <br />
                                Is Waiting For You!
                            </h2>

                            <p className="mt-5 max-w-lg leading-7 text-blue-100">
                                Discover amazing deals and enjoy up to 30%
                                off on your first order. Start exploring today!
                            </p>

                        </div>

                        <Link
                            to="/shop"
                            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-gray-100"
                        >
                            Shop Now

                            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                        </Link>

                    </div>

                </div>

            </section>


            {/* WHY CHOOSE US */}
            <section className="bg-[#f7f8fc] py-20">

                <div className="mx-auto max-w-7xl px-5 sm:px-8">

                    <div className="mb-14 text-center">

                        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            The ShopNext Difference
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            Why Choose ShopNext?
                        </h2>

                        <p className="mx-auto mt-4 max-w-xl text-gray-500">
                            We make online shopping simple, convenient
                            and enjoyable with every order.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {benefits.map((item) => (

                            <div
                                key={item.title}
                                className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-100 hover:shadow-xl"
                            >

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-600 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                                    {item.icon}
                                </div>

                                <h3 className="mt-6 text-lg font-bold">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-gray-500">
                                    {item.desc}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;
