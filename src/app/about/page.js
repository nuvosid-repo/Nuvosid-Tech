import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import BrandStatement from "@/components/home/BrandStatement/BrandStatement";
import AboutSection from "@/components/home/AboutSection/AboutSection";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import TeamSection from "@/components/home/TeamSection/TeamSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "About Us",
  description:
    "NUVOSID Technology is a software development and digital marketing company in Udaipur, Rajasthan, helping businesses with websites, custom software and social media marketing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        image={images.teamPresentation}
        eyebrow="About NUVOSID Technology"
        segments={[{ text: "Think success." }, { text: "Think growth.", highlight: true }]}
        lead="We are a software development and digital marketing company in Udaipur, Rajasthan, helping businesses build their online presence and grow it."
      >
        <Button href="/services">Our Services</Button>
        <Button href="/contact" variant="ghost">
          Contact Us
        </Button>
      </PageHero>
      <AboutSection />
      <BrandStatement />
      <WhyChooseUs />
      <TeamSection />
      <CTASection />
    </>
  );
}
