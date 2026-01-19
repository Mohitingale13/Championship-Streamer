import { motion } from "framer-motion";
import { Link } from "wouter";
import { BottomNav } from "@/components/Navigation";
import { ChevronDown, Users, FileText, Trophy ,Code, Mail, Instagram, Twitter, Github } from "lucide-react";
import React,{ useEffect, useRef, useState } from "react";


interface Developer {
  name: string;
  role: string;
  image: string;
  github: string;
  linkedin: string;
}

export default function Home() {
  const [isFocused, setIsFocused] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);


  const developers: Developer[] = [
    {
      name: 'Mohit Ingale',
      role: 'Full Stack Developer',
      image: '/assets/mohit.jpeg',
      github: '#',
      linkedin: '#',
    },
    {
      name: 'Purva Pawar',
      role: 'UI/UX Designer',
      image: '/images/developers/purva.jpg',
      github: '#',
      linkedin: '#',
    },
    {
      name: 'Kartik Lomte',
      role: 'Backend Developer',
      image: '/assets/kartik.jpeg',
      github: '#',
      linkedin: '#',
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
      <img src="assets/Background.png" alt="logo" className="fixed -top-6 -left-3 z-50 w-[45%] sm:w-[18%] h-auto" />
      {/* Hero Section */}
      <section className="relative h-[89vh] flex flex-col items-center justify-center p-6 text-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-20 opacity-50"
        >
          <source src="/assets/bgvideov2.mp4" type="video/mp4" />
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
  className="relative -mb-6 z-0 origin-bottom" 
>
  <img 
    src="/assets/trophy.png" 
    alt="Trophy" 
    className="w-32 h-auto mx-auto filter drop-shadow-2xl" 
  />
</motion.div>

        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-display text-primary uppercase mb-2 tracking-wide text-stroke text-white drop-shadow-lg"
        >
          General
          <span className="block text-secondary text-6xl md:text-8xl mt-2">Championship</span>
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl font-comic text-muted-foreground mb-8"
        >
          Let the game begin! 🎮
        </motion.p>

        <motion.div 
  initial={{ y: 50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 0.7 }}
  className="flex gap-4 w-full max-w-sm p-4"
>
  {/* Sports Button */}
  <Link href="/sports" className="group relative flex-1">
    <div className="absolute -top-2 -right-2 z-10 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white font-bold text-xs shadow-sm">
      !
    </div>
    <div className="flex flex-col items-center justify-center py-4 px-6 rounded-2xl 
      bg-gradient-to-b from-[#FFEA62] via-[#FFD743] to-[#FDB122]
      border-b-4 border-orange-600 shadow-[0_4px_0_rgb(234,179,8)]
      active:translate-y-1 active:border-b-0 transition-all duration-75
      relative overflow-hidden">
      
      {/* Sunburst Effect Overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-conic-gradient(from_0deg,#fff_0deg_20deg,transparent_20deg_40deg)]" />
      
      <Trophy className="relative z-10 w-6 h-6 mb-1 text-orange-800" />
      <span className="relative z-10 text-white font-black italic text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] [text-shadow:_2px_2px_0_rgb(154_52_18)]">
        SPORTS
      </span>
    </div>
  </Link>

  {/* Rules Button */}
  <Link href="/rules" className="group relative flex-1">
    <div className="flex flex-col items-center justify-center py-4 px-6 rounded-2xl 
      bg-gradient-to-b from-[#FFEA62] via-[#FFD743] to-[#FDB122]
      border-b-4 border-orange-600 shadow-[0_4px_0_rgb(234,179,8)]
      active:translate-y-1 active:border-b-0 transition-all duration-75
      relative overflow-hidden">
      
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[repeating-conic-gradient(from_0deg,#fff_0deg_20deg,transparent_20deg_40deg)]" />
      
      <FileText className="relative z-10 w-6 h-6 mb-1 text-orange-800" />
      <span className="relative z-10 text-white font-black italic text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)] [text-shadow:_2px_2px_0_rgb(154_52_18)]">
        RULES
      </span>
    </div>
  </Link>
</motion.div>

        <motion.div
  animate={{ y: [0, 10, 0] }}
  transition={{ 
    duration: 1.5, 
    repeat: Infinity, 
    ease: "easeInOut" 
  }}
  className="absolute bottom-24 flex justify-center w-full"
>
  {/* Custom SVG reflecting the uploaded blue chevron style */}
  <svg 
    width="60" 
    height="60" 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-lg"
  >
    {/* Gradient Definition for the '3D' look */}
    <defs>
      <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#00AEEF" />
        <stop offset="100%" stopColor="#0072BC" />
      </linearGradient>
    </defs>
    
    {/* Top Chevron Layer */}
    <path 
      d="M20 30 L50 60 L80 30" 
      stroke="url(#blueGradient)" 
      strokeWidth="12" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    {/* Bottom Chevron Layer */}
    <path 
      d="M20 50 L50 80 L80 50" 
      stroke="url(#blueGradient)" 
      strokeWidth="12" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      style={{ opacity: 0.8 }}
    />
  </svg>
</motion.div>
      </section>

      {/* Gallery Section */}
      <section
      className="p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-slate-100"
      style={{
        background:
          "linear-gradient(120deg, #d5c5ff 0%, #a7f3d0 50%, #f0f0f0 100%)",
      }}
    >
      <h2 className="text-3xl font-display text-center mb-8 uppercase tracking-wider text-primary">
        Hall of Fame
      </h2>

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
            src="assets/gc.jpeg"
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

        {/* STATS */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-100 rounded-3xl p-4 text-center">
            <div className="text-3xl font-display text-orange-600 mb-1">
              12+
            </div>
            <div className="text-xs font-bold text-orange-800 uppercase">
              Teams
            </div>
          </div>
          <div className="bg-blue-100 rounded-3xl p-4 text-center">
            <div className="text-3xl font-display text-blue-600 mb-1">
              10
            </div>
            <div className="text-xs font-bold text-blue-800 uppercase">
              Sports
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
        
      {/* Developers Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Animated Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="relative inline-block">
            <h3 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-yellow-400">
              Organized by: IT Department, SVPM COE
            </h3>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-yellow-500 rounded-lg blur opacity-30 animate-pulse" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">👨‍💻 Meet Our Developers</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Passionate students from IT Department who brought this tournament
            platform to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {developers.map((dev, index) => (
            <motion.div
              key={dev.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center group hover:bg-white/10 transition-all"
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
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href={dev.linkedin}
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  <Users size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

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

      <BottomNav />
    </div>
  );
}
