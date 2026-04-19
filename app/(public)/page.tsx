export const revalidate = 15;


import Hero from "@/components/layout/Hero";
import AboutSection from "@/components/layout/AboutSection";
import ServiceSection from "@/components/layout/ServiceSection";
import LandSection from "@/components/property/LandSection";
import TeamSection from "@/components/team/TeamSection";
import Testimonials from "@/components/layout/Testimonials";
import FAQ from "@/components/layout/FAQ";
import BlogSection from "@/components/blog/BlogSection";

const Page = () => {
  return (
      <div className="flex flex-col">
        <Hero />
        <AboutSection />
        <ServiceSection />
        <LandSection />
        <BlogSection />
        <TeamSection />
        <Testimonials />
        <FAQ />
      </div>
  );
};

export default Page;

