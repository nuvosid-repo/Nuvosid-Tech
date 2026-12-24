import { brandingService, marketingPackage } from "@/data/services";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./MarketingPackage.scss";

/** Monthly Social Media & Digital Marketing package: price, 10 deliverables and conditions. */
export function MarketingPackage({ alt = false }) {
  const p = marketingPackage;
  return (
    <section id={p.id} className={cx("package section", alt && "section--alt")} aria-labelledby="package-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading
              id="package-title"
              eyebrow="Monthly Package"
              size="md"
              segments={[{ text: "Everything your social" }, { text: "media needs, monthly.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              One clear monthly package that covers content, account management, advertising and reporting — handled
              by one team.
            </FadeIn>
          </div>
        </div>

        <div className="row g-4 g-xl-5 package__body">
          <div className="col-lg-4">
            <FadeIn className="package__price surface">
              <p className="package__name">{p.title}</p>
              <p className="package__amount">
                {p.price}
                <span>{p.period}</span>
              </p>
              <p className="package__amount-note">{p.priceNote}</p>
              <Button href="/contact?service=social-media-marketing" icon="arrow-right" magnetic={false}>
                Enquire about this package
              </Button>
            </FadeIn>
          </div>
          <div className="col-lg-8">
            <FadeIn as="ol" className="package__grid" stagger={0.05} aria-label="What's included every month">
              {p.deliverables.map((d, i) => (
                <li key={d.title} className="package__item surface">
                  <span className="package__icon">
                    <Icon name={d.icon} />
                  </span>
                  <span className="package__item-body">
                    <span className="mono package__num">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="package__item-title">{d.title}</h3>
                    <p className="package__item-text">{d.text}</p>
                  </span>
                </li>
              ))}
            </FadeIn>
          </div>
        </div>

        <FadeIn className="package__terms surface">
          <p className="package__terms-title">
            <Icon name="shield" />
            Good to know
          </p>
          <ul>
            {p.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}

/** Complete Branding: one-time branding fee, then the monthly marketing package. */
export function BrandingSection({ alt = true }) {
  const b = brandingService;
  return (
    <section id={b.id} className={cx("branding section", alt && "section--alt")} aria-labelledby="branding-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading
              id="branding-title"
              eyebrow="Complete Branding"
              size="md"
              segments={[{ text: "Build your brand," }, { text: "then grow it.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              {b.summary}
            </FadeIn>
          </div>
        </div>

        <FadeIn className="branding__steps" stagger={0.1}>
          {b.steps.map((s, i) => (
            <article key={s.title} className={cx("branding__step surface", i === 1 && "is-recurring")}>
              <p className="mono branding__label">{s.label}</p>
              <h3 className="branding__title">{s.title}</h3>
              <p className="branding__price">{s.price}</p>
              <p className="branding__period">{s.period}</p>
            </article>
          ))}
        </FadeIn>

        <FadeIn className="branding__notes">
          <p>
            <Icon name="check" />
            {b.feeNote}
          </p>
          <p>
            <Icon name="check" />
            {b.scopeNote}
          </p>
          <div>
            <Button href="/contact?service=complete-branding" icon="arrow-right" magnetic={false}>
              Discuss your branding
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
