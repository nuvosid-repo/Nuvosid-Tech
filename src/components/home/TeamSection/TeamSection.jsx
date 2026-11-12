import Image from "next/image";
import { team } from "@/data/team";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./TeamSection.scss";

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** "Meet the team" grid — used on Home and About. */
export default function TeamSection({ alt = false, showCta = false }) {
  return (
    <section className={cx("team section", alt && "section--alt")} aria-labelledby="team-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading
              id="team-title"
              eyebrow="Our Team"
              size="md"
              segments={[{ text: "The people" }, { text: "behind the work.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              Strategists, designers and engineers who take ownership of every project — from the first call to
              long after launch.
            </FadeIn>
          </div>
        </div>

        <FadeIn as="ul" className="team__grid" stagger={0.08}>
          {team.map((m) => (
            <li key={m.id} className={cx("team__card surface surface--hover", `is-${m.tone}`)}>
              <div className="team__photo">
                {m.photo ? (
                  <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(max-width: 767px) 100vw, 25vw" className="team__img" />
                ) : (
                  <span className="team__monogram" aria-hidden="true">
                    {initials(m.name)}
                  </span>
                )}
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    className="team__social"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                  >
                    <Icon name="linkedin" />
                  </a>
                )}
              </div>
              <div className="team__body">
                <h3 className="team__name">{m.name}</h3>
                <p className="team__role mono">{m.role}</p>
                <p className="team__bio">{m.bio}</p>
              </div>
            </li>
          ))}
        </FadeIn>

        {showCta && (
          <FadeIn className="team__cta">
            <p className="lead-c">Want to build with us?</p>
            <Button href="/careers" variant="ghost" icon="arrow-right">
              Join the Team
            </Button>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
