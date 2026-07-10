import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { work } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work — Parallax",
  description: "Case studies from recent Parallax engagements.",
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main className="pt-40 pb-24 max-w-content mx-auto px-6 md:px-10">
        <p className="eyebrow text-signal mb-4">All Work</p>
        <h1 className="font-display font-bold text-5xl md:text-6xl tracking-tight max-w-2xl mb-16">
          Every engagement, one page.
        </h1>

        <div className="border-t border-ink/15">
          {work.map((item) => (
            <div
              key={item.slug}
              className="grid md:grid-cols-12 gap-4 py-8 border-b border-ink/15 group"
            >
              <div className="md:col-span-2 eyebrow text-ink/40">{item.year}</div>
              <div className="md:col-span-3 eyebrow text-signal">{item.client}</div>
              <div className="md:col-span-5">
                <h2 className="font-display font-bold text-xl md:text-2xl leading-snug group-hover:text-signal transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-ink/60 mt-2 leading-relaxed max-w-md">
                  {item.summary}
                </p>
              </div>
              <div className="md:col-span-2 eyebrow text-ink/40 md:text-right">
                {item.category}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
