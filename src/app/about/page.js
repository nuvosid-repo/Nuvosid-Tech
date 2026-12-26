import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import BrandStatement from "@/components/home/BrandStatement/BrandStatement";
import AboutSection from "@/components/home/AboutSection/AboutSection";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import TeamSection from "@/components/home/TeamSection/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection/TestimonialsSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "About Us",
  description:
    "Meet NUVOSID Technology — a technology partner combining product thinking, design craft and modern engineering to build digital products that scale.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        image={images.teamPresentation}
        eyebrow="Who We Are"
        segments={[{ text: "Built on craft." }, { text: "Driven by impact.", highlight: true }]}
        lead="We are a team of strategists, designers and engineers helping founders and growing businesses turn ambitious ideas into reliable digital products."
      >
        <Button href="/services">Our Services</Button>
        <Button href="/contact" variant="ghost">
          Let&apos;s Talk
        </Button>
      </PageHero>
      <BrandStatement />
      <AboutSection />
      <WhyChooseUs />
      <TeamSection showCta />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
