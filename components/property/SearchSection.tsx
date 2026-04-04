"use client";

export default function SearchSection() {
  return (
    <section className="container mx-auto px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 grid md:grid-cols-4 gap-4">
        <input
          placeholder="Location"
          className="border rounded-lg px-3 py-2"
        />

        <select className="border rounded-lg px-3 py-2">
          <option>Property Type</option>
          <option>Apartment</option>
          <option>Duplex</option>
          <option>Land</option>
        </select>

        <select className="border rounded-lg px-3 py-2">
          <option>Price Range</option>
          <option>₦5M - ₦20M</option>
          <option>₦20M - ₦50M</option>
        </select>

        <button className="bg-black text-white rounded-lg">
          Search
        </button>
      </div>
    </section>
  );
}