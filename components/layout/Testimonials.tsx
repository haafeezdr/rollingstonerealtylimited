
"use client";

import React from "react";
import { Quote, Star } from "lucide-react";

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
    text: "I never thought I could own land in a city like Abuja, but my marketer told me all about land banking which I keyed into and today through her guidance, I an a land lady",
    initials: "MJ",
  },
  {
    name: "Arc Eniola",
    role: "Home Buyer",
    text: "I saw a drone shot video of Brick City Estate Kuje on Instagram which made me fall in love with the place. I came for an inspection though I ended up subscribing to another estate for family convenience. I may still subscribe to Brick City Kuje because I love the layout. We'll see how it goes",
    initials: "AE",
  },
];

function TestimonialCard({
  item,
}: {
  item: (typeof testimonials)[number];
}) {
  return (
    <article className="flex h-full min-h-[290px] w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[340px] md:w-[390px]">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-1 text-[#C65D21]">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                size={16}
                fill="currentColor"
                strokeWidth={1}
              />
            ))}
          </div>

          <Quote
            size={30}
            className="text-[#FFF1E8]"
            fill="currentColor"
          />
        </div>

        <p className="text-sm leading-7 text-[#666666] sm:text-base">
          “{item.text}”
        </p>
      </div>

      <div className="mt-7 flex items-center gap-3 border-t border-gray-100 pt-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8] text-sm font-bold text-[#C65D21]">
          {item.initials}
        </div>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-[#222222]">
            {item.name}
          </h3>
          <p className="mt-1 text-xs text-[#888888]">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const repeatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="relative overflow-hidden bg-[#F8F7F5] py-20 md:py-28">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-100/60 blur-3xl" />

      <div className="relative mx-auto mb-12 max-w-7xl px-5 text-center md:mb-16 md:px-8">
        <span className="mb-4 inline-block rounded-full bg-[#FFF1E8] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#A94B18]">
          Client Experiences
        </span>

        <h2 className="mx-auto max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#222222] sm:text-4xl md:text-5xl">
          Trusted by Smart Investors
          <span className="text-[#C65D21]">
            {" "}and First-Time Buyers.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666] sm:text-base">
          Hear from families, investors and business leaders who have
          experienced the Rolling Stone Realty difference.
        </p>
      </div>

      {/* Scrolling testimonials */}
      <div className="group relative">
        {/* Side fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F8F7F5] to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F8F7F5] to-transparent sm:w-20" />

        <div className="flex w-max gap-5 animate-scroll group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {repeatedTestimonials.map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              aria-hidden={index >= testimonials.length}
            >
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
      </div>

      <p className="relative mt-10 px-5 text-center text-xs font-medium tracking-wide text-[#888888]">
        Real experiences. Lasting relationships. Trusted property solutions.
      </p>
    </section>
  );
}
