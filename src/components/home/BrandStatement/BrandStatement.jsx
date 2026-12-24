import RevealText from "@/components/animations/RevealText";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import "./BrandStatement.scss";

const STATEMENT = [
  { text: "Think success.", break: true },
  { text: "Think growth.", break: true },
  { text: "Think NUVOSID.", highlight: true },
];

export default function BrandStatement() {
  return (
    <section className="brand-statement section" aria-labelledby="brand-statement-title">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-8">
            {/* One-shot reveal (not scrubbed): a scroll-scrubbed heading stays hidden while the
                section sits low in the viewport or when scrolling back up, leaving this column blank. */}
            <RevealText
              id="brand-statement-title"
              segments={STATEMENT}
              stagger={0.1}
              className="display-lg brand-statement__title"
            />
          </div>
          <div className="col-lg-4">
            <FadeIn className="brand-statement__aside" delay={0.2}>
              <p className="lead-c">
                NUVOSID Technology helps businesses grow online. We build the websites and software they run on, and
                we manage the social media marketing that brings customers to them — so one team understands both your
                technology and your brand.
              </p>
              <p className="brand-statement__signature">
                <span className="brand-statement__icon">
                  <Icon name="sparkles" />
                </span>
                <span className="mono">Software Development · Digital Marketing</span>
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
