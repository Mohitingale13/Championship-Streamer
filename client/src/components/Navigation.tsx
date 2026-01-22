import { Link, useLocation } from "wouter";
import { Home, Trophy, UserCog, ScrollText, Users } from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";

// 1. THEME CONFIGURATION (Intense Neon Colors)
const getItemTheme = (label: string) => {
  switch (label) {
    case "Home":
      return {
        color: "text-white",
        shadow: "shadow-red-600",
        // The "Fire" Gradient: Dark Red -> Bright Orange -> Yellow tip
        gradient: "from-red-900 via-red-600 to-yellow-500",
        border: "border-red-500",
        glow: "drop-shadow-[0_0_15px_rgba(220,38,38,0.9)]"
      };
    case "Sports":
      return {
        color: "text-white",
        shadow: "shadow-cyan-500",
        // The "Electric" Gradient
        gradient: "from-blue-900 via-cyan-600 to-white",
        border: "border-cyan-400",
        glow: "drop-shadow-[0_0_15px_rgba(34,211,238,0.9)]"
      };
    case "Staff":
      return {
        color: "text-white",
        shadow: "shadow-amber-500",
        // The "Gold" Gradient
        gradient: "from-yellow-900 via-amber-500 to-yellow-200",
        border: "border-amber-400",
        glow: "drop-shadow-[0_0_15px_rgba(251,191,36,0.9)]"
      };
    case "Rules":
      return {
        color: "text-white",
        shadow: "shadow-green-500",
        // The "Toxic" Gradient
        gradient: "from-green-900 via-emerald-500 to-lime-300",
        border: "border-green-400",
        glow: "drop-shadow-[0_0_15px_rgba(74,222,128,0.9)]"
      };
    case "Admin":
      return {
        color: "text-white",
        shadow: "shadow-purple-500",
        // The "Magic" Gradient
        gradient: "from-purple-900 via-violet-500 to-fuchsia-300",
        border: "border-purple-400",
        glow: "drop-shadow-[0_0_15px_rgba(192,132,252,0.9)]"
      };
    default:
      return {
        color: "text-slate-400",
        shadow: "shadow-slate-500",
        gradient: "from-slate-800 to-slate-500",
        border: "border-slate-500",
        glow: ""
      };
  }
};

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/sports", icon: Trophy, label: "Sports" },
    { href: "/staff", icon: Users, label: "Staff" },
    { href: "/rules", icon: ScrollText, label: "Rules" },
    { href: "/admin", icon: UserCog, label: "Admin" },
  ];

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      {/* 2. MAIN CONTAINER (The Carbon Bar) */}
      <div className="pointer-events-auto relative bg-[#0f1014] w-[95%] max-w-lg h-20 rounded-2xl border-2 border-slate-700/50 shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex items-center justify-around px-2 overflow-visible">
        
        {/* Carbon Fiber Texture */}
        <div className="absolute inset-0 rounded-2xl opacity-30 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #444 1px, transparent 1px)', backgroundSize: '4px 4px' }} 
        />

        {/* Glossy Reflection (Glass Effect) */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/20" />
        <div className="absolute top-[1px] left-0 right-0 h-8 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl pointer-events-none" />

        {/* 3. NAVIGATION ITEMS */}
        {navItems.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          const theme = getItemTheme(item.label);

          return (
            <Link key={item.href} href={item.href}>
              <div className="relative w-16 h-full flex flex-col items-center justify-center cursor-pointer group">
                
                {/* ACTIVE STATE: THE FIRE POP-UP */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="active-shield"
                      initial={{ y: 50, opacity: 0, scale: 0.5 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 50, opacity: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute -top-12 w-20 h-28 flex flex-col items-center justify-start z-20"
                    >
                      {/* --- THE SHIELD (Physical Shape) --- */}
                      <div
                        className={clsx(
                          "relative w-full h-[85px] rounded-t-lg rounded-b-[3rem] border-[3px] bg-slate-900 overflow-hidden",
                          theme.border
                        )}
                        style={{
                          boxShadow: `0 0 20px rgba(0,0,0,1), 0 0 10px ${theme.shadow}`
                        }}
                      >
                        
                        {/* 1. FLAME CORE (Pulsing Background) */}
                        <div className={clsx("absolute inset-0 opacity-80 bg-gradient-to-t", theme.gradient)} />
                        
                        {/* 2. FLAME ANIMATION (Flickering Light) */}
                        <motion.div 
                          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.1, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className={clsx("absolute bottom-0 left-0 right-0 h-3/4 blur-xl bg-gradient-to-t", theme.gradient)}
                        />

                        {/* 3. GLASS GLOSS OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent opacity-50" />
                      </div>

                      {/* --- THE ICON (Floating on top) --- */}
                      <div className="absolute top-4 flex flex-col items-center">
                        <item.icon 
                          className={clsx("w-10 h-10 text-white drop-shadow-md", theme.glow)} 
                          strokeWidth={3} 
                        />
                        <span className="text-[10px] font-black uppercase text-white mt-1 drop-shadow-md tracking-wider">
                          {item.label}
                        </span>
                      </div>

                      {/* --- BOTTOM REFLECTION (Under the shield) --- */}
                      <div
                        className="w-12 h-1 mt-2 rounded-full blur-sm"
                        style={{ backgroundColor: theme.colorHex }}
                      />
                                          </motion.div>
                  )}
                </AnimatePresence>

                {/* INACTIVE STATE: NEON GHOST */}
                {!isActive && (
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity"
                  >
                    {/* The Inactive Icon (Outlined with color) */}
                    <item.icon 
                      className={clsx(
                        "w-6 h-6 mb-1 transition-all duration-300",
                        // Default is grey, Hover turns into the theme color (e.g. Red for home)
                        `text-slate-400 group-hover:${theme.shadow.replace('shadow-', 'text-')}`
                      )} 
                      strokeWidth={2} 
                    />
                    
                    {/* Small Label */}
                    <span className={clsx(
                      "text-[9px] uppercase font-bold tracking-widest text-slate-500",
                      `group-hover:${theme.shadow.replace('shadow-', 'text-')}`
                    )}>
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

// --- NEW COMPONENT: THE SPECIAL BANNER ---
function BannerTitle({ title }: { title: string }) {
  return (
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
        className="relative bg-blue-950 w-[300px] md:w-[450px] h-14 md:h-20 flex items-center justify-center shadow-2xl"
        style={{
          clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
        }}
      >
        {/* Inner Gradient */}
        <div 
          className="absolute inset-[3px] bg-gradient-to-b from-blue-600 to-blue-800 flex items-center justify-center"
          style={{
            clipPath: "polygon(5% 0, 95% 0, 100% 50%, 95% 100%, 5% 100%, 0% 50%)",
          }}
        >
          {/* Shine Effect */}
          <div className="absolute top-0 w-full h-1/2 bg-white/10 pointer-events-none" />
          
          {/* The Text */}
          <div className="flex flex-col items-center justify-center leading-none mt-1">
            <span 
              className="text-xs md:text-sm text-blue-200 font-bold tracking-widest mb-1"
              style={{ 
                fontFamily: '"Russo One", sans-serif',
                textShadow: "1px 1px 0 #000" 
              }}
            >
        
            </span>

            <span 
              className="text-2zl md:text-3xl font-black text-white uppercase tracking-wider text-center px-2"
              style={{ 
                fontFamily: '"Russo One", sans-serif',
                textShadow: "2px 2px 0px #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                filter: "drop-shadow(0px 4px 2px rgba(0,0,0,0.5))"
              }}
            >
              {title}
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Particles */}
      <div className="absolute -left-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping" />
      <div className="absolute -right-4 top-1/2 w-2 h-2 bg-white rounded-full animate-ping delay-150" />
    </motion.div>
  );
}

// --- UPDATED TOP BAR ---
export function TopBar({ title, backTo }: { title?: string; backTo?: string }) {
  // Check if current page needs the special effect
  const specialTitles = ["Sports", "Staff & Coordinators", "Staff", "Rules", "Rules & Regs"];
  const showBanner = title && specialTitles.some(t => t.toLowerCase() === title.toLowerCase());

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border p-4">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {backTo ? (
          <Link href={backTo} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left text-primary"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
        ) : (
          <div className="w-10" />
        )}
        
        {/* Conditional Rendering: Banner vs Standard Title */}
        {title && (
          showBanner ? (
            <div className="absolute left-1/2 -translate-x-1/2">
              <BannerTitle title={title} />
            </div>
          ) : (
            <h1 className="text-2xl font-display text-primary uppercase tracking-wider text-stroke text-white">
              {title}
            </h1>
          )
        )}
        
        <div className="w-10" />
      </div>
    </div>
  );
}