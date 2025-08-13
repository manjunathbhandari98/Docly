const WhyChooseus = () => {
  return (
    <div className="md:pt-80 pt-20 py-10 w-full px-10 flex items-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mx-auto max-w-6xl">
        {/* Text Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-blue-600 font-bold uppercase tracking-wide">
            Why Choose Us
          </h3>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Your Trusted Partner in Healthcare
          </h2>
          <p className="text-gray-600 text-base leading-relaxed">
            Discover why thousands of patients trust our platform for their
            healthcare needs. From certified doctors to seamless booking, we
            make quality medical care accessible, reliable, and stress-free.
          </p>
          <button className="bg-blue-500 px-8 py-3 text-white w-38 cursor-pointer rounded-full">
            Learn More
          </button>
        </div>

        {/* Image Section */}
        <div className="relative md:flex hidden justify-end items-center">
          <div className="absolute w-92 h-92 bg-gray-200 rounded-full"></div>
          <div className="absolute w-80 h-80 bg-blue-600/50 rounded-full"></div>
          <div className="absolute w-60 h-60 bg-blue-300/50 rounded-full"></div>
          <img
            src="/female-doctor.png"
            alt="Doctor"
            className="relative z-10 w-84 h-auto object-cover rounded-b-full"
          />
          <div className="bg-white px-10 py-4 flex text-black absolute z-20 -right-20 bottom-20 shadow-2xl rounded-tl-2xl rounded-br-2xl flex-col gap-1">
            <h2 className="text-2xl font-semibold">50K+</h2>
            <p className="text-sm text-gray-500 font-semibold">
              Patients helped
            </p>
          </div>
          <div className="bg-white px-10 py-4 flex text-black absolute z-20 left-30 top-16 shadow-2xl rounded-tr-2xl rounded-bl-2xl flex-col gap-1">
            <h2 className="text-2xl font-semibold">100K+</h2>
            <p className="text-sm text-gray-500 font-semibold">
              Appointment Booked
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseus;
