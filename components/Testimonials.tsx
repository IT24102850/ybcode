"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-surface text-ink overflow-hidden">
      <div className="max-w-content mx-auto px-6 md:px-10 mb-12">
        <p className="eyebrow text-signal mb-4">Client Notes</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight max-w-xl">
          We hear this a lot.
        </h2>
      </div>

      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-px bg-paper/10">
        {testimonials.slice(0, 3).map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-surface p-8 flex flex-col justify-between min-h-[240px]"
          >
            <blockquote className="text-[0.95rem] leading-relaxed text-ink/85">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 pt-4 border-t border-paper/15">
              <p className="text-sm font-medium">{t.name}</p>
              <p className="eyebrow text-ink/40 mt-1">{t.role}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
