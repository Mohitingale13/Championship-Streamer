import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Match } from "@shared/schema";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function CricketScorecard({ match }: { match: Match }) {
  const details = match.details || {};
  const currentInning = details.currentInning || 1;
  
  return (
    <Card className="border-slate-100 shadow-sm overflow-hidden bg-white">
      <CardHeader className="py-2 px-4 bg-slate-50 border-b border-slate-100">
        <CardTitle className="text-xs font-black text-slate-500 uppercase tracking-wider flex justify-between">
          <span>{currentInning === 1 ? "1st Innings" : "2nd Innings"} In Progress</span>
          {match.winner && <span className="text-green-600">Winner: {match.winner}</span>}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-slate-50 p-2 rounded-xl">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Overs</p>
            <p className="text-lg font-black text-primary">{details.overs || "0.0"}</p>
          </div>
          <div className="bg-slate-50 p-2 rounded-xl">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Current Inn.</p>
            <p className="text-lg font-black text-slate-700">{currentInning === 1 ? match.teamA : match.teamB}</p>
          </div>
        </div>

        <Tabs defaultValue={String(currentInning)} className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-8 p-1 bg-slate-100">
            <TabsTrigger value="1" className="text-[10px] font-black uppercase">{match.teamA}</TabsTrigger>
            <TabsTrigger value="2" className="text-[10px] font-black uppercase">{match.teamB}</TabsTrigger>
          </TabsList>

          {[1, 2].map((inn) => {
            const inningData = details.innings?.[inn - 1];
            return (
              <TabsContent key={inn} value={String(inn)} className="mt-4">
                {/* Batting */}
                {inningData?.battingStats && inningData.battingStats.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Batting</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-slate-400 border-b border-slate-50">
                            <th className="pb-2 font-medium">Batter</th>
                            <th className="pb-2 font-medium text-right" title="Runs">R</th>
                            <th className="pb-2 font-medium text-right" title="Balls">B</th>
                            <th className="pb-2 font-medium text-right" title="Fours">4s</th>
                            <th className="pb-2 font-medium text-right" title="Sixes">6s</th>
                            <th className="pb-2 font-medium text-right" title="Strike Rate">SR</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {inningData.battingStats.map((b, i) => (
                            <tr key={i} className="text-slate-700">
                              <td className="py-2 pr-2 font-bold">{b.playerName}</td>
                              <td className="py-2 text-right font-black">{b.runs}</td>
                              <td className="py-2 text-right text-slate-400">{b.balls}</td>
                              <td className="py-2 text-right text-slate-400">{b.fours}</td>
                              <td className="py-2 text-right text-slate-400">{b.sixes}</td>
                              <td className="py-2 text-right text-slate-400 font-mono">
                                {b.balls > 0 ? ((b.runs / b.balls) * 100).toFixed(1) : "0.0"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Bowling */}
                {inningData?.bowlingStats && inningData.bowlingStats.length > 0 && (
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Bowling</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-slate-400 border-b border-slate-50">
                            <th className="pb-2 font-medium">Bowler</th>
                            <th className="pb-2 font-medium text-right" title="Overs">O</th>
                            <th className="pb-2 font-medium text-right" title="Runs">R</th>
                            <th className="pb-2 font-medium text-right" title="Wickets">W</th>
                            <th className="pb-2 font-medium text-right" title="Economy Rate">ER</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {inningData.bowlingStats.map((b, i) => (
                            <tr key={i} className="text-slate-700">
                              <td className="py-2 pr-2 font-bold">{b.playerName}</td>
                              <td className="py-2 text-right">{b.overs}</td>
                              <td className="py-2 text-right">{b.runs}</td>
                              <td className="py-2 text-right font-black text-primary">{b.wickets}</td>
                              <td className="py-2 text-right text-slate-400 font-mono">
                                {parseFloat(b.overs) > 0 ? (b.runs / parseFloat(b.overs)).toFixed(1) : "0.0"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </TabsContent>
            );
          })}
        </Tabs>

        {details.currentBatter && (
          <div className="mt-4 p-3 bg-yellow-50/50 rounded-xl border border-yellow-100">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-slate-600">Batting</span>
              <span className="text-[10px] font-black text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded uppercase">Striker</span>
            </div>
            <p className="font-bold text-slate-800">{details.currentBatter}</p>
          </div>
        )}

        {details.currentBowler && (
          <div className="mt-2 p-3 bg-blue-50/50 rounded-xl border border-blue-100">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-slate-600">Bowling</span>
              <span className="text-[10px] font-black text-blue-600 bg-blue-100 px-2 py-0.5 rounded uppercase">Current</span>
            </div>
            <p className="font-bold text-slate-800">{details.currentBowler}</p>
          
          </div>
        )}
      </CardContent>
    </Card>
  );
}
