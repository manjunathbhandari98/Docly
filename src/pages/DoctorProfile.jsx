import {
  Award,
  Calendar,
  Clock,
  Hospital,
  Languages,
  Star,
  Users,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { doctors } from "../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === parseInt(id));
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header Section */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center md:items-start">
        {/* Profile Image */}
        <div className="w-40 h-40 rounded-full overflow-hidden ring-4 ring-blue-100 flex-shrink-0">
          <img
            src={doctor.profileImage}
            alt={doctor.name}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Info */}
        <div className="flex-1 space-y-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{doctor.name}</h2>
            <p className="text-xl text-blue-600 font-semibold">
              {doctor.specialistIn}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 text-gray-700">
            <Star className="text-yellow-500 fill-yellow-500" size={20} />
            <span className="font-semibold">{doctor.rating}</span>
            <span className="text-gray-500">
              ({doctor.totalReviews} reviews)
            </span>
          </div>

          {/* Hospital */}
          <div className="flex items-center gap-2 text-gray-600">
            <Hospital size={18} />
            <span>{doctor.hospitalName}</span>
          </div>

          {/* Fees & Experience */}
          <div className="flex flex-wrap gap-4 text-gray-700 text-sm">
            <p>
              <strong>Fees:</strong> ₹{doctor.consultationFees}
            </p>
            <p>
              <strong>Experience:</strong> {doctor.experienceYears} years
            </p>
            <p>
              <strong>Patients Treated:</strong> {doctor.totalPatientsTreated}+
            </p>
          </div>

          {/* Book Appointment Button */}
          <button className="mt-4 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors duration-300">
            Book Appointment
          </button>
        </div>
      </div>

      {/* About Doctor */}
      <div className="bg-white shadow-md rounded-2xl p-6">
        <h3 className="text-2xl font-bold mb-3">About Doctor</h3>
        <p className="text-gray-700 leading-relaxed">{doctor.aboutDoctor}</p>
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
          <span>
            <strong>Languages:</strong>{" "}
            {doctor.otherInfo.languagesSpoken.join(", ")}
          </span>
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
  );
};

export default DoctorProfile;
