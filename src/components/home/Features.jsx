import { Calendar, Lock, Stethoscope } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "Easy Scheduling",
      description:
        "Quickly search, compare, and book appointments with trusted doctors in your area—anytime, anywhere.",
      icon: <Calendar />,
    },
    {
      title: "Trusted Doctors",
      description:
        "Quickly search, compare, and book appointments with trusted doctors in your area—anytime, anywhere.",
      icon: <Stethoscope />,
    },
    {
      title: "Secure Payment",
      description:
        "Quickly search, compare, and book appointments with trusted doctors in your area—anytime, anywhere.",
      icon: <Lock />,
    },
  ];
  return (
    <div className="max-w-5xl mx-auto py-20">
      <div className="flex md:flex-row flex-col justify-around gap-5">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 rounded-xl hover:scale-105 transform transition-all duration-300"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full border p-4 text-blue-800 shadow-md">
              {feature.icon}
            </div>
            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              {feature.title}
            </h2>
            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
