import { CalendarClock, ClipboardMinus, Clock, Smartphone } from "lucide-react";

const Services = () => {
  const services = [
    {
      service: "Appointment Booking",
      description:
        "Quickly search, compare, and book appointments with trusted doctors in your area—anytime, anywhere.",
      icon: <CalendarClock />,
    },
    {
      service: "Online Consultation",
      description:
        "Connect with licensed doctors via secure video calls for expert advice without leaving your home.",
      icon: <Smartphone />,
    },
    {
      service: "24/7 Service",
      description:
        "Get round-the-clock assistance for booking, rescheduling, or resolving any medical queries anytime, anywhere.",
      icon: <Clock />,
    },
    {
      service: "Lab Test Bookings",
      description:
        "Book diagnostic tests from certified labs and get your reports delivered digitally.",
      icon: <ClipboardMinus />,
    },
  ];

  return (
    <div className="flex justify-center items-center md:w-[80%] w-full rounded-2xl top-130 left-40 p-8 md:absolute bg-gradient-to-br from-blue-50 to-white shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-md hover:shadow-xl hover:scale-105 transform transition-all duration-300"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-blue-700 text-white shadow-md">
              {service.icon}
            </div>
            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              {service.service}
            </h2>
            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
