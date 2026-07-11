"use client";

import { founder } from "@/lib/data";
import TextReveal from "./TextReveal";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-[120px] md:py-[180px] max-w-content mx-auto px-6 md:px-10 overflow-hidden"
    >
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