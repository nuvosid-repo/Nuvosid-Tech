"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { serviceImages } from "@/data/images";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./InnovationSection.scss";

const POINTS = [
  { icon: "brain", title: "Applied AI", text: "Assistants, document workflows and predictive models built into real products." },
  { icon: "zap", title: "Real-time systems", text: "Live dashboards, collaboration and event-driven platforms." },
  { icon: "shield", title: "Secure by design", text: "Access control, audits and compliance considered from day one." },
];

/** R&D section — photo + capability points (replaces the former 3D scene). */
export default function InnovationSection() {
  const root = useRef(null);
  const photo = serviceImages["ai-automation"];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        gsap.fromTo(
          ".innovation__img",
          { yPercent: -6, scale: 1.12 },
          { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="innovation section" aria-labelledby="innovation-title">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <FadeIn className="innovation__media">
              <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(max-width: 991px) 100vw, 50vw" className="innovation__img" />
            </FadeIn>
          </div>
          <div className="col-lg-6">
            <SectionHeading
              id="innovation-title"
              eyebrow="Research & Development"
              size="md"
              segments={[{ text: "Emerging technology," }, { text: "production-ready.", highlight: true }]}
            />
            <FadeIn as="p" className="lead-c mt-4">
              We prototype with AI, real-time data and modern interfaces — and engineer the ideas that prove themselves
              into reliable, maintainable products.
            </FadeIn>
            <FadeIn as="ul" className="innovation__points" stagger={0.08}>
              {POINTS.map((p) => (
                <li key={p.title}>
                  <span className="innovation__icon">
                    <Icon name={p.icon} />
                  </span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </FadeIn>
            <FadeIn className="mt-4">
              <Button href="/contact">Discuss your idea</Button>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
