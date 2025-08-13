import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const Footer = () => {
  const socialLinks = [
    { title: "Instagram", icon: "/instagram.png" },
    { title: "X", icon: "/twitter-alt.png" },
    { title: "LinkedIn", icon: "/linkedin.png" },
    { title: "Whatsapp", icon: "/whatsapp.png" },
  ];

  const company = [
    { title: "About Us", link: "/about-us" },
    { title: "Careers", link: "/careers" },
    { title: "Blog/News", link: "/news" },
    { title: "Contact Us", link: "/contact-us" },
  ];

  const services = [
    { title: "Find a Doctor", link: "/find-doctor" },
    { title: "Book an Appointment", link: "/book-appointment" },
    { title: "Emergency Care", link: "/emergency-care" },
  ];

  const support = [
    { title: "Help Center", link: "/help-center" },
    { title: "FAQs", link: "/faqs" },
    { title: "Privacy Policy", link: "/privacy-policy" },
    { title: "Terms&Conditions", link: "/terms-and-conditions" },
  ];

  return (
    <div className="w-[90%]  mx-auto p-5 flex flex-col gap-10">
      <div className="w-full flex flex-col md:flex-row md:justify-between">
        <div className="flex flex-col gap-5">
          <Logo />
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="text-md font-bold">Company</h2>
          {company.map((item, index) => (
            <Link
              key={index}
              className="text-gray-700 hover:text-black font-medium"
            >
              {item.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="text-md font-bold">Services</h2>
          {services.map((item, index) => (
            <Link
              key={index}
              className="text-gray-700 hover:text-black font-medium"
            >
              {item.title}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="text-md font-bold">Support</h2>
          {support.map((item, index) => (
            <Link
              key={index}
              className="text-gray-700 hover:text-black font-medium"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
      <div className="bg-gray-600/40 h-[1px] w-full"></div>
      <div className="md:flex md:justify-between">
        <p className="text-gray-700 font-medium">
          {" "}
          © {new Date().getFullYear()} Docly All rights reserved.
        </p>
        <div className="flex gap-4">
          {socialLinks.map((link, index) => (
            <div
              key={index}
              title={link.title}
              className="flex cursor-pointer items-center justify-center bg-black rounded-full p-2"
            >
              <img src={link.icon} alt={link.title} className="p-0.5 w-5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
