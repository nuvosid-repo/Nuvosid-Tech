import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import VerticalsSection from "@/components/home/VerticalsSection/VerticalsSection";
import ServicesSection from "@/components/home/ServicesSection/ServicesSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Services",
  description:
    "Software development and social media & digital marketing services in Udaipur — business websites, e-commerce, custom web applications, branding and monthly marketing packages.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={images.codeDark}
        title="Services"
        eyebrow="Our Services"
        segments={[{ text: "Build it." }, { text: "Then grow it.", highlight: true }]}
        lead="Two business verticals: Software Development for websites and applications, and Social Media & Digital Marketing to bring customers to them."
      >
        <Button href="/services/software-development">Software Development</Button>
        <Button href="/services/social-media-marketing" variant="ghost">
          Digital Marketing
        </Button>
      </PageHero>
      <VerticalsSection
        alt
        eyebrow="Our Verticals"
        segments={[{ text: "Choose what" }, { text: "you need.", highlight: true }]}
      />
      <ServicesSection />
      <CTASection />
    </>
  );
}
