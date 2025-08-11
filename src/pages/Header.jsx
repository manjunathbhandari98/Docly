import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const Header = ({ onMenuClick }) => {
  const login = false;
  const [activeLink, setActiveLink] = useState(null);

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

  // Pick correct links based on login state
  const links = login ? loggedNavlinks : navlinks;

  return (
    <div className="flex justify-between items-center p-3 shadow-md bg-white">
      {/* Mobile menu button */}
      <button onClick={onMenuClick} className="p-2 md:hidden">
        <Menu size={28} />
      </button>

      {/* Logo */}
      <Logo />

      {/* Desktop nav */}
      <div className="gap-10 hidden md:flex">
        {links.map((link, index) => (
          <Link
            to={link.link}
            onClick={() => setActiveLink(index)}
            key={index}
            className={`font-semibold text-md cursor-pointer hover:text-blue-900 transition-transform ${
              activeLink === index ? "text-blue-900 scale-105" : ""
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex md:hidden"></div>

      {login ? (
        <div>Profile</div>
      ) : (
        <div className="md:flex gap-5 hidden items-center">
          <button className="border-1 cursor-pointer px-5 py-2 rounded font-semibold">
            Login
          </button>
          <button className="bg-blue-700 cursor-pointer px-5 py-2.5 rounded font-semibold text-white">
            Signup
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
