import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-ink text-paper">
      <div className="max-w-content mx-auto px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <span className="font-display font-bold text-lg tracking-tight">
            PARALLAX
          </span>
          <p className="mt-4 text-sm text-paper/60 leading-relaxed">
            Portland, Oregon
            <br />
            hello@parallax.dev
          </p>
        </div>

        <div>
          <p className="eyebrow text-paper/40 mb-4">Index</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-signal transition-colors">Home</Link></li>
            <li><Link href="/work" className="hover:text-signal transition-colors">Work</Link></li>
            <li><Link href="/#services" className="hover:text-signal transition-colors">Services</Link></li>
            <li><Link href="/#about" className="hover:text-signal transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-paper/40 mb-4">Services</p>
          <ul className="space-y-2.5 text-sm">
            <li className="text-paper/80">Product Engineering</li>
            <li className="text-paper/80">Cloud & Infrastructure</li>
            <li className="text-paper/80">Applied AI Systems</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-paper/40 mb-4">Connect</p>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-signal transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-signal transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-signal transition-colors">X / Twitter</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 md:px-10 py-6 border-t border-paper/10 flex flex-col md:flex-row justify-between gap-2 text-xs text-paper/40">
        <span>© 2026 Parallax Software Studio. All rights reserved.</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
