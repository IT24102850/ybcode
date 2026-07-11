"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-content mx-auto px-6 md:px-10 py-4">
        <nav className="glass-nav flex items-center justify-between p-2 pl-6 rounded-lg border border-rule">
          <Link href="/" className="font-display font-bold text-lg tracking-wide">
            ybcode
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted">
            <Link href="/services" className="hover:text-paper transition-colors">Services</Link>
            <Link href="/work" className="hover:text-paper transition-colors">Work</Link>
            <Link href="/about" className="hover:text-paper transition-colors">About</Link>
          </div>
          <Magnetic>
            <Link
              href="/contact"
              data-cursor="Go"
              className="inline-flex items-center gap-2 bg-paper text-ink eyebrow px-5 py-2.5 hover:bg-signal hover:text-paper transition-colors rounded-md"
            >
              Contact
            </Link>
          </Magnetic>
        </nav>
      </div>
    </motion.header>
  );
}