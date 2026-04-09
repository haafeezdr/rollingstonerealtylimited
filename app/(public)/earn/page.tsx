"use client";

import { Phone, Mail } from "lucide-react";

export default function EarnWithUs() {
  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl font-bold text-[#D18508]">
            Refer To Earn
            <br />
            A Commission!
          </h1>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Join our referral program and earn a commission on sales with
            these simple steps: Register, share our flyers with your close
            network, and earn up to 5% commission when they buy.
          </p>

          {/* CONTACT CARDS */}
          <div className="mt-8 grid sm:grid-cols-2 gap-4">

            <div className="bg-white rounded-xl p-5 shadow flex items-center gap-4">
              <div className="bg-[#D18508] text-white p-3 rounded-full">
                <Phone size={18} />
              </div>

              <div>
                <p className="font-semibold">Contact Us</p>
                <p className="text-gray-600">
                  +234-807-491-8900
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-5 shadow flex items-center gap-4">
              <div className="bg-[#D18508] text-white p-3 rounded-full">
                <Mail size={18} />
              </div>

              <div>
                <p className="font-semibold">Send Message</p>
                <p className="text-gray-600">
                  rollingstonerealtyltd@gmail.com
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white p-8 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-6">
            Become a Referral Partner
          </h2>

          <form className="space-y-4">

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="Full Name"
                className="border p-3 rounded-lg"
              />
              <input
                placeholder="Email"
                className="border p-3 rounded-lg"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="Whatsapp Number"
                className="border p-3 rounded-lg"
              />
              <select className="border p-3 rounded-lg">
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <select className="border p-3 rounded-lg">
                <option>Select Location</option>
                <option>Abuja</option>
                <option>Lagos</option>
              </select>

              <input
                placeholder="Enter 11-digit NIN"
                className="border p-3 rounded-lg"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="file"
                className="border p-3 rounded-lg"
              />
              <input
                type="file"
                className="border p-3 rounded-lg"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="State"
                className="border p-3 rounded-lg"
              />
              <select className="border p-3 rounded-lg">
                <option>Select Country</option>
                <option>Nigeria</option>
              </select>
            </div>

            <textarea
              placeholder="Address"
              className="border p-3 rounded-lg w-full"
            />

            <button className="w-full bg-[#D18508] text-white py-3 rounded-lg font-semibold">
              Submit Request →
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}