import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">
            About Rolling Stone Realty
          </h1>
          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            Delivering trusted real estate investment opportunities
            across Nigeria with transparency and professionalism.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">

          <img
            src="/images/house.png"
            className="rounded-2xl shadow-xl"
            alt="About us"
          />

          <div>
            <h2 className="text-3xl font-bold mb-6">
              Our Story
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Rolling Stone Realty Ltd was founded with the mission of
              making land ownership accessible, secure, and profitable.
              We provide carefully selected properties in high-growth areas.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Our commitment to transparency and professionalism has
              earned us the trust of investors, homeowners, and
              businesses across Nigeria.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10">

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600">
              To simplify property ownership by offering transparent,
              secure, and profitable real estate investments.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600">
              To become Nigeria’s most trusted real estate company
              delivering premium developments nationwide.
            </p>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">5+</h3>
            <p className="text-gray-600 mt-2">Years Experience</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">352+</h3>
            <p className="text-gray-600 mt-2">Plots Delivered</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">20+</h3>
            <p className="text-gray-600 mt-2">Estates</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">4000+</h3>
            <p className="text-gray-600 mt-2">Happy Clients</p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4">

          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold mb-2">
                Trusted Documentation
              </h4>
              <p className="text-gray-600">
                All our properties come with verified titles and
                transparent documentation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold mb-2">
                Strategic Locations
              </h4>
              <p className="text-gray-600">
                We offer properties in fast-developing areas with
                high appreciation potential.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h4 className="font-semibold mb-2">
                Flexible Payment
              </h4>
              <p className="text-gray-600">
                Convenient installment plans tailored for investors
                and homeowners.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#05082E] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Own Your Dream Property?
          </h2>

          <p className="text-white/70 mt-4">
            Book a site inspection today and take the first step
            toward owning your future.
          </p>

          <Link href="/">
            <button className="mt-8 bg-[#D18508] px-8 py-3 rounded-xl font-semibold">
              Book Inspection
            </button>
          </Link>

        </div>
      </section>

    </main>
  );
}