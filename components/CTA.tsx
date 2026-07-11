import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TextReveal from "./TextReveal";

export default function CTA() {
  return (
    <section className="py-[140px] md:py-[200px] max-w-content mx-auto px-6 md:px-10 text-center relative">
      <p className="eyebrow text-signal mb-6">Let&apos;s talk</p>
      <h2 className="font-display font-bold text-[12vw] leading-[0.95] tracking-tight md:text-[4.5rem] max-w-3xl mx-auto">
        <TextReveal as="span">Got a system worth building right?</TextReveal>
      </h2>
      <Link
        href="/contact"
        data-cursor="Go"
        className="fill-sweep mt-10 inline-flex items-center gap-2 bg-signal text-paper eyebrow px-8 py-4 transition-colors"
      >
        <span className="fill-sweep-bg bg-signal2" />
        Get a project estimate
        <ArrowUpRight size={14} />
      </Link>
    </section>
  );
}
