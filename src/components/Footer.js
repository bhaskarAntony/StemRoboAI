import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaChevronRight,
} from "react-icons/fa";
import logo from "../assets/logo_white_bg.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social media configuration with official brand colors + REAL LINKS
  const socialLinks = [
    {
      icon: <FaFacebookF />,
      color: "#1877F2",
      link: "https://www.facebook.com/stemrobo",
      name: "Facebook",
    },
    {
      icon: <FaInstagram />,
      color: "#E4405F",
      link: "https://www.instagram.com/stemrobo", // Update if you have exact handle (not clearly found)
      name: "Instagram",
    },
    {
      icon: <FaLinkedinIn />,
      color: "#0A66C2",
      link: "https://www.linkedin.com/company/stemrobo",
      name: "LinkedIn",
    },
    {
      icon: <FaYoutube />,
      color: "#FF0000",
      link: "https://www.youtube.com/results?search_query=stemrobo", // Replace with actual channel e.g. https://www.youtube.com/@stemrobo if it exists
      name: "YouTube",
    },
  ];

  return (
    <footer className="relative bg-[#0f172a] text-slate-300 font-poppins pt-20 pb-10 overflow-hidden">
      {/* Visual Accent: Top Decorative Wave or Slant */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg
          className="relative block w-full h-[50px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#ffffff"
            opacity="0.05"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* 1. BRAND STORY */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1.5 rounded-xl shadow-lg shadow-blue-500/20">
                <img
                  src={logo}
                  alt="STEM RoboAI"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                STEM <span className="text-blue-500">RoboAI</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              At STEM RoboAI, we revolutionize education by integrating
              cutting-edge technology with hands-on innovation. Our programs in
              Robotics, AI, IoT, Drone Technology, AR, VR, and 3D Printing
              inspire creativity and critical thinking.
            </p>
            
            {/* SOCIAL MEDIA LINKS - UPDATED WITH REAL LINKS */}
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  style={{ backgroundColor: item.color }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl text-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:brightness-110"
                >
                  <span className="text-lg">{item.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* 2. QUICK NAV (Focus on Services) */}
          <div className="lg:ml-8">
            <h4 className="text-white font-semibold mb-6 text-lg">
              Our Expertise
            </h4>
            <ul className="space-y-4">
              {[
                "Robotics & AI",
                "IoT Solutions",
                "Drone Technology",
                "AR & VR Labs",
                "3D Printing",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center group cursor-pointer hover:text-blue-400 transition-colors"
                >
                  <FaChevronRight className="text-[10px] mr-2 text-blue-500 group-hover:translate-x-1 transition-transform" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CONTACT INFO (Modern Card Style) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold mb-6 text-lg">
              Contact Us
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700 hover:border-blue-500/50 transition-all group">
                <a href="tel:+919663131857" className="flex items-start space-x-4">
                  <FaPhoneAlt className="text-blue-500 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
                      Call Us
                    </p>
                    <p className="text-sm text-slate-200">+91 - 9663131857</p>
                  </div>
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700 hover:border-blue-500/50 transition-all group">
                <div className="flex items-start space-x-4">
                  <FaEnvelope className="text-blue-500 mt-1 group-hover:scale-110 transition-transform" />
                  <div className="overflow-hidden">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
                      Email
                    </p>
                    <a href="mailto:ceo@stemroboai.com" className="text-sm text-slate-200 truncate block hover:text-blue-400">
                      ceo@stemroboai.com
                    </a>
                    <a href="mailto:stemroboaiblr@gmail.com" className="text-[11px] text-slate-400 truncate block hover:text-blue-400">
                      stemroboaiblr@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2 p-4 rounded-2xl bg-slate-800/40 border border-slate-700 hover:border-blue-500/50 transition-all group">
                <div className="flex items-start space-x-4">
                  <FaMapMarkerAlt className="text-blue-500 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">
                      Location
                    </p>
                    <p className="text-sm text-slate-200">
                      Ashwathnagar, RMV 2nd Stage, Bangalore, India
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-500 uppercase tracking-widest font-medium">
          <p>© {currentYear} STEM RoboAI. Shaping Tomorrow's Minds.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;