"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SchematicDiagram from "./SchematicDiagram";
import Magnetic from "./Magnetic";
import TextReveal from "./TextReveal";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const diagramY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const bgWordY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative pt-40 pb-32 md:pt-48 md:pb-40 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <video
          loop
          muted
          autoPlay
          playsInline
          aria-hidden="true"
          className="w-full h-full object-cover"
        >
          <source src="/b.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
      </div>

      <motion.div
        style={{ y: blobY }}
        className="glow-blob w-[520px] h-[520px] bg-signal/20 -top-40 -left-40"
      />
      <motion.div
        style={{ y: blobY }}
        className="glow-blob w-[420px] h-[420px] bg-signal2/20 top-10 right-0"
      />
      <div className="absolute inset-0 bg-grid-fade pointer-events-none" />

      {/* Oversized faint wordmark for scale contrast, sits behind the composition */}
      <motion.span
        style={{ y: bgWordY }}
        aria-hidden="true"
        className="bg-word text-[22vw] md:text-[13rem] top-[8%] left-[-2%] md:left-[4%] select-none"
      >
        YBCODE
      </motion.span>

      <div className="relative max-w-content mx-auto px-6 md:px-10">
        <div className="relative md:grid md:grid-cols-12 md:gap-8 md:items-center">
          {/* Text block runs wide (8 of 12) so the diagram can overlap its trailing edge */}
          <motion.div style={{ y: textY }} className="relative z-10 md:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow text-signal mb-6"
            >
              Software Engineering Studio
            </motion.p>

            <h1 className="font-display font-bold text-[13vw] leading-[0.92] tracking-tight md:text-[5.6rem] md:leading-[0.92] max-w-2xl">
              <TextReveal as="span" className="block">
                Systems that
              </TextReveal>
              <TextReveal
                as="span"
                delay={0.15}
                className="white
                "
              >
                hold under load.
              </TextReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 text-lg text-ink/60 font-light max-w-md leading-relaxed"
            >
              YBCode is a software studio that designs, builds, and operates
              product engineering, infrastructure, and applied AI systems for
              companies that can&apos;t afford downtime.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic as="span">
                <Link
                  href="/contact"
                  data-cursor="Go"
                  className="fill-sweep inline-flex items-center gap-2 bg-signal text-paper eyebrow px-6 py-3.5 transition-colors shadow-[0_0_30px_-8px_rgba(34,211,238,0.6)]"
                >
                  <span className="fill-sweep-bg bg-signal2" />
                  Start a project
                  <ArrowUpRight size={14} />
                </Link>
              </Magnetic>
              <Magnetic as="span">
                <Link
                  href="/work"
                  data-cursor="View"
                  className="fill-sweep inline-flex items-center gap-2 eyebrow border border-ink/20 px-6 py-3.5 hover:border-signal hover:text-signal transition-colors"
                >
                  <span className="fill-sweep-bg bg-ink/[0.06]" />
                  View our work
                </Link>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Diagram overlaps the text column's trailing edge instead of sitting in a clean 50/50 split */}
          <motion.div
            style={{ y: diagramY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative z-0 mt-10 h-[260px] md:mt-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 md:col-span-6 md:h-[380px] md:w-[46%]"
          >
            <SchematicDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
