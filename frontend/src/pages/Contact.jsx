import { useState } from "react";
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaPaperPlane,
    FaClock,
    FaHeadset
} from "react-icons/fa";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess("");

        try {
            // Connect your backend API here

            console.log(formData);

            setSuccess("Your message has been submitted successfully!");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const contactInfo = [
        {
            icon: <FaEnvelope />,
            title: "Email Us",
            value: "support@shopnext.com",
            link: "mailto:support@shopnext.com"
        },
        {
            icon: <FaPhone />,
            title: "Call Us",
            value: "+91 98765 43210",
            link: "tel:+919876543210"
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Visit Us",
            value: "New Delhi, India",
            link: null
        },
        {
            icon: <FaClock />,
            title: "Working Hours",
            value: "Mon - Sat, 9 AM - 6 PM",
            link: null
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20 px-5">
                <div className="max-w-7xl mx-auto text-center">

                    <span className="bg-white/15 px-5 py-2 rounded-full text-sm font-medium">
                        Contact ShopNext
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold mt-7">
                        Get In Touch With Us
                    </h1>

                    <p className="text-blue-100 max-w-2xl mx-auto mt-5 leading-7">
                        Have questions, feedback or need assistance?
                        Our team is here to help you. We'd love to hear from you!
                    </p>

                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16 px-5">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

                    {/* Contact Information */}
                    <div className="bg-blue-700 text-white rounded-2xl p-8">

                        <FaHeadset className="text-4xl text-blue-200" />

                        <h2 className="text-2xl font-bold mt-6">
                            Contact Information
                        </h2>

                        <p className="text-blue-100 text-sm mt-3 leading-6">
                            Feel free to contact us. We are always happy
                            to assist you with your shopping experience.
                        </p>

                        <div className="mt-10 space-y-8">

                            {contactInfo.map((item, index) => (
                                <div key={index} className="flex gap-4 items-start">

                                    <div className="w-11 h-11 flex-shrink-0 rounded-lg bg-white/15 flex items-center justify-center text-lg">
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

                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10">

                        <h2 className="text-2xl font-bold text-gray-900">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 text-sm mt-2">
                            Fill out the form below and we'll get back to you.
                        </p>

                        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Your Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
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
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                    />
                                </div>

                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help you?"
                                    required
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Write your message here..."
                                    required
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                                />
                            </div>

                            {success && (
                                <p className="text-green-600 text-sm font-medium">
                                    {success}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-3 rounded-lg font-semibold transition"
                            >
                                {loading ? "Sending..." : "Send Message"}
                                <FaPaperPlane />
                            </button>

                        </form>

                    </div>

                </div>

            </section>

            {/* Bottom CTA */}
            <section className="pb-16 px-5">
                <div className="max-w-7xl mx-auto bg-white border border-gray-100 rounded-2xl p-8 text-center">

                    <h2 className="text-2xl font-bold text-gray-900">
                        Thank You for Choosing ShopNext!
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Your satisfaction is our priority. Happy Shopping!
                    </p>

                </div>
            </section>

        </div>
    );
}

export default Contact;
