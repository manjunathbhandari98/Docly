import { X } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const Sidebar = ({ isOpen, onClose }) => {
  const login = false;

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
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex w-full justify-between items-center p-4 shadow-sm">
          <Logo />
          <X onClick={onClose} className="cursor-pointer" />
        </div>
        <nav className="p-4 space-y-3">
          {links.map((link, index) => (
            <Link to={link.link} key={index} className="p-2 block">
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
