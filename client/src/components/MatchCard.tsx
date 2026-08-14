import { clsx } from "clsx";
import { format } from "date-fns";
import type { Match, Sport } from "@shared/schema";
import { Trophy, Clock, Calendar } from "lucide-react";

interface MatchCardProps {
  match: Match;
  sportName?: string;
}

export function MatchCard({ match, sportName }: MatchCardProps) {
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";
  
  return (
    <div className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden mb-4 relative">
      {/* Header Bar */}
      <div className={clsx(
        "px-4 py-2 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-white",
        isLive ? "bg-red-500 animate-pulse" : isCompleted ? "bg-slate-700" : "bg-blue-500"
      )}>
        <span className="flex items-center gap-1">
          {sportName && <span className="opacity-75">{sportName} •</span>}
          {isLive ? "LIVE NOW" : isCompleted ? "COMPLETED" : "UPCOMING"}
        </span>
        <span className="flex items-center gap-1">
          {isLive ? <Clock className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
          {format(new Date(match.date), "MMM d, h:mm a")}
        </span>
      </div>

      {/* Score Section */}
      <div className="p-5">
        <div className="flex justify-between items-center">
          {/* Team A */}
          <div className="flex-1 text-center">
            <h3 className="font-display text-lg leading-tight mb-1">{match.teamA}</h3>
            <div className={clsx(
              "text-3xl font-black font-mono",
              isLive ? "text-red-500" : "text-slate-800"
            )}>
              {match.scoreA}
            </div>
            {match.details?.wicketA && (
              <div className="text-xs font-bold text-muted-foreground">{match.details.wicketA} Wickets</div>
            )}
          </div>

          {/* VS Divider */}
          <div className="mx-4 flex flex-col items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-xs text-slate-400">VS</div>
            {match.details?.overs && (
              <div className="mt-2 text-xs font-bold px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded-full border border-yellow-200">
                {match.details.overs} Overs
              </div>
            )}
          </div>

          {/* Team B */}
          <div className="flex-1 text-center">
            <h3 className="font-display text-lg leading-tight mb-1">{match.teamB}</h3>
            <div className={clsx(
              "text-3xl font-black font-mono",
              isLive ? "text-red-500" : "text-slate-800"
            )}>
              {match.scoreB}
            </div>
            {match.details?.wicketB && (
              <div className="text-xs font-bold text-muted-foreground">{match.details.wicketB} Wickets</div>
            )}
          </div>
        </div>

        {/* Cricket Specific Details */}
        {(match.details?.striker || match.details?.nonStriker || match.details?.currentBowlerStats || match.details?.currentBatter || match.details?.currentBowler) && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            {/* Live Batting Stats */}
            {(match.details?.striker || match.details?.nonStriker) && (
              <div className="flex flex-col mb-3">
                {/* Striker */}
                {match.details.striker && (
                  <div className="overflow-x-auto mb-3">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="text-slate-400 border-b border-slate-100">
                          <th className="pb-2 font-medium">Batter</th>
                          <th className="pb-2 font-medium text-right">R</th>
                          <th className="pb-2 font-medium text-right">B</th>
                          <th className="pb-2 font-medium text-right">4s</th>
                          <th className="pb-2 font-medium text-right">6s</th>
                          <th className="pb-2 font-medium text-right">SR</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {[match.details?.striker, match.details?.nonStriker]
                          .filter((b): b is NonNullable<typeof b> => Boolean(b))
                          .map((batter, index) => (
                            <tr key={index} className="text-slate-700">
                              <td className="py-2 pr-2 font-bold">
                                {batter.playerName}
                                {batter === match.details?.striker && (
                                  <span className="ml-1 text-yellow-600">*</span>
                                )}
                              </td>

                              <td className="py-2 text-right font-black">
                                {batter.runs}
                              </td>

                              <td className="py-2 text-right text-slate-400">
                                {batter.balls}
                              </td>

                              <td className="py-2 text-right text-slate-400">
                                {batter.fours || 0}
                              </td>

                              <td className="py-2 text-right text-slate-400">
                                {batter.sixes || 0}
                              </td>

                              <td className="py-2 text-right text-slate-400 font-mono">
                                {batter.balls > 0
                                  ? ((batter.runs / batter.balls) * 100).toFixed(1)
                                  : "0.0"}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>  
                )}

                
              </div>
            )}

            {/* Live Bowling Stats */}
            {match.details?.currentBowlerStats && (
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100">
                    <th className="pb-2 font-medium">Bowler</th>
                    <th className="pb-2 font-medium text-right">O</th>
                    <th className="pb-2 font-medium text-right">R</th>
                    <th className="pb-2 font-medium text-right">W</th>
                    <th className="pb-2 font-medium text-right">WD</th>
                    <th className="pb-2 font-medium text-right">Eco</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  <tr className="text-slate-700">
                    <td className="py-2 pr-2 font-bold">
                      {match.details.currentBowlerStats.playerName}
                    </td>

                    <td className="py-2 text-right text-slate-400">
                      {match.details.currentBowlerStats.overs}
                    </td>

                    <td className="py-2 text-right font-black">
                      {match.details.currentBowlerStats.runs}
                    </td>

                    <td className="py-2 text-right font-black text-red-600">
                      {match.details.currentBowlerStats.wickets}
                    </td>

                    <td className="py-2 text-right text-slate-400">
                      {match.details.currentBowlerStats.wides || 0}
                    </td>

                    <td className="py-2 text-right text-slate-400 font-mono">
                      {parseFloat(match.details.currentBowlerStats.overs) > 0
                        ? (
                            match.details.currentBowlerStats.runs /
                            parseFloat(match.details.currentBowlerStats.overs)
                          ).toFixed(2)
                        : "0.00"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}


            {/* Fallback to old format if new data not available */}
            {!match.details?.striker && !match.details?.nonStriker && !match.details?.currentBowlerStats && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {match.details.currentBatter && (
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <div className="text-slate-400 font-bold uppercase text-[10px]">On Strike</div>
                    <div className="font-bold text-slate-700">{match.details.currentBatter}</div>
                  </div>
                )}
                {match.details.currentBowler && (
                  <div className="bg-slate-50 p-2 rounded-lg text-right">
                    <div className="text-slate-400 font-bold uppercase text-[10px]">Bowling</div>
                    <div className="font-bold text-slate-700">{match.details.currentBowler}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        
        {match.details?.description && (
          <div className="mt-3 text-xs text-center text-muted-foreground italic bg-slate-50 p-2 rounded">
            "{match.details.description}"
          </div>
        )}
      </div>
      
      {/* Winner Banner if completed */}
      {isCompleted && (
        <div className="bg-yellow-100 text-yellow-800 text-xs font-bold text-center py-2 border-t border-yellow-200">
          <Trophy className="w-3 h-3 inline mr-1" />
          Match Completed
        </div>
      )}
    </div>
  );
}
