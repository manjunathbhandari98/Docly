import { Calendar, MapPin, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Specialities from "../components/find-doctor/Specialities";

const FindDoctor = () => {
  const navigate = useNavigate();

  const specialityOptions = [
    { id: 1, option: "Cardiology", value: "cardiology" },
    { id: 2, option: "Dermatology", value: "dermatology" },
    { id: 3, option: "Pediatrics", value: "pediatrics" },
    { id: 4, option: "Orthopedics", value: "orthopedics" },
    { id: 5, option: "Neurology", value: "neurology" },
    { id: 6, option: "Ophthalmology", value: "ophthalmology" },
    { id: 7, option: "Psychiatry", value: "psychiatry" },
    { id: 8, option: "ENT (Ear, Nose, Throat)", value: "ent" },
    { id: 9, option: "General Surgery", value: "general-surgery" },
    { id: 10, option: "Dentistry", value: "dentistry" },
  ];

  const [selectedSpeciality, setSelectedSpeciality] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const handleSearch = () => {
    if (selectedSpeciality && location && date) {
      navigate(
        `/find-doctor/location/${location}/speciality/${selectedSpeciality}/date/${date}`
      );
    } else {
      alert("Please fill all the fields before searching.");
    }
  };

  return (
    <div className="px-4 md:px-10 w-full space-y-6">
      {/* Heading */}
      <h2 className="text-3xl md:text-5xl font-bold text-center mt-10 leading-tight">
        Find and Book Trusted Doctors Near You
      </h2>
      <p className="text-base md:text-xl text-center text-gray-600">
        Fast, easy, and secure appointments anytime.
      </p>

      {/* Search Card */}
      <div className="mt-8 md:bg-white md:shadow-lg md:rounded-2xl p-5 md:p-8 max-w-5xl mx-auto space-y-7 md:space-y-0 md:flex md:gap-4 md:items-center">
        {/* Speciality Dropdown */}
        <div className="border border-gray-300 rounded-xl p-3 flex-1 bg-white flex items-center">
          <select
            name="speciality"
            className="w-full bg-transparent outline-none text-gray-700 text-sm md:text-base"
            value={selectedSpeciality}
            onChange={(e) => setSelectedSpeciality(e.target.value)}
          >
            <option value="" disabled>
              Select Speciality
            </option>
            {specialityOptions.map((item) => (
              <option key={item.id} value={item.value}>
                {item.option}
              </option>
            ))}
          </select>
        </div>

        {/* Location Input */}
        <div className="border border-gray-300 rounded-xl p-3 flex-1 bg-white flex items-center gap-2">
          <MapPin className="text-gray-400 w-5 h-5" />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="w-full bg-transparent outline-none text-gray-700 text-sm md:text-base"
          />
        </div>

        {/* Date Input */}
        <div className="border border-gray-300 rounded-xl p-3 flex-1 bg-white flex items-center gap-2">
          <Calendar className="text-gray-400 w-5 h-5" />
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            type="date"
            min={new Date().toISOString().split("T")[0]}
            max={
              new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // +30 days
                .toISOString()
                .split("T")[0]
            }
            className="w-full bg-transparent outline-none text-gray-700 text-sm md:text-base"
          />
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="w-full md:w-auto flex justify-center items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm md:text-base shadow-md hover:bg-blue-700 transition-colors"
        >
          <Search className="w-5 h-5" />
          Search
        </button>
      </div>

      {/* Specialities Section */}
      <Specialities />
    </div>
  );
};

export default FindDoctor;
