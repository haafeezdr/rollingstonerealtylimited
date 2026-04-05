"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="border-b sticky top-0 bg-white z-50">
      <div className="container mx-auto px-24 h-24 flex items-center justify-between">
          <Link href="/" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
              <Image src="/images/logo.png" alt="Rolling Stone Realty" width={200} height={80} className="w-auto h-auto"/>
          </Link>

          <nav className="hidden md:flex gap-10">

            <Link href="/#about" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
              About
            </Link>

            <Link href="/#services" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
              Services
            </Link>


            <Link href="/#properties" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
              Properties
            </Link>

            <Link href="/#team" data-scroll-behavior="smooth" className="text-xl hover:text-[#D18508]">
              Team
            </Link>

          </nav>

        <button className="bg-[#D18508] text-white px-6 py-2 rounded-lg hover:bg-[#D18508]/90">
          Earn With Us
        </button>
      </div>
    </header>
  );
}