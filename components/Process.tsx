"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/data";
import TextReveal from "./TextReveal";
import { useSpotlight } from "@/lib/useSpotlight";

export default function Process() {
  const spotlight = useSpotlight();

  return (
    <section
      id="process"
      className="relative py-[120px] md:py-[180px] bg-surface text-ink spotlight overflow-hidden"
      {...spotlight}
    >
      <span aria-hidden="true" className="bg-word text-[15rem] top-[6%] right-[-5%] select-none">
        FLOW
      </span>

      <div className="relative max-w-content mx-auto px-6 md:px-10">
        <div className="mb-16 max-w-lg">
          <p className="eyebrow text-signal mb-4">Process</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05]">
            <TextReveal as="span">The same four steps, every engagement.</TextReveal>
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
              className="edge-light pt-6 border-t border-paper/20 px-1"
            >
              <span className="eyebrow text-ink/40 font-data">{p.index}</span>
              <h3 className="font-display font-bold text-xl mt-4 mb-3">
                {p.title}
              </h3>
              <p className="text-sm text-ink/60 leading-relaxed">
                {p.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
