import { Link } from "react-router-dom";
import Doctors from "./Doctors";

const Banner = () => {
  return (
    <>
      <div className="md:h-[540px] h-[300px] bg-gradient-to-t from-[#a2d9ff] via-[#c5e7ff] to-[#fbfdff] w-full">
        <div className="flex justify-around h-full w-full items-center">
          <div className="flex flex-col items-center text-center">
            <h2 className="md:text-5xl text-2xl font-bold text-center">
              Schedule Your Appointment
            </h2>
            <p className="mt-5 px-10 md:text-xl text-lg font-semibold italic">
              Find a Doctor and book your next appointment with ease
            </p>
            <Link
              to={"/find-doctor"}
              className="mt-10 bg-white rounded-full px-10 py-3 shadow-2xl text-xl
              "
            >
              Find a Doctor
            </Link>
          </div>
          <Doctors />
        </div>
      </div>
    </>
  );
};

export default Banner;
