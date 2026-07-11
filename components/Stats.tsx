"use client";

import { motion } from "framer-motion";
import { stats, founder } from "@/lib/data";
import AnimatedCounter from "./AnimatedCounter";
import TextReveal from "./TextReveal";

export default function Stats() {
  return (
    <section
      id="about"
      className="relative py-[120px] md:py-[180px] max-w-content mx-auto px-6 md:px-10 overflow-hidden"
    >
      <span aria-hidden="true" className="bg-word text-[14rem] bottom-[-6%] left-[-3%] select-none">
        0.822
      </span>

      <div className="relative grid md:grid-cols-3 gap-10 mb-24 border-t border-ink/15 pt-10">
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

      <div className="relative grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4">
          <p className="eyebrow text-signal mb-4">About</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight">
            <TextReveal as="span">{founder.name}</TextReveal>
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
