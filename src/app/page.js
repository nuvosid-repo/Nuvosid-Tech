import HeroSection from "@/components/home/HeroSection/HeroSection";
import BrandStatement from "@/components/home/BrandStatement/BrandStatement";
import VerticalsSection from "@/components/home/VerticalsSection/VerticalsSection";
import ServicesSection from "@/components/home/ServicesSection/ServicesSection";
import TechnologySection from "@/components/home/TechnologySection/TechnologySection";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import ExperienceList from "@/components/pages/ExperienceList/ExperienceList";
import TeamSection from "@/components/home/TeamSection/TeamSection";
import ProcessSection from "@/components/home/ProcessSection/ProcessSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  alternates: { canonical: "/" },
};

// Testimonials are hidden until genuine, approved client reviews are available
// (see src/data/testimonials.js). The photo gallery is hidden until real office/team
// photos replace the stock images.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStatement />
      <VerticalsSection alt />
      <ServicesSection />
      <WhyChooseUs />
      <ExperienceList showLink />
      <TechnologySection />
      <ProcessSection />
      <TeamSection alt />
      <CTASection />
    </>
  );
}
