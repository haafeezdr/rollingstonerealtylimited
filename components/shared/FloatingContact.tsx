"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end gap-2 md:gap-3 group animate-[slideIn_0.6s_ease]">
      
      {/* Tooltip */}
      <div className="bg-black text-white text-xs md:text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
        Need help? Talk to us
      </div>

      {/* WhatsApp */}
      <a
        href="https://wa.me/2348067723726"
        target="_blank"
        className="flex items-center gap-2 md:gap-3 bg-green-500 text-white px-3 md:px-4 py-2.5 md:py-3 rounded-full shadow-lg hover:scale-105 transition animate-pulse"
      >
        <MessageCircle size={20} />
        <span className="hidden md:block font-medium">
          WhatsApp
        </span>
      </a>

      {/* Call */}
      <a
        href="tel:+2348067723726"
        className="flex items-center gap-2 md:gap-3 bg-[#D18508] text-white px-3 md:px-4 py-2.5 md:py-3 rounded-full shadow-lg hover:scale-105 transition"
      >
        <Phone size={20} />
        <span className="hidden md:block font-medium">
          Call Us
        </span>
      </a>

    </div>
  );
}