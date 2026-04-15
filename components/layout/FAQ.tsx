"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What legal documents do I receive after full payment?",
    answer:
      "You will receive a  Receipt of payment, Allocation letter and Power of Attorney (POA) confirming ownership of your plot.",
  },
  {
    question: "Are there hidden charges or developmental fees?",
    answer:
      "No hidden charges. All costs are communicated upfront before purchase.",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Yes, flexible installment plans are available, 30% initial deposit and the remaining balance spread within a period of 6 to 12 months depending on the property.",
  },
  {
    question: "When can I start building on my plot?",
    answer:
      "You can begin building once allocation is confirmed and development guidelines are met.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 mt-3">
            Everything you need to know about being a part of the Rolling Stone family.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-medium">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}