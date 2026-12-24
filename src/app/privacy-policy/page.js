import { LEGAL_UPDATED, privacySections } from "@/data/legal";
import PageHero from "@/components/common/PageHero/PageHero";
import LegalContent from "@/components/pages/LegalContent/LegalContent";

export const metadata = {
  title: "Privacy Policy",
  description: "How NUVOSID Technology collects, uses and protects personal information shared through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" eyebrow="Legal" />
      <LegalContent updated={LEGAL_UPDATED} sections={privacySections} title="Privacy Policy" />
    </>
  );
}
