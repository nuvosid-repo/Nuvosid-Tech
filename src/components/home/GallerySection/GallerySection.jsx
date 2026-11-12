"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { images } from "@/data/images";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import "./GallerySection.scss";

// 7 tiles: wide + 5 + wide fills 3 rows on desktop; on tablets the last tile spans both columns.
const DEFAULT_ITEMS = [
  { ...images.officeLoft, caption: "The studio", size: "wide" },
  { ...images.teamMeeting, caption: "Sprint planning" },
  { ...images.teamDiscussion, caption: "Design reviews" },
  { ...images.teamPresentation, caption: "Demo days" },
  { ...images.codeDark, caption: "Deep work" },
  { ...images.analyticsLaptop, caption: "Measuring impact" },
  { ...images.officeWindow, caption: "Room to think", size: "wide" },
];

/** Bento photo grid — "life at the studio". Used on Home and Careers. */
export default function GallerySection({
  eyebrow = "Inside Nuvosid",
  segments = [{ text: "Where ideas" }, { text: "take shape.", highlight: true }],
  lead = "A small, senior team that plans together, builds together and ships with care.",
  items = DEFAULT_ITEMS,
  alt = false,
}) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray(".gallery__item").forEach((item, i) => {
          gsap.set(item, { autoAlpha: 1 });
          gsap.from(item, {
            y: 60,
            autoAlpha: 0,
            duration: 1.1,
            delay: (i % 3) * 0.08,
            clearProps: "transform",
            scrollTrigger: { trigger: item, start: "top 90%", once: true },
          });
          gsap.fromTo(
            item.querySelector(".gallery__img"),
            { yPercent: -6, scale: 1.12 },
            { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root }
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

        <ul className="gallery__grid">
          {items.map((it) => (
            <li key={it.caption} className={cx("gallery__item", it.size && `is-${it.size}`)} data-reveal="">
              <figure>
                <Image src={it.src} alt={it.alt} fill placeholder="blur" sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className="gallery__img" />
                <figcaption className="mono">{it.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
