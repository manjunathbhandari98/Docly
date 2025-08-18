import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import MyAppointments from "./pages/Appointments";
import DoctorProfile from "./pages/DoctorProfile";
import Doctorslist from "./pages/Doctorslist";
import FindDoctor from "./pages/FindDoctor";
import Footer from "./pages/Footer";
import Header from "./pages/Header";
import Home from "./pages/Home";
import Sidebar from "./pages/Sidebar";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-blue-50/50">
      {/* Header */}
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/find-doctor" element={<FindDoctor />} />
          <Route
            path="/find-doctor/location/:location/speciality/:speciality/date/:date"
            element={<Doctorslist />}
          />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
          <Route path="/my-appointments" element={<MyAppointments />} />
        </Routes>
      </main>

      {/* Footer (always at bottom) */}
      <Footer />
    </div>
  );
}

export default App;
