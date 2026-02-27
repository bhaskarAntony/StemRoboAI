import React, { useState } from "react";
import emailjs from "@emailjs/browser";

const CustomForm = ({ jobTitle, handleClose }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const templateParams = {
      job_title: jobTitle,
      from_name: formData.username,
      from_email: formData.email,
      phone_number: formData.phone,
      message: formData.message,
    };

    emailjs
      .send(
        "service_0oq54wb", // replace with your service ID
        "template_qrr1ye9", // replace with your template ID
        templateParams,
        "a0jla4RQVkEnQgw8e", // replace with your public key
      )
      .then(
        () => {
          alert("Application submitted successfully!");
          setLoading(false);
          handleClose();
        },
        (error) => {
          console.error(error);
          alert("Something went wrong!");
          setLoading(false);
        },
      );
  };

  return (
    // <>
    //   <button
    //     onClick={handleClose}
    //     className="absolute top-3 right-3 text-red-500 font-bold text-lg"
    //   >
    //     ✕
    //   </button>

    //   <h2 className="text-2xl font-bold mb-4 text-center text-blue-400">
    //     Apply for {jobTitle}
    //   </h2>

    //   <form onSubmit={handleSubmit} className="space-y-4">
    //     <input
    //       type="text"
    //       name="username"
    //       placeholder="Full Name"
    //       required
    //       value={formData.username}
    //       onChange={handleChange}
    //       className="w-full border p-2 rounded"
    //     />

    //     <input
    //       type="email"
    //       name="email"
    //       placeholder="Email Address"
    //       required
    //       value={formData.email}
    //       onChange={handleChange}
    //       className="w-full border p-2 rounded"
    //     />

    //     <input
    //       type="tel"
    //       name="phone"
    //       placeholder="Phone Number"
    //       required
    //       value={formData.phone}
    //       onChange={handleChange}
    //       className="w-full border p-2 rounded"
    //     />

    //     <textarea
    //       name="message"
    //       placeholder="Your Message"
    //       rows="4"
    //       required
    //       value={formData.message}
    //       onChange={handleChange}
    //       className="w-full border p-2 rounded"
    //     />

    //     <button
    //       type="submit"
    //       disabled={loading}
    //       className="w-full bg-black text-white py-2 rounded hover:bg-blue-400 transition"
    //     >
    //       {loading ? "Sending..." : "Submit Application"}
    //     </button>
    //   </form>
    // </>

    //   <>
    // {/* 1. ELITE CLOSE BUTTON */}
    // <button
    //   onClick={handleClose}
    //   className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 z-20"
    // >
    //   <span className="text-xl font-light">✕</span>
    // </button>

    // {/* 2. BRANDED HEADING SECTION */}
    // <div className="mb-10 text-center relative z-10">
    //   <span className="text-[10px] font-black text-[#ff7722] uppercase tracking-[0.4em] mb-3 block">Application Portal</span>
    //   <h2 className="text-3xl md:text-4xl font-black text-[#60a5fa] tracking-tighter leading-tight">
    //     Apply for <br />
    //     <span className="text-slate-900 italic">{jobTitle}</span>
    //   </h2>
    //   <div className="mt-6 h-1.5 w-16 bg-[#60a5fa] mx-auto rounded-full opacity-20" />
    // </div>

    // {/* 3. HIGH-END FORM FIELD DESIGN */}
    // <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
    //   <div className="grid grid-cols-1 gap-5">

    //     {/* Full Name Input */}
    //     <div className="relative group">
    //       <input
    //         type="text"
    //         name="username"
    //         placeholder="Full Name"
    //         required
    //         value={formData.username}
    //         onChange={handleChange}
    //         className="w-full bg-slate-50 border-2 border-transparent px-6 py-4 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none shadow-sm"
    //       />
    //     </div>

    //     {/* Email Address Input */}
    //     <div className="relative group">
    //       <input
    //         type="email"
    //         name="email"
    //         placeholder="Email Address"
    //         required
    //         value={formData.email}
    //         onChange={handleChange}
    //         className="w-full bg-slate-50 border-2 border-transparent px-6 py-4 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none shadow-sm"
    //       />
    //     </div>

    //     {/* Phone Number Input */}
    //     <div className="relative group">
    //       <input
    //         type="tel"
    //         name="phone"
    //         placeholder="Phone Number"
    //         required
    //         value={formData.phone}
    //         onChange={handleChange}
    //         className="w-full bg-slate-50 border-2 border-transparent px-6 py-4 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none shadow-sm"
    //       />
    //     </div>

    //     {/* Message Textarea */}
    //     <div className="relative group">
    //       <textarea
    //         name="message"
    //         placeholder="Your Message"
    //         rows="4"
    //         required
    //         value={formData.message}
    //         onChange={handleChange}
    //         className="w-full bg-slate-50 border-2 border-transparent px-6 py-5 rounded-[2rem] text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none shadow-sm resize-none"
    //       />
    //     </div>
    //   </div>

    //   {/* 4. PROFESSIONAL BRANDED SUBMIT BUTTON */}
    //   <button
    //     type="submit"
    //     disabled={loading}
    //     className="
    //       group relative w-full overflow-hidden
    //       bg-[#ff7722] hover:bg-[#60a5fa]
    //       text-white font-black text-xs uppercase tracking-[0.3em]
    //       py-5 rounded-2xl
    //       transition-all duration-500 ease-out
    //       shadow-xl shadow-[#ff7722]/20 hover:shadow-[#60a5fa]/30
    //       active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed
    //     "
    //   >
    //     <span className="relative z-10 flex items-center justify-center gap-3">
    //       {loading ? (
    //         <>
    //           <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
    //             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
    //             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    //           </svg>
    //           Processing...
    //         </>
    //       ) : (
    //         <>
    //           Submit Application
    //           <span className="group-hover:translate-x-1 transition-transform">→</span>
    //         </>
    //       )}
    //     </span>
    //     {/* Subtle Button Shine Effect */}
    //     <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] -translate-x-[150%] transition-transform duration-1000 group-hover:translate-x-[250%]" />
    //   </button>
    // </form>
    //   </>

    //     <>
    //       {/* 1. BLURRED BACKDROP (The background when form is open) */}
    // <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md transition-all duration-500">

    //   {/* 2. COMPACT FORM CONTAINER (Reduced Height & Professional Shadow) */}
    //   <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-[3rem] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border border-slate-100 scrollbar-hide">

    //     {/* Close Button */}
    //     <button
    //       onClick={handleClose}
    //       className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 z-20"
    //     >
    //       <span className="text-xl font-light">✕</span>
    //     </button>

    //     {/* Branded Heading */}
    //     <div className="mb-8 text-center">
    //       <span className="text-[10px] font-black text-[#ff7722] uppercase tracking-[0.4em] mb-2 block">Registration</span>
    //       <h2 className="text-2xl md:text-3xl font-black text-[#60a5fa] tracking-tighter leading-tight">
    //         Apply for <span className="text-slate-900 italic">{jobTitle}</span>
    //       </h2>
    //     </div>

    //     {/* Form - Kept your original logic and placeholders */}
    //     <form onSubmit={handleSubmit} className="space-y-4">
    //       <div className="grid grid-cols-1 gap-4">

    //         <input
    //           type="text"
    //           name="username"
    //           placeholder="Full Name"
    //           required
    //           value={formData.username}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border-2 border-transparent px-5 py-3.5 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none text-sm"
    //         />

    //         <input
    //           type="email"
    //           name="email"
    //           placeholder="Email Address"
    //           required
    //           value={formData.email}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border-2 border-transparent px-5 py-3.5 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none text-sm"
    //         />

    //         <input
    //           type="tel"
    //           name="phone"
    //           placeholder="Phone Number"
    //           required
    //           value={formData.phone}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border-2 border-transparent px-5 py-3.5 rounded-2xl text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none text-sm"
    //         />

    //         <textarea
    //           name="message"
    //           placeholder="Your Message"
    //           rows="3"
    //           required
    //           value={formData.message}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border-2 border-transparent px-5 py-4 rounded-[1.5rem] text-slate-700 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-300 outline-none resize-none text-sm"
    //         />
    //       </div>

    //       {/* Branded Action Button */}
    //       <button
    //         type="submit"
    //         disabled={loading}
    //         className="
    //           group relative w-full overflow-hidden
    //           bg-[#ff7722] hover:bg-[#60a5fa]
    //           text-white font-black text-[10px] uppercase tracking-[0.3em]
    //           py-4 rounded-xl
    //           transition-all duration-500
    //           shadow-lg shadow-[#ff7722]/20 hover:shadow-[#60a5fa]/30
    //           active:scale-[0.98] disabled:opacity-50
    //         "
    //       >
    //         <span className="relative z-10 flex items-center justify-center gap-3">
    //           {loading ? "Processing..." : "Submit Application"}
    //         </span>
    //         <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] -translate-x-[150%] transition-transform duration-1000 group-hover:translate-x-[250%]" />
    //       </button>
    //     </form>
    //   </div>
    // </div>

    //     </>

    //     <>
    //  {/* 1. MINIMALIST BACKDROP (Reduced 2px Blur) */}
    // <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-500 overflow-y-auto">

    //   {/* 2. EXECUTIVE FORM CONTAINER (No Internal Scroll - Fits Content) */}
    //   <div className="relative w-full max-w-lg bg-white rounded-md p-10 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.2)] border border-slate-200">

    //     {/* Minimalist Close Button */}
    //     <button
    //       onClick={handleClose}
    //       className="absolute top-5 right-5 text-slate-400 hover:text-red-600 transition-colors duration-200 z-20"
    //     >
    //       <span className="text-2xl font-light leading-none">✕</span>
    //     </button>

    //     {/* Header Section - High Professional Contrast */}
    //     <div className="mb-10 text-center">
    //        <span className="text-[10px] font-black text-[#ff7722] uppercase tracking-[0.4em] mb-3 block">Recruitment Portal</span>
    //       <h2 className="text-3xl font-black text-[#60a5fa] tracking-tighter leading-tight">
    //         Apply for <br />
    //         <span className="text-slate-900 italic">{jobTitle}</span>
    //       </h2>
    //       <div className="mt-6 h-[1px] w-20 bg-slate-200 mx-auto" />
    //     </div>

    //     {/* Form Body - Now standard flow (No scrollbar) */}
    //     <form onSubmit={handleSubmit} className="space-y-5">
    //       <div className="grid grid-cols-1 gap-5">

    //         <input
    //           type="text"
    //           name="username"
    //           placeholder="Full Name"
    //           required
    //           value={formData.username}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border border-slate-200 px-5 py-3.5 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-1 focus:ring-[#60a5fa] transition-all duration-200 outline-none text-sm"
    //         />

    //         <input
    //           type="email"
    //           name="email"
    //           placeholder="Email Address"
    //           required
    //           value={formData.email}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border border-slate-200 px-5 py-3.5 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-1 focus:ring-[#60a5fa] transition-all duration-200 outline-none text-sm"
    //         />

    //         <input
    //           type="tel"
    //           name="phone"
    //           placeholder="Phone Number"
    //           required
    //           value={formData.phone}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border border-slate-200 px-5 py-3.5 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-1 focus:ring-[#60a5fa] transition-all duration-200 outline-none text-sm"
    //         />

    //         <textarea
    //           name="message"
    //           placeholder="Your Message"
    //           rows="4"
    //           required
    //           value={formData.message}
    //           onChange={handleChange}
    //           className="w-full bg-slate-50 border border-slate-200 px-5 py-4 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-1 focus:ring-[#60a5fa] transition-all duration-200 outline-none resize-none text-sm"
    //         />
    //       </div>

    //       {/* PROFESSIONAL BRANDED BUTTON */}
    //       {/* <button
    //         type="submit"
    //         disabled={loading}
    //         className="
    //           group relative w-full overflow-hidden
    //           bg-[#ff7722] hover:bg-[#60a5fa]
    //           text-white font-black text-xs uppercase tracking-[0.3em]
    //           py-5 rounded-sm
    //           transition-all duration-300
    //           shadow-lg hover:shadow-[#ff7722]/30
    //           active:scale-[0.99] disabled:opacity-50
    //         "
    //       >
    //         <span className="relative z-10 flex items-center justify-center gap-3">
    //           {loading ? "SENDING..." : "SUBMIT APPLICATION"}
    //           {!loading && <span className="group-hover:translate-x-1 transition-transform">→</span>}
    //         </span>
    //       </button> */}

    //         <button
    //         type="submit"
    //         disabled={loading}
    //         className="
    //           group relative w-full overflow-hidden
    //           bg-[#ff7722] hover:bg-[#60a5fa]
    //           text-white font-black text-[10px] uppercase tracking-[0.3em]
    //           py-4 rounded-xl
    //           transition-all duration-500
    //           shadow-lg shadow-[#ff7722]/20 hover:shadow-[#60a5fa]/30
    //           active:scale-[0.98] disabled:opacity-50
    //         "
    //       >
    //         <span className="relative z-10 flex items-center justify-center gap-3">
    //           {loading ? "Processing..." : "Submit Application"}
    //         </span>
    //         <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] -translate-x-[150%] transition-transform duration-1000 group-hover:translate-x-[250%]" />
    //       </button>
    //     </form>
    //   </div>
    // </div>

    //     </>
    <>
      {/* 1. MINIMALIST BACKDROP (Reduced 2px Blur) */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px] transition-opacity duration-500">
        {/* 2. FIXED-HEIGHT CONTAINER (Strictly No Scroll) */}
        <div className="relative w-full max-w-lg bg-white rounded-sm p-8 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.2)] border border-slate-200 overflow-hidden">
          {/* Minimalist Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-600 transition-colors duration-200 z-30"
          >
            <span className="text-2xl font-light leading-none">✕</span>
          </button>

          <div className="mb-10 text-center">
            <span className="text-[10px] font-black text-[#ff7722] uppercase tracking-[0.4em] mb-3 block">
              Recruitment Portal
            </span>
            <h2 className="text-3xl font-black text-[#60a5fa] tracking-tighter leading-tight">
              {" "}
              Apply for <br />
              <span className="text-slate-900 italic">{jobTitle}</span>
            </h2>
            <div className="mt-6 h-[1px] w-20 bg-slate-200 mx-auto" />
          </div>

          {/* Form Body - Fixed Layout (No overflow/scroll) */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="username"
                placeholder="Full Name"
                required
                value={formData.username}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-200 outline-none text-sm"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-200 outline-none text-sm"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-200 outline-none text-sm"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="3"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm text-slate-800 font-medium placeholder:text-slate-400 focus:bg-white focus:border-[#60a5fa] focus:ring-0 transition-all duration-200 outline-none resize-none text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
             group relative w-full overflow-hidden
             bg-[#ff7722] hover:bg-[#60a5fa]
             text-white font-black text-[10px] uppercase tracking-[0.3em]
            py-4 rounded-xl
            transition-all duration-500
             shadow-lg shadow-[#ff7722]/20 hover:shadow-[#60a5fa]/30
             active:scale-[0.98] disabled:opacity-50"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {loading ? "Processing..." : "Submit Application"}
              </span>
              <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] -translate-x-[150%] transition-transform duration-1000 group-hover:translate-x-[250%]" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default CustomForm;
