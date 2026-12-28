import { useState } from "react";
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaClock,
    FaHeadset,
    FaShieldAlt,
    FaTruck,
    FaUndo,
    FaShoppingBag,
} from "react-icons/fa";
import { toast } from "react-hot-toast";

function Contact() {
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const contactInfo = [
        {
            icon: <FaEnvelope />,
            title: "Email Us",
            value: "support@shopnext.com",
            link: "mailto:support@shopnext.com",
        },
        {
            icon: <FaPhone />,
            title: "Call Us",
            value: "+91 98765 43210",
            link: "tel:+919876543210",
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Our Location",
            value: "New Delhi, India",
        },
        {
            icon: <FaClock />,
            title: "Working Hours",
            value: "Mon - Sat, 9 AM - 6 PM",
        },
    ];

    const faqs = [
        {
            icon: <FaShoppingBag />,
            question: "Need help with your order?",
            answer: "Contact our support team for assistance with your orders and purchases.",
        },
        {
            icon: <FaTruck />,
            question: "Want to track your delivery?",
            answer: "Visit your Orders section to check your latest order status.",
        },
        {
            icon: <FaUndo />,
            question: "Need help with returns?",
            answer: "Get in touch with us regarding product returns and refund-related queries.",
        },
        {
            icon: <FaShieldAlt />,
            question: "Have a security concern?",
            answer: "Contact our team if you notice any suspicious activity on your account.",
        },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        const recipient = "support@shopnext.com";

        const subject = encodeURIComponent(formData.subject);

        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n\n` +
            `Message:\n${formData.message}`
        );

        const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;

        toast.success("Opening your email application!");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 text-white">

                <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

                <div className="absolute -bottom-24 -left-20 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl"></div>

                <div className="relative max-w-7xl mx-auto px-5 py-20 md:py-24 text-center">

                    <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-5 py-2 rounded-full text-sm font-medium">
                        <FaHeadset />
                        We're Here to Help
                    </span>

                    <h1 className="text-4xl md:text-6xl font-bold mt-7">
                        Get In Touch
                        <span className="block text-blue-200 mt-2">
                            With ShopNext
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-blue-100 mt-6 leading-7 text-sm md:text-base">
                        Have a question, suggestion, or need assistance?
                        Our support team is always happy to help you.
                        Let's make your shopping experience better!
                    </p>

                </div>
            </section>

            {/* Main Contact Section */}
            <section className="max-w-7xl mx-auto px-5 py-16">

                <div className="grid lg:grid-cols-5 gap-8">

                    {/* Left Contact Information */}
                    <div className="lg:col-span-2">

                        <div className="bg-blue-700 text-white rounded-2xl p-7 md:p-9 h-full shadow-lg">

                            <span className="text-blue-200 text-sm font-semibold uppercase tracking-wider">
                                Contact Details
                            </span>

                            <h2 className="text-3xl font-bold mt-4">
                                Let's Talk!
                            </h2>

                            <p className="text-blue-100 text-sm leading-7 mt-4">
                                We're always ready to listen. Reach out to us
                                through any of the following channels.
                            </p>

                            <div className="mt-10 space-y-8">

                                {contactInfo.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4"
                                    >

                                        <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-white/15 text-xl">
                                            {item.icon}
                                        </div>

                                        <div>
                                            <h3 className="font-semibold">
                                                {item.title}
                                            </h3>

                                            {item.link ? (
                                                <a
                                                    href={item.link}
                                                    className="text-blue-100 text-sm mt-1 block hover:text-white transition"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="text-blue-100 text-sm mt-1">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>

                                    </div>
                                ))}

                            </div>

                            <div className="mt-12 pt-7 border-t border-white/20">

                                <h3 className="font-semibold text-lg">
                                    Customer Support
                                </h3>

                                <p className="text-blue-100 text-sm mt-2 leading-6">
                                    Your satisfaction matters to us.
                                    We aim to provide a smooth and
                                    enjoyable shopping experience.
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Right Contact Form */}
                    <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10">

                        <div className="mb-8">

                            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">
                                Send a Message
                            </span>

                            <h2 className="text-3xl font-bold text-gray-900 mt-3">
                                We'd Love to Hear From You
                            </h2>

                            <p className="text-gray-500 text-sm mt-3 leading-6">
                                Fill out the form below and tell us how
                                we can help you.
                            </p>

                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* Name and Email */}
                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                    />
                                </div>

                            </div>

                            {/* Subject */}
                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is your query about?"
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            {/* Message */}
                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="6"
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />

                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-lg transition duration-300 shadow-md shadow-blue-100"
                            >
                                {loading ? "Opening..." : "Send Message"}

                                <FaPaperPlane />
                            </button>

                            <p className="text-xs text-gray-400">
                                Submitting this form will open your default
                                email application.
                            </p>

                        </form>

                    </div>

                </div>

            </section>

            {/* FAQ Section */}
            <section className="max-w-7xl mx-auto px-5 pb-20">

                <div className="text-center mb-12">

                    <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">
                        Help & Support
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                        How Can We Help You?
                    </h2>

                    <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm leading-6">
                        Find assistance with common shopping-related
                        questions and concerns.
                    </p>

                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {faqs.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition duration-300"
                        >

                            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl">
                                {item.icon}
                            </div>

                            <h3 className="font-bold text-gray-900 mt-5">
                                {item.question}
                            </h3>

                            <p className="text-gray-500 text-sm leading-6 mt-3">
                                {item.answer}
                            </p>

                        </div>
                    ))}

                </div>

            </section>

            {/* Bottom CTA */}
            <section className="px-5 pb-16">

                <div className="max-w-7xl mx-auto bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-8 md:p-12 text-center text-white">

                    <FaHeadset className="text-4xl mx-auto text-blue-200" />

                    <h2 className="text-2xl md:text-3xl font-bold mt-5">
                        Still Have Questions?
                    </h2>

                    <p className="text-blue-100 text-sm mt-3 max-w-xl mx-auto leading-6">
                        Our team is always happy to assist you.
                        Reach out to us and we'll do our best to help.
                    </p>

                    <a
                        href="mailto:support@shopnext.com"
                        className="inline-flex items-center gap-3 mt-7 bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    >
                        Contact Support
                        <FaEnvelope />
                    </a>

                </div>

            </section>

        </div>
    );
}

export default Contact;
