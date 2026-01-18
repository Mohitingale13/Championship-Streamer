import { motion } from "framer-motion";
import { Link } from "wouter";
import * as Icons from "lucide-react";

interface SportCardProps {
  id: number;
  name: string;
  iconName: string;
  delay: number;
}

export function SportCard({ id, name, iconName, delay }: SportCardProps) {
  // Dynamically load icon
  const IconComponent = (Icons as any)[iconName] || Icons.Trophy;

  return (
    <Link href={`/sports/${id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          duration: 0.4, 
          delay: delay * 0.1,
          type: "spring",
          stiffness: 260,
          damping: 20 
        }}
        whileHover={{ scale: 1.05, rotate: -1 }}
        whileTap={{ scale: 0.95 }}
        className="relative overflow-hidden bg-white rounded-3xl p-6 shadow-lg border-2 border-transparent hover:border-primary group cursor-pointer h-32 flex items-center justify-between"
      >
        <div className="relative z-10">
          <h3 className="text-xl font-display uppercase tracking-wider text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-xs font-bold text-muted-foreground mt-1 font-body bg-slate-100 inline-block px-2 py-1 rounded-full">
            Tap for details
          </p>
        </div>
        
        <div className="relative z-10 bg-gradient-to-br from-primary to-orange-600 p-3 rounded-2xl shadow-lg rotate-3 group-hover:rotate-12 transition-transform duration-300">
          <IconComponent className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>

        {/* Decorative background circle */}
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full group-hover:bg-primary/10 transition-colors" />
      </motion.div>
    </Link>
  );
}
