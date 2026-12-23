import { useState } from "react";
import {
  FaTruck,
  FaBox,
  FaMapMarkerAlt,
  FaClock,
  FaShippingFast,
  FaCheckCircle,
  FaQuestionCircle,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Shipping() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const shippingSteps = [
    {
      icon: <FaCheckCircle />,
      title: "Order Placed",
      desc: "Your order is successfully received.",
    },
    {
      icon: <FaBox />,
      title: "Order Processing",
      desc: "We prepare and pack your products.",
    },
    {
      icon: <FaTruck />,
      title: "Shipped",
      desc: "Your package is handed over to our delivery partner.",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Delivered",
      desc: "Your order reaches your doorstep.",
    },
  ];

  const faqs = [
    {
      question: "How long does delivery take?",
      answer:
        "Delivery time depends on your location. Orders are generally expected to arrive within 3–7 business days after dispatch.",
    },
    {
      question: "What are the shipping charges?",
      answer:
        "Orders of ₹999 or more qualify for free shipping. For orders below ₹999, a shipping fee of ₹49 applies.",
    },
    {
      question: "Can I track my order?",
      answer:
        "Once your order is shipped, tracking details will be shared with you. You can use those details to check your delivery status.",
    },
    {
      question: "Do you deliver on weekends?",
      answer:
        "Weekend delivery depends on the availability and service of the delivery partner in your area.",
    },
    {
      question: "What if my order is delayed?",
      answer:
        "If your order is delayed beyond the expected delivery date, please contact our support team for assistance.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20 px-5">
        <div className="max-w-6xl mx-auto text-center">

          <div className="flex justify-center mb-5">
            <FaShippingFast className="text-6xl" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Shipping & Delivery
          </h1>

          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            We make sure your shopping experience is smooth,
            convenient and hassle-free. Get your favourite
            products delivered right to your doorstep.
          </p>

        </div>
      </section>

      {/* Shipping Information */}
      <section className="max-w-6xl mx-auto px-5 py-16">

        <div className="grid md:grid-cols-3 gap-7">

          {/* Delivery Time */}
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">

            <div className="w-16 h-16 mx-auto bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl mb-5">
              <FaClock />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Delivery Time
            </h3>

            <p className="text-gray-600">
              Estimated delivery within 3–7 business days after dispatch.
            </p>

          </div>

          {/* Shipping Charges */}
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">

            <div className="w-16 h-16 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl mb-5">
              <FaTruck />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Shipping Charges
            </h3>

            <p className="text-gray-600">
              Free shipping on orders above ₹999.
              Orders below ₹999 have a ₹49 shipping fee.
            </p>

          </div>

          {/* Safe Delivery */}
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">

            <div className="w-16 h-16 mx-auto bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-2xl mb-5">
              <FaBox />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Safe Packaging
            </h3>

            <p className="text-gray-600">
              We aim to ensure that your products are packed
              carefully before dispatch.
            </p>

          </div>

        </div>
      </section>

      {/* How Shipping Works */}
      <section className="bg-white py-16 px-5">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              How Shipping Works
            </h2>

            <p className="text-gray-500">
              Follow your order through these simple steps.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {shippingSteps.map((step, index) => (

              <div key={index} className="text-center">

                <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-5">
                  {step.icon}
                </div>

                <div className="text-sm text-blue-600 font-semibold mb-2">
                  STEP {index + 1}
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>

      {/* Shipping Policy */}
      <section className="max-w-6xl mx-auto px-5 py-16">

        <div className="bg-blue-50 rounded-2xl p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Shipping Policy
          </h2>

          <div className="space-y-5 text-gray-600">

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                1. Order Processing
              </h3>
              <p>
                After placing an order, it will be processed and
                prepared for shipment. Processing time may vary
                depending on product availability.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                2. Delivery Address
              </h3>
              <p>
                Please provide a complete and correct delivery
                address along with your contact details to avoid
                delivery issues.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                3. Delivery Delays
              </h3>
              <p>
                Delivery may take longer due to weather conditions,
                public holidays or other unexpected circumstances.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                4. Order Tracking
              </h3>
              <p>
                Tracking information will be provided once the
                order has been dispatched, where tracking is
                supported by the delivery partner.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FAQs */}
      <section className="bg-white py-16 px-5">

        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-10">

            <FaQuestionCircle className="text-4xl text-blue-600 mx-auto mb-4" />

            <h2 className="text-3xl font-bold text-gray-800">
              Shipping FAQs
            </h2>

            <p className="text-gray-500 mt-3">
              Find answers to common shipping questions.
            </p>

          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (

              <div
                key={index}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >

                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left p-5 font-semibold text-gray-800 hover:bg-blue-50 transition"
                >

                  <span>{faq.question}</span>

                  <span className="text-xl text-blue-600">
                    {openFAQ === index ? "−" : "+"}
                  </span>

                </button>

                {openFAQ === index && (

                  <div className="px-5 pb-5 text-gray-600 text-sm leading-7">
                    {faq.answer}
                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16 px-5 text-center text-white">

        <h2 className="text-3xl font-bold mb-4">
          Need Help With Your Delivery?
        </h2>

        <p className="text-blue-100 mb-7">
          Our support team is here to help you with your queries.
        </p>

        <Link
          to="/contact"
          className="inline-block bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Contact Support
        </Link>

      </section>

    </div>
  );
}

export default Shipping;
