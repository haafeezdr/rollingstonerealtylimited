
import BookInspection from "@/components/forms/BookInspection";

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "352+", label: "Plots Delivered" },
  { value: "2", label: "Estates Under Development" },
  { value: "4,000+", label: "Happy Clients" },
];

const reasons = [
  {
    number: "01",
    title: "Trusted Documentation",
    description:
      "We prioritize transparency and proper property documentation, helping our clients make informed real estate decisions.",
  },
  {
    number: "02",
    title: "Strategic Locations",
    description:
      "We offer carefully selected properties in developing areas with promising potential for growth and appreciation.",
  },
  {
    number: "03",
    title: "Flexible Payment",
    description:
      "Our convenient installment options help make property ownership more accessible to investors and homeowners.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-[#252525]">
      {/* HERO */}
      <section className="relative isolate bg-[#252525] px-5 py-24 text-white md:py-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(198,93,33,0.28),transparent_35%)]" />

        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#E99A6D]">
            About Rolling Stone Realty
          </p>

          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Building Your Vision,
            <span className="block text-[#E99A6D]">
              Creating Reality.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Delivering trusted real estate investment opportunities
            across Nigeria with transparency, professionalism and a
            commitment to helping people build lasting wealth.
          </p>

          <a
            href="#our-story"
            className="mt-9 inline-flex items-center rounded-full bg-[#C65D21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
          >
            Discover Our Story
            <span className="ml-3" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="our-story" className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-16">
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 h-2/3 w-2/3 rounded-3xl bg-[#FFF1E8]" />

            <img
              src="/images/house.png"
              alt="Property representing Rolling Stone Realty"
              className="relative z-10 h-[320px] w-full rounded-2xl object-cover shadow-xl md:h-[490px]"
            />

            <div className="absolute -bottom-4 right-5 z-20 rounded-xl bg-[#C65D21] px-6 py-4 text-white shadow-lg md:right-8">
              <p className="text-sm font-medium text-white/80">
                Our commitment
              </p>
              <p className="text-lg font-bold">
                Trust. Growth. Ownership.
              </p>
            </div>
          </div>

          <div className="pt-5 md:pt-0">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Who We Are
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
              Real Estate Opportunities Built Around Your Future
            </h2>

            <div className="mt-7 space-y-5 text-base leading-8 text-[#666666]">
              <p>
                Rolling Stone Realty Ltd was founded with the mission of
                making land ownership accessible, secure and profitable.
                We provide carefully selected properties in high-growth
                areas.
              </p>

              <p>
                Our commitment to transparency and professionalism has
                earned us the trust of investors, homeowners and
                businesses across Nigeria.
              </p>
            </div>

            <div className="mt-9 h-1 w-20 rounded-full bg-[#C65D21]" />
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#F8F8F7] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Our Purpose
            </p>
            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              What Drives Us
            </h2>
            <p className="mt-5 leading-7 text-[#666666]">
              Our mission and vision guide how we serve our clients and
              contribute to the real estate industry.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-11">
              <span className="text-sm font-bold uppercase tracking-widest text-[#C65D21]">
                01 / Our Mission
              </span>

              <h3 className="mt-5 font-serif text-2xl font-bold md:text-3xl">
                Making Property Ownership Accessible
              </h3>

              <p className="mt-5 leading-8 text-[#666666]">
                Our mission is to deliver the dream of home ownership
                across Africa by providing genuine and affordable
                housing opportunities to individuals. We are committed
                to making a positive and lasting impact.
              </p>
            </div>

            <div className="rounded-2xl border border-black/5 bg-[#252525] p-8 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-11">
              <span className="text-sm font-bold uppercase tracking-widest text-[#E99A6D]">
                02 / Our Vision
              </span>

              <h3 className="mt-5 font-serif text-2xl font-bold md:text-3xl">
                Creating Lasting Wealth Through Real Estate
              </h3>

              <p className="mt-5 leading-8 text-white/70">
                We have a defining culture of doing much more than just
                selling real estate. Our vision is to change the lives
                of our clients, customers and agents by building
                long-lasting wealth through real estate and giving
                back to the community in a big way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPANY STATS */}
      <section className="bg-white px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Our Track Record
            </p>
            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              Progress That Speaks
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-7">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#EEEEEE] bg-white px-4 py-8 text-center shadow-sm md:px-6 md:py-10"
              >
                <p className="text-3xl font-bold tracking-tight text-[#C65D21] md:text-5xl">
                  {stat.value}
                </p>
                <p className="mx-auto mt-3 max-w-[170px] text-sm leading-6 text-[#666666] md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#FFF8F4] px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              The Rolling Stone Difference
            </p>
            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              Why Choose Us?
            </h2>
            <p className="mt-5 leading-7 text-[#666666]">
              We believe property ownership should be a confident and
              rewarding experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="rounded-2xl border border-[#F0E4DD] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg md:p-9"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF1E8] font-bold text-[#C65D21]">
                  {reason.number}
                </span>

                <h3 className="mt-7 text-xl font-bold">
                  {reason.title}
                </h3>

                <p className="mt-4 leading-7 text-[#666666]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICE */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Come Visit Us
            </p>

            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              Let&apos;s Talk About Your Next Property
            </h2>

            <p className="mt-5 max-w-lg leading-8 text-[#666666]">
              We are always available to guide you through your real
              estate journey. Visit our office and let&apos;s discuss
              your property goals.
            </p>

            <div className="mt-9 space-y-7">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#C65D21]">
                  Office Address
                </p>
                <p className="mt-2 text-[#555555]">
                  No 17 Garki II, Abuja, Nigeria
                </p>
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#C65D21]">
                  Office Hours
                </p>
                <p className="mt-2 leading-7 text-[#555555]">
                  Monday – Friday: 9AM – 5PM
                  <br />
                  Saturday: 10AM – 3PM
                  <br />
                  Sunday: 1PM – 5PM
                </p>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/sVfjxKpbYJXnQSCB8"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C65D21] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
            >
              Get Directions
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="h-[320px] overflow-hidden rounded-2xl border border-black/5 shadow-xl sm:h-[400px] md:h-[480px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3940.36406889933!2d7.493083475018907!3d9.030514691030868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOcKwMDEnNDkuOSJOIDfCsDI5JzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v1776015495656!5m2!1sen!2sng"
              title="Rolling Stone Realty office location in Garki II, Abuja"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-[#252525] px-5 py-20 text-center text-white md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_100%,rgba(198,93,33,0.32),transparent_55%)]" />

        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#E99A6D]">
            Your Next Chapter Starts Here
          </p>

          <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
            Ready to Own Your Dream Property?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
            Book a site inspection today and take the first step
            toward owning your future.
          </p>

          <div className="mt-9">
            <BookInspection />
          </div>
        </div>
      </section>
    </main>
  );
}
