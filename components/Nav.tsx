"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="max-w-content mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <svg width="22" height="22" viewBox="0 0 22 22" className="shrink-0">
            <rect x="1" y="1" width="20" height="20" fill="none" stroke="#13151B" strokeWidth="1.2" />
            <line x1="1" y1="11" x2="21" y2="11" stroke="#2A4CFF" strokeWidth="1.2" />
            <line x1="11" y1="1" x2="11" y2="21" stroke="#2A4CFF" strokeWidth="1.2" opacity="0.4" />
          </svg>
          <span className="font-display font-bold text-[15px] tracking-tight">
            PARALLAX
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="eyebrow text-ink/70 hover:text-signal transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-1.5 eyebrow bg-ink text-paper px-4 py-2.5 hover:bg-signal transition-colors"
        >
          Start a project
          <ArrowUpRight size={13} />
        </Link>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-rule bg-paper px-6 py-6 flex flex-col gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="eyebrow text-ink/80"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="eyebrow bg-ink text-paper px-4 py-3 text-center"
          >
            Start a project
          </Link>
        </div>
      )}
    </header>
  );
}
