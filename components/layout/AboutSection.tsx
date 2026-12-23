
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import WhyChooseUs from "./WhyChooseUs";

const CountUp = dynamic(() => import("react-countup"), {
  ssr: false,
});

export default function AboutSection() {
  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden bg-white py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#A94B18]">
              <span className="h-2 w-2 rounded-full bg-[#C65D21]" />
              ABOUT ROLLING STONE REALTY
            </span>

            <h2 className="mt-6 max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-[3.5rem]">
              Building More Than
              <span className="block text-[#C65D21]">
                Properties.
              </span>
              Building Trust.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-600">
              Rolling Stone Realty Ltd is a premier real estate company
              dedicated to delivering exceptional property solutions across
              Nigeria. We stand out through our commitment to transparency,
              professionalism, and customer satisfaction.
            </p>

            <div className="mt-9 grid max-w-md grid-cols-2 gap-6 border-y border-gray-100 py-7">
              <div>
                <h3 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                  <CountUp end={3} duration={3} />+
                </h3>
                <p className="mt-2 text-sm font-medium text-gray-500">
                  Years of Impact
                </p>
              </div>

              <div className="border-l border-gray-100 pl-6">
                <h3 className="text-4xl font-bold tracking-tight text-[#C65D21] sm:text-5xl">
                  <CountUp end={352} duration={4} separator="," />+
                </h3>
                <p className="mt-2 text-sm font-medium text-gray-500">
                  Plots Delivered
                </p>
              </div>
            </div>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center justify-center rounded-lg bg-[#C65D21] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-900/10 transition duration-300 hover:-translate-y-1 hover:bg-[#A94B18] focus:outline-none focus:ring-2 focus:ring-[#C65D21] focus:ring-offset-2"
            >
              More About Us
              <span className="ml-3 text-lg" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-tr-[3rem] border-r-2 border-t-2 border-[#C65D21]/40 sm:-right-7 sm:-top-7" />

            <div className="relative overflow-hidden rounded-2xl bg-gray-100 shadow-2xl shadow-gray-900/10">
              <Image
                src="/images/house.png"
                alt="Property representing Rolling Stone Realty"
                width={900}
                height={1000}
                priority
                className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[540px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/30 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-7 left-4 rounded-xl border border-gray-100 bg-white p-5 shadow-xl sm:-left-7 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Our community
              </p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                4,000+ Clients
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Trust built through service
              </p>
            </div>

            <div className="absolute -bottom-4 right-5 h-16 w-16 rounded-full bg-[#C65D21]/10 blur-xl sm:right-0" />
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
