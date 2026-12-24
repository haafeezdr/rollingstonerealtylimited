
"use client";

import { Mail, Phone, CheckCircle2, Users, Share2, Wallet } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const steps = [
  {
    icon: Users,
    number: "01",
    title: "Register",
    description: "Complete the referral partner registration form.",
  },
  {
    icon: Share2,
    number: "02",
    title: "Refer",
    description: "Share our property opportunities with your network.",
  },
  {
    icon: Wallet,
    number: "03",
    title: "Earn",
    description: "Earn up to 5% commission when your referral buys.",
  },
];

export default function EarnWithUs() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current || loading) return;

    setLoading(true);
    setError("");

    try {
      await emailjs.sendForm(
        "sservice_kvl4dq7",
        "template_rkshq7r",
        formRef.current,
        "HwTpA4tRzeuc_hEnF"
      );

      setSuccess(true);
      formRef.current.reset();
    } catch (err) {
      console.error("Referral form submission failed:", err);
      setError(
        "We couldn't submit your request. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-hidden bg-white text-[#252525]">
      {/* HERO */}
      <section className="relative isolate bg-[#252525] px-5 py-20 text-white md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,rgba(198,93,33,0.3),transparent_38%)]" />

        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[#E99A6D]">
            Partner With Rolling Stone Realty
          </p>

          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Share Opportunities.
            <span className="block text-[#E99A6D]">
              Earn Commissions.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Turn your connections into opportunities. Join our referral
            programme, introduce people to quality property opportunities
            and earn up to 5% commission when they buy.
          </p>

          <a
            href="#register"
            className="mt-9 inline-flex rounded-full bg-[#C65D21] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#A94B18]"
          >
            Become a Referral Partner
            <span className="ml-3" aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Earn With Us
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
              Your Network Can Create New Opportunities
            </h2>

            <p className="mt-6 leading-8 text-[#666666]">
              You don't need to be a real estate professional to introduce
              people to property opportunities. If you know someone looking
              to invest in land or own property, you can refer them to
              Rolling Stone Realty.
            </p>

            <p className="mt-4 leading-8 text-[#666666]">
              Register your details and become part of our referral
              network. You can earn up to 5% commission when a referred
              customer completes a qualifying purchase.
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-[#FFF1E8] p-5">
              <CheckCircle2 className="mt-1 shrink-0 text-[#C65D21]" size={22} />
              <p className="text-sm leading-7 text-[#555555]">
                Referral commission is subject to confirmation of the
                referred purchase and the company's applicable referral
                terms.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#F8F8F7] p-7 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Your earning opportunity
            </p>

            <p className="mt-5 font-serif text-6xl font-bold text-[#C65D21] md:text-7xl">
              5%
            </p>

            <h3 className="mt-3 text-xl font-bold">
              Up to 5% Commission
            </h3>

            <p className="mt-4 leading-7 text-[#666666]">
              Earn commission when someone you refer buys a property
              through Rolling Stone Realty.
            </p>

            <div className="mt-8 h-1 w-full rounded-full bg-[#E9DED7]">
              <div className="h-1 w-1/2 rounded-full bg-[#C65D21]" />
            </div>

            <p className="mt-3 text-xs text-[#777777]">
              Maximum advertised referral commission.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#FFF8F4] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Simple Process
            </p>
            <h2 className="font-serif text-3xl font-bold md:text-5xl">
              How It Works
            </h2>
            <p className="mt-5 leading-7 text-[#666666]">
              Getting started as a referral partner is straightforward.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-[#F0E4DD] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E8] text-[#C65D21]">
                      <Icon size={26} />
                    </div>
                    <span className="text-sm font-bold tracking-widest text-[#C65D21]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-[#666666]">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* REGISTRATION FORM */}
      <section id="register" className="scroll-mt-24 px-5 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C65D21]">
              Get Started
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
              Become a Referral Partner
            </h2>

            <p className="mt-6 leading-8 text-[#666666]">
              Complete the registration form with your correct details.
              Our team will get in touch with you about the next steps.
            </p>

            <div className="mt-9 space-y-5">
              <a
                href="tel:+2348067723726"
                className="flex items-center gap-4 rounded-xl border border-[#EEEEEE] p-5 transition hover:border-[#C65D21]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1E8] text-[#C65D21]">
                  <Phone size={20} />
                </span>
                <span>
                  <span className="block text-sm text-[#777777]">
                    Call Us
                  </span>
                  <span className="mt-1 block font-semibold">
                    +234 806 772 3726
                  </span>
                </span>
              </a>

              <a
                href="mailto:customercare.rollingstonerealty@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-[#EEEEEE] p-5 transition hover:border-[#C65D21]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF1E8] text-[#C65D21]">
                  <Mail size={20} />
                </span>
                <span>
                  <span className="block text-sm text-[#777777]">
                    Email Us
                  </span>
                  <span className="mt-1 block break-all font-semibold">
                    customercare.rollingstonerealty@gmail.com
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EEEEEE] bg-white p-6 shadow-xl sm:p-9 md:p-10">
            {!success ? (
              <>
                <div className="mb-8">
                  <h3 className="text-2xl font-bold">
                    Registration Form
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#777777]">
                    Fill in your information below to submit your request.
                  </p>
                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="full_name" className="mb-2 block text-sm font-semibold">
                      Full Name
                    </label>
                    <input
                      id="full_name"
                      name="full_name"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                      required
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className="mb-2 block text-sm font-semibold">
                        WhatsApp Number
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        placeholder="e.g. 080..."
                        autoComplete="tel"
                        className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="gender" className="mb-2 block text-sm font-semibold">
                        Gender
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        defaultValue=""
                        className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                        required
                      >
                        <option value="" disabled>Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="state" className="mb-2 block text-sm font-semibold">
                        State
                      </label>
                      <input
                        id="state"
                        name="state"
                        type="text"
                        placeholder="Enter your state"
                        autoComplete="address-level1"
                        className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="country" className="mb-2 block text-sm font-semibold">
                      Country
                    </label>
                    <select
                      id="country"
                      name="country"
                      defaultValue=""
                      className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                      required
                    >
                      <option value="" disabled>Select Country</option>
                      <option value="Nigeria">Nigeria</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="address" className="mb-2 block text-sm font-semibold">
                      House Address
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows={4}
                      placeholder="Enter your residential address"
                      autoComplete="street-address"
                      className="w-full resize-y rounded-xl border border-[#DDDDDD] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#C65D21] focus:ring-2 focus:ring-[#C65D21]/10"
                      required
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full bg-[#C65D21] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#A94B18] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Submitting Request..." : "Submit Registration →"}
                  </button>

                  <p className="text-center text-xs leading-6 text-[#888888]">
                    Please ensure your contact information is accurate so
                    our team can reach you.
                  </p>
                </form>
              </>
            ) : (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1E8] text-[#C65D21]">
                  <CheckCircle2 size={34} />
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  Registration Submitted!
                </h3>

                <p className="mx-auto mt-3 max-w-md leading-7 text-[#666666]">
                  Thank you for your interest in becoming a referral
                  partner. Our team will contact you shortly.
                </p>

                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-8 rounded-full border border-[#C65D21] px-7 py-3 text-sm font-semibold text-[#C65D21] transition hover:bg-[#FFF1E8]"
                >
                  Submit Another Registration
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
