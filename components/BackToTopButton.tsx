"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

export default function BackToTopButton() {
  const { scrollY, scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 100);
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <motion.button
      onClick={scrollToTop}
      className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gray-800/50 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-gray-700/50"
      aria-label="Go to top"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
      transition={{ duration: 0.3 }}
    >
      <ArrowUp className="h-6 w-6" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          transform="rotate(-90 50 50)"
          className="stroke-signal"
          fill="transparent"
          strokeWidth="5"
          strokeDasharray="0 1"
          style={{ pathLength: scaleX }}
        />
      </svg>
    </motion.button>
  );
}