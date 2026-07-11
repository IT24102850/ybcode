"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import Link from "next/link";
import Magnetic from "./Magnetic";

export default function FloatingWhatsApp() {
  const whatsappLink = "https://wa.me/94781814584";

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2, ease: "circOut" }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Magnetic>
        <Link
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-4 bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition-colors"
          aria-label="Contact us on WhatsApp"
        >
          <MessageSquare className="text-white h-6 w-6" />
        </Link>
      </Magnetic>
    </motion.div>
  );
}