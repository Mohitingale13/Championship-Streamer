import { BottomNav, TopBar } from "@/components/Navigation";
import { useGCPoints } from "@/hooks/use-gc-points";
import { Loader2, Trophy, Medal, Award, Info, X, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

// --- ANIMATION SETTINGS ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0, scale: 0.95 },
  show: { 
    y: 0, 
    opacity: 1, 
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

export default function GCPoints() {
  const { data: points, isLoading } = useGCPoints();
  
  // State for the Popup
  const [showRulesPopup, setShowRulesPopup] = useState(false);

  // Trigger popup on page load
  useEffect(() => {
    // Small delay for smoother entrance
    const timer = setTimeout(() => {
      setShowRulesPopup(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          cardBorder: "border-yellow-400",
          badgeBg: "bg-gradient-to-b from-yellow-300 to-yellow-500",
          badgeText: "text-yellow-950",
          shadow: "shadow-[0_4px_20px_rgba(234,179,8,0.25)]",
          icon: <Trophy className="w-5 h-5" fill="currentColor" />
        };
      case 2:
        return {
          cardBorder: "border-slate-300",
          badgeBg: "bg-gradient-to-b from-slate-200 to-slate-400",
          badgeText: "text-slate-900",
          shadow: "shadow-[0_4px_20px_rgba(148,163,184,0.25)]",
          icon: <Medal className="w-5 h-5" />
        };
      case 3:
        return {
          cardBorder: "border-orange-300",
          badgeBg: "bg-gradient-to-b from-orange-200 to-orange-400",
          badgeText: "text-orange-950",
          shadow: "shadow-[0_4px_20px_rgba(251,146,60,0.25)]",
          icon: <Medal className="w-5 h-5" />
        };
      default:
        return {
          cardBorder: "border-slate-200",
          badgeBg: "bg-white border-2 border-slate-100",
          badgeText: "text-slate-600",
          shadow: "shadow-sm hover:shadow-md",
          icon: <span className="text-lg font-black font-display text-slate-500">#{rank}</span>
        };
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20 flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-600 w-10 h-10" />
      </div>
    );
  }

  const sortedPoints = points ? [...points].sort((a, b) => a.rank - b.rank) : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/30 pb-24">
      <TopBar title="GC Points" backTo="/" />

      <main className="max-w-screen-md mx-auto px-4 pt-6">

        {/* Animated List of Departments */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-6"
        >
          {sortedPoints.length > 0 ? (
            sortedPoints.map((entry) => {
              const style = getRankStyle(entry.rank);
              
              return (
                <motion.div
                  key={entry.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    "relative flex flex-col items-center bg-white rounded-2xl border-2 p-5 transition-all duration-300",
                    style.cardBorder,
                    style.shadow
                  )}
                >
                  {/* Rank Badge */}
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className={cn(
                      "w-10 h-10 flex items-center justify-center rounded-full shadow-md z-10",
                      style.badgeBg,
                      style.badgeText
                    )}>
                      {style.icon}
                    </div>
                  </div>

                  {/* Department Name */}
                  <div className="mt-4 mb-4 text-center">
                    <h3 className="text-lg md:text-xl font-black text-slate-800 uppercase font-display tracking-wide">
                      {entry.department}
                    </h3>
                  </div>

                  {/* Stats Grid */}
                  <div className="w-full grid grid-cols-3 gap-3">
                    <div className="flex flex-col items-center justify-center py-3 bg-emerald-50 rounded-xl border border-emerald-100">
                      <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mb-1">Wins</span>
                      <span className="text-xl md:text-2xl font-black text-emerald-600 font-display italic">
                        {entry.winner ?? 0}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center py-3 bg-blue-50 rounded-xl border border-blue-100">
                      <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider mb-1">Run-Up</span>
                      <span className="text-xl md:text-2xl font-black text-blue-500 font-display italic">
                        {entry.runnerUp ?? 0}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center py-3 bg-slate-900 rounded-xl shadow-inner border border-slate-700">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Total</span>
                      <span className="text-2xl md:text-3xl font-black text-yellow-400 font-display italic drop-shadow-md">
                        {entry.totalPoints}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div 
              variants={itemVariants}
              className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200"
            >
              <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-400 font-medium">No points data available yet.</p>
            </motion.div>
          )}
        </motion.div>

        {/* --- STATIC SCORING NOTE (Bottom Reference) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-8 flex items-center justify-between shadow-sm opacity-80 hover:opacity-100 transition-opacity"
          onClick={() => setShowRulesPopup(true)} // Click to reopen popup
        >
          <div className="flex items-center gap-3">
             <Info className="w-5 h-5 text-blue-600" />
             <span className="text-blue-800 font-bold text-sm">View Scoring Rules</span>
          </div>
          <span className="text-xs text-blue-500 font-medium bg-white px-2 py-1 rounded-md border border-blue-100">Click to view</span>
        </motion.div>

      </main>

      {/* --- POPUP MODAL --- */}
      <AnimatePresence>
        {showRulesPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            
            {/* 1. Backdrop Blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRulesPopup(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* 2. Modal Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-center relative">
                 <button 
                   onClick={() => setShowRulesPopup(false)}
                   className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
                 >
                   <X size={24} />
                 </button>
                 <Trophy className="w-12 h-12 text-yellow-300 mx-auto mb-3 drop-shadow-md" fill="currentColor" />
                 <h2 className="text-2xl font-black text-white uppercase font-display tracking-wider">
                   Scoring Rules
                 </h2>
                 <p className="text-blue-200 text-sm mt-1">General Championship 2026</p>
              </div>

              {/* Body */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4 bg-green-50 p-4 rounded-xl border border-green-100">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-green-800 font-bold uppercase text-xs tracking-wider">First Place</p>
                    <p className="text-2xl font-black text-green-700 font-display">Winner = 2 pts</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
                   <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-blue-800 font-bold uppercase text-xs tracking-wider">Second Place</p>
                    <p className="text-2xl font-black text-blue-700 font-display">Runner-Up = 1 pt</p>
                  </div>
                </div>
              </div>

              {/* Footer Button */}
              <div className="p-6 pt-0">
                <button 
                  onClick={() => setShowRulesPopup(false)}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg"
                >
                  Got It!
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}