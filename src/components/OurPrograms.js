import React, { useState } from "react";
import {
  FaRobot,
  FaMicrochip,
  FaPlane,
  FaVrCardboard,
  FaPrint,
  FaCode,
  FaPlus,
  FaMinus,
  FaArrowRight,
  FaLightbulb,
} from "react-icons/fa";

// Program Assets
import roboticsImg from "../assets/robotics.jpg";
import iotImg from "../assets/iot.jpg";
import droneImg from "../assets/P31.jpg";
import arvrImg from "../assets/6.png";
import printingImg from "../assets/P52.jpg";
import codingImg from "../assets/coding.jpg";

const OurPrograms = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const programData = [
    {
      title: "Robotics & Automation",
      icon: <FaRobot />,
      description:
        "Mechatronics and AI applications for modern industry automation.",
      image: roboticsImg,
      tag: "Tech",
    },
    {
      title: "IoT & Smart Tech",
      icon: <FaMicrochip />,
      description: "Interconnected systems and smart device communication.",
      image: iotImg,
      tag: "Cloud",
    },
    {
      title: "Drone Engineering",
      icon: <FaPlane />,
      description: "Flight mechanics and autonomous programming for aerospace.",
      image: droneImg,
      tag: "Aero",
    },
    {
      title: "AR/VR Development",
      icon: <FaVrCardboard />,
      description: "Immersive digital universes and spatial computing.",
      image: arvrImg,
      tag: "Meta",
    },
    {
      title: "3D Design & Printing",
      icon: <FaPrint />,
      description: "Digital concepts to physical reality using CAD tools.",
      image: printingImg,
      tag: "Build",
    },
    {
      title: "Coding & Software",
      icon: <FaCode />,
      description: "Scalable software and complex logic problem solving.",
      image: codingImg,
      tag: "Code",
    },
  ];

  const faqData = [
    {
      q: "What age groups do you serve?",
      a: "K-12 students (6-18 years). We customize complexity based on age and skill level.",
    },
    {
      q: "What languages are taught?",
      a: "Scratch/Blockly for beginners; Python, C++, and JavaScript for advanced learners.",
    },
    {
      q: "How long are the courses?",
      a: "3 to 12 months. Includes industry-recognized certificates and project portfolios.",
    },
    {
      q: "Is hardware provided?",
      a: "Yes. All kits (Arduino, sensors, drones) are provided and kept by the students.",
    },
  ];

  return (
    <div className="bg-white font-sans text-slate-800">
      {/* SECTION 1: PROGRAMS GRID */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10 border-b border-slate-100 pb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Our <span className="text-orange-500">Programs</span>
            </h2>
            <p className="text-base text-slate-500 mt-1">
              Hands-on technical mastery for 21st-century skills.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-orange-400 hover:shadow-md transition-all group"
            >
              <div className="h-40 relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-orange-500 text-xl">{item.icon}</span>
                  <h3 className="text-lg font-bold leading-tight text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                  {item.description}
                </p>
                <button className="text-xs font-bold uppercase tracking-widest text-orange-600 flex items-center gap-2 hover:text-orange-700 transition-all">
                  View Details <FaArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WAVE TRANSITION */}
      <div className="w-full leading-[0] fill-slate-50">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="block w-full h-10"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
        </svg>
      </div>

      <section className="bg-purple-100 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-2xl shadow-md mb-4">
              <FaLightbulb className="text-purple-600 text-xl" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Common Questions
            </h2>

            <p className="text-slate-600 mt-3 text-sm md:text-base max-w-xl mx-auto">
              Clear answers to help you understand everything quickly and
              easily.
            </p>
          </div>

          {/* FAQ Container */}
          <div className="space-y-5">
            {faqData.map((faq, i) => (
              <div
                key={i}
                className={`bg-white/90 backdrop-blur-sm rounded-2xl border transition-all duration-300
          ${
            openFaq === i
              ? "border-purple-300 shadow-lg"
              : "border-purple-200 hover:shadow-md"
          }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span
                    className={`text-base md:text-lg font-semibold transition-colors duration-200
              ${openFaq === i ? "text-purple-700" : "text-slate-800"}
              `}
                  >
                    {faq.q}
                  </span>

                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-300
              ${
                openFaq === i
                  ? "bg-purple-600 text-white rotate-180"
                  : "bg-purple-100 text-purple-600"
              }`}
                  >
                    {openFaq === i ? (
                      <FaMinus size={12} />
                    ) : (
                      <FaPlus size={12} />
                    )}
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`px-6 transition-all duration-300 overflow-hidden ${
                    openFaq === i
                      ? "max-h-60 opacity-100 pb-6"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="border-t border-purple-100 pt-4">
                    <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurPrograms;
