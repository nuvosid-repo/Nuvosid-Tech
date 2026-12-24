import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import { BrandingSection, MarketingPackage } from "@/components/pages/MarketingPackage/MarketingPackage";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Social Media Marketing in Udaipur",
  description:
    "Social media and digital marketing services in Udaipur: 8 posts and 8 reels a month, Instagram, Facebook and Google Business Profile management, performance marketing and camera shoots — ₹50,000/month.",
  alternates: { canonical: "/services/social-media-marketing" },
};

export default function SocialMediaMarketingPage() {
  return (
    <>
      <PageHero
        parent={{ label: "Services", href: "/services" }}
        image={images.teamDiscussion}
        title="Social Media & Digital Marketing"
        eyebrow="Vertical B · Social Media & Digital Marketing"
        segments={[{ text: "Stay visible." }, { text: "Stay active.", highlight: true }]}
        lead="Content, reels, account management, advertising campaigns and Google Business Profile management — in one monthly package for your business."
      >
        <Button href="/contact?service=social-media-marketing">Enquire Now</Button>
        <Button href="#branding" variant="ghost">
          Complete Branding
        </Button>
      </PageHero>
      <MarketingPackage />
      <BrandingSection />
      <CTASection />
    </>
  );
}
