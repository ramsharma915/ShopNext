import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUndo,
  FaMoneyBillWave,
  FaBoxOpen,
  FaCheckCircle,
  FaClock,
  FaHeadset,
  FaQuestionCircle,
} from "react-icons/fa";

function Return() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const returnSteps = [
    {
      icon: <FaBoxOpen />,
      title: "Request a Return",
      desc: "Contact our support team and share your order details.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Return Approval",
      desc: "Our team will review your return request.",
    },
    {
      icon: <FaUndo />,
      title: "Product Pickup",
      desc: "The eligible product will be collected from your address.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Refund Processed",
      desc: "Your refund will be initiated after product verification.",
    },
  ];

  const faqs = [
    {
      question: "How many days do I have to return a product?",
      answer:
        "You can request a return within 7 days of receiving your order, subject to the product's return eligibility.",
    },
    {
      question: "How long does a refund take?",
      answer:
        "After the returned product is received and verified, the refund will be initiated. The time taken to reflect the amount depends on your payment method and bank.",
    },
    {
      question: "Can I return a damaged product?",
      answer:
        "Yes. If you receive a damaged or defective product, contact our support team with clear photos and your order details.",
    },
    {
      question: "Can I exchange a product?",
      answer:
        "Exchange requests are subject to product availability and approval by our support team.",
    },
    {
      question: "Can I cancel my order?",
      answer:
        "You can contact our support team to request cancellation. Cancellation may not be possible once the order has been shipped.",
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

          <FaUndo className="text-6xl mx-auto mb-6" />

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Return & Refund Policy
          </h1>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Your satisfaction matters to us. Learn about our return,
            replacement and refund process.
          </p>

        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-5 py-16">

        <div className="grid md:grid-cols-3 gap-7">

          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">

            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl">
              <FaClock />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              7-Day Return Window
            </h3>

            <p className="text-gray-600">
              Return requests can be submitted within 7 days
              of receiving eligible products.
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">

            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl">
              <FaMoneyBillWave />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Easy Refund Process
            </h3>

            <p className="text-gray-600">
              Approved refunds are initiated after the returned
              product has been verified.
            </p>

          </div>

          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">

            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-5 text-2xl">
              <FaHeadset />
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Customer Support
            </h3>

            <p className="text-gray-600">
              Our support team can help you with return
              and refund-related queries.
            </p>

          </div>

        </div>

      </section>

      {/* Return Process */}
      <section className="bg-white py-16 px-5">

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              How Returns Work
            </h2>

            <p className="text-gray-500">
              Follow these simple steps to request a return.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {returnSteps.map((step, index) => (

              <div key={index} className="text-center">

                <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-5">
                  {step.icon}
                </div>

                <p className="text-sm font-semibold text-blue-600 mb-2">
                  STEP {index + 1}
                </p>

                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>

                <p className="text-gray-500 text-sm leading-6">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Return Eligibility */}
      <section className="max-w-6xl mx-auto px-5 py-16">

        <div className="grid md:grid-cols-2 gap-8">

          {/* Eligible */}
          <div className="bg-green-50 rounded-2xl p-8">

            <div className="flex items-center gap-3 mb-6">
              <FaCheckCircle className="text-green-600 text-2xl" />

              <h2 className="text-2xl font-bold text-gray-800">
                Eligible for Return
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">

              <li>✓ Product received in damaged condition.</li>

              <li>✓ Wrong product delivered.</li>

              <li>✓ Defective or non-working product.</li>

              <li>✓ Product meets the applicable return conditions.</li>

              <li>✓ Return request submitted within the return window.</li>

            </ul>

          </div>

          {/* Not Eligible */}
          <div className="bg-red-50 rounded-2xl p-8">

            <div className="flex items-center gap-3 mb-6">
              <FaBoxOpen className="text-red-600 text-2xl" />

              <h2 className="text-2xl font-bold text-gray-800">
                Not Eligible for Return
              </h2>
            </div>

            <ul className="space-y-4 text-gray-700">

              <li>✕ Products returned after the return window.</li>

              <li>✕ Products damaged due to misuse.</li>

              <li>✕ Products missing original accessories.</li>

              <li>✕ Products without required proof of purchase.</li>

              <li>✕ Products marked as non-returnable.</li>

            </ul>

          </div>

        </div>

      </section>

      {/* Refund Information */}
      <section className="bg-white py-16 px-5">

        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-10">

            <FaMoneyBillWave className="text-5xl text-green-600 mx-auto mb-4" />

            <h2 className="text-3xl font-bold text-gray-800">
              Refund Policy
            </h2>

          </div>

          <div className="bg-gray-50 rounded-2xl p-8 space-y-5">

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                Refund Approval
              </h3>

              <p className="text-gray-600">
                Refunds are processed after the returned product
                has been received and inspected.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                Refund Method
              </h3>

              <p className="text-gray-600">
                Refunds will generally be issued through the original
                payment method, subject to payment provider support.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                Refund Timeline
              </h3>

              <p className="text-gray-600">
                Once approved, the refund will be initiated.
                The time taken to reflect the amount depends on
                your bank or payment provider.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                Shipping Charges
              </h3>

              <p className="text-gray-600">
                Shipping charges and return shipping costs will be
                handled according to the applicable return policy.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-5 py-16">

        <div className="text-center mb-10">

          <FaQuestionCircle className="text-4xl text-blue-600 mx-auto mb-4" />

          <h2 className="text-3xl font-bold text-gray-800">
            Return & Refund FAQs
          </h2>

          <p className="text-gray-500 mt-3">
            Common questions answered for your convenience.
          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden"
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

      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 py-16 px-5 text-center text-white">

        <h2 className="text-3xl font-bold mb-4">
          Need Help With a Return?
        </h2>

        <p className="text-blue-100 mb-7">
          Contact our support team. We are happy to help you.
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

export default Return;
