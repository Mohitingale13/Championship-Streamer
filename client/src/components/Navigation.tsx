import React, { useMemo, useState } from "react";
import { Link, useLocation } from "wouter"; // Changed to wouter
import { motion, AnimatePresence } from "framer-motion";
import { Home, Trophy, Users, ScrollText, UserCog, Award } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// ==============================================================================
// 1. CDN LINKS CONFIGURATION
// ==============================================================================

const SPORTS_BANNER_URL = "https://res.cloudinary.com/dp6kjwgui/image/upload/v1769071157/sports_ci2zn8.png";

const RULES_BANNER_URL = "https://res.cloudinary.com/dp6kjwgui/image/upload/v1769071156/rules_and_reg_mv5axd.png"; 

const STAFF_BANNER_URL = "https://res.cloudinary.com/dp6kjwgui/image/upload/v1769071157/staff_cooridinator_k8u1ao.png";

const GC_BANNER_URL = "https://res.cloudinary.com/dp6kjwgui/image/upload/v1769238065/gcbg-removebg-preview_gubzu5.png";

// Added this back in so your Developer page works too
const DEVELOPER_BANNER_URL = "https://res.cloudinary.com/dp6kjwgui/image/upload/v1769065325/developer_n1m6eh.png";
// ==============================================================================

// --- UTILS ---
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// --- 1. THEME CONFIGURATION ---
const getItemTheme = (label: string) => {
  switch (label) {
    case "Home":
      return {
        hex: "#ef4444",
        gradient: "from-red-600 via-orange-500 to-yellow-500",
        shadow: "shadow-red-500/80",
        border: "border-red-400",
      };
    case "Sports":
      return {
        hex: "#06b6d4",
        gradient: "from-blue-700 via-cyan-500 to-white",
        shadow: "shadow-cyan-500/80",
        border: "border-cyan-400",
      };
    case "Staff":
      return {
        hex: "#f59e0b",
        gradient: "from-orange-600 via-amber-500 to-yellow-200",
        shadow: "shadow-amber-500/80",
        border: "border-amber-400",
      };
    case "Rules":
      return {
        hex: "#22c55e",
        gradient: "from-green-800 via-green-500 to-lime-400",
        shadow: "shadow-green-500/80",
        border: "border-green-400",
      };
    case "GC Points":
      return {
        hex: "#fbbf24",
        gradient: "from-yellow-700 via-yellow-500 to-amber-300",
        shadow: "shadow-yellow-500/80",
        border: "border-yellow-400",
      };
    case "Admin":
      return {
        hex: "#a855f7",
        gradient: "from-purple-900 via-purple-500 to-pink-400",
        shadow: "shadow-purple-500/80",
        border: "border-purple-400",
      };
    default:
      return {
        hex: "#64748b",
        gradient: "from-slate-700 to-slate-500",
        shadow: "shadow-slate-500/50",
        border: "border-slate-400",
      };
  }
};

