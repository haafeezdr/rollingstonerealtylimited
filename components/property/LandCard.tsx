
"use client";

import {
  MapPin,
  Heart,
  ArrowLeft,
  ArrowRight,
  Ruler,
  FileCheck,
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface LandCardProps {
  images?: string[];
  title: string;
  location: string;
  price: string;
  size: string;
  titleDoc?: string;
  slug?: string;
  mapLink?: string;
}

export default function LandCard({
  images = [],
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

  const validImages = images.filter(Boolean);
  const currentImage = validImages[index];

  const nextImage = () => {
    setIndex((previous) => (previous + 1) % validImages.length);
  };

  const previousImage = () => {
    setIndex(
      (previous) =>
        (previous - 1 + validImages.length) % validImages.length
    );
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900/10">
      {/* Property image */}
      <div className="relative h-56 overflow-hidden bg-gray-100 sm:h-60">
        {currentImage ? (
          <Image
            src={currentImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 88vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#FFF1E8] text-[#C65D21]">
            <span className="text-sm font-medium">
              Property image unavailable
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />

        {/* Status label */}
        <span className="absolute left-4 top-4 rounded-full bg-[#C65D21] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-lg">
          Available
        </span>

        {/* Favourite button */}
        <button
          type="button"
          onClick={() => setLiked((previous) => !previous)}
          aria-label={liked ? "Remove favourite" : "Add to favourites"}
          aria-pressed={liked}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-lg transition hover:scale-110 hover:text-red-500"
        >
          <Heart
            size={19}
            className={
              liked ? "fill-red-500 text-red-500" : ""
            }
          />
        </button>

        {/* Image navigation */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous property image"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg transition hover:bg-white"
            >
              <ArrowLeft size={17} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next property image"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-lg transition hover:bg-white"
            >
              <ArrowRight size={17} />
            </button>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
              {validImages.map((image, imageIndex) => (
                <button
                  key={`${image}-${imageIndex}`}
                  type="button"
                  onClick={() => setIndex(imageIndex)}
                  aria-label={`View image ${imageIndex + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    index === imageIndex
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Property information */}
      <div className="flex flex-grow flex-col p-5 sm:p-6">
        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-gray-900 transition-colors group-hover:text-[#C65D21] sm:text-xl">
          {title}
        </h3>

        {mapLink ? (
          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#C65D21]"
          >
            <MapPin size={16} className="shrink-0 text-[#C65D21]" />
            <span className="line-clamp-1">{location}</span>
          </a>
        ) : (
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={16} className="shrink-0 text-[#C65D21]" />
            <span className="line-clamp-1">{location}</span>
          </div>
        )}

        <div className="mt-5 border-y border-gray-100 py-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Property Price
          </p>

          <p className="mt-1 break-words text-xl font-bold text-[#C65D21] sm:text-2xl">
            {price}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 py-5">
          <div className="flex items-start gap-2">
            <Ruler
              size={17}
              className="mt-0.5 shrink-0 text-[#C65D21]"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                Plot Size
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {size || "Contact us"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <FileCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#C65D21]"
            />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                Title
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-semibold text-gray-800">
                {titleDoc || "Contact us"}
              </p>
            </div>
          </div>
        </div>

        <Link
          href={slug ? `/properties/${slug}` : "/properties"}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-[#C65D21] px-5 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#A94B18] focus:outline-none focus:ring-2 focus:ring-[#C65D21] focus:ring-offset-2"
        >
          View Property Details
          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
