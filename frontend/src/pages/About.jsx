import {
    FaShoppingBag,
    FaTruck,
    FaShieldAlt,
    FaHeadset,
    FaHeart,
    FaCheckCircle
} from "react-icons/fa";

function About() {
    const features = [
        {
            icon: <FaShoppingBag />,
            title: "Quality Products",
            description: "We bring you carefully selected products that meet quality standards."
        },
        {
            icon: <FaTruck />,
            title: "Fast Delivery",
            description: "Enjoy reliable and quick delivery right to your doorstep."
        },
        {
            icon: <FaShieldAlt />,
            title: "Secure Shopping",
            description: "Your privacy and shopping security are always our priority."
        },
        {
            icon: <FaHeadset />,
            title: "Customer Support",
            description: "Our support team is always ready to help you with your queries."
        }
    ];

    const stats = [
        { number: "500+", label: "Products" },
        { number: "1000+", label: "Happy Customers" },
        { number: "24/7", label: "Customer Support" },
        { number: "100%", label: "Customer Focus" }
    ];

    return (
        <div className="bg-white min-h-screen">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20 px-5">
                <div className="max-w-7xl mx-auto text-center">

                    <span className="bg-white/15 px-5 py-2 rounded-full text-sm font-medium">
                        About ShopNext
                    </span>

                    <h1 className="text-4xl md:text-6xl font-bold mt-7 leading-tight">
                        Shopping Made
                        <span className="text-blue-200"> Simple & Better</span>
                    </h1>

                    <p className="text-blue-100 max-w-2xl mx-auto mt-6 text-base md:text-lg leading-relaxed">
                        Welcome to ShopNext, your destination for quality products,
                        great deals and a smooth online shopping experience.
                        We make shopping easier, faster and more enjoyable.
                    </p>

                    <a
                        href="/shop"
                        className="inline-block mt-8 bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    >
                        Explore Products
                    </a>

                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 px-5">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900"
                            alt="Online Shopping"
                            className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
                        />

                        <div className="absolute -bottom-6 -right-3 md:-right-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
                            <FaHeart size={28} />
                            <p className="font-bold mt-2">Made for You</p>
                        </div>
                    </div>

                    <div>
                        <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
                            Our Story
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 leading-tight">
                            More Than Just
                            <span className="text-blue-600"> Shopping</span>
                        </h2>

                        <p className="text-gray-600 mt-6 leading-7">
                            At ShopNext, we believe online shopping should be
                            simple, convenient and enjoyable. Our goal is to
                            provide customers with a seamless platform where
                            they can discover products and shop with confidence.
                        </p>

                        <p className="text-gray-600 mt-4 leading-7">
                            From browsing products to placing an order, we focus
                            on making every step of your shopping journey smooth
                            and convenient.
                        </p>

                        <div className="mt-7 space-y-4">
                            {[
                                "Easy and convenient shopping",
                                "Quality-focused product selection",
                                "Customer-first experience"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3 text-gray-700">
                                    <FaCheckCircle className="text-blue-600" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* Statistics */}
            <section className="bg-gray-50 py-16 px-5">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">

                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <h3 className="text-3xl md:text-4xl font-bold text-blue-600">
                                {stat.number}
                            </h3>

                            <p className="text-gray-500 mt-2 font-medium">
                                {stat.label}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 px-5">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">
                        <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">
                            Why ShopNext?
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                            Why Choose Us
                        </h2>

                        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                            We focus on providing a better shopping experience
                            through convenience, quality and customer satisfaction.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group p-7 rounded-2xl border border-gray-200 hover:border-blue-500 hover:shadow-xl transition duration-300"
                            >
                                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 text-2xl group-hover:bg-blue-600 group-hover:text-white transition">
                                    {feature.icon}
                                </div>

                                <h3 className="text-lg font-bold text-gray-900 mt-6">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-6 mt-3">
                                    {feature.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="bg-blue-700 py-16 px-5 text-white">
                <div className="max-w-4xl mx-auto text-center">

                    <FaHeart className="text-4xl mx-auto text-blue-200" />

                    <h2 className="text-3xl md:text-4xl font-bold mt-5">
                        Our Mission
                    </h2>

                    <p className="text-blue-100 text-lg leading-8 mt-6">
                        Our mission is to make online shopping accessible,
                        convenient and enjoyable for everyone by bringing
                        quality products and a customer-focused experience
                        together on one platform.
                    </p>

                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-5">
                <div className="max-w-5xl mx-auto bg-gray-50 rounded-3xl p-10 md:p-14 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Ready to Start Shopping?
                    </h2>

                    <p className="text-gray-500 mt-4">
                        Discover products you'll love and enjoy shopping with ShopNext.
                    </p>

                    <a
                        href="/shop"
                        className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
                    >
                        <FaShoppingBag />
                        Shop Now
                    </a>

                </div>
            </section>

        </div>
    );
}

export default About;
