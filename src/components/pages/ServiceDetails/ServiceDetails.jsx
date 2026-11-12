import Image from "next/image";
import { services } from "@/data/services";
import { serviceImages } from "@/data/images";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import SmartLink from "@/components/ui/SmartLink";
import Icon from "@/components/ui/Icon";
import "./ServiceDetails.scss";

/** Full list of services — each card is linkable via /services#<id>. */
export default function ServiceDetails() {
  return (
    <section className="service-details section" aria-labelledby="service-details-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading
              id="service-details-title"
              eyebrow="Capabilities"
              size="md"
              segments={[{ text: "Everything you need" }, { text: "to ship.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              Engage us for a single discipline or a complete product team — strategy, design, engineering and
              operations under one roof.
            </FadeIn>
          </div>
        </div>

        <div className="service-details__grid">
          {services.map((s, i) => (
            <FadeIn as="article" key={s.id} id={s.id} className="service-details__card surface surface--hover">
              <figure className="service-details__media">
                <Image
                  src={serviceImages[s.id].src}
                  alt={serviceImages[s.id].alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="service-details__img"
                />
              </figure>
              <header className="service-details__head">
                <span className="mono service-details__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="service-details__icon">
                  <Icon name={s.icon} />
                </span>
              </header>
              <h3 className="service-details__title">{s.title}</h3>
              <p className="service-details__summary">{s.summary}</p>

              <ul className="service-details__list">
                {s.deliverables.map((d) => (
                  <li key={d}>
                    <Icon name="check" />
                    {d}
                  </li>
                ))}
              </ul>

              <ul className="service-details__stack" aria-label="Core stack">
                {s.stack.map((t) => (
                  <li className="chip" key={t}>
                    {t}
                  </li>
                ))}
              </ul>

              <footer className="service-details__foot">
                <div>
                  <p className="mono service-details__label">{s.metric.label}</p>
                  <p className="service-details__metric">{s.metric.value}</p>
                </div>
                <SmartLink href={`/contact?service=${s.id}`} className="link-arrow">
                  Discuss this <Icon name="arrow-right" />
                </SmartLink>
              </footer>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
