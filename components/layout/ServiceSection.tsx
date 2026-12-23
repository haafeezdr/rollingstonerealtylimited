
"use client";

import {
  Building2,
  HardHat,
  Landmark,
  MessagesSquare,
  House,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

const services = [
  {
    image: "/images/marketing.png",
    icon: Building2,
    title: "Real Estate Marketing",
    description:
      "Discover property opportunities through professional marketing that connects buyers, sellers, and investors.",
  },
  {
    image: "/images/construction.png",
    icon: HardHat,
    title: "Construction",
    description:
      "Explore construction solutions focused on quality, thoughtful planning, and lasting value.",
  },
  {
    image: "/images/infrastructure.png",
    icon: Landmark,
    title: "Infrastructure",
    description:
      "Support modern estate development through infrastructure planning and essential property facilities.",
  },
  {
    image: "/images/consultation.png",
    icon: MessagesSquare,
    title: "Real Estate Consultation",
    description:
      "Get professional guidance to help you make informed property and real estate investment decisions.",
  },
  {
    image: "/images/management.png",
    icon: House,
    title: "Estate Management",
    description:
      "Property management support designed to help maintain properties and protect their long-term value.",
  },
];

function ServiceCard({
  image,
  icon,
  title,
  description,
}: {
  image: string;
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-900/10">
      <div className="relative h-60 overflow-hidden bg-gray-100 sm:h-64">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/65 via-gray-950/10 to-transparent" />

        <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/30 bg-white/90 text-[#C65D21] shadow-lg backdrop-blur-sm">
          {icon}
        </div>

        <div className="absolute bottom-5 left-5">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
            Our Expertise
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-[#C65D21]">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#C65D21]">
          <span>Explore our services</span>
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </article>
  );
}

export default function ServiceSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#FFF1E8] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#FFF1E8] px-4 py-2 text-xs font-bold tracking-[0.18em] text-[#A94B18]">
              WHAT WE DO
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Our Services<span className="text-[#C65D21]">.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
              We provide real estate services designed to support property
              buyers, homeowners, and investors at different stages of their
              property journey.
            </p>
          </div>

          <div className="hidden h-1 w-24 rounded-full bg-[#C65D21] md:block" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <ServiceCard
                key={service.title}
                image={service.image}
                icon={<Icon size={23} strokeWidth={1.8} />}
                title={service.title}
                description={service.description}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
