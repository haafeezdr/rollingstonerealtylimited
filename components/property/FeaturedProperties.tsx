"use client";


import PropertyCard from "./PropertyCard";

export default function FeaturedProperties() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-3xl font-bold mb-6">
        Featured Properties
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
      </div>
    </section>
  );
}