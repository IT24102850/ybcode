import { clients } from "@/lib/data";

export default function LogosMarquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="border-y border-rule py-8 overflow-hidden bg-paper">
      <p className="eyebrow text-center text-ink/40 mb-6">
        Trusted by engineering teams at
      </p>
      <div className="relative flex overflow-hidden marquee-mask">
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {doubled.map((name, i) => (
            <span
              key={i}
              className="font-display text-xl md:text-2xl text-ink/25 tracking-tight shrink-0 hover:text-signal transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 32s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}
