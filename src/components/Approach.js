import React from "react";
import stemImg from "../assets/stem_based_approach.jpg";

const Approach = () => {
  return (
    <section className="relative bg-violet-100 py-20 px-6 overflow-hidden">
      {/* Decorative Background Circle */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-200 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-ubuntu text-blue-600">
            STEM-Based Approach for{" "}
            <span className="text-[#ff7722]">Tomorrow's Leaders</span>
          </h2>
          <div className="w-20 h-1 bg-[#ff7722] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
          {/* Image Section */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-violet-300 rounded-full blur-2xl opacity-30"></div>
              <img
                src={stemImg}
                alt="STEM Approach"
                className="relative w-72 md:w-96 h-72 md:h-96 object-cover rounded-full border-8 border-white shadow-md"
              />
            </div>
          </div>

          {/* Text Section */}
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <p className="text-sm md:text-base font-medium text-slate-700 leading-relaxed">
              Our{" "}
              <span className="font-semibold">
                STEM (Science, Technology, Engineering and Mathematics)
              </span>{" "}
              based learning is carefully designed to be both theoretical and
              practical, encouraging students to learn concepts and immediately
              apply them in real-world scenarios.
            </p>

            <p className="text-sm md:text-base font-semibold text-slate-800 leading-relaxed">
              The focus is on problem-solving, critical thinking, creativity,
              and collaborative work, providing students with the opportunity to
              understand the complexities of technology while nurturing their
              ability to innovate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
