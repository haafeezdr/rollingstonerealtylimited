"use client";


export default function WhyChooseUs() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="font-semibold text-xl">
              Verified Listings
            </h3>
            <p className="text-gray-500">
              All properties are verified before publishing.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-xl">
              Trusted Agents
            </h3>
            <p className="text-gray-500">
              Work with experienced professionals.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-xl">
              Easy Process
            </h3>
            <p className="text-gray-500">
              Buy or rent in simple steps.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}