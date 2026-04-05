
import Hero from "@/components/layout/Hero";
import CTASection from "@/components/layout/CTASection";
import AboutSection from "@/components/layout/AboutSection";
import ServiceSection from "@/components/layout/ServiceSection";
import LandSection from "@/components/property/LandSection";
import TeamSection from "@/components/team/TeamSection";

const Page = () => {
  return (
      <div className="flex flex-col gap-16">
        <Hero />
        <AboutSection />
        <ServiceSection />
        <LandSection />
        <TeamSection />
        <CTASection />
      </div>
  );
};

export default Page;

