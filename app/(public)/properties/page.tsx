import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import LandCard from "@/components/property/LandCard";
import { getProperties } from "@/lib/properties";

export const revalidate = 15;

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

export default async function PropertiesPage() {
  let properties: any[] = [];
  let hasError = false;

  try {
    properties = await getProperties();
  } catch (error) {
    hasError = true;
    console.error("Failed to load properties page:", error);
  }

  return (
    <main className="min-h-screen bg-[#F8F8F7]">
      {/* Page heading */}
      <section className="relative overflow-hidden bg-gray-950 px-5 py-24 text-white sm:px-8 md:py-32">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#C65D21]/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#F3A477]">
            <Building2 size={14} />
            ROLLING STONE REALTY LIMITED
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Explore Our
            <span className="text-[#C65D21]"> Properties.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-300 sm:text-base">
            Discover available land opportunities and find the right
            property for your investment, development, or future home.
          </p>
        </div>
      </section>

      {/* Property listings */}
      <section className="px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#C65D21]">
              Our Listings
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Available Properties
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              {hasError
                ? "Our property listings are temporarily unavailable."
                : `${properties.length} ${
                    properties.length === 1 ? "property" : "properties"
                  } available`}
            </p>
          </div>

          {hasError ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <Building2
                size={40}
                className="mx-auto text-[#C65D21]"
              />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Listings Temporarily Unavailable
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
                We are having difficulty loading our properties right now.
                Please try again shortly or contact our team for assistance.
              </p>
            </div>
          ) : properties.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
              <Building2
                size={40}
                className="mx-auto text-[#C65D21]"
              />

              <h3 className="mt-5 text-xl font-bold text-gray-900">
                Properties Coming Soon
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
                We are preparing new property opportunities for you.
                Please check back soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}