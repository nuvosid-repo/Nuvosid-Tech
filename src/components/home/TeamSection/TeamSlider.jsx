"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cx } from "@/lib/utils";

/**
 * Horizontal, scroll-snapping slider for the team cards. Shows 4 cards on
 * desktop, 2 on tablet and 1 on phones (set in TeamSection.scss); touch / trackpad
 * swipes work natively, and the arrows + dots step one card at a time.
 */
export default function TeamSlider({ children, label = "Team members" }) {
  const track = useRef(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [pages, setPages] = useState(1); // number of distinct scroll positions

  const step = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return 0;
    return card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    const s = step();
    if (!el || !s) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || 0);
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / s));
    setPages(Math.max(1, count - perView + 1));
    setIndex(Math.round(el.scrollLeft / s));
  }, [count, step]);

  useEffect(() => {
    const el = track.current;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setIndex(Math.round(el.scrollLeft / (step() || 1))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [measure, step]);

  const goTo = (i) => {
    const target = Math.max(0, Math.min(pages - 1, i));
    track.current?.scrollTo({ left: target * step(), behavior: "smooth" });
  };

  const atStart = index <= 0;
  const atEnd = index >= pages - 1;

  return (
    <div className="team__slider">
      <ul ref={track} className="team__grid" aria-label={label}>
        {children}
      </ul>

      {pages > 1 && (
        <div className="team__controls">
          <div className="team__dots" role="group" aria-label="Choose slide">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={cx(i === index && "is-active")}
                aria-label={`Go to slide ${i + 1} of ${pages}`}
                aria-current={i === index || undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="team__nav">
            <button
              type="button"
              className="icon-btn"
              onClick={() => goTo(index - 1)}
              disabled={atStart}
              aria-label="Previous team member"
            >
              <Icon name="arrow-left" />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => goTo(index + 1)}
              disabled={atEnd}
              aria-label="Next team member"
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
