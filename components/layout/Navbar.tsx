
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Properties", href: "/#properties" },
  { label: "Our Team", href: "/#team" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[88px] lg:px-12 xl:px-20">

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="relative z-50 flex shrink-0 items-center"
          aria-label="Rolling Stone Realty homepage"
        >
          <Image
            src="/images/logo.PNG"
            alt="Rolling Stone Realty Ltd"
            width={200}
            height={80}
            priority
            className="h-auto w-[135px] object-contain sm:w-[155px] lg:w-[175px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-2 text-sm font-semibold text-gray-600 transition hover:text-[#C65D21]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-[#C65D21] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/earn"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#C65D21] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#C65D21]/15 transition hover:-translate-y-0.5 hover:bg-[#A94B18] hover:shadow-lg"
          >
            Earn With Us
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-800 transition hover:border-[#C65D21] hover:text-[#C65D21] lg:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`absolute left-0 right-0 top-full border-t border-gray-100 bg-white shadow-xl transition-all duration-300 lg:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] flex-col px-5 py-5 sm:px-8">
          {links.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-gray-100 py-4 text-sm font-semibold text-gray-700 transition hover:text-[#C65D21]"
            >
              {link.label}
              <ChevronDown
                size={16}
                className="-rotate-90 text-gray-400"
              />
            </Link>
          ))}

          <Link
            href="/earn"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#C65D21] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
          >
            Earn With Us
            <ArrowUpRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
