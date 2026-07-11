import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import TextReveal from "./TextReveal";

export default function CTA() {
  return (
    <section className="py-[140px] md:py-[200px] max-w-content mx-auto px-6 md:px-10 text-center relative">
      <p className="eyebrow text-signal mb-6">Let&apos;s talk</p>
      <h2 className="font-display font-bold text-[12vw] leading-[0.95] tracking-tight md:text-[4.5rem] max-w-3xl mx-auto">
        <TextReveal as="span">Got a system worth building right?</TextReveal>
      </h2>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/contact"
          data-cursor="Go"
          className="fill-sweep inline-flex items-center gap-2 bg-signal text-paper eyebrow px-8 py-4 transition-colors"
        >
          <span className="fill-sweep-bg bg-signal2" />
          Get a project estimate
          <ArrowUpRight size={14} />
        </Link>
        <a
          href="mailto:ybcodetalk@gmail.com"
          className="fill-sweep inline-flex items-center gap-2 eyebrow border border-ink/20 px-8 py-4 hover:border-signal hover:text-signal transition-colors"
        >
          <span className="fill-sweep-bg bg-ink/[0.06]" />
          <Mail size={14} />
          Email us
        </a>
      </div>
    </section>
  );
}
