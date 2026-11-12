"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations";
import { technologies } from "@/data/technologies";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import "./TechnologySection.scss";

// Each half of the loop must be wider than the widest screen, otherwise a
// gap shows before the seam. Repeat the list until a half holds ≥ 20 logos
// (~3000px), which covers ultra-wide displays.
const MIN_PER_GROUP = 20;

function Group({ items, hidden }) {
  const reps = Math.max(1, Math.ceil(MIN_PER_GROUP / items.length));
  const filled = Array.from({ length: reps }, (_, r) => items.map((t) => ({ ...t, key: `${t.name}-${r}` }))).flat();
  return (
    <ul className="tech__group" aria-hidden={hidden || undefined}>
      {filled.map((t, i) => (
        <li
          key={t.key}
          className="tech__item"
          aria-hidden={!hidden && i >= items.length ? true : undefined} 
          style={t.color ? { "--brand": t.color } : undefined}
        >
          <span className="tech__logo">
            <Icon name={t.icon} />
          </span>
          <span className="tech__name">{t.name}</span>
        </li>
      ))}
    </ul>
  );
}

function Row({ items, label }) {
  return (
    <div className="tech__marquee" tabIndex={0} aria-label={`${label} (hover or focus to pause)`}>
      <div className="tech__track">
        <Group items={items} />
        <Group items={items} hidden />
      </div>
    </div>
  );
}

/**
 * Seamless marquee(s) — alternate rows run in opposite directions. Each list is rendered
 * twice and its track moved by exactly 50%, so the loop point is invisible.
 * Scroll velocity briefly speeds them up; hover/focus pauses a row and the
 * whole section pauses off-screen. Logos keep their brand colours.
 */
export default function TechnologySection() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rows = gsap.utils.toArray(".tech__marquee", root.current);

      const loops = rows.map((row, i) => {
        const trackEl = row.querySelector(".tech__track");
        const reverse = i % 2 === 1;
        const loop = gsap.fromTo(
          trackEl,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: trackEl.scrollWidth / 2 / (reverse ? 38 : 45), ease: "none", repeat: -1 }
        );
        const boost = gsap.quickTo(loop, "timeScale", { duration: 0.6, ease: "power2.out" });
        const state = { hovering: false, boost };
        const pause = () => {
          state.hovering = true;
          boost(0.0001);
        };
        const play = () => {
          state.hovering = false;
          boost(1);
        };
        row.addEventListener("pointerenter", pause);
        row.addEventListener("pointerleave", play);
        row.addEventListener("focusin", pause);
        row.addEventListener("focusout", play);
        state.unbind = () => {
          row.removeEventListener("pointerenter", pause);
          row.removeEventListener("pointerleave", play);
          row.removeEventListener("focusin", pause);
          row.removeEventListener("focusout", play);
        };
        return { loop, state };
      });

      const settle = gsap.delayedCall(0.2, () => loops.forEach(({ state }) => !state.hovering && state.boost(1))).pause();
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => loops.forEach(({ loop }) => (self.isActive ? loop.resume() : loop.pause())),
        onUpdate: (self) => {
          const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
          loops.forEach(({ state }) => !state.hovering && state.boost(1 + v));
          settle.restart(true);
        },
      });

      return () => {
        st.kill();
        settle.kill();
        loops.forEach(({ state }) => state.unbind());
      };
    },
    { scope: root }
  );

  return (
    <section className="tech section--alt" ref={root} aria-labelledby="tech-title">
      <div className="container">
        <SectionHeading
          id="tech-title"
          align="center"
          size="sm"
          eyebrow="Our Technology Stack"
          segments={[{ text: "Powered by technology." }, { text: "Driven by innovation.", highlight: true }]}
        />
      </div>
      <div className="tech__rows">
        <Row items={technologies} label="Technologies we use" />
      </div>
    </section>
  );
}
