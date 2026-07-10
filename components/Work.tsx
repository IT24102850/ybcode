"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/lib/data";

export default function Work() {
  const featured = work.slice(0, 4);

  return (
    <section className="py-24 md:py-32 max-w-content mx-auto px-6 md:px-10">
      <div className="flex items-end justify-between mb-12 gap-6">
        <div>
          <p className="eyebrow text-signal mb-4">Selected Work</p>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
            Recent builds.
          </h2>
        </div>
        <Link
          href="/work"
          className="hidden md:inline-flex items-center gap-1.5 eyebrow border-b border-ink pb-1 hover:text-signal hover:border-signal transition-colors shrink-0"
        >
          All work
          <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-ink/15">
        {featured.map((item, i) => (
          <motion.div
            key={item.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="bg-paper p-8 md:p-10 group cursor-default"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="eyebrow text-ink/40">{item.category}</span>
              <span className="eyebrow text-ink/40">{item.year}</span>
            </div>
            <p className="eyebrow text-signal mb-2">{item.client}</p>
            <h3 className="font-display font-bold text-2xl md:text-[1.7rem] leading-tight mb-4 group-hover:text-signal transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-ink/60 leading-relaxed max-w-md">
              {item.summary}
            </p>
          </motion.div>
        ))}
      </div>

      <Link
        href="/work"
        className="md:hidden mt-8 inline-flex items-center gap-1.5 eyebrow border-b border-ink pb-1"
      >
        All work
        <ArrowUpRight size={13} />
      </Link>
    </section>
  );
}
