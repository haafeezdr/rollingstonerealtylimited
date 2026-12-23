
"use client";

import { MessageCircle, ArrowUpRight } from "lucide-react";

interface TeamCardProps {
  name: string;
  role: string;
  image?: string;
  whatsapp?: string;
}

export default function TeamCard({
  name,
  role,
  image,
  whatsapp,
}: TeamCardProps) {
  const whatsappNumber = whatsapp?.replace(/\D/g, "");

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
      {/* Profile image */}
      <div className="relative h-[360px] overflow-hidden bg-[#F3F1EF] sm:h-[390px]">
        {image ? (
          <img
            src={image}
            alt={`${name} - ${role}`}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-7xl font-bold text-[#C65D21]">
              {name?.charAt(0)?.toUpperCase() || "T"}
            </span>
          </div>
        )}

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

        {/* WhatsApp contact */}
        {whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contact ${name} on WhatsApp`}
            className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#C65D21] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#A94B18]"
          >
            <MessageCircle size={21} />
          </a>
        )}

        {/* Name and role on image */}
        <div className="absolute bottom-0 left-0 w-full p-6 text-white">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFD0B2]">
            Our Team
          </p>

          <h3 className="text-2xl font-bold tracking-tight">
            {name}
          </h3>

          <p className="mt-1 text-sm font-medium text-white/85">
            {role}
          </p>
        </div>
      </div>

      {/* Bottom information */}
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C65D21]">
            Rolling Stone Realty
          </p>
          <p className="mt-1 text-sm text-[#777777]">
            Professional service you can trust.
          </p>
        </div>

        <ArrowUpRight
          size={20}
          className="shrink-0 text-[#C65D21] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </article>
  );
}
