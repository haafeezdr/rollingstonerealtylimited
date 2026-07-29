"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function BookInspection() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formRef.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_kvl4dq7",
        "template_kgt1ddq",
        formRef.current,
        "HwTpA4tRzeuc_hEnF"
      );

      setSuccess(true);
      formRef.current.reset();

      setTimeout(() => {
        setSuccess(false);
        setOpen(false);
      }, 2500);

    } catch {
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="border-3 border-[#D18508] text-white px-6 py-3 rounded-xl font-semibold"
      >
        Book Inspection
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#D18508] text-white rounded-2xl shadow-2xl max-h-[70vh] overflow-y-auto"
          >
            {!success ? (
              <>
                <div className="flex justify-between items-center border-b border-white/80 pt-20 px-6">
                  <h2 className="text-xl font-semibold">
                    Book Site Inspection
                  </h2> 

                  <button
                    onClick={() => setOpen(false)}
                    className="text-white/60"
                  >
                    ✕
                  </button>
                </div>

                <form
                  ref={formRef}
                  onSubmit={sendEmail}
                  className="p-6 space-y-5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      name="first_name"
                      placeholder="First Name"
                      className="bg-[#D18508] border border-white/80 p-4 rounded-xl"
                    />
                    <input
                      name="last_name"
                      placeholder="Last Name"
                      className="bg-[#D18508] border border-white/80 p-4 rounded-xl"
                    />
                  </div>

                  <input
                    name="email"
                    placeholder="Email"
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl"
                  />

                  <input
                    name="phone"
                    placeholder="+234 (0) 000-000-0000"
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl"
                  />

                  <select
                    name="estate"
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl"
                  >
                    <option>Select an estate...</option>
                    <option>Nobles Villa Asokoro</option>
                    <option>Ivy Estate Kurudu</option>
                    <option>GreenHills Estate Lugbe</option>
                    <option>Cheta City Katampe Extension</option>
                    <option>Paragon Hills 2 Katampe Extension</option>
                    <option>Elite City Pyakasa </option>
                    <option>Pine View Estate Guzape 2</option>
                    <option>Bricks City Estate Kuje</option>
                  </select>

                  <textarea
                    name="message"
                    placeholder="Tell us about your investment goals..."
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl h-32"
                  />

                  <input
                    name="marketer"
                    placeholder="Marketers Name"
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl"
                  />

                  <input
                    name="marketer_phone"
                    placeholder="Marketers Phone Number"
                    className="w-full bg-[#D18508] border border-white/80 p-4 rounded-xl"
                  />

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="flex-1 border border-white/80 py-3 rounded-xl"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-white text-black py-3 rounded-xl font-semibold"
                    >
                      {loading ? "Sending..." : "Submit Request →"}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="p-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-2xl font-semibold">
                  Request Submitted
                </h3>
                <p className="text-white/60 mt-2">
                  Our team will contact you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}