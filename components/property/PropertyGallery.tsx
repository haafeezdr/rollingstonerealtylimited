"use client";

import { useState } from "react";

interface PropertyGalleryProps {
  images: string[];
}

export default function PropertyGallery({ images }: PropertyGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div>
      {/* Main Image */}
      <img
        src={images[selected]}
        className="w-full h-[400px] object-cover rounded-xl"
      />

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-3 mt-4">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setSelected(index)}
            className={`h-24 w-full object-cover rounded-lg cursor-pointer border-2 ${
              selected === index
                ? "border-[#D18508]"
                : "border-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
}