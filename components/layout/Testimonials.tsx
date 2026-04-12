"use client";

import React from "react";

const testimonials = [
  {
    name: "Amina Bello",
    role: "Investor",
    text: "Investing in Green Hills was one of the best decisions I've made. The development pace is impressive and the ROI projections are highly promising.",
    initials: "AB",
  },
  {
    name: "Engr Okoro",
    role: "Engineer",
    text: "I have enjoyed good discounts from Rolling Stone Realty Ltd as a returning subscriber",
    initials: "EO",
  },
  {
    name: "Ferdinand",
    role: "Backend Developer",
    text: "As a young tech bro the only way I was able to afford my own space was through a payment plan. Paying in installment was a huge help.",
    initials: "FO",
  },
  {
    name: "Mr Gana",
    role: "Driver",
    text: "I am surprised at how quick I was given my land ownership documents. Really appreciate the speed.",
    initials: "MG",
  },
  {
    name: "Mrs Chioma",
    role: "Store Owner",
    text: "I love the fact inspection is free of charge",
    initials: "MC",
  },
  {
    name: "Dr. Samuel Adeyemi",
    role: "Business Owner",
    text: "What stood out to me was their customer service. From site inspection to document handover, the team handled everything with professionalism.",
    initials: "SA",
  },
  {
    name: "Dr. George",
    role: "Medical Doctor",
    text: "I didn't have much time to go for an inspection but I sent my brother in my stead who also took a live video of the site for me. Suffice to say, I was satisfied, made payments and had my documents delivered to my office",
    initials: "DG",
  },
  {
    name: "Femi Ojo",
    role: "Real Estate Investor",
    text: "The strategic location guarantees appreciation. As an investor, the secure FCDA CofO title was the absolute clincher for me.",
    initials: "FO",
  },
  {
    name: "Madam Janet",
    role: "Civil Servant",
    text: "I never thought I could own land in a city like Abuja, but my marketer told me all about land banking which I keyed into and today through her guidance,  I an a land lady",
    initials: "MJ",
  },
  {
    name: "Arc Eniola",
    role: "Home Buyer",
    text: "I saw a drone shot video of Brick City Estate Kuje on Instagram which made me fall in love with the place. I came for an inspection though I ended up subscribing to another estate for family convenience. I may still subscribe to Brick City Kuje because I love the layout. We'll see how it goes",
    initials: "AE",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#D18508] overflow-hidden">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl md:text-5xl font-bold">
          Trusted by Smart{" "}
          <span className="text-white">Investors and First Time Buyers.</span>
        </h2>
        <p className="mt-4 text-white max-w-2xl mx-auto">
          Hear from families, investors, and business leaders who
          have secured their future.
        </p>
      </div>



      {/* scrolling container */}
      <div className="relative">
        <div className="flex gap-4 md:gap-6 animate-scroll">
          {[...testimonials, ...testimonials].map((item, index) => (
            <div
                key={`${item.name}-${index}`}
                className="min-w-[280px] sm:min-w-[320px] md:min-w-[420px] bg-white rounded-2xl p-5 md:p-6 shadow-sm flex flex-col justify-between whitespace-normal"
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
    </section>
  );
}