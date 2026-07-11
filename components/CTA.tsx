import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 md:py-40 max-w-content mx-auto px-6 md:px-10 text-center">
      <p className="eyebrow text-signal mb-6">Let&apos;s talk</p>
      <h2 className="font-display font-bold text-[12vw] leading-[0.95] tracking-tight md:text-[4.5rem] max-w-3xl mx-auto">
        Got a system worth building right?
      </h2>
      <Link
        href="/contact"
        className="mt-10 inline-flex items-center gap-2 bg-signal text-paper eyebrow px-8 py-4 hover:bg-signal2 transition-colors"
      >
        Get a project estimate
        <ArrowUpRight size={14} />
      </Link>
    </section>
  );
}
