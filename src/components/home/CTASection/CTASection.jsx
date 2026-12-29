import Image from "next/image";
import { site } from "@/data/site";
import { images } from "@/data/images";
import RevealText from "@/components/animations/RevealText";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import { composeMail, newTab } from "@/lib/utils";
import "./CTASection.scss";

/** Closing call-to-action: photo-backed panel with clear next steps. */
export default function CTASection() {
  return (
    <section id="contact" className="cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__panel">
          <Image
            src={images.clientMeeting.src}
            alt=""
            fill
            placeholder="blur"
            sizes="(max-width: 1320px) 100vw, 1320px"
            className="cta__img"
          />
          <div className="cta__content">
            <p className="eyebrow eyebrow--pill">Let&apos;s work together</p>
            <RevealText
              id="cta-title"
              className="display-lg cta__title"
              segments={[{ text: "Have a project in mind?" }, { text: "Let's talk.", highlight: true }]}
            />
            <FadeIn as="p" className="lead-c cta__lead" delay={0.1}>
              Tell us about your website, software or marketing needs. Our team will review your requirements and get
              back to you with next steps.
            </FadeIn>
            <FadeIn className="cta__actions" delay={0.2}>
              <Button href="/contact" icon="arrow-right">
                Start a project
              </Button>
              <Button href={composeMail(site.contact.email)} {...newTab} variant="ghost" icon="mail">
                {site.contact.email}
              </Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
