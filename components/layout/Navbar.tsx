"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <header className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-4 md:px-8 lg:px-24 h-20 md:h-24 flex items-center justify-between">
        
        <Link href="/" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
          <Image 
            src="/images/logo.png" 
            loading="eager" 
            alt="Rolling Stone Realty" 
            width={200} 
            height={80} 
            className="w-36 md:w-44 lg:w-auto h-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 lg:gap-10">
          <Link href="/#about" className="text-lg font-bold lg:text-xl hover:text-[#D18508]">About</Link>
          <Link href="/#services" className="text-lg font-bold lg:text-xl hover:text-[#D18508]">Services</Link>
          <Link href="/#properties" className="text-lg font-bold lg:text-xl hover:text-[#D18508]">Properties</Link>
          <Link href="/#team" className="text-lg font-bold lg:text-xl hover:text-[#D18508]">Team</Link>
        </nav>

        <div className="flex items-center gap-3">
          {/* Hamburger */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            ☰
          </button>

          {/* Desktop button only */}
          <Link href="/earn" className="hidden md:block bg-[#D18508] text-white px-6 py-2 rounded-lg hover:bg-[#D18508]/90">
            Earn With Us
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-6 bg-white border-t">
          <nav className="flex flex-col gap-4">

            <Link href="/#about" className="hover:text-[#D18508]">About</Link>
            <Link href="/#services" className="hover:text-[#D18508]">Services</Link>
            <Link href="/#properties" className="hover:text-[#D18508]">Properties</Link>
            <Link href="/#team" className="hover:text-[#D18508]">Team</Link>

            {/* Mobile CTA button */}
            <button className="mt-2 bg-[#D18508] text-white px-6 py-2 rounded-lg hover:bg-[#D18508]/90 w-full">
              Earn With Us
            </button>

          </nav>
        </div>
      )}
    </header>
  );
}