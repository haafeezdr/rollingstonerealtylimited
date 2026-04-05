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
  mapLink: string;
}

export default function LandCard({
  images,
  title,
  location,
  price,
  size,
  titleDoc,
  mapLink,
}: LandCardProps) {
  const [liked, setLiked] = useState(false);
  const [index, setIndex] = useState(0);

  const nextImage = () =>
    setIndex((prev) => (prev + 1) % images.length);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group">
      
      {/* IMAGE CAROUSEL */}
      <div className="relative">
        <img
          src={images[index]}
          className="h-60 w-full object-cover"
        />

        {/* Favorite */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow"
        >
          <Heart
            size={18}
            className={liked ? "fill-red-500 text-red-500" : ""}
          />
        </button>

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-[#D18508] text-white text-xs px-3 py-1 rounded-full">
          Land For Sale
        </span>

        {/* Next image */}
        {images.length > 1 && (
          <button
            onClick={nextImage}
            className="absolute bottom-4 right-4 bg-black/60 text-white px-2 py-1 rounded"
          >
            →
          </button>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="text-lg font-semibold">{title}</h3>

        {/* Location */}
        <a
          href={mapLink}
          target="_blank"
          className="flex items-center gap-2 text-gray-500 mt-2"
        >
          <MapPin size={16} />
          <span className="text-sm">{location}</span>
        </a>

        {/* Price */}
        <p className="text-xl font-bold text-[#D18508] mt-3">
          {price}
        </p>

        {/* Info */}
        <div className="mt-3 text-sm text-gray-600 space-y-1">
          <p><strong>Plot Size:</strong> {size}</p>
          <p><strong>Title:</strong> {titleDoc}</p>
        </div>

        <Link
            href={`/properties/${title.toLowerCase().replace(/\s+/g, "-")}`}
            className="block text-center w-full mt-4 bg-[#D18508] text-white py-2 rounded-lg"
            >
            View Details
        </Link>
      </div>
    </div>
  );
}