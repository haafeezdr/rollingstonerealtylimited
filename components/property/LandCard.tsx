"use client";

import { MapPin, Heart } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

interface LandCardProps {
  images: string[];
  title: string;
  location: string;
  price: string;
  size: string;
  titleDoc: string;
  slug: string;
  mapLink: string;
}

export default function LandCard({
  images,
  title,
  location,
  price,
  size,
  titleDoc,
  slug,
  mapLink,
}: LandCardProps) {
  const [liked, setLiked] = useState(false);
  const [index, setIndex] = useState(0);

  const nextImage = () =>
    setIndex((prev) => (prev + 1) % images.length);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group flex flex-col h-full">
      
      {/* IMAGE CAROUSEL */}
      <div className="relative">
        <img
          src={images[index] || images[0]}
          alt={title}
          className="h-48 sm:h-52 md:h-60 w-full object-cover"
          />

        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 md:top-4 md:right-4 bg-white p-2 rounded-full shadow"
        >
          <Heart
            size={18}
            className={liked ? "fill-red-500 text-red-500" : ""}
          />
        </button>

        <span className="absolute top-3 left-3 md:top-4 md:left-4 bg-[#D18508] text-white text-xs px-2 md:px-3 py-1 rounded-full">
          Land For Sale
        </span>

        {images.length > 1 && (
          <button
            onClick={nextImage}
            className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-black/60 text-white px-2 py-1 rounded"
          >
            →
          </button>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-4 md:p-5 flex flex-col flex-grow">
        <h3 className="text-base md:text-lg font-semibold line-clamp-2">
          {title}
        </h3>

        <a
          href={mapLink}
          target="_blank"
          className="flex items-center gap-2 text-gray-500 mt-2"
        >
          <MapPin size={16} />
          <span className="text-xs md:text-sm line-clamp-1">
            {location}
          </span>
        </a>

        <p className="text-lg md:text-xl font-bold text-[#D18508] mt-2 md:mt-3">
          {price}
        </p>

        <div className="mt-2 md:mt-3 text-xs md:text-sm text-gray-600 space-y-1">
          <p><strong>Plot Size:</strong> {size}</p>
          <p><strong>Title:</strong> {titleDoc}</p>
        </div>

        {/* Push button to bottom */}
        <Link
          href={`/properties/${slug}`}
          className="block text-center w-full mt-auto pt-4 bg-[#D18508] text-white py-2 rounded-lg text-sm md:text-base"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}