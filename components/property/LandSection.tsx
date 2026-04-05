import LandCard from "./LandCard";
import { getProperties } from "@/lib/properties";

export default async function LandSection() {
  const properties = await getProperties();

  return (
    <section id="properties" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">
          Available Lands
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property: any) => (
            <LandCard
              key={property.$id}
              images={property.images}
              slug={property.slug}
              title={property.title}
              location={property.location}
              price={`₦${property.price.toLocaleString()} per plot`}
              size={`${property.size} sqm`}
              titleDoc={property.titleDoc}
              mapLink={property.mapLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
}