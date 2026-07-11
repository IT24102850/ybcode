"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import AnimatedCounter from "./AnimatedCounter";

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative pt-10 pb-24 md:pb-32 max-w-content mx-auto px-6 md:px-10"
    >
      <div className="relative grid md:grid-cols-3 gap-10 border-t border-ink/15 pt-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="block h-px w-10 bg-signal mb-4 origin-left"
            />
            <AnimatedCounter value={s.value} />
            <p className="eyebrow text-ink/50 mt-2 font-data">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
