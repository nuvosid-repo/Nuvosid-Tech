import { site } from "@/data/site";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Careers",
  description: `Careers at ${site.name}. We are not currently hiring — please check back later for future opportunities.`,
  alternates: { canonical: "/careers" },
};

// NUVOSID Technology is not hiring at the moment. When roles open, add them here
// (the previous openings list and application form are in git history).
export default function CareersPage() {
  return (
    <PageHero
      title="Careers"
      eyebrow="Careers"
      segments={[{ text: "Careers at" }, { text: "NUVOSID Technology", highlight: true }]}
      lead="We are not currently hiring. Please check back later for future career opportunities."
    >
      <Button href="/" variant="ghost" icon="arrow-right">
        Back to Home
      </Button>
    </PageHero>
  );
}
