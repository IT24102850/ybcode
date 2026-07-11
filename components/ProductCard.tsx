"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: string;
  category: string;
  href: string;
  repo: string;
};

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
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

  const isLive = product.status.toLowerCase() === "live";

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
      className="edge-light bg-paper p-8 md:p-10 group cursor-default relative overflow-hidden hover:bg-surface transition-colors duration-300 flex flex-col"
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: glowBackground }}
      />

      <div className="relative flex items-center justify-between mb-8">
        <span className="eyebrow text-ink/40">{product.category}</span>
        <span className="eyebrow flex items-center gap-1.5 text-ink/40">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isLive ? "bg-signal shadow-[0_0_6px_2px_rgba(34,211,238,0.5)]" : "bg-ink/30"
            }`}
          />
          {product.status}
        </span>
      </div>

      <p className="relative eyebrow text-signal mb-2">{product.tagline}</p>
      <h3 className="relative font-display font-bold text-2xl md:text-[1.7rem] leading-tight mb-4 group-hover:text-signal transition-colors">
        {product.name}
      </h3>
      <p className="relative text-sm text-ink/60 leading-relaxed max-w-md">
        {product.description}
      </p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {product.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[0.68rem] tracking-wide text-ink/50 border border-ink/15 rounded px-2 py-1"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="relative mt-8 pt-6 border-t border-ink/10 flex items-center gap-5">
        <a
          href={product.repo}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Code"
          className="inline-flex items-center gap-1.5 eyebrow text-ink/60 hover:text-signal transition-colors"
        >
          <Github size={13} />
          Source
        </a>
        {product.href !== "#" && (
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Visit"
            className="inline-flex items-center gap-1.5 eyebrow text-ink/60 hover:text-signal transition-colors"
          >
            Live site
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </motion.div>
  );
}