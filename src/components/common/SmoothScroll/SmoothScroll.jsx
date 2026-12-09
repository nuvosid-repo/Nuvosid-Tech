"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/animations";
import { useApp } from "@/context/AppContext";

/**
 * Lenis smooth scrolling synced with GSAP's ticker + ScrollTrigger.
 * - Disabled when the user prefers reduced motion.
 * - Touch devices keep native scrolling (syncTouch: false).
 */
export default function SmoothScroll() {
  const { lenisRef, loaded, scrollTo } = useApp();
  const pathname = usePathname();
  const firstRoute = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lenisRef]);

  // Web fonts (Noirden) can finish loading after ScrollTrigger measured the page;
  // the swap changes text heights, so re-measure once they're ready.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Lock scrolling while the preloader is visible; then honour any URL hash.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!loaded) {
      lenis?.stop();
      return;
    }
    lenis?.start();
    ScrollTrigger.refresh();
    const id = window.location.hash.slice(1);
    if (id) {
      const el = document.getElementById(id);
      if (el) window.setTimeout(() => scrollTo(el, { immediate: true }), 50);
    }
  }, [loaded, lenisRef, scrollTo]);

  // Client-side route changes: start the new page at the top (or at its
  // "#section" when the link carried one) and re-measure ScrollTriggers.
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    const lenis = lenisRef.current;
    const id = window.location.hash.slice(1);
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const el = id && document.getElementById(id);
      if (el) scrollTo(el, { offset: -100 });
    }, 120);
    return () => window.clearTimeout(t);
  }, [pathname, lenisRef, scrollTo]);

  return null;
}
