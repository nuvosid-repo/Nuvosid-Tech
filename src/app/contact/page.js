import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import ContactSection from "@/components/pages/ContactSection/ContactSection";

export const metadata = {
  title: "Contact",
  description: "Tell NUVOSID Technology about your project — websites, e-commerce, web applications, cloud hosting or social media marketing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={images.officeHall}
        title="Contact"
        eyebrow="Let's Start a Conversation"
        segments={[{ text: "Let's build something" }, { text: "extraordinary.", highlight: true }]}
        lead="Have an idea, a product to scale or a platform to modernise? Tell us about it."
      />
      <ContactSection />
    </>
  );
}
