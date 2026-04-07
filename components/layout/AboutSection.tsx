"use client";

import dynamic from "next/dynamic";

const CountUp = dynamic(() => import("react-countup"), {
  ssr: false,
});
import WhyChooseUs from "./WhyChooseUs";
import Link from "next/link";

function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Why You Should
            <br />
            <span className="text-[#D18508]">Choose Us</span>
          </h2>

          <p className="mt-4 md:mt-6 text-gray-600 leading-relaxed text-sm md:text-base">
            Rolling Stone Realty Ltd is a premier real estate company dedicated to
            delivering exceptional property solutions across Nigeria. We stand
            out in the industry for our commitment to transparency,
            professionalism, and customer satisfaction.
          </p>

          {/* STATS */}
          <div className="mt-8 md:mt-12 grid grid-cols-3 gap-4 md:gap-8 text-center md:text-left">
            
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                <CountUp end={5} duration={5} />
              </h3>
              <p className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">
                Years of Impact
              </p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                <CountUp end={352} duration={5} separator="," />
              </h3>
              <p className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">
                Plots Delivered
              </p>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                <CountUp end={20} duration={5} />+
              </h3>
              <p className="text-gray-600 mt-1 text-xs sm:text-sm md:text-base">
                Estates Delivered
              </p>
            </div>

          </div>

          {/* BUTTON */}
          
          <Link href="/about">
              <button className="mt-8 md:mt-10 bg-[#D18508] text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold hover:opacity-90 transition text-sm md:text-base">
                More About Us
              </button>
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <img
            src="/images/house.png"
            alt="City"
            className="w-full h-[320px] sm:h-[400px] md:h-[520px] object-cover rounded-xl shadow-xl"
          />

          {/* Floating card */}
          <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white shadow-lg rounded-lg p-3 md:p-5 hidden sm:block">
            <p className="text-gray-500 text-xs md:text-sm">Trusted by</p>
            <p className="font-bold text-lg md:text-xl">4,000+ Clients</p>
          </div>
        </div>

      </div>

      <WhyChooseUs />
    </section>
  )
}

export default AboutSection