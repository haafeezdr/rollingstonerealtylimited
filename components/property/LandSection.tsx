import LandCard from "./LandCard";
import { getProperties } from "@/lib/properties";

export default async function LandSection() {
  const properties = await getProperties();

  return (
    <section id="properties" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-10">
          Available Lands
        </h2>

        {/* Mobile Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 md:hidden">
          {properties.map((property: any) => (
            <div
              key={property.$id}
              className="min-w-[85%] sm:min-w-[60%]"
            >
              <LandCard
                images={property.images}
                slug={property.slug}
                title={property.title}
                location={property.location}
                price={`₦${property.price.toLocaleString()} per plot`}
                size={`${property.size} sqm`}
                titleDoc={property.titleDoc}
                mapLink={property.mapLink}
              />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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

