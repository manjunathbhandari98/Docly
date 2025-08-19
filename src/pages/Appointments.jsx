import { Calendar, Clock, Hospital } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyAppointments = ({
  appointments = [
    // {
    //   id: 1,
    //   doctor: {
    //     name: "Dr. Ananya Sharma",
    //     profileImage: "https://randomuser.me/api/portraits/women/44.jpg",
    //     specialistIn: "Cardiology",
    //     hospitalName: "Apollo Hospitals, Delhi",
    //   },
    //   date: "2025-08-20",
    //   time: "10:30 AM",
    // },
    // {
    //   id: 2,
    //   doctor: {
    //     name: "Dr. Ramesh Kumar",
    //     profileImage: "https://randomuser.me/api/portraits/men/22.jpg",
    //     specialistIn: "Dermatology",
    //     hospitalName: "Fortis Hospital, Bangalore",
    //   },
    //   date: "2025-08-25",
    //   time: "5:00 PM",
    // },
  ],
}) => {
  const navigate = useNavigate();
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>

      {appointments.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white shadow rounded-xl p-10 text-center">
          <img
            src="/no-task.png" // optional illustration
            alt="No Appointments"
            className="w-40 h-40 mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">No Appointments Yet</h2>
          <p className="text-gray-600 mb-6">
            Looks like you haven’t booked any appointments yet.
          </p>
          <button
            onClick={() => navigate("/find-doctor")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
          >
            Book a Doctor
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appt) => (
            <div
              key={appt.id}
              className="bg-white rounded-xl shadow p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              {/* Doctor Info */}
              <div className="flex gap-4 items-center">
                <img
                  src={appt.doctor.profileImage}
                  alt={appt.doctor.name}
                  className="w-20 h-20 rounded-full object-cover border"
                />
                <div>
                  <h2 className="text-lg font-bold">{appt.doctor.name}</h2>
                  <p className="text-blue-600 font-medium">
                    {appt.doctor.specialistIn}
                  </p>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <Hospital size={16} />
                    <span>{appt.doctor.hospitalName}</span>
                  </div>
                </div>
              </div>

              {/* Appointment Info */}
              <div className="flex flex-col gap-2 text-gray-700 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-blue-600" />
                  <span>{appt.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-blue-600" />
                  <span>{appt.time}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium">
                  Reschedule
                </button>
                <button className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-medium">
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
