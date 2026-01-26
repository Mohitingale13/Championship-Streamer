import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { BottomNav } from "../components/Navigation";
import { ChevronDown, Users, FileText, Trophy, Code, Mail, Instagram, Twitter, Github, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import HomeMascot from "@/components/HomeMascot";

interface Developer {
  name: string;
  role: string;
  image: string;
  github: string;
  linkedin: string;
  description: string;
}

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-28 left-0 right-0 flex justify-center items-center z-40 pointer-events-none">
      <div className="flex flex-col items-center gap-[-10px]">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: [0, 1, 0], y: [0, 15] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            <ChevronDown
              className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
              strokeWidth={3}
            />
          </motion.div>
        ))}
        <span className="text-[10px] text-cyan-200 font-display tracking-[0.3em] uppercase opacity-80 mt-[-15px]">
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  const [isFocused, setIsFocused] = useState(false);
  // New state for the developer popup
  const [selectedDeveloper, setSelectedDeveloper] = useState<Developer | null>(null);
  
  const imageRef = useRef<HTMLImageElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const developers: Developer[] = [
    {
      name: 'Mohit Ingale',
      role: 'Full Stack Developer',
      image: 'https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979016/mohit_m0dzfb.jpg',
      github: 'https://github.com/Mohitingale13',
      linkedin: 'https://www.linkedin.com/in/mohitpingale',
      description: "Full Stack Developer and core technical team member of General Championship 2026. Responsible for end-to-end development, database design, and system integration.",
    },
    {
      name: 'Purva Pawar',
      role: 'UI/UX Designer',
      image: 'https://res.cloudinary.com/dp6kjwgui/image/upload/v1769065345/purva_utycke.jpg',
      github: 'https://github.com/purva43',
      linkedin: 'https://www.linkedin.com/in/purva-pawar-b30010258',
      description: "UI/UX Designer and technical committee member of General Championship 2026.Focused on user-centered design and creating visually appealing, responsive interfaces that enhance usability.",
    },
    {
      name: 'Kartik Lomte',
      role: 'Backend Developer',
      image: 'https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979011/kartik_tfv6yw.jpg',
      github: 'https://github.com/kartiklomte',
      linkedin: 'https://www.linkedin.com/in/kartik-lomte-95a06a291',
      description: "Backend Developer and technical committee member of General Championship 2026. Responsible for API development, authentication, and database performance optimization.",
    },
  ];

  // Close image when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        isFocused &&
        imageRef.current &&
        !imageRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    }

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isFocused]);

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      <img src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1769243375/rbanner-Photoroom_lmmip5.png" alt="logo" className="fixed -top-7 -right-16 lg:-right-28 lg:-top-[53px] z-50 w-[50%] sm:w-[20%] lg:w-[25%] h-auto" />      
      
      {/* Hero Section */}
      <section className="relative h-[89vh] lg:h-screen flex flex-col items-center pt-[30%] md:pt-[13%] p-6 text-center ">
        <img src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1769235785/topl-logo_tdyvvv.png" alt="logo" className="absolute top-[-10px] left-[-45px] z-50 w-[50%] sm:w-[18%] h-auto" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-20 opacity-95"
        >
          <source src="https://res.cloudinary.com/dp6kjwgui/video/upload/v1768979043/bgvideov1_xyoukj.mp4" type="video/mp4" />
        </video>

        {/* Animated Background Blobs */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 10, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-72 h-72 bg-yellow-300 rounded-full blur-3xl opacity-30"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute top-40 -left-20 w-64 h-64 bg-red-400 rounded-full blur-3xl opacity-20"
          />
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{
            scale: 1,
            rotate: [-2, 2] // Keyframes: swing between -10deg and 10deg
          }}
          transition={{
            scale: {
              type: "spring",
              stiffness: 260,
              damping: 20
            },
            rotate: {
              repeat: Infinity,      // Loop the animation forever
              repeatType: "reverse", // Swing back and forth (mirror the animation)
              duration: 2,           // Takes 2 seconds for one full swing
              ease: "easeInOut",     // Slows down at the ends (gravity effect)
            }
          }}
          // Use 'origin-bottom' if you want it to rock from its base like a standing object
          // remove 'origin-bottom' if you want it to swing from the center
          className="relative -mb-6 z-0 origin-bottom mt-[-20px]"
        >
          <img
            src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979018/trophy_mmsyej.png"
            alt="Trophy"
            className="w-32 h-auto mx-auto filter drop-shadow-2xl mb-3 "
          />
        </motion.div>
        {/* SVPM COE name image */}
        <motion.img
          src={"https://res.cloudinary.com/dp6kjwgui/image/upload/v1769237202/gene_pusxiv.png"}
          alt="General Championship Sports Logo"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-36 max-w-xs mx-auto mt-[-20px] block mb-3"
        />
        {/* ... */}

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-4 w-full max-w-sm p-4"
        >

        </motion.div>

        {/* ... */}
        {/* Replace the text with the sports logo image */}
        <motion.img
          src={"https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979019/logof1_tzbyra.png"}
          alt="General Championship Sports Logo"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-md mx-auto mb-4 block mt-[-70px]"
        />
        {/* ... */}

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-4 w-full max-w-sm p-4"
        >

        </motion.div>
        <ScrollIndicator />
        <motion.div></motion.div>


      </section>

      {/* Gallery Section */}
      <section
        className="p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-slate-100"
        style={{
          background:
            "linear-gradient(120deg, #201933 0%, #163124 50%, #240d0d 100%)",
        }}
      >
        <div className="relative w-full flex justify-center items-center py-8 z-20">

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative group cursor-default"
          >
            {/* 1. BACKGROUND GLOW (Behind everything) */}
            <div className="absolute inset-0 bg-blue-500 blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />

            {/* 2. THE BANNER SHAPE (Outer Dark Border) */}
            <div
              className="relative bg-blue-950 w-[320px] md:w-[450px] h-16 md:h-15 flex items-center justify-center shadow-2xl"
              style={{
                // This creates the Hexagon/Arrow shape
                clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
              }}
            >
              {/* 3. INNER GRADIENT (The lighter blue part) */}
              <div
                className="absolute inset-[4px] bg-gradient-to-b from-blue-600 to-blue-800 flex items-center justify-center"
                style={{
                  clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
                }}
              >
                {/* Shine Effect on top half */}
                <div className="absolute top-0 w-full h-1/2 bg-white/10 pointer-events-none" />

                {/* 4. THE TEXT */}
                <h2
                  className="text-2xl md:text-4xl font-black text-white uppercase tracking-wider"
                  style={{
                    fontFamily: '"Russo One", sans-serif', // Using your gaming font
                    // This creates the cartoony black text border + shadow
                    textShadow: "2px 2px 0px #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                    filter: "drop-shadow(0px 4px 2px rgba(0,0,0,0.5))"
                  }}
                >
                  HALL OF FAME
                </h2>
              </div>
            </div>


            {/* Decorative Particles (Optional) */}
            <div className="absolute -left-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
            <div className="absolute -right-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping delay-150" />

          </motion.div>
        </div>

        <div className="relative space-y-6">
          {/* CLICKABLE CARD */}
          <div
            ref={cardRef}
            onClick={() => setIsFocused(true)}
            className={`
            relative h-64 lg:h-[100vh] rounded-3xl overflow-hidden
            border-2 border-slate-200 border-dashed cursor-pointer
            transition-transform duration-300
            ${isFocused ? "z-50 scale-[1.03]" : "z-0"}
          `}
          >
            {/* IMAGE */}
            <img
              src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979012/gc_p3m69z.jpg"
              alt="2025 Winners"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* TEXT OVERLAY */}
            <div
              className={`
              absolute inset-0 bg-gradient-to-t from-black/60 to-transparent
              flex items-end p-6 transition-opacity duration-300
              ${isFocused ? "opacity-0 pointer-events-none" : "opacity-100"}
            `}
            >
              <div>
                <span className="bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                  2025 Champions
                </span>
                <h3 className="text-white font-display text-2xl uppercase">
                  IT Dept.
                </h3>
              </div>
            </div>
          </div>

          {/* STATS SECTION */}
          <div className="grid grid-cols-2 gap-4">

            {/* TEAMS BUTTON (Orange Gradient) */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 to-orange-600 p-4 shadow-lg shadow-orange-500/40 transition-transform duration-300 hover:scale-105 cursor-pointer border-t border-white/30">
              {/* Glossy Reflection Effect */}
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-white/20 blur-xl"></div>

              <div className="flex items-center justify-between relative z-10">
                {/* Text Content */}
                <div className="flex flex-col text-left">
                  <div className="text-4xl font-black italic text-white drop-shadow-md">
                    12+
                  </div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider opacity-90 mt-1">
                    Teams
                  </div>
                </div>

                {/* Team Icon (SVG) */}
                <div className="text-white/90 transform group-hover:rotate-6 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* SPORTS BUTTON (Blue Gradient) */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 p-4 shadow-lg shadow-blue-500/40 transition-transform duration-300 hover:scale-105 cursor-pointer border-t border-white/30">
              {/* Glossy Reflection Effect */}
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-white/20 blur-xl"></div>

              <div className="flex items-center justify-between relative z-10">
                {/* Text Content */}
                <div className="flex flex-col text-left">
                  <div className="text-4xl font-black italic text-white drop-shadow-md">
                    10
                  </div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider opacity-90 mt-1">
                    Sports
                  </div>
                </div>

                {/* Sports Icon (SVG) */}
                <div className="text-white/90 transform group-hover:-rotate-12 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BACKDROP (click to close) */}
        {isFocused && (
          <div
            onClick={() => setIsFocused(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">

        {/* Main Container */}
        <div className="max-w-7xl mx-auto px-4 py-12">

          {/* --- CENTERED HEADER SECTION START --- */}
          {/* This wrapper centers the banner and text, and adds the gap */}
          <div className="flex flex-col items-center gap-12 mb-16">

            {/* 1. Animated Banner */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative group cursor-default"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-blue-500 blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />

              {/* The Banner Shape */}
              <div
                className="relative bg-blue-950 w-[320px] md:w-[450px] h-16 md:h-20 flex items-center justify-center shadow-2xl"
                style={{
                  clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
                }}
              >
                {/* Inner Gradient */}
                <div
                  className="absolute inset-[4px] bg-gradient-to-b from-blue-600 to-blue-800 flex items-center justify-center"
                  style={{
                    clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
                  }}
                >
                  {/* Shine Effect */}
                  <div className="absolute top-0 w-full h-1/2 bg-white/10 pointer-events-none" />

                  {/* The Text */}
                  <div className="flex flex-col items-center justify-center leading-none mt-1">
                    <span
                      className="text-[10px] md:text-xs text-blue-200 font-bold tracking-widest mb-1"
                      style={{
                        fontFamily: '"Russo One", sans-serif',
                        textShadow: "1px 1px 0 #000"
                      }}
                    >
                      ORGANIZED BY:
                    </span>

                    <span
                      className="text-sm md:text-xl font-black text-white uppercase tracking-wider"
                      style={{
                        fontFamily: '"Russo One", sans-serif',
                        textShadow: "2px 2px 0px #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                        filter: "drop-shadow(0px 4px 2px rgba(0,0,0,0.5))"
                      }}
                    >
                      IT DEPARTMENT, SVPM COE
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Particles */}
              <div className="absolute -left-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
              <div className="absolute -right-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping delay-150" />
            </motion.div>

            {/* 2. Title and Description (Image Banner) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              {/* The Image Banner */}
              <div className="w-full max-w-2xl px-4">
                <img
                  src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1769065325/q_auto,f_auto,w_1280/developer_n1m6eh.png"
                  alt="Meet Our Developers"
                  className="w-full h-auto object-contain drop-shadow-xl"
                />
              </div>

              {/* Description Text - minimal top margin (mt-2) to keep it close */}
              <p className="text-gray-300 max-w-2xl mx-auto text-center mt-2 px-4">
                Passionate students from IT Department who brought this tournament
                platform to life
              </p>
            </motion.div>

          </div>
          {/* --- CENTERED HEADER SECTION END --- */}


          {/* --- DEVELOPER GRID START --- */}
          {/* This is outside the centered wrapper so it stays full width */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {developers.map((dev, index) => (
              <motion.div
                key={dev.name}
                layoutId={dev.name} // Added for smooth transition
                onClick={() => setSelectedDeveloper(dev)} // Open Modal on click
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center group hover:bg-white/10 transition-all cursor-pointer"
              >
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20 group-hover:border-blue-500 transition-colors mx-auto">
                    <img
                      src={dev.image}
                      alt={dev.name}
                      className="w-full h-full object-cover"
                      onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          dev.name
                        )}&background=1E40AF&color=fff&size=128`;
                      }}
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Code size={20} />
                  </div>
                </div>

                <h3 className="text-xl font-light mb-1">{dev.name}</h3>
                <p className="text-blue-300 mb-4">{dev.role}</p>

                <div className="flex justify-center space-x-4">
                  <a
                    href={dev.github}
                    onClick={(e) => e.stopPropagation()} // Prevent card click when clicking link
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={dev.linkedin}
                    onClick={(e) => e.stopPropagation()} // Prevent card click when clicking link
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Users size={20} />
                  </a>
                </div>

              </motion.div>
            ))}
          </div>
          {/* --- DEVELOPER GRID END --- */}


          {/* Copyright */}
          <div className="text-center mt-8 pt-8 border-t border-white/10">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} General Championship Tournament 2026. All
              rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              This website is developed for educational purposes by students of
              SVPM COE.
            </p>
          </div>

        </div>
      </footer>

      {/* --- DEVELOPER POPUP MODAL --- */}
      <AnimatePresence>
        {selectedDeveloper && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

            {/* Dark Backdrop (Click to close) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDeveloper(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              layoutId={selectedDeveloper.name}
              className="relative bg-[#1e2430] p-8 rounded-3xl max-w-sm w-full text-center border border-white/10 shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDeveloper(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              {/* Profile Image - Big Size */}
              <div className="w-40 h-40 mx-auto mb-6 relative">
                <img
                  src={selectedDeveloper.image}
                  alt={selectedDeveloper.name}
                  className="w-full h-full rounded-full object-cover border-4 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                />
                <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-3 rounded-full border-4 border-[#1e2430]">
                  <Code size={24} />
                </div>
              </div>

              {/* Name & Role */}
              <h2 className="text-3xl text-white font-black uppercase tracking-wider mb-2">
                {selectedDeveloper.name}
              </h2>
              <p className="text-blue-400 text-lg font-medium mb-6">
                {selectedDeveloper.role}
              </p>

              {/* Description */}
              <p className="text-gray-400 text-base leading-relaxed mb-8">
                {selectedDeveloper.description}
              </p>

              {/* Social Links */}
              <div className="flex justify-center gap-6 pt-6 border-t border-white/5">
                <a
                  href={selectedDeveloper.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-white/5 rounded-full hover:bg-blue-600 hover:text-white text-gray-400 transition-all duration-300 hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a
                  href={selectedDeveloper.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-white/5 rounded-full hover:bg-blue-600 hover:text-white text-gray-400 transition-all duration-300 hover:scale-110"
                >
                  <Users size={24} />
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <HomeMascot />
      <BottomNav />
    </div>
  );
}