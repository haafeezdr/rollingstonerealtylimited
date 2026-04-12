"use client";

import Link from "next/link";

interface Props {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
}

export default function BlogCard({ id, title, description, image, date }: Props) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col h-full">

      {/* IMAGE (FIXED) */}
      <div className="relative h-80 md:h-88 lg:h-96 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Optional gradient for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col flex-grow">

        <h3 className="font-semibold text-base md:text-lg text-gray-800 line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {description}
        </p>

        <p className="text-xs text-gray-500 mt-2">
            {new Date(date).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
            })}
         </p>

      </div>
    </div>
  );
}