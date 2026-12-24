"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animations";
import Image from "next/image";
import { homeServices as services } from "@/data/services";
import { serviceImages } from "@/data/images";
import { cx } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./ServicesSection.scss";

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const panel = useRef(null);
  const tabs = useRef([]);
  const first = useRef(true);

  // Animate the detail panel whenever the active service changes
  useGSAP(
    () => {
      // Sliding highlight behind the active list item (desktop list layout)
      const ind = root.current.querySelector(".services__indicator");
      const item = tabs.current[active];
      if (ind && item) {
        const instant = first.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        gsap.to(ind, {
          y: item.offsetTop,
          height: item.offsetHeight,
          autoAlpha: 1,
          duration: instant ? 0 : 0.55,
          ease: "power3.out",
        });
      }

      if (first.current) {
        first.current = false;
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(panel.current.querySelectorAll("[data-anim]"), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.05 })
        .fromTo(".services__panel-glow", { autoAlpha: 0.2 }, { autoAlpha: 1, duration: 1.2 }, 0);
    },
    { scope: root, dependencies: [active] }
  );

  // Keep the sliding highlight aligned when the layout reflows
  useEffect(() => {
    const ind = root.current?.querySelector(".services__indicator");
    if (!ind) return;
    const ro = new ResizeObserver(() => {
      const item = tabs.current[active];
      if (item) gsap.set(ind, { y: item.offsetTop, height: item.offsetHeight });
    });
    ro.observe(ind.parentElement);
    return () => ro.disconnect();
  }, [active]);

  // Hover/focus moves the indicator; click/keyboard select
  const select = useCallback((i) => setActive(i), []);

  const onKeyDown = (e, i) => {
    const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next = null;
    if (e.key in keys) next = (i + keys[e.key] + services.length) % services.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = services.length - 1;
    if (next === null) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  const s = services[active];

  return (
    <section id="services" ref={root} className="services section" aria-labelledby="services-title">
      <div className="container">
        <div className="row g-4 align-items-end services__head">
          <div className="col-lg-7">
            <SectionHeading
              id="services-title"
              eyebrow="Our Services"
              size="md"
              segments={[{ text: "Software development", break: true }, { text: "& digital marketing.", highlight: true }]}
            />
          </div>
          <div className="col-lg-5">
            <FadeIn as="p" className="lead-c">
              Two verticals under one roof: we build your website or software, and we market your business on
              social media. Choose a service to see how it helps.
            </FadeIn>
          </div>
        </div>

        <div className="row g-4 g-xl-5 services__body">
          <div className="col-lg-6">
            <FadeIn as="div" stagger={0.05} className="services__list" role="tablist" aria-label="Services" aria-orientation="vertical">
              <span className="services__indicator" aria-hidden="true" />
              {services.map((item, i) => (
                <button
                  key={item.id}
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`service-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="service-panel"
                  tabIndex={active === i ? 0 : -1}
                  className={cx("services__item", active === i && "is-active")}
                  onClick={() => select(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className="services__num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="services__name">{item.title}</span>
                  <span className="services__arrow">
                    <Icon name="arrow-up-right" />
                  </span>
                </button>
              ))}
            </FadeIn>
          </div>

          <div className="col-lg-6">
            <FadeIn delay={0.15}>
              <div
                ref={panel}
                id="service-panel"
                role="tabpanel"
                aria-labelledby={`service-tab-${active}`}
                aria-live="polite"
                className="services__panel surface"
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
              >
                <div className="services__panel-glow" aria-hidden="true" />
                <figure className="services__photo" data-anim>
                  <Image
                    key={s.id}
                    src={serviceImages[s.id].src}
                    alt={serviceImages[s.id].alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 991px) 100vw, 45vw"
                    className="services__photo-img"
                  />
                  <div className="services__panel-top">
                    <span className="services__badge">Service {String(active + 1).padStart(2, "0")}</span>
                    <span className="services__panel-icon">
                      <Icon name={s.icon} />
                    </span>
                  </div>
                </figure>

                <div className="services__panel-main">
                  <div>
                    <h3 className="services__title display-sm" data-anim>
                      {s.title}
                    </h3>
                    <p className="services__desc" data-anim>
                      {s.summary}
                    </p>
                    <p className="services__value" data-anim>
                      <Icon name="check" />
                      <span>{s.value}</span>
                    </p>
                  </div>
                </div>

                <div data-anim>
                  <p className="services__label mono">Includes</p>
                  <ul className="services__stack">
                    {s.stack.map((t) => (
                      <li className="chip" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="services__footer" data-anim>
                  <div>
                    <p className="services__label mono">{s.meta.label}</p>
                    <p className="services__metric">{s.meta.value}</p>
                    {s.note && <p className="services__note">{s.note}</p>}
                  </div>
                  <Button href={s.href} size="sm">
                    Learn More
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
