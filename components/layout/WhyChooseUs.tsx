
import {
  ShieldCheck,
  Handshake,
  ClipboardCheck,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Verified Listings",
    description:
      "We prioritise transparency by ensuring properties are verified before they are presented to prospective buyers.",
  },
  {
    number: "02",
    icon: Handshake,
    title: "Trusted Agents",
    description:
      "Work with experienced real estate professionals who are committed to guiding you through your property journey.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "A Simpler Process",
    description:
      "From discovering a property to taking the next step, we aim to make your real estate experience straightforward.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F8F8F7] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C65D21]">
            The Rolling Stone Difference
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            We believe that every property decision deserves clarity,
            confidence, and professional support.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.number}
                className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#C65D21]/30 hover:shadow-xl hover:shadow-gray-900/5 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FFF1E8] text-[#C65D21] transition duration-300 group-hover:bg-[#C65D21] group-hover:text-white">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-gray-300">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {benefit.description}
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-[#C65D21] transition-all duration-300 group-hover:w-20" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
