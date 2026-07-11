"use client";

import Link from "next/link";
import { motion } from "framer-motion";

function WhatsAppIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6 text-white"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.403 5.6c-1.646-1.647-3.83-2.55-6.153-2.55-4.817 0-8.728 3.91-8.728 8.728 0 1.544.4 3.01 1.15 4.313l-1.22 4.47 4.576-1.202c1.25.7 2.672 1.076 4.15 1.076h.002c4.815 0 8.726-3.912 8.726-8.728 0-2.324-.903-4.507-2.547-6.153zM12.25 18.504h-.002c-1.342 0-2.62-.35-3.753-.99l-.268-.16-2.79 1.43.74-2.72-.175-.28c-.69-1.11-1.06-2.375-1.06-3.72 0-3.922 3.197-7.12 7.12-7.12 1.92 0 3.704.743 5.033 2.072 1.33 1.33 2.073 3.114 2.073 5.035 0 3.92-3.198 7.12-7.118 7.12zM16.563 13.5c-.22-.11-.813-.4-1.41-.66-.595-.26-1.028-.44-1.177-.11s-.596.66-.73.8-.268.165-.49.055c-.22-.11-1.34-1.1-2.55-2.22-.94-.87-1.57-1.94-1.76-2.28-.19-.34-.02-.52.09-.63.098-.1.22-.26.33-.38.11-.12.166-.22.248-.37.083-.15.04-.275-.015-.385s-1.176-1.5-1.61-2.055c-.42-.54-.85-.466-1.028-.466-.165 0-.358-.015-.55-.015s-.52 0-1.1.33c-.58.33-1.41 1.05-1.41 2.55s1.44 2.96 1.64 3.16c.2.2 2.82 4.4 6.83 6.01.95.37 1.68.59 2.25.75.84.24 1.6.21 2.2.12.67-.09 1.02-.37 1.17-.7.15-.33.15-.63.1-.7s-.22-.11-.465-.22z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function FloatingWhatsAppButton() {
  const whatsappLink = "https://wa.me/94781814584";

  return (
    <motion.div
      className="group"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-signal shadow-lg transition-colors hover:bg-signal/80"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon />
      </Link>
    </motion.div>
  );
}