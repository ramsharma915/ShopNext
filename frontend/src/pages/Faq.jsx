import { useState } from "react";
import {
    FaChevronDown,
    FaSearch,
    FaQuestionCircle
} from "react-icons/fa";

function FAQ() {

    const [activeIndex, setActiveIndex] = useState(null);
    const [search, setSearch] = useState("");

    const faqData = [
        {
            category: "Orders",
            questions: [
                {
                    question: "How can I place an order on ShopNext?",
                    answer: "Browse our products, select the product you want, add it to your cart and proceed to checkout. Enter your delivery details and confirm your order."
                },
                {
                    question: "How can I track my order?",
                    answer: "You can track your order by visiting the My Orders section in your account and checking the latest order status."
                },
                {
                    question: "Can I cancel my order?",
                    answer: "Order cancellation depends on the current order status. Please contact our support team for assistance."
                }
            ]
        },
        {
            category: "Payments",
            questions: [
                {
                    question: "What payment methods are available?",
                    answer: "Available payment methods will be displayed during checkout. These may include online payment options and Cash on Delivery, depending on availability."
                },
                {
                    question: "Is my payment information secure?",
                    answer: "We aim to protect your information through secure payment processing and appropriate security measures."
                },
                {
                    question: "What should I do if my payment fails?",
                    answer: "Check your payment details and bank status. If the amount was deducted but the order was not confirmed, contact our support team."
                }
            ]
        },
        {
            category: "Shipping & Delivery",
            questions: [
                {
                    question: "How long does delivery take?",
                    answer: "Delivery time depends on your location and product availability. The estimated delivery date will be shown during checkout or in your order details."
                },
                {
                    question: "Do you offer free shipping?",
                    answer: "ShopNext offers free shipping on orders of ₹999 or above. Orders below ₹999 have a shipping charge of ₹49."
                },
                {
                    question: "What if my order is delayed?",
                    answer: "You can check your order status from your account or contact our support team for an update."
                }
            ]
        },
        {
            category: "Returns & Refunds",
            questions: [
                {
                    question: "Can I return a product?",
                    answer: "Return eligibility depends on the product and applicable return policy. Please contact our support team for return assistance."
                },
                {
                    question: "How long does a refund take?",
                    answer: "Refund processing time depends on the payment method and applicable refund process."
                },
                {
                    question: "What if I receive a damaged product?",
                    answer: "Please contact our support team with your order details and relevant product images so the issue can be reviewed."
                }
            ]
        },
        {
            category: "Account",
            questions: [
                {
                    question: "How can I create a ShopNext account?",
                    answer: "Click on the Register option, enter your required details and complete the verification process to create your account."
                },
                {
                    question: "I forgot my password. What should I do?",
                    answer: "Use the Forgot Password option on the login page and follow the instructions to reset your password."
                },
                {
                    question: "Can I update my account information?",
                    answer: "Yes, you can update the available personal information from your profile section."
                }
            ]
        }
    ];

    const filteredFAQs = faqData.map((category) => ({
        ...category,
        questions: category.questions.filter((faq) =>
            faq.question.toLowerCase().includes(search.toLowerCase()) ||
            faq.answer.toLowerCase().includes(search.toLowerCase())
        )
    })).filter((category) => category.questions.length > 0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20 px-5">

                <div className="max-w-4xl mx-auto text-center">

                    <FaQuestionCircle className="text-5xl mx-auto text-blue-200" />

                    <h1 className="text-4xl md:text-5xl font-bold mt-6">
                        Frequently Asked Questions
                    </h1>

                    <p className="text-blue-100 mt-5 text-base md:text-lg">
                        Find answers to common questions about shopping,
                        orders, payments and more.
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto mt-9 relative">

                        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setActiveIndex(null);
                            }}
                            placeholder="Search your question..."
                            className="w-full bg-white text-gray-800 rounded-xl py-4 pl-12 pr-5 outline-none shadow-lg"
                        />

                    </div>

                </div>

            </section>

            {/* FAQ Section */}
            <section className="py-16 px-5">

                <div className="max-w-4xl mx-auto">

                    {filteredFAQs.length === 0 ? (

                        <div className="text-center py-16">

                            <FaQuestionCircle className="text-5xl text-gray-300 mx-auto" />

                            <h2 className="text-xl font-bold text-gray-800 mt-5">
                                No Questions Found
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Try searching with a different keyword.
                            </p>

                        </div>

                    ) : (

                        filteredFAQs.map((category, categoryIndex) => (

                            <div key={categoryIndex} className="mb-10">

                                <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">

                                    <span className="w-2 h-7 bg-blue-600 rounded-full"></span>

                                    {category.category}

                                </h2>

                                <div className="space-y-3">

                                    {category.questions.map((faq, questionIndex) => {

                                        const index = `${categoryIndex}-${questionIndex}`;

                                        const isOpen = activeIndex === index;

                                        return (

                                            <div
                                                key={index}
                                                className={`bg-white border rounded-xl overflow-hidden transition ${
                                                    isOpen
                                                        ? "border-blue-500 shadow-md"
                                                        : "border-gray-200"
                                                }`}
                                            >

                                                <button
                                                    onClick={() => toggleFAQ(index)}
                                                    className="w-full flex items-center justify-between gap-4 text-left p-5"
                                                >

                                                    <span className="font-semibold text-gray-800">
                                                        {faq.question}
                                                    </span>

                                                    <FaChevronDown
                                                        className={`text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                                                            isOpen ? "rotate-180" : ""
                                                        }`}
                                                    />

                                                </button>

                                                {isOpen && (

                                                    <div className="px-5 pb-5">

                                                        <div className="border-t border-gray-100 pt-4">

                                                            <p className="text-gray-600 text-sm leading-7">
                                                                {faq.answer}
                                                            </p>

                                                        </div>

                                                    </div>

                                                )}

                                            </div>

                                        );

                                    })}

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </section>

            {/* Contact CTA */}
            <section className="px-5 pb-16">

                <div className="max-w-4xl mx-auto bg-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">

                    <h2 className="text-2xl md:text-3xl font-bold">
                        Still Have Questions?
                    </h2>

                    <p className="text-blue-100 mt-4">
                        Can't find the answer you're looking for?
                        Our support team is happy to help.
                    </p>

                    <a
                        href="/contact"
                        className="inline-block mt-7 bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    >
                        Contact Support
                    </a>

                </div>

            </section>

        </div>
    );
}

export default FAQ;
