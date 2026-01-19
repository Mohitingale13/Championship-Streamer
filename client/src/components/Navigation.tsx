import { Link, useLocation } from "wouter";
import { Home, Trophy, UserCog, ScrollText, Users } from "lucide-react";
import { clsx } from "clsx";
import { motion } from "framer-motion";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/sports", icon: Trophy, label: "Sports" },
    { href: "/staff", icon: Users, label: "Staff" },
    { href: "/rules", icon: ScrollText, label: "Rules" },
    { href: "/admin", icon: UserCog, label: "Admin" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="flex items-center justify-around bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20 p-2"
        >
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={clsx(
                "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 w-16",
                isActive ? "bg-primary text-primary-foreground shadow-lg scale-110 -translate-y-2" : "text-muted-foreground hover:bg-slate-100"
              )}>
                <item.icon className={clsx("w-6 h-6", isActive && "animate-bounce")} strokeWidth={2.5} />
                <span className="text-[10px] font-bold mt-1 font-display tracking-wider">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

export function TopBar({ title, backTo }: { title?: string; backTo?: string }) {
  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border p-4">
      <div className="flex items-center justify-between max-w-md mx-auto">
        {backTo ? (
          <Link href={backTo} className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left text-primary"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
        ) : (
          <div className="w-10" />
        )}
        
        {title && (
          <h1 className="text-2xl font-display text-primary uppercase tracking-wider text-stroke text-white">
            {title}
          </h1>
        )}
        
        <div className="w-10" />
      </div>
    </div>
  );
}
