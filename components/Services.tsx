"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 max-w-content mx-auto px-6 md:px-10">
      <div className="grid md:grid-cols-12 gap-8 mb-16">
        <div className="md:col-span-4">
          <p className="eyebrow text-signal mb-4">Services</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05]">
            Three disciplines. One accountable team.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 flex items-end">
          <p className="text-ink/60 leading-relaxed">
            Most vendors hand a project between teams as it moves from design
            to build to operations. We keep the same engineers on it end to
            end, so nothing gets lost in the handoff.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 border-t border-ink/15">
        {services.map((s, i) => (
          <motion.div
            key={s.index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="border-b border-r border-ink/15 last:border-r-0 p-8 md:p-10 group hover:bg-surface2 hover:-translate-y-1 transition-all duration-300 relative"
          >
            <div className="absolute top-0 left-0 w-0 h-px bg-gradient-to-r from-signal to-signal2 group-hover:w-full transition-all duration-500" />
            <span className="eyebrow text-signal">
              {s.index}
            </span>
            <h3 className="font-display font-bold text-2xl mt-6 mb-4">
              {s.title}
            </h3>
            <p className="text-sm leading-relaxed opacity-70 mb-6">
              {s.description}
            </p>
            <ul className="space-y-1.5">
              {s.details.map((d) => (
                <li key={d} className="text-xs opacity-50 font-mono">
                  · {d}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
