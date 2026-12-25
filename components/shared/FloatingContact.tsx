
"use client";

import { Phone, MessageCircle } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 md:bottom-7 md:right-7">

      <a
        href="https://wa.me/2348067723726"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
      >
        <MessageCircle size={21} />
        <span className="hidden text-sm font-semibold md:block">
          WhatsApp Us
        </span>
      </a>

      <a
        href="tel:+2348067723726"
        aria-label="Call Rolling Stone Realty"
        className="group flex items-center gap-3 rounded-full bg-[#C65D21] px-4 py-3 text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#A94B18] hover:shadow-2xl"
      >
        <Phone size={21} />
        <span className="hidden text-sm font-semibold md:block">
          Call Us
        </span>
      </a>

    </div>
  );
}
