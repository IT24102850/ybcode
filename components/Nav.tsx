"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/data";
import Magnetic from "./Magnetic";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "glass-nav border-b border-rule" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group" data-cursor="Home">
          <Image
            src="/logo.jpg"
            alt="YBCode logo"
            width={28}
            height={28}
            className="rounded-md shrink-0"
          />
          <span className="font-display font-bold text-[15px] tracking-tight">
            YB<span className="text-signal">CODE</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="eyebrow text-ink/70 hover:text-signal transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-signal transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Magnetic as="span" className="hidden md:inline-block">
          <Link
            href="/contact"
            data-cursor="Go"
            className="inline-flex items-center gap-1.5 eyebrow bg-signal text-paper px-4 py-2.5 hover:bg-signal2 transition-colors"
          >
            Start a project
            <ArrowUpRight size={13} />
          </Link>
        </Magnetic>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass-nav border-t border-rule px-6 py-6 flex flex-col gap-5">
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
            className="eyebrow bg-signal text-paper px-4 py-3 text-center"
          >
            Start a project
          </Link>
        </div>
      )}
    </header>
  );
}
