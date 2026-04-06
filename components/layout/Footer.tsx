"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#D18508] mt-16 md:mt-20 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          {/* Company */}
          <div>
            <h3 className="font-bold text-lg md:text-xl">
              Rolling Stone Realty
            </h3>
            <p className="text-white/90 mt-3 text-sm leading-relaxed">
              Building Your Vision, Creating Reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base md:text-lg">
              Quick Links
            </h4>
            <ul className="space-y-2 mt-3 text-white/90 text-sm">
              <li>
                <Link href="#properties" className="hover:underline">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="#team" className="hover:underline">
                  Agents
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:underline">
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
                <span>Abuja, Nigeria</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+234 906 089 2552</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>rollingstonerealtyltdmedia@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/30 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-white/90">
          <p>© 2026 Rolling Stone Realty</p>

          <div className="flex gap-4">
            <Link href="#" className="hover:underline">
              Privacy
            </Link>
            <Link href="#" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}