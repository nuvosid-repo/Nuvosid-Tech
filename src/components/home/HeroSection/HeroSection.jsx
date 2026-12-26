"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { useApp } from "@/context/AppContext";
import { heroStats } from "@/data/stats";
import { formatNumber } from "@/lib/utils";
import RevealText from "@/components/animations/RevealText";
import Button from "@/components/ui/Button";
import SmartLink from "@/components/ui/SmartLink";
import Icon from "@/components/ui/Icon";
import HeroWave from "./HeroWave";
import HeroShowcase from "./HeroShowcase";
import "./HeroSection.scss";

const HEADLINE = [
  { text: "We build digital products", break: true },
  { text: "that help businesses grow.", highlight: true },
];

const CAPABILITIES = ["Web & mobile apps", "AI & automation", "Cloud & DevOps", "UI/UX design"];

const STACK = [
  { icon: "react", label: "React" },
  { icon: "nextjs", label: "Next.js" },
  { icon: "nodejs", label: "Node.js" },
  { icon: "python", label: "Python" },
  { icon: "aws", label: "AWS" },
];

const formatStat = (s, v) => `${s.prefix || ""}${formatNumber(v, s.decimals || 0)}${s.suffix || ""}`;

/**
 * Centered, cinematic hero: headline + CTAs over a three.js dot-wave field,
 * followed by a wide "code → product" showcase window that starts tilted in 3D and
 * settles flat as you scroll (GSAP ScrollTrigger).
 */
export default function HeroSection() {
  const { loaded } = useApp();
  const root = useRef(null);

  useGSAP(
    () => {
      if (!loaded) return;
      gsap.set(root.current.querySelectorAll("[data-reveal]"), { autoAlpha: 1 });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // ---------- Intro ----------
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero__announce", { y: 16, autoAlpha: 0, duration: 0.8 })
        .from(".hero__title .rt-word-inner", { yPercent: 110, duration: 1.2, stagger: 0.05 }, "<0.1")
        .from(".hero__lead, .hero__ctas > *, .hero__caps li", { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.05 }, "<0.35")
        .from(".hero__stage", { y: 120, autoAlpha: 0, duration: 1.6 }, 0.55)
        .from(".hero__chip", { y: 30, autoAlpha: 0, duration: 1, stagger: 0.15 }, 1.1);

      // Floating glass chips beside the window
      gsap.to(".hero__chip--left", { y: -10, duration: 3.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });
      gsap.to(".hero__chip--right", { y: 10, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2.2 });

      // Stats count up when they scroll into view
      root.current.querySelectorAll(".hero__stat-value[data-count]").forEach((el, i) => {
        const s = heroStats[i];
        const obj = { v: 0 };
        gsap.to(obj, {
          v: s.value,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => (el.textContent = formatStat(s, obj.v)),
          scrollTrigger: { trigger: ".hero__stats", start: "top 90%", toggleActions: "play none none none" },
        });
      });

      const mm = gsap.matchMedia();

      // ---------- Showcase: tilted in 3D, settles flat on scroll ----------
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
        const { desktop } = ctx.conditions;
        const win = root.current.querySelector(".hero__window");
        gsap.fromTo(
          win,
          { rotationX: desktop ? 24 : 12, scale: desktop ? 0.9 : 0.96, transformPerspective: 1600, transformOrigin: "50% 0%" },
          {
            rotationX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: ".hero__stage", start: "top 95%", end: desktop ? "top 18%" : "top 30%", scrub: 0.6 },
          }
        );
        gsap.to(".hero__glow", {
          autoAlpha: 0.35,
          ease: "none",
          scrollTrigger: { trigger: ".hero__stage", start: "top 80%", end: "bottom top", scrub: true },
        });
        // Copy lifts away while the window comes forward
        gsap.to(".hero__content", {
          y: -60,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "45% top", scrub: true },
        });
        gsap.to(".hero__wave", {
          autoAlpha: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "50% top", scrub: true },
        });

        // Pointer adds a slight Y-axis lean (desktop, fine pointer)
        if (!desktop || !window.matchMedia("(hover: hover)").matches) return;
        const ry = gsap.quickTo(win, "rotationY", { duration: 1, ease: "power3.out" });
        const onMove = (e) => ry((e.clientX / window.innerWidth - 0.5) * 6);
        const onLeave = () => ry(0);
        const el = root.current;
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root, dependencies: [loaded] }
  );

  return (
    <section id="top" ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <HeroWave className="hero__wave" />

      <div className="container">
        {/* ---------- Centered message ---------- */}
        <div className="hero__content">
          <SmartLink href="/services" className="hero__announce" data-reveal="">
            <span className="hero__announce-tag">
              <span className="hero__dot" aria-hidden="true" />
              Software development company
            </span>
            <span className="hero__announce-cta">
              Explore services
              <Icon name="arrow-right" />
            </span>
          </SmartLink>

          <RevealText as="h1" id="hero-title" mode="manual" segments={HEADLINE} className="hero__title display-xl" />

          <p className="hero__lead lead-c" data-reveal="">
            NUVOSID Technology designs, builds and scales websites, web platforms, mobile apps and AI-powered software for
            startups and growing enterprises.
          </p>

          <div className="hero__ctas" data-reveal="">
            <Button href="/contact" className="hero__btn-primary">
              Start a project
            </Button>
            <Button href="/our-work" variant="ghost" icon="arrow-right" className="hero__btn-ghost">
              View our work
            </Button>
          </div>

          <ul className="hero__caps" data-reveal="">
            {CAPABILITIES.map((c) => (
              <li key={c}>
                <Icon name="check" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Code → product showcase ---------- */}
        <div className="hero__stage" data-reveal="">
          <div className="hero__glow" aria-hidden="true" />
          <div className="hero__window">
            <HeroShowcase />
          </div>

          <div className="hero__chip hero__chip--left" aria-hidden="true">
            <span className="hero__chip-icon">
              <Icon name="layers" />
            </span>
            <span>
              <strong>End-to-end delivery</strong>
              <span>Strategy · Design · Build · Support</span>
            </span>
          </div>
          <div className="hero__chip hero__chip--right" aria-hidden="true">
            <strong>Our stack</strong>
            <span className="hero__chip-stack">
              {STACK.map((t) => (
                <Icon key={t.label} name={t.icon} />
              ))}
            </span>
          </div>
        </div>

        <dl className="hero__stats" data-reveal="">
          {heroStats.map((s) => (
            <div className="hero__stat" key={s.label}>
              <dt className="hero__stat-label">{s.label.replace("\n", " ")}</dt>
              <dd className="hero__stat-value" data-count="">
                {formatStat(s, s.value)}
              </dd>
            </div>
          ))}
          <div className="hero__stat">
            <dt className="hero__stat-label">Response time</dt>
            <dd className="hero__stat-value">24h</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
