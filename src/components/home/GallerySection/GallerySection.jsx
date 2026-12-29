"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { workImages } from "@/data/images";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import CurvedGallery from "./CurvedGallery";
import "./GallerySection.scss";

// Screenshots of live websites we have built (see src/data/projects.js).
const DEFAULT_ITEMS = [
  { ...workImages.academyHome, caption: "Nuvosid Academy of Design", note: "academy.nuvosid.com — home" },
  { ...workImages.nuvosidHome, caption: "Nuvosid", note: "nuvosid.com — architecture, engineering & construction" },
  { ...workImages.academyCourses, caption: "Academy programmes", note: "Course listings by discipline" },
  { ...workImages.techHome, caption: "NUVOSID Technology", note: "tech.nuvosid.com — our own website" },
  { ...workImages.academyWorkshops, caption: "Academy masterclasses", note: "Workshops and event details" },
  { ...workImages.nuvosidServices, caption: "Nuvosid services", note: "Construction, consultancy & academy" },
  { ...workImages.academyPlacement, caption: "Academy placement", note: "Career outcomes page" },
];

const pad = (n) => String(n).padStart(2, "0");

/**
 * "Our Work" — a curved three.js ribbon of live project screenshots with drag, click-to-focus
 * and gentle autoplay; GSAP drives the caption swap and section reveal.
 * Falls back to a scroll-snap strip if WebGL is unavailable. Used on Home
 * and Careers.
 */
export default function GallerySection({
  eyebrow = "Our Work",
  segments = [{ text: "Live projects," }, { text: "built by us.", highlight: true }],
  lead = "A look at websites and platforms our team has designed, developed and launched.",
  items = DEFAULT_ITEMS,
  alt = false,
}) {
  const root = useRef(null);
  const api = useRef(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState("loading");
  const onActive = useCallback((i) => setActive(i), []);
  const onStatus = useCallback((s) => setStatus(s), []);
  const current = items[active];

  // Section reveal (once)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // The caption bar isn't rendered in the no-WebGL fallback
        if (!root.current?.querySelector(".gallery__bar")) return;
        gsap.from(".gallery__bar > *", {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: ".gallery__stage", start: "top 75%", toggleActions: "play none none none" },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  // Caption swap whenever the centred photo changes
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        if (!root.current?.querySelector(".gallery__cap-line")) return;
        gsap.fromTo(".gallery__cap-line > *", { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: "expo.out" });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true }
  );

  return (
    <section ref={root} className={cx("gallery section", alt && "section--alt")} aria-labelledby="gallery-title">
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <SectionHeading id="gallery-title" eyebrow={eyebrow} size="md" segments={segments} />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              {lead}
            </FadeIn>
          </div>
        </div>
      </div>

      {/* 3D ribbon */}
      <div className={cx("gallery__stage", `is-${status}`)}>
        {status !== "fallback" && (
          <CurvedGallery items={items} onActive={onActive} onStatus={onStatus} apiRef={api} className="gallery__canvas" />
        )}
        {status === "fallback" && (
          <ul className="gallery__strip">
            {items.map((it) => (
              <li key={it.caption}>
                <Image src={it.src} alt={it.alt} fill placeholder="blur" sizes="80vw" />
                <span>{it.caption}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Caption + controls */}
      {status !== "fallback" && (
        <div className="container">
          <div className="gallery__bar">
            <div className="gallery__caption" aria-live="polite">
              <span className="gallery__index">
                {pad(active + 1)}
                <small> / {pad(items.length)}</small>
              </span>
              <span className="gallery__cap-line">
                <strong>{current.caption}</strong>
              </span>
              {current.note && (
                <span className="gallery__cap-line gallery__cap-note">
                  <span>{current.note}</span>
                </span>
              )}
            </div>

            <div className="gallery__progress" aria-hidden="true">
              {items.map((it, i) => (
                <span key={it.caption} className={cx(i === active && "is-active", i < active && "is-past")} />
              ))}
            </div>

            <div className="gallery__controls">
              <span className="gallery__hint">
                <Icon name="arrow-left" />
                Drag to explore
                <Icon name="arrow-right" />
              </span>
              <button type="button" className="gallery__btn" aria-label="Previous photo" onClick={() => api.current?.go(-1)}>
                <Icon name="arrow-left" />
              </button>
              <button type="button" className="gallery__btn" aria-label="Next photo" onClick={() => api.current?.go(1)}>
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accessible list of the photos */}
      <ul className="sr-only">
        {items.map((it) => (
          <li key={it.caption}>
            {it.caption}: {it.alt}
          </li>
        ))}
      </ul>
    </section>
  );
}
