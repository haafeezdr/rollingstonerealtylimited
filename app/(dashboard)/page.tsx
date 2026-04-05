
import Hero from "@/components/layout/Hero";
import SearchSection from "@/components/property/SearchSection";
import FeaturedProperties from "@/components/property/FeaturedProperties";
import WhyChooseUs from "@/components/layout/WhyChooseUs";
import CTASection from "@/components/layout/CTASection";
import AboutSection from "@/components/layout/AboutSection";
import ServiceSection from "@/components/layout/ServiceSection";
import LandSection from "@/components/property/LandSection";

const Page = () => {
  return (
      <div className="flex flex-col gap-16">
        <Hero />
        <AboutSection />
        <ServiceSection />
        <SearchSection />
        <LandSection />
        {/* <FeaturedProperties /> */}
        <WhyChooseUs />
        <CTASection />
      </div>
  );
};

export default Page;

