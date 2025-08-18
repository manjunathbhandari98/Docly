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
    <div className="p-10 w-full space-y-4">
      <h2 className="text-6xl font-bold text-center mt-10">
        Find and Book Trusted Doctors Near You
      </h2>
      <p className="text-2xl text-center">
        Fast, easy, and secure appointments anytime.
      </p>

      <div className="mt-10 px-5 rounded-xl md:bg-white shadow-xl mx-auto flex flex-col md:flex-row gap-3 max-w-5xl py-7 justify-around">
        {/* Speciality Dropdown */}
        <div className="border-gray-300 border rounded-xl p-2 bg-white shadow-sm">
          <select
            name="speciality"
            className="p-2 w-full bg-transparent outline-none border-none text-gray-700"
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
        <div className="border-gray-300 border rounded-xl p-2 bg-white flex items-center gap-1 shadow-sm">
          <MapPin className="text-gray-400" />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            name="location"
            className="p-2 w-full bg-transparent outline-none border-none text-gray-700"
            placeholder="Location"
          />
        </div>

        {/* Date Input */}
        <div className="border-gray-300 border rounded-xl p-2 bg-white flex items-center gap-1 shadow-sm">
          <Calendar className="text-gray-400" />
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            max={
              new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // +30 days
                .toISOString()
                .split("T")[0]
            }
            className="p-2 w-full bg-transparent outline-none border-none text-gray-700"
            type="date"
          />
        </div>

        {/* Search Button */}
        <div
          onClick={handleSearch}
          className="cursor-pointer text-white justify-center px-16 py-5 rounded-xl p-2 bg-blue-700 flex items-center gap-2 shadow-sm"
        >
          <Search />
          <h2 className="text-xl font-semibold">Search</h2>
        </div>
      </div>

      <Specialities />
    </div>
  );
};

export default FindDoctor;
