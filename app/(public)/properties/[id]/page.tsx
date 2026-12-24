
import { getProperty } from "@/lib/properties";
import PropertyGallery from "@/components/property/PropertyGallery";
import { MapPin, Video, ArrowLeft } from "lucide-react";
import Link from "next/link";

function formatPrice(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return `₦${value.toLocaleString("en-NG")}`;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) return "Price on request";

    // Preserve prices that are already formatted.
    if (/[₦$€£]/.test(trimmed)) return trimmed;

    const numericValue = Number(trimmed.replace(/,/g, ""));

    if (Number.isFinite(numericValue)) {
      return `₦${numericValue.toLocaleString("en-NG")}`;
    }

    return trimmed;
  }

  return "Price on request";
}

function validMediaUrls(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is string =>
      typeof item === "string" && /^https?:\/\//i.test(item)
  );
}

export default async function LandDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let property;

  try {
    property = await getProperty(id);
  } catch (error) {
    console.error("Unable to load property details:", error);
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Unable to load property
          </h1>
          <p className="mt-2 text-gray-600">
            Please try again in a moment.
          </p>
          <Link
            href="/properties"
            className="mt-6 inline-flex rounded-lg bg-[#C65D21] px-5 py-3 font-semibold text-white hover:bg-[#A94B18]"
          >
            Back to Properties
          </Link>
        </div>
      </section>
    );
  }

  if (!property) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Property not found
          </h1>
          <p className="mt-2 text-gray-600">
            The property you are looking for may have been removed.
          </p>
          <Link
            href="/properties"
            className="mt-6 inline-flex rounded-lg bg-[#C65D21] px-5 py-3 font-semibold text-white hover:bg-[#A94B18]"
          >
            Browse Properties
          </Link>
        </div>
      </section>
    );
  }

  const images = validMediaUrls(property.images);
  const videos = validMediaUrls(property.videos);
  const price = formatPrice(property.price);
  const location = property.location || "Location available on request";

  return (
    <main className="bg-white pb-20">
      {/* Page Header */}
      <section className="bg-[#FFF1E8] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Link
            href="/properties"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A94B18] transition hover:text-[#C65D21]"
          >
            <ArrowLeft size={17} />
            Back to Properties
          </Link>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C65D21]">
            Property Details
          </p>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {property.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-gray-600">
            <MapPin size={19} className="shrink-0 text-[#C65D21]" />
            <span>{location}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Images and Property Summary */}
        <section className="grid gap-10 py-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-14">
          <PropertyGallery images={images} title={property.title} />

          <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium text-gray-500">
              Property Price
            </p>

            <p className="mt-2 text-3xl font-bold text-[#C65D21] sm:text-4xl">
              {price}
            </p>

            <div className="my-7 border-t border-gray-100" />

            <h2 className="mb-5 text-xl font-bold text-gray-900">
              Property Information
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {location}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Plot Size</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {property.size || "Contact us for details"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Title Document</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {property.titleDoc || "Contact us for details"}
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/2348067723726?text=${encodeURIComponent(
                `Hello, I am interested in ${property.title}. Please provide more information.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block w-full rounded-lg bg-[#C65D21] px-6 py-4 text-center font-semibold text-white transition hover:bg-[#A94B18]"
            >
              Enquire About This Property
            </a>
          </div>
        </section>

        {/* Property Videos */}
        {videos.length > 0 && (
          <section className="border-t border-gray-100 py-12">
            <div className="mb-7">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
                Property Videos
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                Take a Closer Look
              </h2>
              <p className="mt-2 text-gray-600">
                Watch videos showcasing this property.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {videos.map((video, index) => (
                <div
                  key={`${video}-${index}`}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm"
                >
                  <video
                    src={video}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full"
                  >
                    Your browser does not support video playback.
                  </video>

                  <div className="flex items-center gap-2 bg-white px-4 py-3">
                    <Video size={17} className="text-[#C65D21]" />
                    <span className="text-sm font-medium text-gray-700">
                      Property Video {index + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Description */}
        {property.description && (
          <section className="border-t border-gray-100 py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
              About This Property
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Property Description
            </h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line leading-8 text-gray-600">
              {property.description}
            </p>
          </section>
        )}

        {/* Payment Plan */}
        <section className="border-t border-gray-100 py-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
            Flexible Payment
          </p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            Payment Plan
          </h2>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900">
                Outright Payment
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Pay the full property price. Contact our team for payment
                instructions and confirmation.
              </p>
              <p className="mt-5 text-2xl font-bold text-[#C65D21]">
                {price}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#FFF1E8] p-7">
              <h3 className="text-xl font-bold text-gray-900">
                Installment Payment
              </h3>
              <p className="mt-3 leading-7 text-gray-600">
                Flexible installment payment is available over a period of
                3 to 6 months.
              </p>

              <ul className="mt-5 space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#C65D21]">•</span>
                  Initial deposit: 30%
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#C65D21]">•</span>
                  Duration: 3 to 6 months
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-[#C65D21]">•</span>
                  Contact our team for the payment schedule
                </li>
              </ul>
            </div>
          </div>

          <p className="mt-5 text-sm leading-6 text-gray-500">
            Payments are made through the company&apos;s approved offline
            payment channels. Please contact the team for official payment
            instructions and confirmation.
          </p>
        </section>

        {/* Location */}
        {property.location && (
          <section className="border-t border-gray-100 py-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#C65D21]">
              Find This Property
            </p>
            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Location
            </h2>

            <a
              href={
                typeof property.mapLink === "string" &&
                /^https?:\/\//i.test(property.mapLink)
                  ? property.mapLink
                  : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      property.location
                    )}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C65D21] px-5 py-3 font-semibold text-white transition hover:bg-[#A94B18]"
            >
              <MapPin size={18} />
              Get Directions
            </a>

            <iframe
              title={`Map showing ${property.location}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                property.location
              )}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-6 h-[320px] w-full rounded-2xl border-0 sm:h-[420px]"
            />
          </section>
        )}
      </div>
    </main>
  );
}
