"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { aboutStats } from "@/data/stats";
import { images, serviceImages } from "@/data/images";
import { cx, formatNumber } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./AboutSection.scss";

// One photo per stat, in aboutStats order (Reliability, Capabilities, Performance, Delivery).
const STAT_PHOTOS = [serviceImages["cloud-solutions"], images.teamLaptops, images.analyticsLaptop, images.teamWorkshop];

// Bento layout: each stat gets its own card shape + visual.
const VARIANTS = ["feature", "tall", "ring", "steps"];
const RING_R = 44;
const RING_C = 2 * Math.PI * RING_R;

const display = (s, v) => `${s.prefix || ""}${formatNumber(v, s.decimals || 0)}${s.suffix || ""}`;

export default function AboutSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(".about__grid", { autoAlpha: 1 });
        gsap.from(".about__card", {
          y: 50,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          clearProps: "transform",
          scrollTrigger: { trigger: ".about__grid", start: "top 82%", once: true },
        });
        gsap.fromTo(
          ".about__img",
          { scale: 1.15 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: ".about__grid", start: "top bottom", end: "bottom top", scrub: true } }
        );

        root.current.querySelectorAll(".about__card").forEach((card, i) => {
          const s = aboutStats[i]; // cards appear in data order
          const trigger = { trigger: card, start: "top 85%", once: true };
          const valueEl = card.querySelector(".about__value-num");
          const obj = { v: 0 };
          gsap.to(obj, {
            v: s.value,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: trigger,
            onUpdate: () => (valueEl.textContent = display(s, obj.v)),
          });

          const meter = card.querySelector(".about__meter span");
          if (meter) gsap.fromTo(meter, { scaleX: 0 }, { scaleX: s.meter, duration: 1.8, ease: "expo.out", scrollTrigger: trigger });

          const ring = card.querySelector(".about__ring-value");
          if (ring)
            gsap.fromTo(
              ring,
              { strokeDashoffset: RING_C },
              { strokeDashoffset: RING_C * (1 - s.meter), duration: 2, ease: "expo.out", scrollTrigger: trigger }
            );

          const steps = card.querySelectorAll(".about__step");
          if (steps.length)
            gsap.fromTo(
              steps,
              { scaleX: 0, autoAlpha: 0.2 },
              { scaleX: 1, autoAlpha: 1, duration: 0.6, stagger: 0.12, ease: "power2.out", scrollTrigger: trigger }
            );
        });

      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="about section section--alt" aria-labelledby="about-title">
      <div className="container">
        <div className="row g-5 align-items-lg-center">
          {/* Sticky storytelling column */}
          <div className="col-lg-5">
            <div className="about__sticky">
              <SectionHeading
                id="about-title"
                eyebrow="Who We Are"
                size="md"
                segments={[{ text: "Engineering at", break: true }, { text: "the speed of", break: true }, { text: "imagination.", highlight: true }]}
              />
              <div className="about__copy">
                <p className="lead-c">
                  NUVOSID TECH is a technology partner for founders, startups and growing enterprises. We combine
                  product thinking, design craft and modern engineering to build digital products that perform
                  beautifully at scale.
                </p>
                <p className="lead-c">
                  From the first workshop to post-launch optimisation, our team works as an extension of yours —
                  transparent, accountable and obsessed with quality.
                </p>
                <Button href="/services" variant="ghost" size="sm" icon="arrow-right" className="mt-2">
                  Explore Services
                </Button>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            {/* Bento grid: photo cards with frosted-glass stat panels */}
            <div className="about__grid" data-reveal="">
              {aboutStats.map((s, i) => {
                const variant = VARIANTS[i];
                return (
                  <article key={s.title} className={cx("about__card", `about__card--${variant}`, `is-${s.tone}`)}>
                    <Image
                      src={STAT_PHOTOS[i].src}
                      alt=""
                      fill
                      placeholder="blur"
                      sizes={
                        variant === "feature" || variant === "steps"
                          ? "(max-width: 767px) 100vw, (max-width: 991px) 66vw, 38vw"
                          : "(max-width: 767px) 50vw, (max-width: 991px) 33vw, 19vw"
                      }
                      className="about__img"
                    />

                    <header className="about__card-top">
                      <span className="about__chip mono">
                        <Icon name={s.icon} />
                        {s.eyebrow}
                      </span>
                    </header>

                    <div className="about__panel">
                      {variant === "ring" ? (
                        <div className="about__ring">
                          <svg viewBox="0 0 100 100" aria-hidden="true">
                            <circle className="about__ring-track" cx="50" cy="50" r={RING_R} />
                            <circle
                              className="about__ring-value"
                              cx="50"
                              cy="50"
                              r={RING_R}
                              strokeDasharray={RING_C}
                              strokeDashoffset={RING_C * (1 - s.meter)}
                            />
                          </svg>
                          <p className="about__value">
                            <span className="about__value-num">{display(s, s.value)}</span>
                            {s.affix && <span className="about__value-affix">{s.affix}</span>}
                          </p>
                        </div>
                      ) : (
                        <p className="about__value">
                          <span className="about__value-num">{display(s, s.value)}</span>
                          {s.affix && <span className="about__value-affix">{s.affix}</span>}
                        </p>
                      )}

                      <div className="about__copy-block">
                        <h3 className="about__stat-title">{s.title}</h3>
                        <p className="about__stat-text">{s.text}</p>
                      </div>

                      {variant === "steps" ? (
                        <ol className="about__steps" aria-label={`${s.value} delivery phases`}>
                          {Array.from({ length: s.value }, (_, k) => (
                            <li key={k} className="about__step">
                              <span className="mono">{String(k + 1).padStart(2, "0")}</span>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        variant !== "ring" && (
                          <div className={cx("meter about__meter", s.tone === "lime" && "meter--lime")}>
                            <span style={{ transform: `scaleX(${s.meter})` }} />
                          </div>
                        )
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
