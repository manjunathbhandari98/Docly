import {
  Calendar,
  Clock,
  CreditCard,
  Search,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";

const Services = () => {
  return (
    <div className="bg-blue-50/30 min-h-screen">
      {/* Hero Section */}
      <div className="text-center py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90">
          We make healthcare simple by helping you connect with the right doctor
          at the right time — anytime, anywhere.
        </p>
      </div>

      {/* Core Services */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: <Stethoscope className="w-10 h-10 text-blue-600" />,
            title: "Book Doctor Appointments",
            desc: "Find doctors by speciality, location, or availability and book hassle-free.",
          },
          {
            icon: <Video className="w-10 h-10 text-green-600" />,
            title: "Online Consultation",
            desc: "Consult verified doctors from the comfort of your home via video call.",
          },
          {
            icon: <Calendar className="w-10 h-10 text-purple-600" />,
            title: "Easy Scheduling",
            desc: "Choose the date & time that suits you best and get instant confirmation.",
          },
          {
            icon: <CreditCard className="w-10 h-10 text-pink-600" />,
            title: "Secure Payments",
            desc: "Pay online securely with multiple payment options including UPI & cards.",
          },
          {
            icon: <Search className="w-10 h-10 text-indigo-600" />,
            title: "Smart Doctor Search",
            desc: "Search doctors by speciality, ratings, or consultation fees with advanced filters.",
          },
          {
            icon: <ShieldCheck className="w-10 h-10 text-teal-600" />,
            title: "Verified Doctors",
            desc: "All doctors on our platform are verified professionals you can trust.",
          },
        ].map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 flex flex-col items-center justify-center rounded-xl shadow-md hover:shadow-lg transition text-center space-y-4"
          >
            {service.icon}
            <h3 className="font-semibold text-xl text-gray-800">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-white py-16 shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          How It Works
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6">
          {[
            {
              step: "1",
              title: "Search",
              desc: "Find the doctor you need based on location, speciality or symptoms.",
            },
            {
              step: "2",
              title: "Select",
              desc: "Choose a doctor by checking their profile, experience, and reviews.",
            },
            {
              step: "3",
              title: "Book",
              desc: "Pick a date & time slot and confirm your appointment instantly.",
            },
            {
              step: "4",
              title: "Consult",
              desc: "Visit in person or consult online at the scheduled time.",
            },
          ].map((step, index) => (
            <div
              key={index}
              className="text-center bg-blue-50 p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <div className="w-12 h-12 flex items-center justify-center mx-auto rounded-full bg-blue-600 text-white font-bold text-lg mb-4">
                {step.step}
              </div>
              <h3 className="font-semibold text-lg text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Clock className="w-10 h-10 text-blue-600" />,
              title: "24/7 Availability",
              desc: "Doctors and support team available around the clock.",
            },
            {
              icon: <ShieldCheck className="w-10 h-10 text-green-600" />,
              title: "Trusted Platform",
              desc: "Thousands of patients book appointments with confidence.",
            },
            {
              icon: <CreditCard className="w-10 h-10 text-purple-600" />,
              title: "Transparent Pricing",
              desc: "No hidden charges – pay only what you see.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl flex flex-col items-center justify-center shadow-md hover:shadow-lg transition"
            >
              {feature.icon}
              <h3 className="font-semibold text-xl text-gray-800 mt-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center py-16 bg-gradient-to-r from-blue-600 to-indigo-600 mb-20 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Book Your Appointment?
        </h2>
        <p className="mb-6 text-lg opacity-90">
          Find the right doctor today and take control of your health.
        </p>
        <a
          href="/find-doctor"
          className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg shadow hover:bg-gray-100 transition"
        >
          Find a Doctor
        </a>
      </div>
    </div>
  );
};

export default Services;
