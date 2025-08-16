import { Coins, Hospital, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const DoctorCard = ({ info }) => {
  const navigate = useNavigate();
  return (
    <div className="md:p-6 p-4 rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 md:max-w-sm w-full">
      {/* Profile Section */}
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="w-28 h-28 rounded-full overflow-hidden ring-4 ring-blue-100">
          <img
            src={info.profileImage}
            alt={info.name}
            className="object-cover w-full h-full"
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900">{info.name}</h2>
        <h3 className="text-lg font-semibold text-blue-600">
          {info.specialistIn}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <Star className="text-yellow-500 fill-yellow-500" size={18} />
          <span className="font-medium text-gray-800">{info.rating}</span>
          <span className="text-gray-500">({info.totalReviews} reviews)</span>
        </div>

        {/* Clinic */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Hospital size={18} />
          <span>{info.hospitalName}</span>
        </div>

        {/* Fees */}
        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Coins size={18} />
          <span>₹{info.consultationFees} / Session</span>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => {
            navigate(`/doctor/${info.id}`);
          }}
          className="mt-4 w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors duration-300"
        >
          View Doctor
        </button>
      </div>
    </div>
  );
};

export default DoctorCard;
