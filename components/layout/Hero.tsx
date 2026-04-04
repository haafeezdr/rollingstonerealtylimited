"use client";

import React from 'react'

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
  
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover"
  >
    <source src="/videos/hero.mp4" type="video/mp4" />
  </video>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content */}
  <div className="relative z-10 h-full flex items-center justify-center">
    <div className="text-center text-white px-4 max-w-3xl">
      
      <h1 className="text-5xl md:text-6xl font-bold">
        Find Your Dream Property in Nigeria
      </h1>

      <p className="mt-4 text-lg">
        Invest, buy and build your dream home with ease.
      </p>

      <button className="mt-6 bg-[#D18508] text-white px-6 py-3 rounded-xl font-semibold">
        Book Inspection
      </button>

    </div>
  </div>

</section>
  )
}

export default Hero


