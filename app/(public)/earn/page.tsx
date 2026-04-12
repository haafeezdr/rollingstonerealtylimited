"use client";

import { Phone, Mail } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function EarnWithUs() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_bhi43ig",
        "template_2xps5k9",
        formRef.current,
        "sTBkU_47hMAoqEVBA"
      );

      setSuccess(true);
      formRef.current.reset();

      setTimeout(() => {
        setSuccess(false);
      }, 3000);

    } catch (err) {
      alert("Something went wrong");
    }

    setLoading(false);
  };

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

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-5 shadow flex items-center gap-4">
              <div className="bg-[#D18508] text-white p-3 rounded-full">
                <Phone size={18} />
              </div>
              <div>
                <p className="font-semibold">Contact Us</p>
                <p className="text-gray-600">+234-806 772 3726</p>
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
          {!success ? (
            <>
              <h2 className="text-xl font-semibold mb-6">
                Become a Referral Partner
              </h2>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    name="full_name"
                    placeholder="Full Name"
                    className="border p-3 rounded-lg"
                    required
                  />
                  <input
                    name="email"
                    placeholder="Email"
                    className="border p-3 rounded-lg"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    name="whatsapp"
                    placeholder="Whatsapp Number"
                    className="border p-3 rounded-lg"
                    required
                  />
                  <select
                    name="gender"
                    className="border p-3 rounded-lg"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    name="state"
                    placeholder="State"
                    className="border p-3 rounded-lg"
                    required
                  />
                  <select
                    name="country"
                    className="border p-3 rounded-lg"
                    required
                  >
                    <option value="">Select Country</option>
                    <option>Nigeria</option>
                  </select>
                </div>

                <textarea
                  name="address"
                  placeholder="House Address"
                  className="border p-3 rounded-lg w-full"
                  required
                />

                <button
                  disabled={loading}
                  className="w-full bg-[#D18508] text-white py-3 rounded-lg font-semibold"
                >
                  {loading ? "Submitting..." : "Submit Request →"}
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-xl font-semibold">
                Request Submitted
              </h3>
              <p className="text-gray-500 mt-2">
                We will contact you shortly.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}