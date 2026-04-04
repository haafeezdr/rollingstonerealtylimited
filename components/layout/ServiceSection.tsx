"use client";

import { Building2, BarChart3, Globe } from "lucide-react";


import React from 'react'

const ServiceSection = () => {
  return (
    <section id="services" className="bg-[#D18508] py-28 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-16">
          <span className="text-sm border border-white/30 px-4 py-1 rounded-full">
            WHAT WE DO
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-6">
            Our Services.
          </h2>

          <p className="text-white/70 mt-4 max-w-2xl">
            We deliver end-to-end solutions across real estate, investment, and
            technology — enabling investors and homeowners build lasting value.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* CARD */}
          <ServiceCard
            image="/images/marketing.png"
            icon={<Building2 size={22} />}
            title="Real Estate Marketing"
            description="Premium land acquisition, estate development, and property management across Africa's fastest growing corridors."
          />

          <ServiceCard
            image="/images/construction.png"
            icon={<BarChart3 size={22} />}
            title="Construction"
            description="Strategic portfolio advisory, high-yield land banking opportunities and structured investment plans."
          />

          <ServiceCard
            image="/images/infrastructure.png"
            icon={<Globe size={22} />}
            title="Infrastructure"
            description="Smart estate infrastructure, proptech solutions, and digital platforms that power modern living."
          />

          <ServiceCard
            image="/images/consultation.png"
            icon={<Globe size={22} />}
            title="Real Estate Consultation"
            description="Smart estate infrastructure, proptech solutions, and digital platforms that power modern living."
          />

          <ServiceCard
            image="/images/management.png"
            icon={<Globe size={22} />}
            title="Estate Management"
            description="Smart estate infrastructure, proptech solutions, and digital platforms that power modern living."
          />
 
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  image,
  icon,
  title,
  description,
}: {
  image: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
      
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          className="h-64 w-full object-cover group-hover:scale-110 transition duration-700"
        />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#D18508] to-transparent opacity-70" />

        {/* ICON */}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md p-3 rounded-lg">
          {icon}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-xl text-black font-semibold">{title}</h3>

        <p className="text-black/70 mt-3 leading-relaxed">
          {description}
        </p>

        {/* LINK */}
        <div className="mt-4 text-[#D18508] font-medium opacity-0 group-hover:opacity-100 transition">
          Learn More →
        </div>
      </div>
    </div>
  )
}

export default ServiceSection
