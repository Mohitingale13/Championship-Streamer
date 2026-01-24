import { BottomNav, TopBar } from "@/components/Navigation";
import { useGCPoints } from "@/hooks/use-gc-points";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2 } from "lucide-react";

export default function GCPoints() {
  const { data: points, isLoading } = useGCPoints();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 pb-20">
        <TopBar title="GC Points" backTo="/" />
        <div className="flex justify-center items-center p-20">
          <Loader2 className="animate-spin text-primary w-8 h-8" />
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <TopBar title="GC Points" backTo="/"/>

      <main className="max-w-screen-xl mx-auto px-4 py-8 lg:py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-display uppercase">General Championship Points Table</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-100">
                    <TableHead className="font-bold text-center">Rank</TableHead>
                    <TableHead className="font-bold">Department</TableHead>
                    <TableHead className="font-bold text-center">Wins</TableHead>
                    <TableHead className="font-bold text-center">Runner-up</TableHead>
                    <TableHead className="font-bold text-center">Total Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {points && points.length > 0 ? (
                    points
                      .sort((a, b) => a.rank - b.rank)
                      .map((entry) => (
                        <TableRow key={entry.id} className="hover:bg-slate-50">
                          <TableCell className="font-bold text-center text-lg">{entry.rank}</TableCell>
                          <TableCell className="font-medium">{entry.department}</TableCell>
                          <TableCell className="text-center">{entry.winner ?? 0}</TableCell>
                          <TableCell className="text-center">{entry.runnerUp ?? 0}</TableCell>
                          <TableCell className="font-bold text-center text-lg">{entry.totalPoints}</TableCell>
                        </TableRow>
                      ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-slate-500">
                        No GC Points data available yet.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNav />
    </div>
  );
}
