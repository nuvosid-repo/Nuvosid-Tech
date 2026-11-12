import { hiringSteps, openings, perks } from "@/data/careers";
import { site } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./CareersContent.scss";

const applyHref = (role) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(`Application — ${role}`)}`;

export default function CareersContent() {
  return (
    <>
      <section className="careers-perks section" aria-labelledby="perks-title">
        <div className="container">
          <SectionHeading
            id="perks-title"
            eyebrow="Life at Nuvosid"
            size="md"
            segments={[{ text: "Why you'll love" }, { text: "working here.", highlight: true }]}
          />
          <FadeIn className="careers-perks__grid" stagger={0.08}>
            {perks.map((p) => (
              <article key={p.title} className="careers-perks__card surface surface--hover">
                <span className="careers-perks__icon">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </FadeIn>
        </div>
      </section>

      <section id="openings" className="careers-roles section section--alt" aria-labelledby="roles-title">
        <div className="container">
          <div className="row g-4 align-items-end">
            <div className="col-lg-7">
              <SectionHeading
                id="roles-title"
                eyebrow="Open Positions"
                size="md"
                segments={[{ text: "Find your" }, { text: "next role.", highlight: true }]}
              />
            </div>
            <div className="col-lg-5">
              <FadeIn as="p" className="lead-c">
                Don&apos;t see the right fit? Send us your profile anyway — we&apos;re always happy to meet talented
                people.
              </FadeIn>
            </div>
          </div>

          <FadeIn as="ul" className="careers-roles__list" stagger={0.06}>
            {openings.map((r) => (
              <li key={r.id} id={r.id} className="careers-roles__item surface">
                <div className="careers-roles__main">
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                </div>
                <ul className="careers-roles__meta mono" aria-label="Role details">
                  <li>{r.team}</li>
                  <li>{r.type}</li>
                  <li>{r.location}</li>
                </ul>
                <Button href={applyHref(r.title)} size="sm" magnetic={false}>
                  Apply Now
                </Button>
              </li>
            ))}
          </FadeIn>
        </div>
      </section>

      <section className="careers-steps section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading
            id="steps-title"
            eyebrow="Hiring Process"
            size="md"
            segments={[{ text: "Simple, quick," }, { text: "transparent.", highlight: true }]}
          />
          <FadeIn as="ol" className="careers-steps__list" stagger={0.08}>
            {hiringSteps.map((s) => (
              <li key={s.index} className="careers-steps__item">
                <span className="careers-steps__num mono">{s.index}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </FadeIn>
          <FadeIn className="careers-steps__cta">
            <Button href={applyHref("General application")} icon="send">
              Send Your CV
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
