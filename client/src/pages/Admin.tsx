import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useMatches, useCreateMatch, useUpdateMatch, useDeleteMatch } from "@/hooks/use-matches";
import { useSports } from "@/hooks/use-sports";
import { useTeams, useCreateTeam, useUpdateTeam, useDeleteTeam } from "@/hooks/use-teams";
import { BottomNav } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Trash2, Plus, Edit, UserPlus, X } from "lucide-react";
import { format } from "date-fns";
import { useCricketStats, useUpdateCricketStats } from "@/hooks/use-cricket";
import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { apiRequest, queryClient } from "@/lib/queryClient";

// Points Table Manager Component
function PointsTableManager() {
  const { data: sports } = useSports();
  const [selectedSport, setSelectedSport] = useState<string>("");
  const { data: points } = useQuery<any[]>({
    queryKey: [buildUrl(api.points.list.path, { sportId: selectedSport })],
    enabled: !!selectedSport
  });
  const updatePoints = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest(api.points.update.method, api.points.update.path, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [buildUrl(api.points.list.path, { sportId: selectedSport })] });
    }
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm uppercase font-display">Points Table Manual Override</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedSport} onValueChange={setSelectedSport}>
          <SelectTrigger><SelectValue placeholder="Select Sport" /></SelectTrigger>
          <SelectContent>
            {sports?.map(s => (
              <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="space-y-2">
          {points?.map((row) => (
            <div key={row.id} className="grid grid-cols-4 gap-2 items-center p-2 bg-slate-50 rounded-lg">
              <span className="font-bold text-xs truncate">{row.teamName}</span>
              <div className="col-span-3 flex gap-1">
                <Input 
                  type="number" 
                  className="h-8 text-xs" 
                  placeholder="P" 
                  defaultValue={row.played}
                  onBlur={(e) => updatePoints.mutate({ ...row, played: Number(e.target.value) })}
                />
                <Input 
                  type="number" 
                  className="h-8 text-xs" 
                  placeholder="W" 
                  defaultValue={row.won}
                  onBlur={(e) => updatePoints.mutate({ ...row, won: Number(e.target.value) })}
                />
                <Input 
                  type="number" 
                  className="h-8 text-xs" 
                  placeholder="Pts" 
                  defaultValue={row.points}
                  onBlur={(e) => updatePoints.mutate({ ...row, points: Number(e.target.value) })}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Cricket Cap Manager Component
function CricketCapManager() {
  const { data: stats, isLoading } = useCricketStats();
  const updateStat = useUpdateCricketStats();
  const { toast } = useToast();

  const handleUpdate = (id: number, type: 'orange' | 'purple', value: boolean) => {
    const player = stats?.find(s => s.id === id);
    if (!player) return;

    updateStat.mutate({
      ...player,
      isOrangeCap: type === 'orange' ? value : player.isOrangeCap,
      isPurpleCap: type === 'purple' ? value : player.isPurpleCap,
    }, {
      onSuccess: () => toast({ title: "Cap updated" })
    });
  };

  if (isLoading) return <div className="text-center p-8"><Loader2 className="animate-spin mx-auto text-primary" /></div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-sm uppercase font-display">Player Cap Management</CardTitle>
        </CardHeader>
        <CardContent>
          {!stats || stats.length === 0 ? (
            <div className="text-center py-10 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500 text-sm">No player stats found. Stats are created when you update match scorecards.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {stats?.map(player => (
                <div key={player.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div>
                    <p className="font-bold text-slate-800">{player.playerName}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{player.teamName}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant={player.isOrangeCap ? "default" : "outline"}
                      className={player.isOrangeCap ? "bg-orange-500 hover:bg-orange-600" : ""}
                      onClick={() => handleUpdate(player.id, 'orange', !player.isOrangeCap)}
                    >
                      Orange
                    </Button>
                    <Button 
                      size="sm" 
                      variant={player.isPurpleCap ? "default" : "outline"}
                      className={player.isPurpleCap ? "bg-purple-600 hover:bg-purple-700 text-white" : ""}
                      onClick={() => handleUpdate(player.id, 'purple', !player.isPurpleCap)}
                    >
                      Purple
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Admin Login Component
function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login.mutate(
      { username, password },
      {
        onError: (err) => {
          toast({
            title: "Login Failed",
            description: err.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-primary">
        <CardHeader>
          <CardTitle className="text-2xl font-display text-center uppercase tracking-wider">
            Admin Access
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Username</label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username"
                className="rounded-xl border-slate-200"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Password</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="rounded-xl border-slate-200"
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-xl py-6 font-display uppercase tracking-widest text-lg"
              disabled={login.isPending}
            >
              {login.isPending ? <Loader2 className="animate-spin" /> : "Unlock Panel"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// Team Form Component
function TeamForm({ 
  initialData, 
  onClose 
}: { 
  initialData?: any; 
  onClose: () => void 
}) {
  const { data: sports } = useSports();
  const createTeam = useCreateTeam();
  const updateTeam = useUpdateTeam();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    sportId: initialData?.sportId || "",
    players: initialData?.players || [],
  });
  const [newPlayer, setNewPlayer] = useState("");

  const handleAddPlayer = () => {
    if (!newPlayer.trim()) return;
    setFormData({ ...formData, players: [...formData.players, newPlayer.trim()] });
    setNewPlayer("");
  };

  const handleRemovePlayer = (index: number) => {
    const updated = [...formData.players];
    updated.splice(index, 1);
    setFormData({ ...formData, players: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sportId) {
      toast({ title: "Error", description: "Name and Sport are required", variant: "destructive" });
      return;
    }

    const payload = {
      ...formData,
      sportId: Number(formData.sportId),
    };

    const action = initialData
      ? updateTeam.mutateAsync({ id: initialData.id, ...payload })
      : createTeam.mutateAsync(payload);

    action
      .then(() => {
        toast({ title: "Success", description: "Team saved successfully" });
        onClose();
      })
      .catch((err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <label className="text-xs font-bold">Team/Department Name</label>
        <Input 
          value={formData.name} 
          onChange={e => setFormData({...formData, name: e.target.value})} 
          placeholder="e.g. IT Department"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold">Sport</label>
        <Select 
          value={String(formData.sportId)} 
          onValueChange={(val) => setFormData({...formData, sportId: val})}
        >
          <SelectTrigger><SelectValue placeholder="Select Sport" /></SelectTrigger>
          <SelectContent>
            {sports?.map(s => (
              <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold">Players ({formData.players.length})</label>
        <div className="flex gap-2">
          <Input 
            value={newPlayer} 
            onChange={e => setNewPlayer(e.target.value)} 
            placeholder="Player Name"
            onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddPlayer())}
          />
          <Button type="button" onClick={handleAddPlayer} size="icon" variant="outline">
            <UserPlus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.players.map((player: string, idx: number) => (
            <div key={idx} className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full flex items-center gap-1">
              {player}
              <button type="button" onClick={() => handleRemovePlayer(idx)} className="hover:text-red-500">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <Button type="submit" className="w-full mt-4" disabled={createTeam.isPending || updateTeam.isPending}>
        {(createTeam.isPending || updateTeam.isPending) ? <Loader2 className="animate-spin" /> : "Save Team"}
      </Button>
    </form>
  );
}

// Match Form Component
function MatchForm({ 
  initialData, 
  onClose 
}: { 
  initialData?: any; 
  onClose: () => void 
}) {
  const { data: sports } = useSports();
  const createMatch = useCreateMatch();
  const updateMatch = useUpdateMatch();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    sportId: initialData?.sportId || "",
    teamA: initialData?.teamA || "",
    teamB: initialData?.teamB || "",
    date: initialData?.date ? new Date(initialData.date).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
    scoreA: initialData?.scoreA || "0",
    scoreB: initialData?.scoreB || "0",
    status: initialData?.status || "upcoming",
    winner: initialData?.winner || "",
    details: initialData?.details || {
      currentInning: 1,
      innings: [
        { team: initialData?.teamA || "", battingStats: [], bowlingStats: [] },
        { team: initialData?.teamB || "", battingStats: [], bowlingStats: [] }
      ]
    },
  });

  const isCricket = sports?.find(s => s.id === Number(formData.sportId))?.name.toLowerCase() === "cricket";

  const addBattingStat = (inningIdx: number) => {
    const details = { ...formData.details };
    if (!details.innings) {
      details.innings = [
        { team: formData.teamA, battingStats: [], bowlingStats: [] },
        { team: formData.teamB, battingStats: [], bowlingStats: [] }
      ];
    }
    details.innings[inningIdx].battingStats.push({ playerName: "", runs: 0, balls: 0, fours: 0, sixes: 0, isOut: false });
    setFormData({ ...formData, details });
  };

  const addBowlingStat = (inningIdx: number) => {
    const details = { ...formData.details };
    if (!details.innings) {
      details.innings = [
        { team: formData.teamA, battingStats: [], bowlingStats: [] },
        { team: formData.teamB, battingStats: [], bowlingStats: [] }
      ];
    }
    details.innings[inningIdx].bowlingStats.push({ playerName: "", overs: "0", wickets: 0, runs: 0, wides: 0, noBalls: 0 });
    setFormData({ ...formData, details });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.sportId || !formData.teamA || !formData.teamB || !formData.date) {
      toast({ title: "Error", description: "All fields are required", variant: "destructive" });
      return;
    }

    const payload = {
      ...formData,
      sportId: Number(formData.sportId),
      date: new Date(formData.date).toISOString(),
    };

    const action = initialData
      ? updateMatch.mutateAsync({ id: initialData.id, ...payload })
      : createMatch.mutateAsync(payload);

    action
      .then(() => {
        toast({ title: "Success", description: "Match saved successfully" });
        onClose();
      })
      .catch((err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold">Sport</label>
          <Select 
            value={String(formData.sportId)} 
            onValueChange={(val) => setFormData({...formData, sportId: val})}
          >
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              {sports?.map(s => (
                <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold">Status</label>
          <Select 
            value={formData.status} 
            onValueChange={(val) => setFormData({...formData, status: val})}
          >
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="live">Live</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold">Team A</label>
          <Input 
            value={formData.teamA} 
            onChange={e => setFormData({...formData, teamA: e.target.value})} 
            placeholder="Dept Name"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold">Team B</label>
          <Input 
            value={formData.teamB} 
            onChange={e => setFormData({...formData, teamB: e.target.value})} 
            placeholder="Dept Name"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold">Score A</label>
          <Input 
            value={formData.scoreA} 
            onChange={e => setFormData({...formData, scoreA: e.target.value})} 
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold">Score B</label>
          <Input 
            value={formData.scoreB} 
            onChange={e => setFormData({...formData, scoreB: e.target.value})} 
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold">Date & Time</label>
        <Input 
          type="datetime-local" 
          value={formData.date} 
          onChange={e => setFormData({...formData, date: e.target.value})} 
        />
      </div>

      {formData.status === "completed" && (
        <div className="space-y-2">
          <label className="text-xs font-bold">Winner</label>
          <Select 
            value={formData.winner} 
            onValueChange={(val) => setFormData({...formData, winner: val})}
          >
            <SelectTrigger><SelectValue placeholder="Select Winner" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="draw">Draw / No Result</SelectItem>
              {formData.teamA && <SelectItem value={formData.teamA}>{formData.teamA}</SelectItem>}
              {formData.teamB && <SelectItem value={formData.teamB}>{formData.teamB}</SelectItem>}
            </SelectContent>
          </Select>
        </div>
      )}

      {isCricket && (
        <div className="space-y-4 border-t pt-4">
          <h4 className="font-bold text-sm text-primary uppercase">Cricket Scorecard Details</h4>
          <div className="grid grid-cols-2 gap-4">
            <Input 
              placeholder="Overs (e.g. 15.2)" 
              value={formData.details?.overs || ""} 
              onChange={e => setFormData({...formData, details: {...formData.details, overs: e.target.value}})}
            />
            <div className="flex gap-2">
              <Input 
                placeholder="Wkts A" 
                value={formData.details?.wicketA || ""} 
                onChange={e => setFormData({...formData, details: {...formData.details, wicketA: e.target.value}})}
              />
              <Input 
                placeholder="Wkts B" 
                value={formData.details?.wicketB || ""} 
                onChange={e => setFormData({...formData, details: {...formData.details, wicketB: e.target.value}})}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <Input 
              placeholder="Current Batter" 
              value={formData.details?.currentBatter || ""} 
              onChange={e => setFormData({...formData, details: {...formData.details, currentBatter: e.target.value}})}
            />
            <Input 
              placeholder="Current Bowler" 
              value={formData.details?.currentBowler || ""} 
              onChange={e => setFormData({...formData, details: {...formData.details, currentBowler: e.target.value}})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold">Current Inning</label>
            <Select 
              value={String(formData.details?.currentInning || 1)} 
              onValueChange={(val) => setFormData({...formData, details: {...formData.details, currentInning: Number(val)}})}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1st Innings ({formData.teamA})</SelectItem>
                <SelectItem value="2">2nd Innings ({formData.teamB})</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Live Batting Stats */}
          <div className="border-t pt-4 space-y-3 bg-yellow-50/30 p-3 rounded-lg">
            <h5 className="text-xs font-black uppercase text-slate-600">Live Batting Stats</h5>
            
            {/* Striker */}
            <div className="space-y-2 border-b pb-3">
              <label className="text-[10px] font-bold text-yellow-700 uppercase">Striker</label>
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  placeholder="Player Name" 
                  value={formData.details?.striker?.playerName || ""} 
                  onChange={e => setFormData({...formData, details: {...formData.details, striker: {...formData.details?.striker, playerName: e.target.value}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="Runs" 
                  type="number"
                  value={formData.details?.striker?.runs || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, striker: {...formData.details?.striker, runs: Number(e.target.value)}}})}
                  className="text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Input 
                  placeholder="Balls" 
                  type="number"
                  value={formData.details?.striker?.balls || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, striker: {...formData.details?.striker, balls: Number(e.target.value)}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="4s" 
                  type="number"
                  value={formData.details?.striker?.fours || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, striker: {...formData.details?.striker, fours: Number(e.target.value)}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="6s" 
                  type="number"
                  value={formData.details?.striker?.sixes || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, striker: {...formData.details?.striker, sixes: Number(e.target.value)}}})}
                  className="text-xs"
                />
              </div>
            </div>

            {/* Non-Striker */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-600 uppercase">Non-Striker</label>
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  placeholder="Player Name" 
                  value={formData.details?.nonStriker?.playerName || ""} 
                  onChange={e => setFormData({...formData, details: {...formData.details, nonStriker: {...formData.details?.nonStriker, playerName: e.target.value}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="Runs" 
                  type="number"
                  value={formData.details?.nonStriker?.runs || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, nonStriker: {...formData.details?.nonStriker, runs: Number(e.target.value)}}})}
                  className="text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Input 
                  placeholder="Balls" 
                  type="number"
                  value={formData.details?.nonStriker?.balls || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, nonStriker: {...formData.details?.nonStriker, balls: Number(e.target.value)}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="4s" 
                  type="number"
                  value={formData.details?.nonStriker?.fours || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, nonStriker: {...formData.details?.nonStriker, fours: Number(e.target.value)}}})}
                  className="text-xs"
                />
                <Input 
                  placeholder="6s" 
                  type="number"
                  value={formData.details?.nonStriker?.sixes || 0} 
                  onChange={e => setFormData({...formData, details: {...formData.details, nonStriker: {...formData.details?.nonStriker, sixes: Number(e.target.value)}}})}
                  className="text-xs"
                />
              </div>
            </div>
          </div>

          {/* Live Bowling Stats */}
          <div className="border-t pt-4 space-y-3 bg-blue-50/30 p-3 rounded-lg">
            <label className="text-xs font-black uppercase text-slate-600">Live Bowling Stats</label>
            <div className="grid grid-cols-2 gap-2">
              <Input 
                placeholder="Bowler Name" 
                value={formData.details?.currentBowlerStats?.playerName || ""} 
                onChange={e => setFormData({...formData, details: {...formData.details, currentBowlerStats: {...formData.details?.currentBowlerStats, playerName: e.target.value}}})}
                className="text-xs"
              />
              <Input 
                placeholder="Overs (e.g. 5.2)" 
                value={formData.details?.currentBowlerStats?.overs || ""} 
                onChange={e => setFormData({...formData, details: {...formData.details, currentBowlerStats: {...formData.details?.currentBowlerStats, overs: e.target.value}}})}
                className="text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Input 
                placeholder="Runs" 
                type="number"
                value={formData.details?.currentBowlerStats?.runs || 0} 
                onChange={e => setFormData({...formData, details: {...formData.details, currentBowlerStats: {...formData.details?.currentBowlerStats, runs: Number(e.target.value)}}})}
                className="text-xs"
              />
              <Input 
                placeholder="Wickets" 
                type="number"
                value={formData.details?.currentBowlerStats?.wickets || 0} 
                onChange={e => setFormData({...formData, details: {...formData.details, currentBowlerStats: {...formData.details?.currentBowlerStats, wickets: Number(e.target.value)}}})}
                className="text-xs"
              />
              <Input 
                placeholder="Wides" 
                type="number"
                value={formData.details?.currentBowlerStats?.wides || 0} 
                onChange={e => setFormData({...formData, details: {...formData.details, currentBowlerStats: {...formData.details?.currentBowlerStats, wides: Number(e.target.value)}}})}
                className="text-xs"
              />
            </div>
          </div>

          {[0, 1].map((inningIdx) => (
            <div key={inningIdx} className="space-y-4 border p-3 rounded-xl bg-white">
              <h5 className="font-bold text-xs uppercase text-slate-500">
                {inningIdx === 0 ? "1st Innings" : "2nd Innings"} - {inningIdx === 0 ? formData.teamA : formData.teamB}
              </h5>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black uppercase text-slate-400">Batting</label>
                  <Button type="button" size="sm" variant="outline" onClick={() => addBattingStat(inningIdx)} className="h-7 text-[10px]">Add Player</Button>
                </div>
                {formData.details?.innings?.[inningIdx]?.battingStats?.map((stat: any, idx: number) => (
                  <div key={idx} className="grid grid-cols-6 gap-1 bg-slate-50 p-2 rounded-lg">
                    <Input className="col-span-2 h-8 text-xs" placeholder="Player" value={stat.playerName} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].battingStats[idx].playerName = e.target.value;
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="R" type="number" value={stat.runs} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].battingStats[idx].runs = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="B" type="number" value={stat.balls} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].battingStats[idx].balls = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="4s" type="number" value={stat.fours} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].battingStats[idx].fours = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="6s" type="number" value={stat.sixes} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].battingStats[idx].sixes = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black uppercase text-slate-400">Bowling</label>
                  <Button type="button" size="sm" variant="outline" onClick={() => addBowlingStat(inningIdx)} className="h-7 text-[10px]">Add Bowler</Button>
                </div>
                {formData.details?.innings?.[inningIdx]?.bowlingStats?.map((stat: any, idx: number) => (
                  <div key={idx} className="grid grid-cols-6 gap-1 bg-slate-50 p-2 rounded-lg">
                    <Input className="col-span-2 h-8 text-xs" placeholder="Bowler" value={stat.playerName} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].bowlingStats[idx].playerName = e.target.value;
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="O" value={stat.overs} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].bowlingStats[idx].overs = e.target.value;
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="R" type="number" value={stat.runs} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].bowlingStats[idx].runs = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="W" type="number" value={stat.wickets} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].bowlingStats[idx].wickets = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                    <Input className="h-8 text-xs" placeholder="Wd" type="number" value={stat.wides} onChange={e => {
                      const d = { ...formData.details };
                      d.innings[inningIdx].bowlingStats[idx].wides = Number(e.target.value);
                      setFormData({...formData, details: d});
                    }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p className="text-[10px] text-slate-400 italic">Advanced player stats can be updated in the Live view in future updates. For now, use these key fields.</p>
        </div>
      )}

      <Button type="submit" className="w-full mt-4" disabled={createMatch.isPending || updateMatch.isPending}>
        {(createMatch.isPending || updateMatch.isPending) ? <Loader2 className="animate-spin" /> : "Save Match"}
      </Button>
    </form>
  );
}

// Main Dashboard
export default function AdminDashboard() {
  const { user, isAdmin, isLoading, logout } = useAuth();
  const { data: matches, isLoading: matchesLoading } = useMatches();
  const { data: sports } = useSports();
  const deleteMatch = useDeleteMatch();
  const deleteTeam = useDeleteTeam();

  const [matchDialogOpen, setMatchDialogOpen] = useState(false);
  const [editingMatch, setEditingMatch] = useState<any>(null);

  const [teamDialogOpen, setTeamDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<any>(null);
  const [selectedSportForTeams, setSelectedSportForTeams] = useState<number | undefined>(undefined);

  // Fetch teams for selected sport (or all teams if no sport selected)
  const { data: teams, isLoading: teamsLoading } = useTeams(selectedSportForTeams);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-primary w-10 h-10" />
      </div>
    );
  }

  if (!isAdmin) return <AdminLogin />;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b border-slate-200 p-4 sticky top-0 z-10 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-display text-primary">Admin Control</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase">Logged in as {user?.username}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => logout.mutate()} className="hover:bg-red-50 hover:text-red-500">
          Logout
        </Button>
      </div>

      <main className="max-w-4xl mx-auto p-4">
        <Tabs defaultValue="matches" className="w-full">
          <TabsList className="w-full mb-6 p-1 bg-white rounded-xl shadow-sm border border-slate-100">
            <TabsTrigger value="matches" className="flex-1 rounded-lg">Matches</TabsTrigger>
            <TabsTrigger value="teams" className="flex-1 rounded-lg">Teams</TabsTrigger>
            <TabsTrigger value="caps" className="flex-1 rounded-lg">Caps</TabsTrigger>
            <TabsTrigger value="points" className="flex-1 rounded-lg">Points</TabsTrigger>
          </TabsList>

          <TabsContent value="matches">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-slate-700">Manage Matches</h2>
              <Dialog open={matchDialogOpen} onOpenChange={setMatchDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingMatch(null)} size="sm" className="rounded-full px-4">
                    <Plus className="w-4 h-4 mr-1" /> Create Match
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingMatch ? "Edit Match Details" : "Schedule New Match"}</DialogTitle>
                  </DialogHeader>
                  <MatchForm initialData={editingMatch} onClose={() => setMatchDialogOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {matchesLoading ? (
                <div className="text-center py-10"><Loader2 className="animate-spin mx-auto text-primary" /></div>
              ) : (
                matches?.map((match) => (
                  <Card key={match.id} className="overflow-hidden border-slate-100 hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-white bg-primary px-2 py-0.5 rounded uppercase">
                            {sports?.find(s => s.id === match.sportId)?.name || 'Sport'}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">
                            {format(new Date(match.date), "MMM d, HH:mm")} • {match.status}
                          </span>
                        </div>
                        <div className="font-bold text-slate-800 text-lg">
                          {match.teamA} <span className="text-slate-300 mx-1">vs</span> {match.teamB}
                        </div>
                        <div className="text-sm font-black text-primary font-mono bg-primary/5 px-2 py-1 rounded inline-block mt-2">
                          Score: {match.scoreA} - {match.scoreB}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-9 w-9 text-blue-500 hover:bg-blue-50 rounded-full"
                          onClick={() => {
                            setEditingMatch(match);
                            setMatchDialogOpen(true);
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-9 w-9 text-red-500 hover:bg-red-50 rounded-full"
                          onClick={() => {
                            if (confirm("Delete this match? This action cannot be undone.")) {
                              deleteMatch.mutate(match.id);
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
              {!matchesLoading && (!matches || matches.length === 0) && (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                  <p className="text-slate-400 font-medium">No matches scheduled yet.</p>
                  <Button variant="link" onClick={() => setMatchDialogOpen(true)}>Create your first match</Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="teams">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600">Filter by Sport</label>
                  <Select 
                    value={String(selectedSportForTeams || "all")} 
                    onValueChange={(val) => setSelectedSportForTeams(val === "all" ? undefined : Number(val))}
                  >
                    <SelectTrigger className="w-40"><SelectValue placeholder="All Sports" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sports</SelectItem>
                      {sports?.map(s => (
                        <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Dialog open={teamDialogOpen} onOpenChange={setTeamDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingTeam(null)} size="sm" className="rounded-full px-4">
                      <Plus className="w-4 h-4 mr-1" /> Add Team
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>{editingTeam ? "Edit Team Squad" : "Create New Team"}</DialogTitle>
                    </DialogHeader>
                    <TeamForm initialData={editingTeam} onClose={() => setTeamDialogOpen(false)} />
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-3">
                {teamsLoading ? (
                  <div className="text-center py-10"><Loader2 className="animate-spin mx-auto text-primary" /></div>
                ) : (
                  teams?.map((team: any) => (
                    <Card key={team.id} className="overflow-hidden border-slate-100">
                      <CardContent className="p-4 flex justify-between items-center">
                        <div>
                          <div className="text-[10px] font-black text-primary uppercase mb-1">
                            {sports?.find(s => s.id === team.sportId)?.name || 'Sport'}
                          </div>
                          <div className="font-bold text-slate-800 text-lg uppercase tracking-tight">
                            {team.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">
                            {team.players?.length || 0} Players registered
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-9 w-9 text-blue-500 hover:bg-blue-50 rounded-full"
                            onClick={() => {
                              setEditingTeam(team);
                              setTeamDialogOpen(true);
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-9 w-9 text-red-500 hover:bg-red-50 rounded-full"
                            onClick={() => {
                              if (confirm("Delete this team?")) {
                                deleteTeam.mutate(team.id);
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="points">
            <div className="p-12 text-center bg-white rounded-2xl border border-dashed border-slate-200">
              <p className="text-slate-400 font-medium">Points table is automatically calculated from match results.</p>
            </div>
          </TabsContent>

          <TabsContent value="caps">
            <CricketCapManager />
          </TabsContent>
          <TabsContent value="points">
            <PointsTableManager />
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}