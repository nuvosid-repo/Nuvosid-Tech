import { experience } from "@/data/experience";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./ExperienceList.scss";

/** Verified development experience — used on Home (with a link) and /our-work. */
export default function ExperienceList({
  eyebrow = "Our Experience",
  segments = [{ text: "Work we have" }, { text: "built.", highlight: true }],
  lead = "A selection of websites and web applications our team has developed.",
  showLink = false,
  alt = false,
  headingAs = "h2",
}) {
  if (!experience.length) return null;
  return (
    <section className={cx("experience section", alt && "section--alt")} aria-labelledby="experience-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading id="experience-title" as={headingAs} eyebrow={eyebrow} size="md" segments={segments} />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              {lead}
            </FadeIn>
          </div>
        </div>

        <FadeIn as="ul" className="experience__grid" stagger={0.06}>
          {experience.map((e) => (
            <li key={e.id} id={e.id} className="experience__card surface surface--hover">
              <span className="experience__icon">
                <Icon name={e.icon} />
              </span>
              <span className="tag">{e.category}</span>
              <h3 className="experience__title">{e.title}</h3>
              <p className="experience__text">{e.description}</p>
              {e.href && (
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="link-arrow experience__link">
                  Visit website <Icon name="arrow-up-right" />
                </a>
              )}
            </li>
          ))}
        </FadeIn>

        {showLink && (
          <FadeIn className="experience__cta">
            <Button href="/our-work" variant="ghost" icon="arrow-right">
              View our work
            </Button>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
