"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { brand, whatsappLink } from "@/lib/brand";

export default function WhatsAppButton() {
  const href = whatsappLink(
    `Hi ${brand.name}, I'd like to ask about your rider gear.`
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#1da851] bg-[#25D366] text-[#0b3b1d] shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-6 w-6" />
    </motion.a>
  );
}