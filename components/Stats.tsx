"use client";

import { motion } from "framer-motion";
import { stats, founder } from "@/lib/data";

export default function Stats() {
  return (
    <section id="about" className="py-24 md:py-32 max-w-content mx-auto px-6 md:px-10">
      <div className="grid md:grid-cols-3 gap-8 mb-24 border-t border-ink/15 pt-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <p className="font-display font-bold text-5xl md:text-6xl tracking-tight text-signal">
              {s.value}
            </p>
            <p className="eyebrow text-ink/50 mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4">
          <p className="eyebrow text-signal mb-4">About</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight">
            {founder.name}
          </h2>
          <p className="text-ink/50 text-sm mt-2">{founder.role}</p>
        </div>
        <div className="md:col-span-7 md:col-start-6 space-y-5">
          {founder.bio.map((p, i) => (
            <p key={i} className="text-ink/70 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
