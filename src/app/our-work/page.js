import { projects } from "@/data/projects";
import { cx } from "@/lib/utils";
import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ShowcaseRows from "@/components/pages/ShowcaseRows/ShowcaseRows";
import { ProjectVisual } from "@/components/ui/Mockups";
import TestimonialsSection from "@/components/home/TestimonialsSection/TestimonialsSection";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Our Work",
  description: "Selected case studies and concept projects by NUVOSID Technology across data, fintech and healthtech.",
  alternates: { canonical: "/our-work" },
};

const items = projects.map((p) => ({
  id: p.id,
  tone: p.tone,
  visual: <ProjectVisual variant={p.visual} />,
  tags: (
    <>
      <span className={cx("tag", p.tone === "lime" && "tag--lime")}>
        Case {p.index} · {p.category}
      </span>
      <span className="tag tag--muted">{p.type}</span>
    </>
  ),
  title: p.title,
  description: p.description,
  highlights: p.highlights,
  chips: p.stack,
  action: (
    <Button href="/contact" size="sm" variant={p.tone === "lime" ? "lime" : "primary"} magnetic={false}>
      Build Something Similar
    </Button>
  ),
}));

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        image={images.analyticsLaptop}
        title="Our Work"
        eyebrow="Selected Case Studies"
        segments={[{ text: "Selected work." }, { text: "Real impact.", highlight: true }]}
        lead="A look at the kind of platforms we design and engineer — from real-time data hubs to secure payment consoles."
      />
      <section className="section">
        <div className="container">
          <ShowcaseRows items={items} />
        </div>
      </section>
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
