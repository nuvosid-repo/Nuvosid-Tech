import { softwareServices } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import SmartLink from "@/components/ui/SmartLink";
import Icon from "@/components/ui/Icon";
import "./ServiceDetails.scss";

// Which contact-form "Service Required" option each card pre-selects.
const CONTACT_OPTION = {
  "business-website-development": "website-development",
  "ecommerce-development": "ecommerce-development",
  "website-redesign": "website-redesign",
  "website-modernization": "website-redesign",
};

/** Software development services — each card is linkable via #<id>. */
export default function ServiceDetails({ items = softwareServices }) {
  return (
    <section className="service-details section" aria-labelledby="service-details-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading
              id="service-details-title"
              eyebrow="Software Development Services"
              size="md"
              segments={[{ text: "What we build" }, { text: "for your business.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              From a business website to a complete management system — each service is planned around your goals and
              what it needs to achieve for your business.
            </FadeIn>
          </div>
        </div>

        <div className="service-details__grid">
          {items.map((s, i) => (
            <FadeIn as="article" key={s.id} id={s.id} className="service-details__card surface surface--hover">
              <header className="service-details__head">
                <span className="service-details__icon">
                  <Icon name={s.icon} />
                </span>
                <span className="mono service-details__num">{String(i + 1).padStart(2, "0")}</span>
              </header>
              <h3 className="service-details__title">{s.title}</h3>
              <p className="service-details__summary">{s.summary}</p>
              <p className="service-details__value">
                <span className="mono service-details__label">Business value</span>
                {s.value}
              </p>

              <footer className="service-details__foot">
                <span className="mono service-details__label">Custom quote</span>
                <SmartLink href={`/contact?service=${CONTACT_OPTION[s.id] || "custom-software-development"}`} className="link-arrow">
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
