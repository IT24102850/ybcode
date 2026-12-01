import Link from "next/link";
import Image from "next/image";
import { MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-surface text-ink">
      <div className="max-w-content mx-auto px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-1">
            <Image src="/logo.jpg" alt="YBCode logo" width={24} height={24} className="rounded-md" />
            <span className="font-display font-bold text-lg tracking-tight">
              YB<span className="text-signal">CODE</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-ink/60 leading-relaxed">
            Colombo, Sri Lanka
            <br />
            <a href="mailto:ybcodetalk@gmail.com" className="hover:text-signal transition-colors">ybcodetalk@gmail.com</a>
          </p>
        </div>

        <div>
          <p className="eyebrow text-ink/40 mb-4">Index</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-signal transition-colors">Home</Link></li>
            <li><Link href="/work" className="hover:text-signal transition-colors">Work</Link></li>
            <li><Link href="/#services" className="hover:text-signal transition-colors">Services</Link></li>
            <li><Link href="/#about" className="hover:text-signal transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-ink/40 mb-4">Services</p>
          <ul className="space-y-2.5 text-sm">
            <li className="text-ink/80">Product Engineering</li>
            <li className="text-ink/80">Cloud & Infrastructure</li>
            <li className="text-ink/80">Applied AI Systems</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-ink/40 mb-4">Connect</p>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-signal transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-signal transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-signal transition-colors">X / Twitter</a></li>
            <li>
              <a href="https://wa.me/94781814584" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-signal transition-colors">
                <MessageSquare size={14} />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 md:px-10 py-6 border-t border-ink/10 flex flex-col md:flex-row justify-between gap-2 text-xs text-ink/40">
        <span>© 2026 YBCode. All rights reserved.</span>
        <span>
          <Link href="/privacy" className="hover:text-signal transition-colors">Privacy Policy</Link>
          <span className="mx-2">·</span>
          Built with Next.js
        </span>
      </div>
    </footer>
  );
}
