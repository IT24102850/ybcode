"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SchematicDiagram from "./SchematicDiagram";
import Magnetic from "./Magnetic";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const diagramY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={ref}
      className="relative pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden"
    >
      <motion.div
        style={{ y: blobY }}
        className="glow-blob w-[520px] h-[520px] bg-signal/20 -top-40 -left-40"
      />
      <motion.div
        style={{ y: blobY }}
        className="glow-blob w-[420px] h-[420px] bg-signal2/20 top-10 right-0"
      />
      <div className="absolute inset-0 bg-grid-fade pointer-events-none" />

      <div className="relative max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-8 items-center">
        <motion.div style={{ y: textY }} className="md:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow text-signal mb-6"
          >
            Software Engineering Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-[13vw] leading-[0.92] tracking-tight md:text-[5.4rem] md:leading-[0.92]"
          >
            Systems that
            <br />
            <span className="bg-gradient-to-r from-signal to-signal2 bg-clip-text text-transparent">
              hold under load.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-lg text-ink/60 font-light max-w-md leading-relaxed"
          >
            YBCode is a software studio that designs, builds, and operates
            product engineering, infrastructure, and applied AI systems for
            companies that can&apos;t afford downtime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic as="span">
              <Link
                href="/contact"
                data-cursor="Go"
                className="inline-flex items-center gap-2 bg-signal text-paper eyebrow px-6 py-3.5 hover:bg-signal2 transition-colors shadow-[0_0_30px_-8px_rgba(34,211,238,0.6)]"
              >
                Start a project
                <ArrowUpRight size={14} />
              </Link>
            </Magnetic>
            <Magnetic as="span">
              <Link
                href="/work"
                data-cursor="View"
                className="inline-flex items-center gap-2 eyebrow border border-ink/20 px-6 py-3.5 hover:border-signal hover:text-signal transition-colors"
              >
                View our work
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: diagramY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 h-[280px] md:h-[340px]"
        >
          <SchematicDiagram />
        </motion.div>
      </div>
    </section>
  );
}
