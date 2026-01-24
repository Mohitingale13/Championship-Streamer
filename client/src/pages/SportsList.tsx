import { useSports } from "@/hooks/use-sports";
import { SportCard } from "@/components/SportCard";
import { BottomNav, TopBar } from "@/components/Navigation";
import { Loader2 } from "lucide-react";

export default function SportsList() {
  const { data: sports, isLoading } = useSports();

  // 🔹 Local source of truth for icons (UI concern)
  const defaultSports = [
    { name: "Cricket", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001951/cricket_whuyge.png" },
    { name: "Football", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001936/football_ecfncy.png" },
    { name: "Volleyball", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001934/volleyball_x28hxx.png" },
    { name: "Basketball", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001935/basketball_h9qpsu.png" },
    { name: "Kabaddi", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001932/kabaddi_gtmrb0.png" },
    { name: "Kho-Kho", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001947/khokho_uaq4mi.png" },
    { name: "Badminton", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001938/badminton_bmpfwf.png" },
    { name: "Chess", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001950/chess_in2fij.png" },
    { name: "Carrom", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001948/carrom_nfsvav.png" },
    { name: "Table Tennis", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/q_auto,f_auto,w_800/v1769001939/tabletennis_yel7ce.png" },
  ];

  // 🔹 Build fast lookup: sport name -> icon
  const sportIconMap: Record<string, string> = Object.fromEntries(
    defaultSports.map((s) => [s.name.toLowerCase(), s.icon])
  );

  return (
    <div className="min-h-screen pb-20 bg-slate-50 bg-[url('https://res.cloudinary.com/dp6kjwgui/image/upload/v1768985744/sportsbg_bdobmd.jpg')] bg-cover bg-center bg-no-repeat">
      <TopBar title="Sports" backTo="/" />

      <main className="max-w-screen mx-auto p-4 mt-24">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-primary">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="font-comic text-xl">Loading Games...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sports && sports.length > 0 ? (
              sports.map((sport: any, index: number) => {
                // 🔹 Resolve icon by sport name (API has no icon)
                const icon =
                  sportIconMap[sport.name.toLowerCase()] ||
                  "/assets/a.jpeg"; // fallback

                return (
                  <SportCard
                    key={sport.id}
                    id={sport.id}
                    name={sport.name}
                    iconName={icon}
                    delay={index}
                  />
                );
              })
            ) : (
              <div className="text-center py-10">
                <p className="text-muted-foreground">
                  No sports found. Admin needs to add them!
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
