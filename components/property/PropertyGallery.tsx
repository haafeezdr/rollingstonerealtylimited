
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

interface PropertyGalleryProps {
  images?: string[];
  title?: string;
}

export default function PropertyGallery({
  images = [],
  title = "Property",
}: PropertyGalleryProps) {
  const validImages = images.filter(
    (image) => typeof image === "string" && /^https?:\/\//i.test(image)
  );

  const [selected, setSelected] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-gray-500">
        <div className="text-center">
          <ImageIcon size={42} className="mx-auto mb-3 text-gray-400" />
          <p className="font-medium">No property images available</p>
          <p className="mt-1 text-sm">Images will appear here when uploaded.</p>
        </div>
      </div>
    );
  }

  const showPrevious = () => {
    setSelected((current) =>
      current === 0 ? validImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelected((current) =>
      current === validImages.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="w-full">
      <div className="group relative overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={validImages[selected]}
          alt={`${title} - image ${selected + 1}`}
          className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[500px]"
        />

        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-md transition hover:bg-white"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-md transition hover:bg-white"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white">
          {selected + 1} / {validImages.length}
        </div>
      </div>

      {validImages.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
          {validImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`View property image ${index + 1}`}
              aria-pressed={selected === index}
              className={`overflow-hidden rounded-lg border-2 transition ${
                selected === index
                  ? "border-[#C65D21]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={image}
                alt={`${title} thumbnail ${index + 1}`}
                className="h-16 w-full object-cover sm:h-20"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
