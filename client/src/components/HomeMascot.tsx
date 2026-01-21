import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useLocation } from "wouter";

const NAV_HEIGHT = 80; // h-20
const NAV_GAP = 16;   // bottom-4
const BOTTOM_OFFSET = NAV_HEIGHT + NAV_GAP;

// How much scroll before fully invisible
const FADE_DISTANCE = 260;

export default function HomeMascot() {
  const [location] = useLocation();
  const [mounted, setMounted] = useState(false);

  const scrollY = useMotionValue(0);
  const opacity = useTransform(scrollY, [0, FADE_DISTANCE], [1, 0]);

  useEffect(() => {
    if (location !== "/") return;

    setMounted(true);

    const onScroll = () => {
      scrollY.set(window.scrollY);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location, scrollY]);

  if (location !== "/") return null;

  return (
    <motion.img
      src="https://res.cloudinary.com/dp6kjwgui/image/upload/v1768979011/animated_cbylna.png"
      alt="Mascot"
      className="
        fixed
        left-0
        -translate-x-1/2
        z-40
        w-[92%]
        max-w-md
        sm:hidden
        pointer-events-none
      "
      style={{
        bottom: BOTTOM_OFFSET,
        opacity,
      }}
      initial={{
        scale: 0.6,
        y: 40,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        y: 0,
        opacity: 1,
      }}
      transition={{
        type: "spring",
        stiffness: 240,
        damping: 22,
      }}
    />
  );
}
