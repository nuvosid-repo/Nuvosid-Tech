import Image from "next/image";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import SmartLink from "@/components/ui/SmartLink";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import FadeIn from "@/components/animations/FadeIn";
import "./ServicePage.scss";

/**
 * Body of a single service page (/services/<id>): overview, what's included,
 * technologies, benefits, related live work, FAQs and links to other services.
 * `service` comes from data/services.js, `detail` from data/serviceDetails.js.
 */
export default function ServicePage({ service, detail }) {
  const work = projects.filter((p) => detail.work?.includes(p.id));
  const others = services.filter((s) => s.id !== service.id);

  return (
    <>
      {/* ---------- Overview ---------- */}
      <section className="section svc-overview" aria-labelledby="svc-overview-title">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <SectionHeading
                id="svc-overview-title"
                eyebrow="Overview"
                size="md"
                segments={[{ text: "What we" }, { text: "do for you.", highlight: true }]}
              />
            </div>
            <div className="col-lg-7">
              <FadeIn className="svc-overview__copy">
                {detail.overview.map((p) => (
                  <p className="lead-c" key={p.slice(0, 24)}>
                    {p}
                  </p>
                ))}
                <div className="svc-overview__ideal">
                  <p className="mono svc-label">Ideal for</p>
                  <ul className="svc-chips">
                    {detail.idealFor.map((i) => (
                      <li className="chip" key={i}>
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What's included ---------- */}
      <section className="section section--alt" aria-labelledby="svc-features-title">
        <div className="container">
          <SectionHeading
            id="svc-features-title"
            eyebrow="What's Included"
            segments={[{ text: "Everything you" }, { text: "need.", highlight: true }]}
          />
          <ul className="svc-features">
            {detail.features.map((f, i) => (
              <FadeIn as="li" key={f.title} delay={(i % 3) * 0.06} className="svc-features__item surface surface--hover">
                <span className="svc-features__icon">
                  <Icon name={f.icon} />
                </span>
                <h3 className="svc-features__title">{f.title}</h3>
                <p className="svc-features__text">{f.text}</p>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Technologies ---------- */}
      <section className="section" aria-labelledby="svc-tech-title">
        <div className="container">
          <div className="row g-4 align-items-end">
            <div className="col-lg-7">
              <SectionHeading
                id="svc-tech-title"
                eyebrow="Technologies"
                segments={[{ text: "Tools &" }, { text: "technologies we use.", highlight: true }]}
              />
            </div>
            <div className="col-lg-5">
              <p className="lead-c">
                We choose the right tools for each project based on your requirements, budget and future plans.
              </p>
            </div>
          </div>
          <div className="svc-tech">
            {detail.technologies.map((g, gi) => (
              <FadeIn key={g.group} delay={gi * 0.06} className="svc-tech__group surface">
                <p className="mono svc-label">{g.group}</p>
                <ul className="svc-tech__list">
                  {g.items.map((t) => (
                    <li key={t.name} className="svc-tech__item" style={t.color ? { "--brand": t.color } : undefined}>
                      <span className="svc-tech__logo">
                        <Icon name={t.icon} />
                      </span>
                      <span className="svc-tech__name">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Benefits + related work ---------- */}
      <section className="section section--alt" aria-labelledby="svc-benefits-title">
        <div className="container">
          <div className="row g-5">
            <div className={work.length ? "col-lg-5" : "col-lg-12"}>
              <SectionHeading
                id="svc-benefits-title"
                eyebrow="Why It Matters"
                size="md"
                segments={[{ text: "How it helps" }, { text: "your business.", highlight: true }]}
              />
              <ul className={cx("svc-benefits", !work.length && "svc-benefits--wide")}>
                {detail.benefits.map((b) => (
                  <FadeIn as="li" key={b}>
                    <Icon name="check" />
                    {b}
                  </FadeIn>
                ))}
              </ul>
            </div>

            {work.length > 0 && (
              <div className="col-lg-7">
                <p className="mono svc-label">Related live work</p>
                <div className="svc-work">
                  {work.map((p) => (
                    <FadeIn key={p.id}>
                      <SmartLink href={`/our-work#${p.id}`} className="svc-work__card surface surface--hover">
                        <span className="svc-work__img">
                          <Image src={p.image.src} alt={p.image.alt} fill placeholder="blur" sizes="(max-width: 991px) 100vw, 30vw" />
                        </span>
                        <span className="svc-work__body">
                          <span className="svc-work__cat mono">{p.category}</span>
                          <span className="svc-work__title">{p.title}</span>
                          <span className="svc-work__more">
                            View project
                            <Icon name="arrow-right" />
                          </span>
                        </span>
                      </SmartLink>
                    </FadeIn>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section className="section" aria-labelledby="svc-faq-title">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <SectionHeading
                id="svc-faq-title"
                eyebrow="FAQs"
                size="md"
                segments={[{ text: "Common" }, { text: "questions.", highlight: true }]}
              />
              <div className="mt-4">
                <Button href={`/contact?service=${service.id}`} size="sm" icon="arrow-right">
                  Ask us anything
                </Button>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="svc-faq">
                {detail.faqs.map((f, i) => (
                  <details key={f.q} className="svc-faq__item" open={i === 0}>
                    <summary>
                      <span>{f.q}</span>
                      <Icon name="arrow-down" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Other services ---------- */}
      <section className="section section--alt" aria-labelledby="svc-more-title">
        <div className="container">
          <SectionHeading
            id="svc-more-title"
            eyebrow="More Services"
            size="md"
            segments={[{ text: "Explore other" }, { text: "services.", highlight: true }]}
          />
          <ul className="svc-more">
            {others.map((s) => (
              <li key={s.id}>
                <SmartLink href={`/services/${s.id}`} className="svc-more__link surface surface--hover">
                  <span className="svc-more__icon">
                    <Icon name={s.icon} />
                  </span>
                  <span className="svc-more__title">{s.title}</span>
                  <Icon name="arrow-up-right" className="svc-more__arrow" />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
