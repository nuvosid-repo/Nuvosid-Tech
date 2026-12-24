import { LEGAL_UPDATED, termsSections } from "@/data/legal";
import PageHero from "@/components/common/PageHero/PageHero";
import LegalContent from "@/components/pages/LegalContent/LegalContent";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the NUVOSID Technology website and our services.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" eyebrow="Legal" />
      <LegalContent updated={LEGAL_UPDATED} sections={termsSections} title="Terms & Conditions" />
    </>
  );
}
