import React, { useState } from "react";
import careerImg from "../assets/career.webp";
import CustomForm1 from "./CustomForm1";

const Careers = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const handleShowForm = (jobTitle) => {
    setSelectedJob(jobTitle);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
  };

  const jobOpenings = [
    {
      title: "Product Developers / Trainers",
      company: "STEM RoboAI",
      location: "Bangalore, India",
      experience: "0-2 years of experience",
      description:
        "STEM RoboAI is looking for passionate trainers for Robotics, IoT, AR/VR, Drones, 3D Printing, and AI. Training will be provided before deployment.",
    },
    {
      title: "Marketing Coordinators",
      company: "STEM RoboAI",
      location: "Bangalore, India",
      experience: "2-5 years of experience",
      description:
        "Drive our mission forward by engaging with the community and promoting our programs.",
    },
  ];

  return (
    <>
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
          <div className="bg-white w-[90%] md:w-[500px] p-6 rounded-xl shadow-xl relative">
            <CustomForm1 jobTitle={selectedJob} handleClose={handleCloseForm} />
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8">
        <div className="md:w-1/2 w-full text-center space-y-4">
          <h1 className="text-4xl font-bold text-blue-400">Careers</h1>
          <p className="text-black font-medium">
            We are always seeking talented individuals passionate about
            technology and education.
          </p>
          <p className="text-black font-medium">
            Join our team of innovators and educators!
          </p>
        </div>

        <div className="md:w-1/2 w-full flex justify-center mt-8 md:mt-0">
          <img
            src={careerImg}
            alt="Career"
            className="w-96 h-80 object-cover rounded-full"
          />
        </div>
      </div>

      <div className="bg-violet-100 p-8">
        <h2 className="text-3xl font-bold text-center text-blue-400 mb-8">
          Are You Ready To{" "}
          <span className="text-[#ff7722]">Join Our Team?</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {jobOpenings.map((job) => (
            <div
              key={job.title}
              className="bg-white p-6 rounded-lg shadow-md space-y-4"
            >
              <h3 className="text-xl font-semibold text-blue-400 text-center">
                {job.title}
              </h3>
              <p>
                <strong>Company:</strong> {job.company}
              </p>
              <p>
                <strong>Location:</strong> {job.location}
              </p>
              <p>
                <strong>Experience:</strong> {job.experience}
              </p>
              <p>{job.description}</p>

              <div className="flex justify-center">
                <button
                  onClick={() => handleShowForm(job.title)}
                  className="border-2 border-black bg-black text-white px-6 py-2 rounded-full hover:bg-blue-400 hover:border-blue-400 transition"
                >
                  Know More / Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Careers;
