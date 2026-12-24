import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import ContactSection from "@/components/pages/ContactSection/ContactSection";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact NUVOSID Technology in Udaipur about website development, custom software or social media marketing. Share your requirements and our team will get in touch.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={images.officeHall}
        title="Contact"
        eyebrow="Contact Us"
        segments={[{ text: "Tell Us What" }, { text: "You Need.", highlight: true }]}
        lead="Contact us about a website, software development or social media marketing. Share a few details about your requirements and our team will get in touch."
      />
      <ContactSection />
    </>
  );
}
