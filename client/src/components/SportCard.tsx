import { motion } from "framer-motion";
import { Link } from "wouter";

interface SportCardProps {
  id: number;
  name: string;
  iconName: string; // image URL
  delay: number;
}

export function SportCard({ id, name, iconName, delay }: SportCardProps) {
  return (
    <Link href={`/sports/${id}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.45,
          delay: delay * 0.1,
          type: "spring",
          stiffness: 240,
          damping: 22,
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="
          relative
          h-48
          rounded-3xl
          overflow-hidden
          cursor-pointer
          shadow-xl
          group
        "
      >
        {/* BACKGROUND IMAGE */}
        <img
          src={iconName}
          alt={name}
          className="
            absolute inset-0
            w-full h-full
            object-fit
            transition-transform
            duration-500
            group-hover:scale-110
          "
          loading="lazy"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 group-hover:bg-black/50 transition-colors" />

    

        {/* GLOW BORDER */}
        <div className="absolute inset-0 rounded-3xl ring-1 ring-white/20 group-hover:ring-primary transition" />
      </motion.div>
    </Link>
  );
}
