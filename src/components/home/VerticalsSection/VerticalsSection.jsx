import { verticals } from "@/data/services";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./VerticalsSection.scss";

/** The two business verticals side by side — used on Home and /services. */
export default function VerticalsSection({
  eyebrow = "What We Do",
  segments = [{ text: "Two ways we help" }, { text: "your business grow.", highlight: true }],
  lead = "Whether you need a new website, a custom application or a steady social media presence, one team handles it end to end.",
  alt = false,
}) {
  return (
    <section className={cx("verticals section", alt && "section--alt")} aria-labelledby="verticals-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading id="verticals-title" eyebrow={eyebrow} size="md" segments={segments} />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              {lead}
            </FadeIn>
          </div>
        </div>

        <FadeIn className="verticals__grid" stagger={0.1}>
          {verticals.map((v) => (
            <article key={v.id} className={cx("verticals__card surface surface--hover", `is-${v.tone}`)}>
              <header className="verticals__head">
                <span className="verticals__icon">
                  <Icon name={v.icon} />
                </span>
                <span className={cx("tag", v.tone === "lime" && "tag--lime")}>{v.tag}</span>
              </header>
              <h3 className="verticals__title display-sm">{v.title}</h3>
              <p className="verticals__summary">{v.summary}</p>
              <ul className="verticals__list">
                {v.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="check" />
                    {h}
                  </li>
                ))}
              </ul>
              <footer className="verticals__foot">
                <div>
                  <p className="verticals__price">{v.price}</p>
                  <p className="verticals__price-note mono">{v.priceNote}</p>
                </div>
                <Button href={v.href} size="sm" variant={v.tone === "lime" ? "lime" : "primary"} magnetic={false}>
                  {v.cta}
                </Button>
              </footer>
            </article>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
