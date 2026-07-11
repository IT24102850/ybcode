import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { work } from "@/lib/data";
import WorkCard from "./WorkCard";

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
          <WorkCard key={item.slug} item={item} index={i} />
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
