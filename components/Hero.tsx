"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SchematicDiagram from "./SchematicDiagram";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 bg-grid-fade pointer-events-none" />

      <div className="relative max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow text-signal mb-6"
          >
            ybcode — Digital Engineering Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-[13vw] leading-[0.95] tracking-tight md:text-[5.2rem] md:leading-[0.95]"
          >
            Systems that
            <br />
            hold under load.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-lg text-muted max-w-md leading-relaxed"
          >
            ybcode is a software studio that designs, builds, and operates
            product engineering, infrastructure, and applied AI systems for
            companies that can&apos;t afford downtime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-signal text-paper eyebrow px-6 py-3.5 hover:bg-paper hover:text-ink transition-colors"
            >
              Start a project
              <ArrowUpRight size={14} />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 eyebrow border border-rule px-6 py-3.5 hover:border-paper transition-colors"
            >
              View our work
            </Link>
          </motion.div>
        </div>

        <div className="md:col-span-5 h-[280px] md:h-[340px]">
          <SchematicDiagram />
        </div>
      </div>
    </section>
  );
}
