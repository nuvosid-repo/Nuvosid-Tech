import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ServiceDetails from "@/components/pages/ServiceDetails/ServiceDetails";
import TechnologySection from "@/components/home/TechnologySection/TechnologySection";
import ProcessSection from "@/components/home/ProcessSection/ProcessSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Services",
  description:
    "Website development, e-commerce, web applications, admin panels and portals, mobile apps, cloud hosting and social media marketing by NUVOSID Technology in Udaipur.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={images.codeDark}
        title="Services"
        eyebrow="What We Do"
        segments={[{ text: "Turning ideas into" }, { text: "digital reality.", highlight: true }]}
        lead="End-to-end capabilities to design, build and scale digital products — from a single landing page to a complete platform."
      >
        <Button href="/contact">Start a Project</Button>
        <Button href="/our-work" variant="ghost">
          See Our Work
        </Button>
      </PageHero>
      <ServiceDetails />
      <TechnologySection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
