import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { serviceDetails } from "@/data/serviceDetails";
import { serviceImages } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ServicePage from "@/components/pages/ServicePage/ServicePage";
import ProcessSection from "@/components/home/ProcessSection/ProcessSection";
import CTASection from "@/components/home/CTASection/CTASection";

// One static page per service; unknown slugs return 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

const find = (slug) => {
  const service = services.find((s) => s.id === slug);
  return service && serviceDetails[slug] ? { service, detail: serviceDetails[slug] } : null;
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  const { service, detail } = found;
  return {
    title: `${service.title} in Udaipur`,
    description: detail.lead,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${service.title} | NUVOSID Technology`, description: detail.lead, url: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { service, detail } = found;

  return (
    <>
      <PageHero
        image={serviceImages[service.id]}
        title={service.title}
        parent={{ label: "Services", href: "/services" }}
        eyebrow={service.title}
        segments={detail.tagline}
        lead={detail.lead}
      >
        <Button href={`/contact?service=${service.id}`}>Get a Quote</Button>
        <Button href="/services" variant="ghost" icon="arrow-right">
          All Services
        </Button>
      </PageHero>
      <ServicePage service={service} detail={detail} />
      <ProcessSection />
      <CTASection />
    </>
  );
}
