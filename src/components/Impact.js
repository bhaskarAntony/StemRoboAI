// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/effect-fade';
// import 'swiper/css/autoplay';
import img1 from "../assets/newsImg1.jpg";
import img2 from "../assets/newsImg2.jpg";
import img3 from "../assets/newsImg3.jpg";
import img4 from "../assets/newsImg4.jpg";
import img5 from "../assets/newsImg5.jpg";

// const images = [img1, img2, img3, img4, img5];

// const Impact = () => {
//   return (
//     <div className="flex flex-col md:flex-row items-center md:gap-4 justify-between bg-white p-8">
//       <div className="w-full text-center md:text-center space-y-4">
//         <div className="relative inline-block">
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-ubuntu text-center text-blue-400 relative z-10">
//             News and Events
//           </h1>
//         </div>
//         <div className="py-4 w-full">
//           <Swiper
//             effect="fade"
//             grabCursor={true}
//             centeredSlides={true}
//             slidesPerView={1}
//             autoplay={{
//               delay: 4000,
//               disableOnInteraction: false,
//             }}
//             speed={800}
//             breakpoints={{
//               640: {
//                 slidesPerView: 1,
//                 spaceBetween: 20,
//               },
//               768: {
//                 slidesPerView: 1,
//                 spaceBetween: 30,
//               },
//               1024: {
//                 slidesPerView: 1,
//                 spaceBetween: 40,
//               },
//             }}
//             modules={[Autoplay]}
//             className="mySwiper"
//           >
//             {images.map((image, index) => (
//               <SwiperSlide key={index} className="flex justify-center">
//                 <img
//                   src={image}
//                   alt={`Slide ${index + 1}`}
//                   className="sm:w-[250px] sm:h-[200px] w-full h-[200px] md:w-[600px] md:h-[300px] lg:w-[720px] lg:h-[420px] object-fill rounded-lg border-2 border-[#ff7722]"
//                 />
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Impact;

import React from "react";
import { useNavigate } from "react-router-dom";

// Array of blog data
const blogData = [
  {
    id: 1,
    title: "Importance of Online Education",
    content: "Online education is changing the way we learn...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    detailPage: "/blog/1",
  },
  {
    id: 2,
    title: "Top 5 Skills for Students",
    content: "Students should focus on these skills...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    detailPage: "/blog/2",
  },
  {
    id: 3,
    title: "Benefits of E-Learning Platforms",
    content: "E-learning platforms provide flexibility...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    detailPage: "/blog/3",
  },
  {
    id: 4,
    title: "Career Opportunities in Tech",
    content: "Tech industry offers diverse opportunities...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    detailPage: "/blog/4",
  },
  {
    id: 5,
    title: "Time Management Tips for Students",
    content: "Managing time is key for academic success...",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    detailPage: "/blog/5",
  },
];

// BlogCard component inside same file for simplicity
// const BlogCard = ({ blog }) => {
//   const navigate = useNavigate();
//   return (
//     <div
//       className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:-translate-y-3 hover:shadow-2xl cursor-pointer"
//     >
//       <img
//         src={blog.image}
//         alt={blog.title}
//         className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
//       />
//       <div className="p-5">
//         <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
//         <p className="text-gray-600 text-sm mb-4">{blog.content}</p>
//         <button
//           onClick={() => navigate(blog.detailPage)}
//           className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
//         >
//           Read More
//         </button>
//       </div>
//     </div>
//   );
// };

