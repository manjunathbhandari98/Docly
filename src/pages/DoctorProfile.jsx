import {
  Award,
  BadgeIndianRupee,
  Calendar,
  Clock,
  Hospital,
  Languages,
  Mail,
  MapPin,
  Phone,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { doctors } from "../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === parseInt(id));
  return (
    <div className="max-w-full md:mx-10">
      <div className="grid grid-cols-1 md:grid-cols-[4fr_2fr] items-start">
        <div className="p-6 space-y-8">
          {/* Header Section */}
          <div className="flex flex-col gap-5 bg-white shadow-lg rounded-2xl p-6 ">
            <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
              {/* Profile Image */}
              <div className="w-40 h-40 rounded-full overflow-hidden ring-4 ring-blue-100 flex-shrink-0">
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Info */}
              <div className="flex-1 space-y-4 mx-4 mt-2">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {doctor.name}
                  </h2>
                  <p className="text-xl text-blue-600 font-semibold">
                    {doctor.specialistIn}
                  </p>
                  <div className="flex justify-between w-full items-center p-6 bg-white">
                    {/* Rating */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        <h2 className="text-lg font-semibold">
                          {doctor.rating}
                        </h2>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {doctor.totalReviews} reviews
                      </p>
                    </div>

                    {/* Experience */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1">
                        <Clock className="w-5 h-5 text-gray-500" />
                        <h2 className="text-lg font-semibold">
                          {doctor.experienceYears}
                        </h2>
                      </div>
                      <p className="text-gray-600 text-sm">Years Exp.</p>
                    </div>

                    {/* Fees */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1">
                        <BadgeIndianRupee className="w-5 h-5 text-gray-500" />
                        <h2 className="text-lg font-semibold">
                          ₹{doctor.consultationFees}
                        </h2>
                      </div>
                      <p className="text-gray-600 text-sm">Consultation</p>
                    </div>

                    {/* Patients */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-1">
                        <Stethoscope className="w-5 h-5 text-gray-500" />
                        <h2 className="text-lg font-semibold">
                          {doctor.totalPatientsTreated}
                        </h2>
                      </div>
                      <p className="text-gray-600 text-sm">Patients</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className=" text-zinc-700 space-y-2 p-4">
              <div className="flex gap-3 items-center">
                <Hospital size={16} />
                <p>{doctor.hospitalName}</p>
              </div>
              <div className="flex gap-3 items-center">
                <MapPin size={16} />
                <p>Chouki Nagar, Opposite Busstand - New Delhi</p>
              </div>
              <div className="flex gap-3 items-center">
                <Mail size={16} />
                <p>drchandraprabha@info.com</p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone size={16} />
                <p>+91 987654321</p>
              </div>
            </div>
          </div>

          {/* About Doctor */}
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-3">About Doctor</h3>
            <p className="text-gray-700 leading-relaxed">
              {doctor.aboutDoctor}
            </p>
          </div>

          {/* Availability */}
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-3">Availability</h3>
            <div className="flex items-center gap-3 text-gray-700 mb-2">
              <Clock size={20} />
              <span>{doctor.timings}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Calendar size={20} />
              <span>{doctor.availableDays.join(", ")}</span>
            </div>
          </div>

          {/* Education */}
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h3 className="text-2xl font-bold mb-3">Education</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {doctor.degrees.map((deg, index) => (
                <li key={index}>
                  <span className="font-semibold">{deg.degree}</span> –{" "}
                  {deg.college}
                </li>
              ))}
            </ul>
          </div>

          {/* Other Info */}
          <div className="bg-white shadow-md rounded-2xl p-6 space-y-4">
            <h3 className="text-2xl font-bold mb-3">Other Information</h3>

            {/* Languages */}
            <div className="flex items-center gap-2 text-gray-700">
              <Languages size={20} />
              <div className="flex gap-3 items-center">
                <strong>Languages: </strong>
                <div className="flex gap-2 mt-2">
                  {doctor.otherInfo.languagesSpoken.map((language, index) => (
                    <div
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-500 rounded-full"
                    >
                      {language}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className="flex items-center gap-2 text-gray-700">
              <Award size={20} />
              <span>
                <strong>Awards:</strong> {doctor.otherInfo.awards.join(", ")}
              </span>
            </div>

            {/* Memberships */}
            <div className="flex items-center gap-2 text-gray-700">
              <Users size={20} />
              <span>
                <strong>Memberships:</strong>{" "}
                {doctor.otherInfo.memberships.join(", ")}
              </span>
            </div>
          </div>
        </div>

        {/* Book Appointement */}
        <div className="bg-white my-6 rounded-2xl p-6 shadow-lg w-full md:max-w-md max-w-lg mx-auto space-y-5 h-auto">
          {/* Title */}
          <h2 className="text-2xl font-semibold text-gray-800">
            Book Appointment
          </h2>

          {/* Date Picker */}
          <div>
            <label
              htmlFor="date"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Select Date
            </label>
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <input
                type="date"
                name="date"
                id="date"
                min={new Date().toISOString().split("T")[0]}
                max={
                  new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // +30 days
                    .toISOString()
                    .split("T")[0]
                }
                className="w-full p-3 border-0 outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Fees Section */}
          <div className="flex justify-between items-center border-t pt-4">
            <h3 className="text-lg font-medium text-gray-500">
              Consultation Fee
            </h3>
            <h4 className="text-xl font-bold text-gray-800">
              ₹{doctor.consultationFees}
            </h4>
          </div>

          {/* Button */}
          <button className="w-full py-4 rounded-xl cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300">
            Continue to Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
