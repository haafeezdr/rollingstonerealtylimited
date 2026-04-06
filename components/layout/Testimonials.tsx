"use client";

import React from "react";

const testimonials = [
  {
    name: "Amina Bello",
    role: "Investor",
    text: "Investing in Amber Hills was one of the best decisions I've made. The development pace is impressive and the ROI projections are highly promising.",
    initials: "AB",
  },
  {
    name: "Dr. Samuel Adeyemi",
    role: "Business Owner",
    text: "What stood out to me was their customer service. From site inspection to document handover, the team handled everything with professionalism.",
    initials: "SA",
  },
  {
    name: "Femi Ojo",
    role: "Real Estate Investor",
    text: "The strategic location guarantees appreciation. As an investor, the secure FCDA title was the absolute clincher for me.",
    initials: "FO",
  },
  {
    name: "Ngozi Okafor",
    role: "Home Buyer",
    text: "Smooth process from start to finish. I now own land in a fast-growing area.",
    initials: "NO",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#D18508] overflow-hidden">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl md:text-5xl font-bold">
          Trusted by Smart{" "}
          <span className="text-white">Investors and Firsttime buyers.</span>
        </h2>
        <p className="mt-4 text-white max-w-2xl mx-auto">
          Hear from families, investors, and business leaders who
          have secured their future.
        </p>
      </div>

      {/* scrolling container */}
      <div className="relative">
        <div className="flex gap-6 animate-scroll whitespace-nowrap">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
                key={index}
                className="min-w-[320px] md:min-w-[420px] bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between"
        >
              <div className="flex gap-1 text-[#D18508] mb-3">
                {"★★★★★"}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed whitespace-normal">
                "{item.text}"
              </p>

              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center font-semibold text-green-700">
                  {item.initials}
                </div>

                <div>
                  <p className="font-semibold text-sm">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }

                .animate-scroll:hover {
        animation-play-state: paused;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}