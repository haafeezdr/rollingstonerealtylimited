
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import LandCard from "./LandCard";
import { getProperties } from "@/lib/properties";

function formatPropertyPrice(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Contact us for price";
  }

  const raw = String(value).trim();

  if (!/^\d+(\.\d+)?$/.test(raw)) {
    return raw;
  }

  const amount = Number(raw);

  if (!Number.isFinite(amount)) {
    return raw;
  }

  return `₦${amount.toLocaleString("en-NG")} per plot`;
}

export default async function LandSection() {
  let properties: any[] = [];
  let hasError = false;

  try {
    properties = await getProperties();
  } catch (error) {
    hasError = true;
    console.error("Failed to load homepage properties:", error);
  }

  return (
    <section
      id="properties"
      className="relative overflow-hidden bg-[#F8F8F7] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#A94B18]">
              <Building2 size={14} />
              EXPLORE OUR PROPERTIES
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Available Lands
              <span className="text-[#C65D21]">.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Find the right location for your next investment. Explore our
              available properties and discover opportunities to own land
              with confidence.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex w-fit items-center gap-3 rounded-lg border border-[#C65D21] px-6 py-3 text-sm font-semibold text-[#C65D21] transition duration-300 hover:bg-[#C65D21] hover:text-white"
          >
            View All Properties
            <ArrowRight size={17} />
          </Link>
        </div>

        {hasError ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <Building2
              size={36}
              className="mx-auto text-[#C65D21]"
            />

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Properties Temporarily Unavailable
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
              We are having difficulty loading our property listings right
              now. Please try again shortly or contact our team for assistance.
            </p>
          </div>
        ) : properties.length > 0 ? (
          <>
            {/* Mobile horizontal cards */}
            <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:hidden">
              {properties.map((property: any) => (
                <div
                  key={property.$id}
                  className="w-[88%] shrink-0 snap-start sm:w-[65%]"
                >
                  <LandCard
                    images={property.images ?? []}
                    slug={property.slug}
                    title={property.title}
                    location={property.location}
                    price={formatPropertyPrice(property.price)}
                    size={property.size}
                    titleDoc={property.titleDoc}
                    mapLink={property.mapLink}
                  />
                </div>
              ))}
            </div>

            {/* Tablet and desktop grid */}
            <div className="hidden gap-7 md:grid md:grid-cols-2 lg:grid-cols-3">
              {properties.map((property: any) => (
                <LandCard
                  key={property.$id}
                  images={property.images ?? []}
                  slug={property.slug}
                  title={property.title}
                  location={property.location}
                  price={formatPropertyPrice(property.price)}
                  size={property.size}
                  titleDoc={property.titleDoc}
                  mapLink={property.mapLink}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <Building2
              size={36}
              className="mx-auto text-[#C65D21]"
            />

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Properties Coming Soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
              We are preparing property opportunities for you. Please check
              back soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
