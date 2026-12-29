import Image from "next/image";
import { projects } from "@/data/projects";
import { cx, newTab } from "@/lib/utils";
import { images } from "@/data/images";
import PageHero from "@/components/common/PageHero/PageHero";
import Button from "@/components/ui/Button";
import ShowcaseRows from "@/components/pages/ShowcaseRows/ShowcaseRows";
import CTASection from "@/components/home/CTASection/CTASection";

export const metadata = {
  title: "Our Work",
  description:
    "Live websites and platforms built by NUVOSID Technology — Nuvosid Academy of Design, the Nuvosid construction company website and more.",
  alternates: { canonical: "/our-work" },
};

/** Screenshot of a live project inside a simple browser frame. */
function ProjectShot({ project }) {
  return (
    <div className="showcase__shot">
      <div className="showcase__shot-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p className="mono">{project.url.replace(/^https?:\/\//, "")}</p>
      </div>
      <div className="showcase__shot-img">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          placeholder="blur"
          sizes="(max-width: 991px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}

const items = projects.map((p) => ({
  id: p.id,
  tone: p.tone,
  visual: <ProjectShot project={p} />,
  tags: (
    <>
      <span className={cx("tag", p.tone === "lime" && "tag--lime")}>
        {p.index} · {p.category}
      </span>
      <span className="tag tag--muted">{p.type}</span>
    </>
  ),
  title: p.title,
  description: p.description,
  highlights: p.highlights,
  specs: p.specs,
  chips: p.stack,
  action: (
    <Button href={p.url} size="sm" variant={p.tone === "lime" ? "lime" : "primary"} magnetic={false} {...newTab}>
      Visit Website
    </Button>
  ),
}));

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        image={images.analyticsLaptop}
        title="Our Work"
        eyebrow="Live Projects"
        segments={[{ text: "Work we have" }, { text: "built.", highlight: true }]}
        lead="Websites and platforms designed, developed and launched by our team — live and in use today."
      />
      <section className="section">
        <div className="container">
          <ShowcaseRows items={items} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
