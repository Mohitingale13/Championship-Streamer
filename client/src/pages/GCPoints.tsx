import { BottomNav, TopBar } from "@/components/Navigation";
import { useGCPoints } from "@/hooks/use-gc-points";
import { Loader2, Trophy, Medal, Award } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function GCPoints() {
  const { data: points, isLoading } = useGCPoints();

  // Helper to get rank colors/icons
  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          bg: "bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-600",
          text: "text-yellow-900",
          border: "border-yellow-200",
          shadow: "shadow-[0_0_15px_rgba(234,179,8,0.4)]",
          icon: <Trophy className="w-5 h-5 text-yellow-900" fill="currentColor" />
        };
      case 2:
        return {
          bg: "bg-gradient-to-br from-slate-200 via-slate-300 to-slate-400",
          text: "text-slate-800",
          border: "border-slate-200",
          shadow: "shadow-[0_0_15px_rgba(148,163,184,0.4)]",
          icon: <Medal className="w-5 h-5 text-slate-800" />
        };
      case 3:
        return {
          bg: "bg-gradient-to-br from-orange-200 via-orange-300 to-orange-400",
          text: "text-orange-900",
          border: "border-orange-200",
          shadow: "shadow-[0_0_15px_rgba(251,146,60,0.4)]",
          icon: <Medal className="w-5 h-5 text-orange-900" />
        };
      default:
        return {
          bg: "bg-white",
          text: "text-slate-600",
          border: "border-slate-200",
          shadow: "shadow-sm",
          icon: <span className="text-lg font-bold font-display">#{rank}</span>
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

  // Sort points by rank
  const sortedPoints = points ? [...points].sort((a, b) => a.rank - b.rank) : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50/50 pb-24">
      <TopBar title="GC Points" backTo="/" />

      <main className="max-w-screen-md mx-auto px-4 pt-8">
        
        {/* Legend / Headers (Hidden on small mobile) */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
          <div className="col-span-1 text-center">Rank</div>
          <div className="col-span-5">Department</div>
          <div className="col-span-2 text-center">Wins</div>
          <div className="col-span-2 text-center">Runner-Up</div>
          <div className="col-span-2 text-center">Points</div>
        </div>

        {/* Animated List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-4"
        >
          {sortedPoints.length > 0 ? (
            sortedPoints.map((entry) => {
              const style = getRankBadge(entry.rank);
              
              return (
                <motion.div
                  key={entry.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    "relative flex flex-col md:grid md:grid-cols-12 items-center gap-4 p-4 rounded-xl border-2 transition-all duration-300",
                    "bg-white hover:shadow-lg",
                    style.border,
                    entry.rank <= 3 ? style.shadow : "shadow-sm"
                  )}
                >
                  {/* Rank Block - Floating Badge style */}
                  <div className="flex md:col-span-1 justify-center w-full md:w-auto absolute md:static -top-3 left-0">
                    <div className={cn(
                      "w-12 h-12 flex items-center justify-center rounded-full border-4 border-white shadow-md z-10",
                      style.bg,
                      style.text
                    )}>
                      {style.icon}
                    </div>
                  </div>

                  {/* Department Name (Text Only) */}
                  <div className="md:col-span-5 w-full text-center md:text-left pt-6 md:pt-0">
                    <h3 className="text-lg font-bold text-slate-800 leading-tight uppercase font-display">
                      {entry.department}
                    </h3>
                  </div>

                  {/* Stats Grid Container for Mobile/Desktop */}
                  <div className="md:col-span-6 w-full grid grid-cols-3 gap-2 mt-2 md:mt-0">
                    
                    {/* Wins Block */}
                    <div className="flex flex-col items-center justify-center p-2 bg-green-50 rounded-lg border border-green-100">
                      <span className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">Wins</span>
                      <span className="text-xl font-black text-green-700 font-display">{entry.winner ?? 0}</span>
                    </div>

                    {/* Runner Up Block */}
                    <div className="flex flex-col items-center justify-center p-2 bg-blue-50 rounded-lg border border-blue-100">
                      <span className="text-[10px] text-blue-600 font-bold uppercase tracking-tighter">Run-Up</span>
                      <span className="text-xl font-black text-blue-700 font-display">{entry.runnerUp ?? 0}</span>
                    </div>

                    {/* Total Points Block (Highlighted) */}
                    <div className="flex flex-col items-center justify-center p-2 bg-slate-900 rounded-lg shadow-inner">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Total</span>
                      <span className="text-2xl font-black text-yellow-400 font-display">{entry.totalPoints}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
              <Award className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">No points data available yet.</p>
            </div>
          )}
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}