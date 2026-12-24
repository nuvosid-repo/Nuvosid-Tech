import { images } from "@/data/images";
import { softwarePricingNote } from "@/data/services";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ServiceDetails from "@/components/pages/ServiceDetails/ServiceDetails";
import PricingNote from "@/components/pages/PricingNote/PricingNote";
import TechnologySection from "@/components/home/TechnologySection/TechnologySection";
import ProcessSection from "@/components/home/ProcessSection/ProcessSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Software Development Company in Udaipur",
  description:
    "Website development, e-commerce, React.js and Next.js development, custom web applications, admin dashboards, student portals and business management systems by NUVOSID Technology, Udaipur.",
  alternates: { canonical: "/services/software-development" },
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <PageHero
        parent={{ label: "Services", href: "/services" }}
        image={images.teamCollab}
        title="Software Development"
        eyebrow="Vertical A · Software Development"
        segments={[{ text: "Custom software" }, { text: "for your business.", highlight: true }]}
        lead="Business websites, e-commerce stores and custom web applications built with React.js and Next.js — planned around your requirements and supported after launch."
      >
        <Button href="/contact?service=custom-software-development">Request a Quote</Button>
        <Button href="/our-work" variant="ghost">
          Our Work
        </Button>
      </PageHero>
      <ServiceDetails />
      <PricingNote text={softwarePricingNote} ctaHref="/contact?service=custom-software-development" />
      <TechnologySection />
      <ProcessSection />
      <CTASection />
    </>
  );
}
