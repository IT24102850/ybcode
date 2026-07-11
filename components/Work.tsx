import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/lib/data";
import WorkCard from "./WorkCard";
import TextReveal from "./TextReveal";

export default function Work() {
  const featured = work.slice(0, 4);

  return (
    <section id="work" className="py-[120px] md:py-[180px]">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between mb-12 gap-6">
          <div>
            <p className="eyebrow text-signal mb-4">Selected Work</p>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
              <TextReveal as="span">Recent builds.</TextReveal>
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
      </div>

      {/* Full-bleed breakout: the work grid runs edge-to-edge while the rest of the page respects the container */}
      <div className="full-bleed px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-px bg-ink/15 max-w-[1680px] mx-auto">
          {featured.map((item, i) => (
            <WorkCard key={item.slug} item={item} index={i} />
          ))}
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 md:px-10">
        <Link
          href="/work"
          className="md:hidden mt-8 inline-flex items-center gap-1.5 eyebrow border-b border-ink pb-1"
        >
          All work
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </section>
  );
}
