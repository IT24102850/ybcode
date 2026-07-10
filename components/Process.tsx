"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-ink text-paper">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="mb-16 max-w-lg">
          <p className="eyebrow text-signal mb-4">Process</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05]">
            The same four steps, every engagement.
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6 md:gap-4">
          {process.map((p, i) => (
            <motion.div
              key={p.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="pt-6 border-t border-paper/20"
            >
              <span className="eyebrow text-paper/40">{p.index}</span>
              <h3 className="font-display font-bold text-xl mt-4 mb-3">
                {p.title}
              </h3>
              <p className="text-sm text-paper/60 leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
