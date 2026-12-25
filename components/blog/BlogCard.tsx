
"use client";

import Image from "next/image";
import { CalendarDays, ArrowUpRight } from "lucide-react";

interface Props {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

export default function BlogCard({
  title,
  description,
  image,
  date,
}: Props) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Latest update";

  const validDate =
    date && !Number.isNaN(new Date(date).getTime());

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900/10">
      <div className="relative h-60 overflow-hidden bg-gray-100 sm:h-64">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 48vw, 32vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#FFF1E8] text-sm font-medium text-[#C65D21]">
            Blog image unavailable
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />

        <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#C65D21] shadow-sm">
          Real Estate Insights
        </span>
      </div>

      <div className="flex flex-grow flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
          <CalendarDays size={15} className="text-[#C65D21]" />
          {validDate ? formattedDate : "Latest update"}
        </div>

        <h3 className="mt-4 line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#C65D21] sm:text-xl">
          {title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-600">
          {description}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[#C65D21]">
          <span>Latest update</span>
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </article>
  );
}
