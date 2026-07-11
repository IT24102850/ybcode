"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { services } from "@/lib/data";
import TextReveal from "./TextReveal";
import { useSpotlight } from "@/lib/useSpotlight";

const STEP = 1 / services.length;

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const spotlight = useSpotlight();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(services.length - 1, Math.floor(v / STEP));
    setActive(next);
  });

  return (
    <section id="services" className="relative bg-surface spotlight" {...spotlight}>
      <span aria-hidden="true" className="bg-word text-[16rem] top-[10%] right-[-4%] select-none">
        SVC
      </span>

      <div ref={ref} className="relative h-[300vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="max-w-content mx-auto w-full px-6 md:px-10">
            <div className="grid md:grid-cols-12 gap-8 mb-14 md:mb-20">
              <div className="md:col-span-5">
                <p className="eyebrow text-signal mb-4">Services</p>
                <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.05]">
                  <TextReveal as="span">Three disciplines. One accountable team.</TextReveal>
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

            <div className="relative border-t border-ink/15 pt-10 min-h-[300px] md:min-h-[260px]">
              {services.map((s, i) => (
                <motion.div
                  key={s.index}
                  animate={{
                    opacity: active === i ? 1 : 0,
                    y: active === i ? 0 : 24,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                  style={{ pointerEvents: active === i ? "auto" : "none" }}
                >
                  <div className="grid md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-2">
                      <span className="eyebrow text-signal font-data text-2xl">{s.index}</span>
                    </div>
                    <div className="md:col-span-5">
                      <h3 className="font-display font-bold text-3xl md:text-4xl mb-4">
                        {s.title}
                      </h3>
                      <p className="text-ink/70 leading-relaxed max-w-md">
                        {s.description}
                      </p>
                    </div>
                    <div className="md:col-span-4 md:col-start-9">
                      <ul className="space-y-2.5">
                        {s.details.map((d) => (
                          <li key={d} className="text-sm text-ink/50 font-mono flex items-center gap-2">
                            <span className="w-3 h-px bg-signal/60" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Progress indicator for which discipline is showing */}
            <div className="flex items-center gap-3 mt-10">
              {services.map((s, i) => (
                <div key={s.index} className="flex items-center gap-2">
                  <span
                    className={`h-px transition-all duration-500 ${
                      active === i ? "w-10 bg-signal" : "w-4 bg-ink/20"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
