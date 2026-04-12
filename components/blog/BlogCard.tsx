"use client";

import Link from "next/link";

interface Props {
  id: string;
  title: string;
  description: string;
  image: string;
}

export default function BlogCard({ id, title, description, image }: Props) {
  return (
    <div className="min-w-[280px] md:min-w-[360px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={image}
        alt={title}
        className="h-44 md:h-52 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg line-clamp-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {description}
        </p>

        <Link
          href={`/blog/${id}`}
          className="inline-block mt-3 text-[#D18508] text-sm font-medium"
        >
          Read More →
        </Link>
      </div>
    </div>
  );
}