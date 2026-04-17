"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#D18508] mt-16 md:mt-20 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg md:text-xl">
              Rolling Stone Realty Limited
            </h3>
            <p className="text-white/90 mt-3 text-sm leading-relaxed">
              Building Your Vision, Creating Reality.
            </p>

            {/* Socials */}
            <div className="flex gap-4 mt-5">
              <a
                href="https://facebook.com/rollingstonerealtyltd"
                target="_blank"
                className="hover:scale-110 transition"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="https://instagram.com/rollingstonerealtyltd_official"
                target="_blank"
                className="hover:scale-110 transition"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://tiktok.com/rollingstonerealtyltd"
                target="_blank"
                className="hover:scale-110 transition text-white font-bold"
              >
                <FaTiktok size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base md:text-lg">
              Quick Links
            </h4>
            <ul className="space-y-2 mt-3 text-white/90 text-sm">
              <li>
                <Link href="/#properties" className="hover:underline">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/#team" className="hover:underline">
                  Agents
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base md:text-lg">
              Contact
            </h4>

            <div className="mt-3 space-y-3 text-sm text-white/90">

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>No 17, Zaria Street Garki 2 Abuja, Nigeria</span>
              </div>

              <a
                href="tel:+2348067723726"
                className="flex items-center gap-2 hover:underline"
              >
                <Phone size={16} />
                <span>+234 806 772 3726</span>
              </a>

              <a
                href="mailto:rollingstonerealtyltdmedia@gmail.com"
                className="flex items-center gap-2 hover:underline"
              >
                <Mail size={16} />
                <span>customercare.rollingstonerealty@gmail.com</span>
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/30 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-white/90">
          <p>© 2026 Rolling Stone Realty</p>

          <div className="flex gap-4">
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}