const BlogCard = ({ blog, isHero }) => {
  const navigate = useNavigate();
  // HERO CARD DESIGN (The Heading Card)
  if (isHero) {
    return (
      <div className="md:col-span-2 relative h-[500px] rounded-[3.5rem] overflow-hidden group shadow-2xl transition-all duration-700 hover:shadow-[#60a5fa]/20">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          alt="News Hero"
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

        <div className="absolute inset-0 p-12 flex flex-col justify-end">
          {/* Sky Blue Badge */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-1 w-12 bg-[#60a5fa] rounded-full" />
            <span className="text-xs font-black text-[#60a5fa] uppercase tracking-[0.4em]">
              Latest Updates
            </span>
          </div>

          {/* Branded Heading */}
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">
            News and <span className="text-[#ff7722] italic">Events.</span>
          </h1>

          {/* 3-Line Content */}
          <p className="max-w-2xl text-slate-300 text-lg md:text-xl leading-relaxed mb-8 font-medium">
            Stay informed with our latest breakthroughs and upcoming community
            gatherings. <br />
            We are constantly evolving and looking for visionary minds to shape
            the future. <br />
            Explore our stories and discover where you fit in our growing team.
          </p>

          {/* Orange Accent Line */}
          <div className="h-2 w-32 bg-[#ff7722] rounded-full" />
        </div>
      </div>
    );
  }

  return (
    //  <div
    //       className="group relative h-full bg-white rounded-[2.5rem] p-4 transition-all duration-500 ease-out hover:bg-slate-50 border border-transparent hover:border-blue-100 flex flex-col"
    //     >
    //       {/* Visual Image Header */}
    //       <div className="relative h-64 w-full rounded-[2rem] overflow-hidden shadow-sm">
    //         <img
    //           src={blog.image}
    //           alt={blog.title}
    //           className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
    //         />
    //         {/* Modern floating badge */}
    //         <div className="absolute top-4 left-4 backdrop-blur-md bg-white/70 px-4 py-1.5 rounded-full border border-white/40 shadow-sm">
    //           <span className="text-[10px] font-bold text-gray-800 uppercase tracking-widest">Article</span>
    //         </div>
    //       </div>

    //       {/* Content area with refined spacing */}
    //       <div className="flex-grow px-4 pt-8 pb-4">
    //         <h3 className="text-2xl font-black text-slate-800 leading-[1.1] mb-4 group-hover:text-blue-600 transition-colors duration-300">
    //           {blog.title}
    //         </h3>
    //         <p className="text-slate-500 text-sm leading-relaxed font-medium">
    //           {blog.content}
    //         </p>
    //       </div>

    //       {/* Modern Interaction Bar */}
    //       <div className="px-4 pb-4">
    //         <button
    //           onClick={() => navigate(blog.detailPage)}
    //           className="w-full py-4 bg-slate-900 text-white rounded-2xl flex items-center justify-center gap-3 font-bold text-sm overflow-hidden relative group/btn transition-all duration-300 hover:bg-blue-600 active:scale-[0.98]"
    //         >
    //           <span className="relative z-10">READ FULL STORY</span>
    //           <svg className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    //           </svg>
    //         </button>
    //       </div>
    //     </div>

    // <div
    //   className="group relative bg-white rounded-[2rem] p-3 border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 flex flex-col h-full"
    // >
    //   {/* 1. Refined Image Container */}
    //   <div className="relative h-64 w-full rounded-[1.5rem] overflow-hidden shadow-inner bg-gray-100">
    //     <img
    //       src={blog.image}
    //       alt={blog.title}
    //       className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
    //     />

    //     {/* 2. Glassmorphism Article Tag */}
    //     <div className="absolute top-4 left-4 backdrop-blur-md bg-white/60 px-4 py-1 rounded-full border border-white/40 shadow-sm">
    //       <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">
    //         Article
    //       </span>
    //     </div>

    //     {/* Subtle Dark Gradient Overlay (helps the tag pop) */}
    //     <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />
    //   </div>

    //   {/* 3. Professional Content Area */}
    //   <div className="flex-grow px-5 py-8">
    //     <h3 className="text-2xl font-black text-slate-900 leading-[1.15] mb-4 group-hover:text-blue-600 transition-colors duration-300">
    //       {blog.title}
    //     </h3>
    //     <p className="text-slate-500 text-sm leading-relaxed font-medium line-clamp-2">
    //       {blog.content}
    //     </p>
    //   </div>

    //   {/* 4. Interactive "Floating" Button */}
    //   <div className="px-5 pb-5 mt-auto">
    //     <button
    //       onClick={() => navigate(blog.detailPage)}
    //       className="w-full relative flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl font-bold text-xs tracking-widest overflow-hidden transition-all duration-300 hover:bg-blue-600 active:scale-95 shadow-lg shadow-slate-900/20"
    //     >
    //       <span className="z-10 uppercase">Read Full Story</span>
    //       <span className="z-10 text-lg transition-transform duration-300 group-hover:translate-x-2">
    //         →
    //       </span>

    //       {/* Subtle Button Shine Effect */}
    //       <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[-20deg] -translate-x-[150%] transition-transform duration-700 group-hover:translate-x-[250%]" />
    //     </button>
    //   </div>
    // </div>

    // <div
    //   className="group relative flex flex-col sm:flex-row bg-white rounded-[2rem] overflow-hidden border border-slate-100 transition-all duration-500 hover:border-blue-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full"
    // >
    //   {/* Left side: Image Section */}
    //   <div className="relative w-full sm:w-2/5 h-64 sm:h-auto overflow-hidden">
    //     <img
    //       src={blog.image}
    //       alt={blog.title}
    //       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    //     />
    //     {/* Subtle Glass Tag */}
    //     <div className="absolute top-5 left-5 backdrop-blur-md bg-white/70 px-4 py-1.5 rounded-full border border-white/40 shadow-sm">
    //       <span className="text-[10px] font-black text-slate-800 uppercase tracking-[0.2em]">Article</span>
    //     </div>
    //   </div>

    //   {/* Right side: Content Section */}
    //   <div className="w-full sm:w-3/5 p-8 sm:p-10 flex flex-col justify-center">
    //     {/* Date or Meta Info (Optional visual polish) */}
    //     <div className="flex items-center gap-2 mb-4">
    //       <div className="h-1 w-8 bg-blue-500 rounded-full" />
    //       <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Education Tech</span>
    //     </div>

    //     <h3 className="text-2xl lg:text-3xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors duration-300">
    //       {blog.title}
    //     </h3>

    //     <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 line-clamp-2 sm:line-clamp-3">
    //       {blog.content}
    //     </p>

    //     {/* Action Button - Professional Minimalist Style */}
    //     <button
    //       onClick={() => navigate(blog.detailPage)}
    //       className="inline-flex items-center gap-4 text-slate-900 font-black text-xs uppercase tracking-[0.2em] group/link w-fit"
    //     >
    //       <span className="relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-blue-100 group-hover/link:after:bg-blue-500 after:transition-colors after:duration-300">
    //         Read Full Story
    //       </span>
    //       <div className="flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 transition-all duration-300 group-hover/link:bg-slate-900 group-hover/link:text-white group-hover/link:border-slate-900">
    //          <span className="transition-transform duration-300 group-hover/link:translate-x-0.5">→</span>
    //       </div>
    //     </button>
    //   </div>
    // </div>

    //  <div
    //   className="group relative flex flex-col bg-white rounded-[3rem] p-4 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#f8f9ff] border border-gray-100 hover:border-blue-200 hover:-translate-y-3"
    // >
    //   {/* Image Container with Inner Shadow */}
    //   <div className="relative aspect-[16/10] w-full rounded-[2.2rem] overflow-hidden shadow-sm">
    //     <img
    //       src={blog.image}
    //       alt={blog.title}
    //       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
    //     />

    //     {/* Modern Floating Glass Tag */}
    //     <div className="absolute top-5 left-5 backdrop-blur-xl bg-white/40 px-5 py-2 rounded-2xl border border-white/30 shadow-lg">
    //       <span className="text-[11px] font-black text-slate-800 uppercase tracking-[0.25em]">Article</span>
    //     </div>
    //   </div>

    //   {/* Content Section */}
    //   <div className="flex flex-col flex-grow px-6 pt-10 pb-6">
    //     {/* Subtle Category Line */}
    //     <div className="flex items-center gap-3 mb-6">
    //       <span className="h-[2px] w-12 bg-blue-500 rounded-full transition-all duration-500 group-hover:w-20" />
    //       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Digital Learning</p>
    //     </div>

    //     {/* Title - Large & Bold Typography */}
    //     <h3 className="text-3xl lg:text-4xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight group-hover:text-blue-600 transition-colors duration-300">
    //       {blog.title}
    //     </h3>

    //     {/* Description */}
    //     <p className="text-slate-500 text-base leading-relaxed mb-10 font-medium opacity-80 group-hover:opacity-100 transition-opacity">
    //       {blog.content}
    //     </p>

    //     {/* Professional Circular Button UI */}
    //     <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-8">
    //       <span className="text-xs font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-900 transition-colors">
    //         Explore Story
    //       </span>

    //       <button
    //         onClick={() => navigate(blog.detailPage)}
    //         className="relative flex items-center justify-center w-16 h-16 rounded-full bg-slate-900 text-white transition-all duration-500 group-hover:bg-blue-600 group-hover:rotate-45 shadow-xl shadow-slate-900/10 hover:scale-110 active:scale-95"
    //       >
    //         {/* Minimalist Arrow SVG */}
    //         <svg
    //           className="w-6 h-6 transition-transform"
    //           fill="none"
    //           stroke="currentColor"
    //           strokeWidth="2.5"
    //           viewBox="0 0 24 24"
    //         >
    //           <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    //         </svg>
    //       </button>
    //     </div>
    //   </div>
    // </div>

    <div className="group relative flex flex-col bg-white rounded-[3rem] p-4 border border-gray-100 transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] hover:-translate-y-4 h-full">
      {/* 1. Brand-Themed Image Container */}
      <div className="relative aspect-[16/10] w-full rounded-[2.5rem] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />

        {/* Sky Blue Glass Badge */}
        <div className="absolute top-6 left-6 backdrop-blur-md bg-[#60a5fa]/20 px-6 py-2 rounded-2xl border border-[#60a5fa]/30">
          <span className="text-[10px] font-black text-[#60a5fa] uppercase tracking-[0.4em]">
            Official Insights
          </span>
        </div>
      </div>

      {/* 2. Professional Content Section */}
      <div className="flex flex-grow flex-col px-6 pt-10 pb-4">
        {/* Brand Accent Line (Orange) */}
        <div className="h-1.5 w-16 bg-[#ff7722] rounded-full mb-8 transition-all duration-500 group-hover:w-32" />

        {/* Title: Sky Blue Theme */}
        <h3 className="text-3xl lg:text-4xl font-black text-slate-900 leading-none mb-6 tracking-tighter transition-colors duration-300 group-hover:text-[#60a5fa]">
          {blog.title}
        </h3>

        {/* Paragraph: High-End Editorial Spacing */}
        <p className="text-slate-500 text-lg leading-[1.8] mb-10 font-medium opacity-90 tracking-tight">
          {blog.content}
        </p>

        {/* 3. Professional Action Button (Orange Theme) */}
        <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
          <button
            onClick={() => navigate(blog.detailPage)}
            className="group/btn relative flex items-center gap-6"
          >
            {/* The Magnetic Arrow Button */}
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-[#ff7722] text-[#ff7722] transition-all duration-500 group-hover/btn:bg-[#ff7722] group-hover/btn:text-white group-hover/btn:rotate-45">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </div>

            {/* CTA Label */}
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                Learn more
              </span>
              <span className="text-base font-black text-[#ff7722] uppercase tracking-tighter">
                ANALYZE FULL BRIEF
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

const Import = () => {
  return (
    // <div className="bg-[#fcfcfd] min-h-screen">
    //   <div className="max-w-7xl mx-auto px-6 py-28">

    //     {/* Dual-Color Branded Header */}
    //     <header className="flex flex-col items-start mb-28 max-w-4xl">
    //       <span className="text-[#60a5fa] font-black text-xs uppercase tracking-[0.6em] mb-6">Expert Perspectives</span>
    //       <h1 className="text-6xl md:text-[7rem] font-black text-slate-900 tracking-tighter leading-[0.8] mb-12">
    //         News and <br />
    //         <span className="text-[#ff7722] italic">Events.</span>
    //       </h1>
    //       <div className="h-2 w-40 bg-slate-900 rounded-full" />
    //     </header>

    //     {/* 2-Column Grid */}
    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
    //       {blogData.map((blog) => (
    //         <BlogCard key={blog.id} blog={blog} />
    //       ))}
    //     </div>
    //   </div>
    // </div>

    // <div className="bg-[#fcfcfd] min-h-screen py-24">
    //   <div className="max-w-7xl mx-auto px-6">
    //     <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
    //       {/* THE HERO CARD (Heading Card) */}
    //       <BlogCard isHero={true} />

    //       {/* THE REST OF THE CARDS */}
    //       {blogData.map((blog) => (
    //         <BlogCard key={blog.id} blog={blog} />
    //       ))}
    //     </div>
    //   </div>
    // </div>

    <div className="bg-[#fcfcfd] min-h-screen">
      <header className="relative w-full h-[70vh] min-h-[550px] flex items-center overflow-hidden mb-24">
        <div className="absolute inset-0">
          <img
            src="https://image.slidesdocs.com/responsive-images/background/website-blue-technology-line-powerpoint-background_3acf271152__960_540.jpg"
            alt="Corporate News"
            className="w-full h-full object-center"
          />
          {/* Overlay to make text readable (Brand Sky Blue + Dark Slate) */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-4xl">
            {/* BRAND ACCENT - Sky Blue (#60a5fa) */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[2px] w-16 bg-[#60a5fa]" />
              <span className="text-xs font-black text-[#60a5fa] uppercase tracking-[0.5em]">
                Corporate Insights
              </span>
            </div>

            {/* MAIN HEADING - Vivid Orange (#ff7722) highlight */}
            <h1 className="text-7xl md:text-[5rem] font-black text-white tracking-tighter leading-[0.8] mb-10">
              News and <br />
              <span className="text-[#ff7722] italic">Events.</span>
            </h1>

            {/* 3-LINE THEME CONTENT - Professional Description */}
            <p className="text-slate-300 text-xl md:text-2xl leading-relaxed font-medium max-w-2xl">
              We are constantly evolving our methodology and looking for <br />
              visionary minds to shape the future of our industry. <br />
              Explore our latest milestones and find your place in our team.
            </p>

            {/* BRAND ACCENT - Orange Line underline */}
            <div className="mt-12 h-2 w-40 bg-[#ff7722] rounded-full shadow-[0_0_20px_rgba(255,119,34,0.4)]" />
          </div>
        </div>
      </header>

      {/* BLOG GRID - 2 columns per row as requested */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {blogData.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Import;