// --- 2. FIRE PARTICLES ---
const FireParticles = ({ theme }: { theme: ReturnType<typeof getItemTheme> }) => {
  const particles = useMemo(() => Array.from({ length: 15 }), []);

  return (
    <div className="absolute inset-0 overflow-hidden rounded-b-[2rem]">
      {/* Glow Center */}
      <div className={cn("absolute bottom-[-10px] left-1/4 right-1/4 h-16 blur-xl opacity-90 bg-white")} />
      {/* Base Gradient */}
      <div className={cn("absolute bottom-0 left-0 right-0 h-3/4 opacity-90 blur-lg bg-gradient-to-t", theme.gradient)} />

      {/* Particles */}
      {particles.map((_, i) => {
        const duration = 1 + Math.random();
        const delay = Math.random() * 2;
        const xOffset = (Math.random() - 0.5) * 40;

        return (
          <motion.div
            key={i}
            className="absolute bottom-[-10px] w-6 h-6 rounded-full opacity-60 mix-blend-screen"
            style={{
              backgroundColor: i % 2 === 0 ? theme.hex : "#fff",
              left: `${30 + Math.random() * 40}%`,
              filter: "blur(4px)",
            }}
            animate={{
              y: [0, -90],
              x: [0, xOffset],
              scale: [1, 0.2],
              opacity: [0.8, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
};

// --- 3. MAIN COMPONENT ---
export function BottomNav() {
  const [location] = useLocation();

  // Updated Sequence: GC Points is now in the middle
  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/sports", icon: Trophy, label: "Sports" },
    { href: "/gc-points", icon: Award, label: "GC Points" }, 
    { href: "/staff", icon: Users, label: "Staff" },
    { href: "/rules", icon: ScrollText, label: "Rules" },
    { href: "/admin", icon: UserCog, label: "Admin" }, // Admin is last
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">

      {/* SVG Filter for Liquid Fire */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="liquid-fire">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* NAV BAR CONTAINER */}
      <div className="pointer-events-auto relative w-[95%] max-w-lg h-20 bg-[#0a0a0a] rounded-2xl border border-white/10 shadow-2xl flex items-center justify-around px-2 overflow-visible">

        {/* Carbon Pattern */}
        <div className="absolute inset-0 rounded-2xl opacity-20 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', backgroundSize: '4px 4px' }}
        />

        {navItems.map((item) => {
          const isActive = location === item.href;
          const theme = getItemTheme(item.label);
          
          // Identify if this is the Admin item
          const isAdmin = item.label === "Admin";

          const [showGcTab, setShowGcTab] = useState(false);

          return (
            <Link key={item.href} href={item.href}>
              <div 
                className={cn(
                  "relative flex flex-col items-center justify-center cursor-pointer group z-10 transition-all",
                  
                  // --- LAYOUT LOGIC ---
                  isAdmin 
                    // MOBILE: Position Absolute (Top Right "Satellite" Tab)
                    // It uses the same background/border to look like it's welded to the main bar
                    ? `absolute -top-14 right-1 w-14 h-12 border border-white/10 rounded-t-xl shadow-lg md:static md:w-16 md:h-full md:bg-transparent md:border-none md:shadow-none md:rounded-none opacity-${isActive ? "100" : "0" } md:opacity-100 lg:opacity-100`
                    
                    // DESKTOP: Just a normal item
                    : "w-16 h-full"
                )}
              >

                {/* --- ACTIVE SHIELD --- */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="active-tab-shield"
                      className={cn(
                        "absolute flex flex-col items-center justify-start pt-2",
                        // If Admin is floating, the shield needs to adjust slightly relative to the small satellite tab
                        isAdmin ? "-top-[4rem]" : "-top-[3.5rem]",
                        "w-24 h-32"
                      )}
                      initial={{ y: 20, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 20, opacity: 0, scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                      {/* SHIELD CHASSIS */}
                      <div className={cn(
                        "relative w-20 h-24 rounded-t-xl rounded-b-[2.5rem] overflow-hidden bg-gray-900",
                        "border-[3px]", theme.border,
                        `shadow-[0_0_40px_-5px_${theme.hex}]`
                      )}>

                        {/* 1. Fire */}
                        <div style={{ filter: "url(#liquid-fire)" }} className="absolute inset-0 w-full h-full">
                          <FireParticles theme={theme} />
                        </div>

                        {/* 2. Glass Overlay */}
                        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
                        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.6)] rounded-b-[2.5rem] pointer-events-none" />
                        <div className="absolute top-2 left-2 right-2 h-[1px] bg-white/60 blur-[0.5px] rounded-full" />

                        {/* 3. Icon */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                          <item.icon
                            className="w-9 h-9 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-10"
                            strokeWidth={2.5}
                          />
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[10px] font-black uppercase text-white mt-1 tracking-widest drop-shadow-lg z-10"
                          >
                            {item.label}
                          </motion.span>
                        </div>
                      </div>

                      {/* Bottom Reflection */}
                      <div className={cn("mt-3 w-10 h-1.5 rounded-full blur-md opacity-80", `bg-${theme.main}-500`)}
                        style={{ backgroundColor: theme.hex }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* --- INACTIVE STATE --- */}
                {!isActive && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={cn(
                      "flex flex-col items-center justify-center transition-opacity opacity-50 group-hover:opacity-100",
                      // Admin specific adjustments for the smaller tab size on mobile
                      isAdmin && "scale-90 md:scale-100" 
                    )}
                  >
                    <item.icon className="w-6 h-6 text-slate-400 mb-1" strokeWidth={2} />
                    {/* Hide label for Admin on mobile only, to save space inside the small tab */}
                    <span className={cn("text-[9px] font-bold text-slate-500 uppercase tracking-wider", isAdmin && "hidden md:block")}>
                        {item.label}
                    </span>
                  </motion.div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// --- NEW: IMAGE RIBBON COMPONENT (This was missing) ---
function ImageRibbon({ imgSrc, altText }: { imgSrc: string; altText: string }) {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.5 }}
      className="relative z-50 flex justify-center items-center mt-2 pointer-events-auto"
    >
      {/* The Image Banner Container */}
      <div className="w-[300px] md:w-[450px] flex justify-center">
        <img 
          src={imgSrc} 
          alt={altText} 
          className="w-full h-auto object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]"
          loading="lazy"
        />
      </div>
    </motion.div>
  );
}

// --- STANDARD SCI-FI BANNER (Fallback for Admin/Other) ---
function BannerTitle({ title }: { title: string }) {
  return (
    <motion.div
      initial={{ scale: 0.5, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative group cursor-default pointer-events-auto"
    >
      <div className="absolute inset-0 bg-blue-500 blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
      <div className="relative bg-blue-950 w-[300px] md:w-[450px] h-14 md:h-20 flex items-center justify-center shadow-2xl"
        style={{ clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)" }}
      >
        <div className="absolute inset-[3px] bg-gradient-to-b from-blue-600 to-blue-800 flex items-center justify-center"
          style={{ clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)" }}
        >
          <div className="absolute top-0 w-full h-1/2 bg-white/10 pointer-events-none" />
          <span className="text-2xl md:text-3xl font-black text-white uppercase tracking-wider text-center px-2"
            style={{ 
              fontFamily: '"Russo One", sans-serif',
              textShadow: "2px 2px 0px #000",
              filter: "drop-shadow(0px 4px 2px rgba(0,0,0,0.5))"
            }}
          >
            {title}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// --- UPDATED TOP BAR (Logic fixed to use Images) ---
export function TopBar({ title, backTo }: { title?: string; backTo?: string }) {
  
  // Logic to determine which CDN IMAGE to show based on the page title
  const getBannerImage = (title?: string) => {
    const t = title?.toLowerCase() || "";
    
    // Checks for specific keywords and returns the corresponding CDN URL variable
    if (t === "sports") return SPORTS_BANNER_URL;
    if (t.includes("rules")) return RULES_BANNER_URL;
    if (t.includes("staff")) return STAFF_BANNER_URL;
    if (t.includes("developer") || t.includes("developers")) return DEVELOPER_BANNER_URL;
    if (t.includes("gc points") || t.includes("gc")) return GC_BANNER_URL;
    
    return null; // Return null if no image matches
  };

  const bannerImg = getBannerImage(title);

  return (
    <div className="sticky top-0 z-40 w-full p-4 h-24 overflow-visible pointer-events-none">
      <div className="flex items-center justify-between max-w-md mx-auto relative h-full">
        {backTo ? (
          <Link href={backTo} className="flex lg:hidden pointer-events-auto p-2 -ml-2 rounded-full bg-black hover:bg-white/20 text-white backdrop-blur-sm transition-colors z-50">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
        ) : (
          <div className="w-10" />
        )}
        
        {title && (
          <div className="absolute left-1/2 -translate-x-1/2 top-1 w-full flex justify-center">
            {bannerImg ? (
              // OPTION A: RENDER THE IMAGE BANNER FROM CDN
              <ImageRibbon imgSrc={bannerImg} altText={title} />
            ) : (
              // OPTION B: FALLBACK TO CSS BANNER OR TEXT
               title.toLowerCase().includes("admin") ? (
                 <BannerTitle title={title} />
               ) : (
                <h1 className="text-2xl font-display uppercase tracking-wider text-stroke text-white mt-0 drop-shadow-lg">
                  {title}
                </h1>
               )
            )}
          </div>
        )}
        
        <div className="w-10" />
      </div>
    </div>
  );
}