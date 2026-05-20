import BookInspection from "@/components/forms/BookInspection";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white">

      {/* HERO */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold">
            Rolling Stone Realty Limited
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
              Our mission is to deliver the dream of home ownership across Africa through providing genuine and affordable housing opportunities to individuals.
              We are committted to making a positive and lasting impact.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600">
              We have a defining culture of doing much more than just selling Real Estate. Our Vision is to change the lives of our clients, customers and agents by building long lasting wealth through Real Estate and also giving back to the community in a big way.
            </p>
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">3+</h3>
            <p className="text-gray-600 mt-2">Years Experience</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">352+</h3>
            <p className="text-gray-600 mt-2">Plots Delivered</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#D18508]">2</h3>
            <p className="text-gray-600 mt-2">Estates Under Development</p>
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

      {/* OFFICE INFO */}
     <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 md:gap-12 items-center">

          {/* INFO */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">
              Visit Our Office
            </h2>

            <p className="text-gray-600 mb-6 text-sm md:text-base">
              We are always available to guide you through your real estate journey.
            </p>

            <div className="space-y-4 text-gray-700 text-sm md:text-base">

              <p>
                📍 <strong>Address:</strong><br />
                Garki II, Abuja, Nigeria
              </p>

              <p>
                🕒 <strong>Office Hours:</strong><br />
                Mon – Fri: 9AM – 5PM<br />
                Saturday: 10AM – 3PM<br />
                Sunday: 1PM – 5PM
              </p>

              <a
                href="https://maps.app.goo.gl/sVfjxKpbYJXnQSCB8"
                target="_blank"
                className="inline-block mt-4 text-[#D18508] font-semibold"
              >
                Get Directions →
              </a>

            </div>
          </div>

          {/* MAP */}
          <div className="w-full h-[300px] sm:h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3940.36406889933!2d7.493083475018907!3d9.030514691030868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOcKwMDEnNDkuOSJOIDfCsDI5JzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v1776015495656!5m2!1sen!2sng"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#05082E] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Own Your Dream Property?
          </h2>

          <p className="text-white/70 m-4">
            Book a site inspection today and take the first step
            toward owning your future.
          </p>

          <BookInspection />

        </div>
      </section>

    </main>
  );
}