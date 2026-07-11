"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Item = {
  slug: string;
  client: string;
  title: string;
  category: string;
  year: string;
  summary: string;
};

export default function WorkCard({ item, index }: { item: Item; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-40, 40], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-60, 60], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  // Drive the hover glow's position directly from the cursor, in percent-of-card units
  const glowX = useTransform(x, (v) => `calc(50% + ${v}px)`);
  const glowY = useTransform(y, (v) => `calc(50% + ${v}px)`);
  const glowBackground = useTransform(
    [glowX, glowY],
    ([gx, gy]) => `radial-gradient(280px circle at ${gx} ${gy}, rgba(34,211,238,0.1), transparent 65%)`
  );

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      data-cursor="View"
      className="edge-light bg-paper p-8 md:p-10 group cursor-default relative overflow-hidden hover:bg-surface transition-colors duration-300"
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: glowBackground }}
      />
      <div className="relative flex items-center justify-between mb-8">
        <span className="eyebrow text-ink/40">{item.category}</span>
        <span className="eyebrow text-ink/40 font-data">{item.year}</span>
      </div>
      <p className="relative eyebrow text-signal mb-2">{item.client}</p>
      <h3 className="relative font-display font-bold text-2xl md:text-[1.7rem] leading-tight mb-4 group-hover:text-signal transition-colors">
        {item.title}
      </h3>
      <p className="relative text-sm text-ink/60 leading-relaxed max-w-md">
        {item.summary}
      </p>
    </motion.div>
  );
}
