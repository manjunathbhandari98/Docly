import { Funnel } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import DoctorCard from "../components/find-doctor/DoctorCard";
import { doctors } from "./../data/doctors";

const Doctorslist = () => {
  const { location } = useParams();
  const { speciality } = useParams();
  const { date } = useParams();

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

  const doctorAvailablities = [
    "Any Time",
    "Today",
    "Tommarrow",
    "This Week",
    "This Month",
  ];

  const feeRanges = [
    "150 and Below",
    "150 - 200",
    "200 - 500",
    "500 and Above",
  ];

  const sortBy = ["Rating", "Price", "Experience"];

  const [selectedSpeciality, setSelectedSpeciality] = useState("");

  return (
    <div className="md:p-14 p-3 w-full space-y-10 ">
      <div className="flex flex-col gap-3">
        <h2 className="text-3xl font-bold">Find Doctors</h2>
        <p className="text-lg text-gray-700">
          Discover and book appointments with trusted healthcare professionals
        </p>
      </div>

      <div className="flex gap-4">
        {/* Desktop Filter */}
        <div className="w-1/3 h-auto md:block hidden bg-white rounded shadow p-8 space-y-6">
          <div className="flex gap-3 items-center">
            <Funnel color="blue" size={20} />
            <h2 className="text-[21px] text-black/80 font-semibold">Filters</h2>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold text-gray-700">Speciality</h1>
            <div className="border border-black/20 rounded-lg p-1">
              <select
                name="speciality"
                className=" p-3 w-full bg-transparent outline-none text-gray-700"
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
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold text-gray-700">Location</h1>
            <div className="border border-black/20 rounded-lg p-1">
              <input
                value={location}
                name="location"
                className="p-3 w-full bg-transparent outline-none border-none text-gray-700"
                placeholder="Enter Location"
              />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold text-gray-700">Availability</h1>
            <div className="border border-black/20 rounded-lg p-1">
              <select
                name="speciality"
                className=" p-3 w-full bg-transparent outline-none text-gray-700"
                value={selectedSpeciality}
                onChange={(e) => setSelectedSpeciality(e.target.value)}
              >
                <option value="" disabled>
                  {doctorAvailablities[0]}
                </option>
                {doctorAvailablities.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="font-semibold text-gray-700">Fee Range</h1>
            <div className="border border-black/20 rounded-lg p-1">
              <select
                name="speciality"
                className=" p-3 w-full bg-transparent outline-none text-gray-700"
              >
                <option value="" disabled>
                  Any Price
                </option>
                {feeRanges.map((item, index) => (
                  <option key={index} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button className="p-4 font-semibold bg-blue-600 text-white rounded-lg cursor-pointer text-lg w-full">
            Apply Filters
          </button>
        </div>
        {/* Doctor List */}
        <div className="w-full md:p-5">
          <div className="flex justify-between">
            <h2 className="text-lg text-black/50 font-medium">
              5 Doctors found
            </h2>
            <div className="border border-black/20 bg-white rounded-lg p-0.5">
              <select
                name="speciality"
                className=" p-2 w-full outline-none text-gray-700 font-medium"
                value={selectedSpeciality}
                onChange={(e) => setSelectedSpeciality(e.target.value)}
              >
                {sortBy.map((item, index) => (
                  <option
                    key={index}
                    value={item}
                    className="font-medium text-black/60"
                  >
                    Sort by {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 grid-cols-1 gap-10 md:gap-4 mt-5">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.id} info={doctor} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctorslist;
