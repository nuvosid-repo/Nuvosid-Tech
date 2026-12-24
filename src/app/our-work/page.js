import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ExperienceList from "@/components/pages/ExperienceList/ExperienceList";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Our Work",
  description:
    "Websites, admin panels, student portals, e-commerce platforms and custom React.js and Next.js applications developed by NUVOSID Technology.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        image={images.analyticsLaptop}
        title="Our Work"
        eyebrow="Our Experience"
        segments={[{ text: "Work we have" }, { text: "built.", highlight: true }]}
        lead="Business websites, education platforms, e-commerce stores and custom web applications developed by our team."
      >
        <Button href="/contact">Start a Project</Button>
        <Button href="/services/software-development" variant="ghost">
          Software Services
        </Button>
      </PageHero>
      <ExperienceList
        eyebrow="Development Experience"
        segments={[{ text: "Websites & web" }, { text: "applications.", highlight: true }]}
        lead="Detailed case studies will be added here as projects are approved for publication."
      />
      <CTASection />
    </>
  );
}
