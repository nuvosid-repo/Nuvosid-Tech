"use client";

import { Children, cloneElement, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cx } from "@/lib/utils";

/**
 * Infinite, scroll-snapping slider for the team cards. Shows 4 cards on desktop,
 * 2 on tablet and 1 on phones (set in TeamSection.scss).
 *
 * How the loop works: the cards are rendered three times — [copy | real | copy].
 * The track always rests inside the middle (real) set; once a scroll settles in a
 * copy, it silently jumps by one set width to the identical position in the real
 * set. Copies are `inert` + `aria-hidden`, so keyboard and screen-reader users
 * only meet each person once.
 */
export default function TeamSlider({ children, label = "Team members" }) {
  const track = useRef(null);
  const items = Children.toArray(children);
  const count = items.length;
  const loop = count > 1;
  const [active, setActive] = useState(0); // index of the left-most real card

  // Width of one card + gap
  const step = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild;
    if (!card) return 0;
    return card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
  }, []);

  // Jump without animation (bypasses the CSS smooth scrolling)
  const jumpTo = useCallback((left) => {
    const el = track.current;
    el.style.scrollBehavior = "auto";
    el.scrollLeft = left;
    el.style.scrollBehavior = "";
  }, []);

  const rawIndex = useCallback(() => {
    const s = step();
    return s ? Math.round(track.current.scrollLeft / s) : 0;
  }, [step]);

  // If the track settled inside a copy, move to the same card in the real set
  const normalise = useCallback(() => {
    if (!loop) return;
    const s = step();
    if (!s) return;
    const i = rawIndex();
    if (i < count || i >= count * 2) {
      const real = ((i % count) + count) % count;
      jumpTo((count + real) * s);
    }
  }, [count, loop, jumpTo, rawIndex, step]);

  // Start on the first real card before the first paint
  useLayoutEffect(() => {
    if (loop) jumpTo(count * step());
  }, [count, loop, jumpTo, step]);

  useEffect(() => {
    const el = track.current;
    let raf = 0;
    let settle = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setActive((((rawIndex() - (loop ? count : 0)) % count) + count) % count));
      // `scrollend` isn't available everywhere — treat ~140ms without scrolling as "settled"
      clearTimeout(settle);
      settle = setTimeout(normalise, 140);
    };
    // No resize handling needed: on layout changes the browser re-snaps to the same
    // card, which fires a scroll event and runs the logic above.
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [count, loop, jumpTo, normalise, rawIndex, step]);

  const by = (delta) => {
    normalise(); // make sure there is a full copy on either side before moving
    track.current?.scrollTo({ left: (rawIndex() + delta) * step(), behavior: "smooth" });
  };
  const goTo = (i) => {
    // shortest way round the loop
    let delta = i - active;
    if (loop && Math.abs(delta) > count / 2) delta -= Math.sign(delta) * count;
    by(delta);
  };

  const copy = (prefix) =>
    items.map((item) => cloneElement(item, { key: `${prefix}-${item.key}`, "aria-hidden": true, inert: true }));

  return (
    <div className="team__slider">
      <ul ref={track} className="team__grid" aria-label={label}>
        {loop && copy("before")}
        {items}
        {loop && copy("after")}
      </ul>

      {loop && (
        <div className="team__controls">
          <div className="team__dots" role="group" aria-label="Choose team member">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className={cx(i === active && "is-active")}
                aria-label={`Go to team member ${i + 1} of ${count}`}
                aria-current={i === active || undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <div className="team__nav">
            <button type="button" className="icon-btn" onClick={() => by(-1)} aria-label="Previous team member">
              <Icon name="arrow-left" />
            </button>
            <button type="button" className="icon-btn" onClick={() => by(1)} aria-label="Next team member">
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
