import { useSports } from "@/hooks/use-sports";
import { SportCard } from "@/components/SportCard";
import { BottomNav, TopBar } from "@/components/Navigation";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function SportsList() {
  const { data: sports, isLoading } = useSports();

  // Static list for skeleton/loading or if API empty initially
  const defaultSports = [
    { name: "Cricket", icon: "https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979046/favicon_dkvecp.png" },
    { name: "Football", icon: "Goal" },
    { name: "Volleyball", icon: "Volleyball" },
    { name: "Basketball", icon: "Basketball" },
    { name: "Kabaddi", icon: "Users" },
    { name: "Kho-Kho", icon: "Running" },
    { name: "Badminton", icon: "Feather" },
    { name: "Chess", icon: "Crown" },
    { name: "Carrom", icon: "CircleDot" },
    { name: "Table Tennis", icon: "Table" },
  ];

  return (
    <div className="min-h-screen pb-20 bg-slate-50 bg-[url('https://res.cloudinary.com/dp6kjwgui/image/upload/v1768985744/sportsbg_bdobmd.jpg')] bg-cover bg-center bg-no-repeat">
      <TopBar title="Sports" backTo="/" />
      
      <main className="max-w-screen mx-auto p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-primary">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="font-comic text-xl">Loading Games...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sports && sports.length > 0 ? (
              sports.map((sport, index) => (
                <SportCard 
                  key={sport.id} 
                  id={sport.id} 
                  name={sport.name} 
                  iconName={sport.icon || "Trophy"} 
                  delay={index} 
                />
              ))
            ) : (
              // Empty state / Fallback visual
              <div className="text-center py-10">
                <p className="text-muted-foreground">No sports found. Admin needs to add them!</p>
              </div>
            )}
          </div>
        )}
      </main>
      
      <BottomNav />
    </div>
  );
}
