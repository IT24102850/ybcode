"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Magnetic from "./Magnetic";

function WhatsAppIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-white h-8 w-8"
    >
      <path
        d="M21.5 14.4452C21.5 15.2243 21.239 15.9839 20.7424 16.658L19.0714 18.329C18.9217 18.4787 18.7527 18.5999 18.5634 18.6924C17.4375 19.2902 16.1933 19.6098 14.8929 19.6098C8.60357 19.6098 3.5 14.5063 3.5 8.21696C3.5 6.91652 3.81964 5.67232 4.41741 4.54643C4.50991 4.35714 4.63116 4.18813 4.78089 4.03839L6.45187 2.36741C7.12589 1.69339 7.88545 1.43259 8.66455 1.43259C8.94366 1.43259 9.21312 1.49321 9.46321 1.61393L11.5335 2.65911C12.3519 3.08286 12.8876 3.93179 12.8572 4.8567L12.5277 6.53723C12.4883 6.75813 12.3671 6.95705 12.1875 7.09661L10.8871 8.14179C11.6271 9.77384 12.8191 10.9658 14.4511 11.7058L15.4963 10.4054C15.6358 10.2258 15.8348 10.1046 16.0557 10.0652L17.7362 9.73571C18.6612 9.70536 19.5101 10.241 19.9338 11.0594L20.979 13.1297C21.3085 13.6263 21.5 14.0297 21.5 14.4452Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FloatingWhatsApp() {
  const whatsappLink = "https://wa.me/94781814584";

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 2, ease: "circOut" }}
      // You can change the position by editing the classes below.
      // top-6 right-6: Top Right
      // bottom-6 left-6: Bottom Left
      // top-6 left-6: Top Left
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
          <WhatsAppIcon />
        </Link>
      </Magnetic>
    </motion.div>
  );
}