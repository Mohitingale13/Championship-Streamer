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
              <div className="grid grid-cols-2 gap-2 mb-3">
                {/* Striker */}
                {match.details.striker && (
                  <div className="bg-yellow-100 border border-yellow-300 p-2 rounded-lg">
                    <div className="text-[10px] font-bold text-yellow-700 uppercase mb-1">On Strike</div>
                    <div className="font-bold text-slate-800 text-sm mb-2">{match.details.striker.playerName}</div>
                    <div className="grid grid-cols-2 gap-1 text-[10px]">
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-yellow-600">{match.details.striker.runs}</p>
                        <p className="text-slate-500 text-[8px]">Runs</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-yellow-600">{match.details.striker.balls}</p>
                        <p className="text-slate-500 text-[8px]">Balls</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-slate-700">{match.details.striker.fours || 0}</p>
                        <p className="text-slate-500 text-[8px]">4s</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-slate-700">{match.details.striker.sixes || 0}</p>
                        <p className="text-slate-500 text-[8px]">6s</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Non-Striker */}
                {match.details.nonStriker && (
                  <div className="bg-slate-100 border border-slate-300 p-2 rounded-lg text-right">
                    <div className="text-[10px] font-bold text-slate-600 uppercase mb-1">Non-Striker</div>
                    <div className="font-bold text-slate-800 text-sm mb-2">{match.details.nonStriker.playerName}</div>
                    <div className="grid grid-cols-2 gap-1 text-[10px]">
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-primary">{match.details.nonStriker.runs}</p>
                        <p className="text-slate-500 text-[8px]">Runs</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-primary">{match.details.nonStriker.balls}</p>
                        <p className="text-slate-500 text-[8px]">Balls</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-slate-700">{match.details.nonStriker.fours || 0}</p>
                        <p className="text-slate-500 text-[8px]">4s</p>
                      </div>
                      <div className="bg-white p-1 rounded text-center">
                        <p className="font-bold text-slate-700">{match.details.nonStriker.sixes || 0}</p>
                        <p className="text-slate-500 text-[8px]">6s</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Live Bowling Stats */}
            {match.details.currentBowlerStats && (
              <div className="bg-blue-100 border border-blue-300 p-2 rounded-lg mb-3">
                <div className="text-[10px] font-bold text-blue-700 uppercase mb-1">Bowling</div>
                <div className="font-bold text-slate-800 text-sm mb-2">{match.details.currentBowlerStats.playerName}</div>
                <div className="grid grid-cols-3 gap-1 text-[10px]">
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-primary">{match.details.currentBowlerStats.overs}</p>
                    <p className="text-slate-500 text-[8px]">Overs</p>
                  </div>
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-primary">{match.details.currentBowlerStats.runs}</p>
                    <p className="text-slate-500 text-[8px]">Runs</p>
                  </div>
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-red-600">{match.details.currentBowlerStats.wickets}</p>
                    <p className="text-slate-500 text-[8px]">Wkts</p>
                  </div>
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-slate-700">{match.details.currentBowlerStats.wides || 0}</p>
                    <p className="text-slate-500 text-[8px]">Wides</p>
                  </div>
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-slate-700">{match.details.currentBowlerStats.noBalls || 0}</p>
                    <p className="text-slate-500 text-[8px]">NB</p>
                  </div>
                  <div className="bg-white p-1 rounded text-center">
                    <p className="font-bold text-slate-700">
                      {parseFloat(match.details.currentBowlerStats.overs) > 0 
                        ? (match.details.currentBowlerStats.runs / parseFloat(match.details.currentBowlerStats.overs)).toFixed(2)
                        : "0.00"}
                    </p>
                    <p className="text-slate-500 text-[8px]">Eco</p>
                  </div>
                </div>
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
