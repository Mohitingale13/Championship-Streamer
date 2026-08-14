import { useState } from "react";
import { useRoute } from "wouter";
import { useSport } from "@/hooks/use-sports";
import { useMatches } from "@/hooks/use-matches";
import { useTeams } from "@/hooks/use-teams";
import { useCricketStats, usePointsTable } from "@/hooks/use-cricket";
import { BottomNav, TopBar } from "@/components/Navigation";
import { MatchCard } from "@/components/MatchCard";
import { CricketScorecard } from "@/components/CricketScorecard";
import { clsx } from "clsx";
import { Loader2, Calendar, Trophy, Users, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SportDetails() {
  const [, params] = useRoute("/sports/:id");
  const sportId = Number(params?.id);
  const [activeTab, setActiveTab] = useState<"live" | "upcoming" | "completed" | "points" | "squads" | "caps">("live");

  const { data: sport, isLoading: isSportLoading } = useSport(sportId);
  const { data: allMatches } = useMatches({ sportId });
  const { data: teams } = useTeams(sportId);
  const { data: points } = usePointsTable(sportId);
  const { data: allCricketStats } = useCricketStats();

  // Filter matches based on tab
  const filteredMatches = allMatches?.filter(m => {
    if (activeTab === "live") return m.status === "live";
    if (activeTab === "upcoming") return m.status === "upcoming";
    if (activeTab === "completed") return m.status === "completed";
    return false;
  });

  if (isSportLoading || !sport) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const isCricket = sport.name.toLowerCase() === "cricket";

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <TopBar title={sport.name} backTo="/sports" />

      {/* Custom Tabs */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur shadow-sm overflow-x-auto hide-scrollbar">
        <div className="flex p-2 min-w-max gap-2 max-w-md mx-auto">
          {[
            { id: "live", label: "Live", icon: Star },
            { id: "upcoming", label: "Upcoming", icon: Calendar },
            { id: "completed", label: "Results", icon: Trophy },
            ...(isCricket ? [
              { id: "points", label: "Points", icon: Trophy },
              { id: "caps", label: "Caps", icon: Star }
            ] : []),
            { id: "squads", label: "Squads", icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all border-2",
                activeTab === tab.id
                  ? "bg-primary border-primary text-white shadow-md scale-105"
                  : "bg-white border-slate-100 text-slate-500 hover:bg-slate-50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-md mx-auto p-4 min-h-[60vh]">
        
        <div className="flex justify-center items-center animate-pulse">
          <button className="m-auto bg-green-800 shadow-lg shadow-green-800/50 py-2 px-3 rounded-full font-bold text-white">Demo Data</button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Matches View */}
            {(activeTab === "live" || activeTab === "upcoming" || activeTab === "completed") && (
              <div className="space-y-4">
                {filteredMatches && filteredMatches.length > 0 ? (
                  filteredMatches.map(match => (
                    <div key={match.id} className="space-y-2">
                      <MatchCard match={match} />
                      {isCricket && (match.status === 'live' || match.status === 'completed') && (
                        <CricketScorecard match={match} />
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-muted-foreground font-comic">No {activeTab} matches!</p>
                  </div>
                )}
              </div>
            )}

            {/* Points Table View (Cricket Only) */}
            {activeTab === "points" && points && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 font-display uppercase text-xs">
                    <tr>
                      <th className="p-3 pl-4">Team</th>
                      <th className="p-3 text-center">M</th>
                      <th className="p-3 text-center">W</th>
                      <th className="p-3 text-center">Pts</th>
                      <th className="p-3 text-right pr-4">NRR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {points.map((row, idx) => (
                      <tr key={row.id} className={idx < 2 ? "bg-yellow-50/50" : ""}>
                        <td className="p-3 pl-4 font-bold">{row.teamName}</td>
                        <td className="p-3 text-center text-slate-500">{row.matches}</td>
                        <td className="p-3 text-center text-green-600 font-bold">{row.won}</td>
                        <td className="p-3 text-center font-black">{row.points}</td>
                        <td className="p-3 text-right pr-4 font-mono text-slate-500">{row.nrr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Caps View (Cricket Only) */}
            {activeTab === "caps" && (
              <div className="space-y-4">
                {/* Orange Cap */}
                {allCricketStats?.filter(s => s.isOrangeCap).map(player => (
                  <div key={player.id} className="bg-gradient-to-br from-orange-400 to-orange-600 p-6 rounded-2xl shadow-lg text-white">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-display text-xl uppercase tracking-wider">Orange Cap</h3>
                      <Trophy className="w-8 h-8 opacity-50" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-black">
                        1
                      </div>
                      <div>
                        <p className="text-sm font-bold opacity-80 uppercase">{player.teamName}</p>
                        <p className="text-2xl font-black">{player.playerName}</p>
                        <p className="text-sm font-medium mt-1">{player.runs} Runs</p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Purple Cap */}
                {allCricketStats?.filter(s => s.isPurpleCap).map(player => (
                  <div key={player.id} className="bg-gradient-to-br from-purple-500 to-purple-700 p-6 rounded-2xl shadow-lg text-white">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-display text-xl uppercase tracking-wider">Purple Cap</h3>
                      <Trophy className="w-8 h-8 opacity-50" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-black">
                        1
                      </div>
                      <div>
                        <p className="text-sm font-bold opacity-80 uppercase">{player.teamName}</p>
                        <p className="text-2xl font-black">{player.playerName}</p>
                        <p className="text-sm font-medium mt-1">{player.wickets} Wickets</p>
                      </div>
                    </div>
                  </div>
                ))}

                {(!allCricketStats?.some(s => s.isOrangeCap || s.isPurpleCap)) && (
                  <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                    <p className="text-slate-400 font-medium font-comic">No caps awarded yet!</p>
                  </div>
                )}
              </div>
            )}

            {/* Squads View */}
            {activeTab === "squads" && (
              <div className="space-y-4">
                {teams?.map((team: any) => (
                  <div key={team.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="font-display text-lg mb-2 text-primary">{team.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {team.players?.map((player: string, idx: number) => (
                        <span key={idx} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md font-bold">
                          {player}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  );
}
