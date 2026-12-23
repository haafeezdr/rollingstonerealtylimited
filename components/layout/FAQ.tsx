
"use client";

import { useState } from "react";
import { ChevronDown, MessageCircle, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What legal documents do I receive after full payment?",
    answer:
      "You will receive a Receipt of payment, Allocation letter and Power of Attorney (POA) confirming ownership of your plot.",
  },
  {
    question: "Are there hidden charges or developmental fees?",
    answer:
      "No hidden charges. All costs are communicated upfront before purchase.",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Yes, flexible installment plans are available, 30% initial deposit and the remaining balance spread within a period of 3 to 6 months depending on the property.",
  },
  {
    question: "When can I start building on my plot?",
    answer:
      "You can begin building once allocation is confirmed and development guidelines are met.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F7F5] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        {/* Heading */}
        <div className="mb-12 text-center md:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-4 py-2 text-sm font-semibold text-[#A94B18]">
            <HelpCircle size={16} />
            Got Questions?
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#222222] sm:text-4xl md:text-5xl">
            Frequently Asked
            <span className="text-[#C65D21]"> Questions</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666] sm:text-base">
            Everything you need to know about buying, owning and investing
            in property with Rolling Stone Realty.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-[#EBC5AD] shadow-md"
                    : "border-gray-200 shadow-sm hover:border-[#EBC5AD]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                        isOpen
                          ? "bg-[#C65D21] text-white"
                          : "bg-[#FFF1E8] text-[#C65D21]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-semibold leading-6 sm:text-base ${
                        isOpen ? "text-[#C65D21]" : "text-[#333333]"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[#C65D21] text-white"
                        : "bg-gray-100 text-[#666666]"
                    }`}
                  >
                    <ChevronDown size={19} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-5 pb-6 pl-[4.75rem] sm:px-7 sm:pb-7 sm:pl-[5.5rem]"
                  >
                    <div className="border-l-2 border-[#EBC5AD] pl-4">
                      <p className="text-sm leading-7 text-[#666666] sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact prompt */}
        <div className="mt-12 rounded-3xl bg-[#252525] px-6 py-8 text-center sm:px-10 md:mt-16 md:py-10">
          <h3 className="text-xl font-bold text-white sm:text-2xl">
            Still Have Questions?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-300">
            Our team is ready to help you make informed property decisions.
            Reach out to us for more information.
          </p>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C65D21] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A94B18]"
          >
            <MessageCircle size={18} />
            Contact Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
