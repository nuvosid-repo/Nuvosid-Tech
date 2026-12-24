import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./PricingNote.scss";

/** Compact "how pricing works" panel shown under a service list. */
export default function PricingNote({ title = "How pricing works", text, ctaHref = "/contact", ctaLabel = "Request a Quote" }) {
  return (
    <section className="pricing-note" aria-labelledby="pricing-note-title">
      <div className="container">
        <FadeIn className="pricing-note__box surface">
          <span className="pricing-note__icon">
            <Icon name="layers" />
          </span>
          <div className="pricing-note__body">
            <h2 id="pricing-note-title" className="pricing-note__title">
              {title}
            </h2>
            <p>{text}</p>
          </div>
          <Button href={ctaHref} icon="arrow-right" magnetic={false}>
            {ctaLabel}
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
