"use client";

export default function PropertyCard() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md">
      <img
        src="/images/property.jpg"
        className="h-60 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">
          Luxury 4 Bedroom Duplex
        </h3>

        <p className="text-gray-500">
          Lekki, Lagos
        </p>

        <p className="font-bold mt-2">
          ₦120,000,000
        </p>
      </div>
    </div>
  );
}