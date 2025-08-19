import { HelpCircle, Mail, MessageSquare, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-blue-50/30 min-h-screen">
      {/* Hero */}
      <div className="text-center py-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <h1 className="text-4xl font-bold mb-3">Contact Support</h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          Need help with booking, payments, or doctor queries? Our support team
          is always ready to assist you.
        </p>
      </div>

      {/* Contact Options */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
          <Phone className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="font-semibold text-lg">Helpline</h3>
          <p className="text-gray-600">+91 98765 43210</p>
          <p className="text-sm text-gray-500">Mon-Sat, 9 AM - 8 PM</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
          <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold text-lg">Email Support</h3>
          <p className="text-gray-600">support@docfinder.com</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
          <MessageSquare className="w-8 h-8 text-purple-600 mx-auto mb-3" />
          <h3 className="font-semibold text-lg">Live Chat</h3>
          <p className="text-gray-600">Available in app</p>
          <p className="text-sm text-gray-500">Response within 5 mins</p>
        </div>
      </div>

      {/* Quick Help / FAQs */}
      <div className="max-w-5xl mx-auto px-6 mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-6 h-6 text-blue-600" /> Quick Help
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              q: "How do I book a doctor appointment?",
              a: "Go to Find Doctor → Select your doctor → Choose date → Confirm booking.",
            },
            {
              q: "How can I cancel or reschedule?",
              a: "Go to My Appointments → Select your appointment → Choose Cancel or Reschedule.",
            },
            {
              q: "What if the doctor cancels?",
              a: "You will be notified immediately and can rebook with another doctor.",
            },
            {
              q: "How do I get a refund?",
              a: "Refunds are processed within 3-5 business days to your original payment method.",
            },
          ].map((faq, index) => (
            <div
              key={index}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-gray-800">{faq.q}</h3>
              <p className="text-gray-600 text-sm mt-2">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Still need help? Send us a message
        </h2>
        <form className="space-y-5">
          <div>
            <label className="block text-gray-600 font-medium mb-2">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
