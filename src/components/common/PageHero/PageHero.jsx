"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/animations";
import { useApp } from "@/context/AppContext";
import RevealText from "@/components/animations/RevealText";
import SmartLink from "@/components/ui/SmartLink";
import "./PageHero.scss";

/**
 * Top banner for inner pages: breadcrumb, eyebrow, split-word title, lead
 * and optional actions (children). `parent` ({ label, href }) adds a middle breadcrumb.
 * Intro waits for the preloader.
 */
export default function PageHero({ eyebrow, title, segments, lead, children, aside, image, parent }) {
  const { loaded } = useApp();
  const root = useRef(null);

  useGSAP(
    () => {
      if (!loaded) return;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && root.current.querySelector(".page-hero__img")) {
        gsap.fromTo(".page-hero__img", { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "expo.out" });
      }
      const q = (sel) => Array.from(root.current.querySelectorAll(sel));
      gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Optional parts (lead, actions, aside) may be absent — only animate what exists.
      const intro = q(".page-hero__crumbs, .page-hero__eyebrow");
      const words = q(".page-hero__title .rt-word-inner");
      const rest = q(".page-hero__lead, .page-hero__actions > *, .page-hero__aside");
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      if (intro.length) tl.from(intro, { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 });
      if (words.length) tl.from(words, { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.07 }, "<0.1");
      if (rest.length) tl.from(rest, { y: 28, autoAlpha: 0, duration: 1, stagger: 0.08 }, "<0.3");
    },
    { scope: root, dependencies: [loaded] }
  );

  return (
    <section ref={root} className={image ? "page-hero has-image" : "page-hero"} aria-labelledby="page-title">
      <div className="page-hero__bg" aria-hidden="true">
        {image && (
          <div className="page-hero__photo">
            <Image src={image.src} alt="" fill placeholder="blur" loading="eager" fetchPriority="high" sizes="100vw" className="page-hero__img" />
          </div>
        )}
        <div className="page-hero__glow" />
      </div>
      <div className="container">
        <nav className="page-hero__crumbs mono" aria-label="Breadcrumb" data-reveal="">
          <ol>
            <li>
              <SmartLink href="/" className="link-underline">
                Home
              </SmartLink>
            </li>
            {parent && (
              <li>
                <SmartLink href={parent.href} className="link-underline">
                  {parent.label}
                </SmartLink>
              </li>
            )}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>

        <div className="row g-4 g-lg-5 align-items-end">
          <div className={aside ? "col-lg-7" : "col-lg-9"}>
            {eyebrow && (
              <p className="eyebrow eyebrow--pill page-hero__eyebrow" data-reveal="">
                {eyebrow}
              </p>
            )}
            <RevealText
              as="h1"
              id="page-title"
              mode="manual"
              segments={segments || [{ text: title }]}
              className="page-hero__title display-xl"
              data-reveal=""
            />
          </div>
          {aside && (
            <div className="col-lg-5">
              <div className="page-hero__aside" data-reveal="">
                {aside}
              </div>
            </div>
          )}
        </div>

        {lead && (
          <p className="lead-c page-hero__lead" data-reveal="">
            {lead}
          </p>
        )}
        {children && (
          <div className="page-hero__actions" data-reveal="">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
