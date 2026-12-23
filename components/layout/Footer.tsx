
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Properties", href: "/properties" },
  { label: "Our Team", href: "/team" },
  { label: "Earn With Us", href: "/earn-with-us" },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-[#242424] text-white">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#C65D21]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-2xl font-bold">
              Rolling Stone Realty
              <span className="block text-sm font-medium tracking-[0.2em] text-[#C65D21]">
                LIMITED
              </span>
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Building Your Vision, Creating Reality.
              We help you find the right property and make
              confident real estate investment decisions.
            </p>

            <div className="mt-6 flex gap-3">
              <a
                href="https://facebook.com/RollingStoneRealtyLtd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#C65D21] hover:bg-[#C65D21] hover:text-white"
              >
                <FaFacebook size={17} />
              </a>

              <a
                href="https://instagram.com/rollingstonerealtyltd_official"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#C65D21] hover:bg-[#C65D21] hover:text-white"
              >
                <FaInstagram size={17} />
              </a>

              <a
                href="https://tiktok.com/@rollingstonerealtyltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#C65D21] hover:bg-[#C65D21] hover:text-white"
              >
                <FaTiktok size={17} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#C65D21]">
              Explore
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#C65D21]">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-5 text-sm text-white/65">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-[#C65D21]" />
                <span className="leading-6">
                  No 17, Zaria Street, Garki 2,
                  Abuja, Nigeria.
                </span>
              </div>

              <a
                href="tel:+2348067723726"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0 text-[#C65D21]" />
                +234 806 772 3726
              </a>

              <a
                href="mailto:customercare.rollingstonerealty@gmail.com"
                className="flex items-start gap-3 break-all transition hover:text-white"
              >
                <Mail size={18} className="mt-0.5 shrink-0 text-[#C65D21]" />
                customercare.rollingstonerealty@gmail.com
              </a>
            </div>
          </div>

          {/* Call to action */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#C65D21]">
              Let's Get Started
            </h3>

            <p className="mt-6 text-sm leading-7 text-white/60">
              Looking for a property or ready to invest?
              Our team is available to guide you.
            </p>

            <a
              href="https://wa.me/2348067723726"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
            >
              Talk to Our Team
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="my-12 border-t border-white/10" />

        <div className="flex flex-col items-center justify-between gap-5 text-center text-xs text-white/45 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Rolling Stone Realty Ltd.
            All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}