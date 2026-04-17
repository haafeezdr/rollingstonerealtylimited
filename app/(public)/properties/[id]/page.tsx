import { getProperty } from "@/lib/properties";
import PropertyGallery from "@/components/property/PropertyGallery";
import { MapPin } from "lucide-react";

export default async function LandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const property = await getProperty(id);

  if (!property) {
    return <div className="p-10">Property not found</div>;
  }

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* IMAGE GALLERY */}
          <PropertyGallery images={property.images} />

          {/* DETAILS */}
          <div>
            <h1 className="text-4xl font-bold">
              {property.title}
            </h1>

            <div className="flex items-center gap-2 text-gray-500 mt-3">
              <MapPin size={18} />
              {property.location}
            </div>

            <p className="text-3xl font-bold text-[#D18508] mt-6">
              {property.price.toLocaleString()} 
            </p>

            {/* INFO */}
            <div className="mt-6 space-y-2 text-gray-700">
              <p>
                <strong>Plot Sizes:</strong> {property.size}
              </p>

              <p>
                <strong>Title:</strong> {property.titleDoc}
              </p>
            </div>

          </div>
        </div>

        {/* DESCRIPTION */}
        {property.description && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-4">
              Description
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {property.description}
            </p>
          </div>
        )}

        {/* PAYMENT PLAN */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">
            Payment Plan
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Outright */}
            <div className="border rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-xl font-semibold mb-2">
                Outright Payment
              </h3>

              <p className="text-gray-600">
                Pay the full amount and secure your plot immediately
                with no additional charges.
              </p>

              <p className="text-[#D18508] font-bold mt-3">
                {property.price.toLocaleString()}
              </p>
            </div>

            {/* Installment */}
            <div className="border rounded-xl p-6 bg-white shadow-sm">
              <h3 className="text-xl font-semibold mb-2">
                Installment Payment
              </h3>

              <p className="text-gray-600">
                Flexible installment payment available within
                6 - 12 months with no added interest.
              </p>

              <ul className="mt-3 text-gray-600 space-y-1">
                <li>• Initial Deposit: 30%</li>
                <li>• Duration: 6 to 12 months</li>
                <li>• Flexible schedule</li>
              </ul>
            </div>

          </div>
        </div>

        {/* MAP */}
        {property.mapLink && (
          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-2">
              Location Map
            </h2>
            <a
              href={
                property.mapLink
                  ? property.mapLink
                  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(property.location)}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mb-4 bg-[#D18508] text-white px-5 py-3 rounded-lg hover:opacity-90 transition"
            >
              <MapPin size={18} />
              Get Directions
            </a>
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                property.location
              )}&output=embed`}
              className="w-full h-[400px] rounded-xl"
            />
          </div>
        )}

      </div>
    </section>
  );
}