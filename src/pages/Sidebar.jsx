import { User, X } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const Sidebar = ({ isOpen, onClose }) => {
  // Mock login state
  const login = true;
  const mockUser = { name: "John Doe", email: "john@example.com" };

  const navlinks = [
    { name: "Home", link: "/" },
    { name: "Find Doctor", link: "/find-doctor" },
    { name: "Services", link: "/services" },
    { name: "Contact", link: "/contact-us" },
  ];

  const loggedNavlinks = [
    { name: "Home", link: "/" },
    { name: "Find Doctor", link: "/find-doctor" },
    { name: "My Appointments", link: "/my-appointments" },
    { name: "Services", link: "/services" },
    { name: "Contact", link: "/contact-us" },
  ];

  const links = login ? loggedNavlinks : navlinks;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 z-20 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] md:w-1/3 bg-gray-100 z-30 shadow-lg
          flex flex-col justify-between
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex w-full justify-between items-center p-4 shadow-sm">
          <Logo />
          <X onClick={onClose} className="cursor-pointer" />
        </div>

        {/* Nav Links */}
        <nav className="p-4 space-y-3 flex-1">
          {links.map((link, index) => (
            <Link
              to={link.link}
              onClick={onClose}
              key={index}
              className="p-2 block hover:bg-gray-200 rounded"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Footer Section */}
        <div className="p-4">
          {login ? (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                <User className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="font-semibold">{mockUser.name}</p>
                <p className="text-sm text-gray-500">{mockUser.email}</p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col w-full space-y-3">
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-500 text-white text-center rounded-lg hover:bg-blue-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-gray-200 text-gray-800 text-center rounded-lg hover:bg-gray-300"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;
