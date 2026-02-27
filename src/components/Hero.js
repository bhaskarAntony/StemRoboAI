import React, { useState } from "react";
import heroImg from "../assets/hero.png";
import CustomForm from "./CustomForm";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";

import * as LucideIcons from "lucide-react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import img0 from "../assets/logo_carousel.png";
import img1 from "../assets/1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.png";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";
import img9 from "../assets/9.webp";
import img10 from "../assets/10.jpg";
import img11 from "../assets/11.jpg";
import img12 from "../assets/12.jpg";
import img13 from "../assets/13.jpg";
import img14 from "../assets/14.jpg";
import img15 from "../assets/15.jpg";
import img16 from "../assets/16.png";
import img18 from "../assets/18.jpg";
import img19 from "../assets/19.jpg";
import img20 from "../assets/20.jpg";
import img21 from "../assets/21.jpg";

const images = [
  img0,
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  img15,
  img16,
  img18,
  img19,
  img20,
  img21,
];

const Hero = () => {
  const [showForm, setShowForm] = useState(false);

  const handleShowForm = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  // SAFE ICON PICKER: This prevents the "got: object" error if an icon is missing
  const Icon = ({ name, ...props }) => {
    const LucideIcon = LucideIcons[name];
    if (!LucideIcon || typeof LucideIcon !== "function") {
      return <span className="w-5 h-5 bg-gray-200 rounded-full inline-block" />;
    }
    return <LucideIcon {...props} />;
  };

  // SAFE IMAGE PICKER: Fixes [object Object] image issues
  const getImgSrc = (img) => {
    if (!img) return "";
    return typeof img === "object" ? img.default || Object.values(img)[0] : img;
  };

  return (
    <section className="relative min-h-screen bg-white overflow-hidden selection:bg-blue-100">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-[5%] left-[-5%] w-[500px] h-[500px] bg-orange-50 rounded-full blur-[100px] opacity-60" />
      </div>

      {/* --- Modal / Enquiry Form --- */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
            onClick={handleCloseForm}
          />
          <div className="bg-white rounded-3xl shadow-2xl relative z-10 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={handleCloseForm}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Icon name="X" size={24} className="text-gray-500" />
              </button>
            </div>
            {/* Safety check: Only render CustomForm if it's a valid component */}
            {typeof CustomForm === "function" ||
            typeof CustomForm === "object" ? (
              <CustomForm
                formType="enquiry"
                title="Enquiry Form"
                handleClose={handleCloseForm}
              />
            ) : (
              <div className="p-10 text-center">
                Form Component Loading Error
              </div>
            )}
          </div>
        </div>
      )}

      <div
        className={`container mx-auto px-4 md:px-8 pt-24 pb-16 relative z-10 transition-all ${showForm ? "blur-md" : ""}`}
      >
        <div className="relative overflow-hidden mb-20">
          <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 -z-10 w-72 h-72 bg-orange-50 rounded-full blur-3xl opacity-50" />

          <div className="grid lg:grid-cols-12 gap-20 items-center ">
            <div className="lg:col-span-7 space-y-10">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100/50">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
                </span>
                <span className="text-indigo-900 font-medium text-[11px] uppercase tracking-[0.15em]">
                  Next-Gen Learning Platform
                </span>
              </div>

              {/* Hero Heading */}
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                  Master the Art of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                    Digital Innovation
                  </span>
                </h1>

                <p className="text-lg text-slate-600 max-w-lg leading-relaxed font-light">
                  Bridge the gap between{" "}
                  <span className="font-semibold text-slate-900">
                    academic theory
                  </span>{" "}
                  and
                  <span className="italic text-slate-900">
                    {" "}
                    industry mastery
                  </span>
                  . Our ecosystem is engineered for the next generation of
                  technical leaders.
                </p>
              </div>

              {/* Action Group */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-4">
                <button
                  onClick={handleShowForm}
                  className="group relative px-8 py-4 bg-slate-900 text-white rounded-full font-semibold overflow-hidden transition-all hover:shadow-2xl hover:shadow-indigo-200 active:scale-95"
                >
                  <span className="relative z-10">Start Your Journey</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>

                <a
                  href="tel:+123456789"
                  className="flex items-center gap-4 py-2 group"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border border-slate-200 group-hover:border-indigo-600 group-hover:bg-indigo-50 transition-all duration-300">
                    <Icon
                      name="PhoneCall"
                      size={18}
                      className="text-slate-600 group-hover:text-indigo-600"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">
                      Expert Support
                    </p>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      Talk to an Advisor
                    </p>
                  </div>
                </a>
              </div>

              {/* Social Proof / Trust Bar */}
              <div className="pt-8 border-t border-slate-100 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Joined by{" "}
                  <span className="text-slate-900 font-bold">1,200+</span>{" "}
                  innovators this month
                </p>
              </div>
            </div>

            {/* Right Column: Visual Content */}
            <div className="lg:col-span-5 relative lg:mt-0 mt-12">
              <div className="relative z-10 group">
                {/* Decorative Glow */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/10 to-blue-500/10 rounded-[3rem] blur-2xl group-hover:opacity-100 transition-opacity" />

                {/* Main Image Container */}
                <div className="relative rounded-[2.5rem] overflow-hidden border border-white/50 shadow-2xl">
                  <img
                    src={getImgSrc(heroImg)}
                    alt="Innovation Lab"
                    className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-110"
                  />

                  {/* Glassmorphic Overlay Card */}
                  <div className="absolute bottom-6 right-6 left-6 p-6 backdrop-blur-md bg-white/80 border border-white/20 rounded-2xl shadow-xl animate-float">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                        <Icon name="CheckCircle2" size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">
                          Industry Certified
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">
                          Curriculum vetted by top tech firms
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimalist Background Accents */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-50 rounded-full blur-3xl opacity-60" />
              <div className="absolute top-1/2 -left-12 w-32 h-32 bg-blue-50 rounded-full blur-2xl opacity-60" />
            </div>
          </div>
        </div>

        {/* --- Showcase Section (Preserved Structure) --- */}
        <div className="mt-12 bg-slate-50/50 rounded-[3rem] p-6 md:p-12 lg:p-16 border border-slate-100">
          <div className="max-w-xl mb-12 text-center lg:text-left">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Our Innovation Showcase
            </h3>
            <p className="text-slate-500">
              Explore the environment where future creators are made.
            </p>
          </div>

          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 10,
              stretch: 0,
              depth: 150,
              modifier: 2.5,
              slideShadows: true,
            }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            modules={[EffectCoverflow, Autoplay, Pagination]}
            className="pb-16"
          >
            {images.map((image, index) => (
              <SwiperSlide
                key={index}
                className="max-w-[280px] md:max-w-[450px] lg:max-w-[600px]"
              >
                <div className="group relative overflow-hidden rounded-2xl shadow-2xl border-8 border-white">
                  <img
                    src={getImgSrc(image)}
                    alt={`Slide ${index}`}
                    className="w-full h-[200px] md:h-[300px] lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div>
                      <p className="text-orange-400 text-sm font-bold uppercase">
                        Campus Life
                      </p>
                      <p className="text-white text-xl font-bold">
                        Innovation Center Excellence
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce 4s infinite; }
        .swiper-pagination-bullet-active { background: #ff7722 !important; }
      `}</style>
    </section>
  );
};

export default Hero;
