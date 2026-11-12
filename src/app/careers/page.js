import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import GallerySection from "@/components/home/GallerySection/GallerySection";
import CareersContent from "@/components/pages/CareersContent/CareersContent";

export const metadata = {
  title: "Careers",
  description: "Join NUVOSID TECH — build real products with AI, real-time 3D and cloud-native engineering.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        image={images.teamWorkshop}
        title="Careers"
        eyebrow="Join the Team"
        segments={[{ text: "Build what's next" }, { text: "with us.", highlight: true }]}
        lead="We're looking for curious, craft-driven people who love turning hard problems into products people enjoy using."
      >
        <Button href="/careers#openings">View Open Roles</Button>
      </PageHero>
      <GallerySection
        eyebrow="Life at Nuvosid"
        segments={[{ text: "A place to do" }, { text: "your best work.", highlight: true }]}
        lead="Planning sessions, design reviews, demo days and plenty of focused time to build."
      />
      <CareersContent />
    </>
  );
}
