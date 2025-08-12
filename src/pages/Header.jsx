import { FolderClock, Heart, LogOut, Menu, Pill, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const Header = ({ onMenuClick }) => {
  const login = true;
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

  const profileOptions = [
    { name: "Profile", link: "/my-profile", icon: <User /> },
    { name: "History", link: "/my-history", icon: <FolderClock /> },
    { name: "Favorites", link: "/my-favorites", icon: <Heart /> },
    { name: "Prescriptions", link: "/my-prescriptions", icon: <Pill /> },
  ];

  const [profileSelected, setProfileSelected] = useState(false);

  // Pick correct links based on login state
  const links = login ? loggedNavlinks : navlinks;

  return (
    <div className="flex justify-between items-center p-3 shadow-md bg-[#fcfeff]">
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
        <div
          onClick={() => setProfileSelected(!profileSelected)}
          className="p-2 hidden md:flex relative"
        >
          <img src="/user.png" className="h-8 opacity-80 cursor-pointer" />
          {profileSelected && (
            <div className="bg-white p-2 absolute top-14 right-0 flex flex-col gap-2 rounded shadow-xl mx-2 w-[220px]">
              {profileOptions.map((option, index) => (
                <Link
                  to={option.link}
                  key={index}
                  className="flex text-black gap-5 rounded hover:bg-gray-100 p-4"
                >
                  {option.icon}
                  <h4 className="text-sm">{option.name}</h4>
                </Link>
              ))}
              <div className="flex gap-5 text-red-600 rounded p-4 cursor-pointer hover:bg-red-200 hover:text-black">
                <LogOut />
                <h4 className="text-sm ">Logoout</h4>
              </div>
            </div>
          )}
        </div>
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
