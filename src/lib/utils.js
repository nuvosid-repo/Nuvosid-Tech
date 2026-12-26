export const cx = (...classes) => classes.filter(Boolean).join(" ");

export const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

export const lerp = (a, b, t) => a + (b - a) * t;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouchDevice = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: none), (pointer: coarse)").matches;

export const formatNumber = (value, decimals = 0) =>
  Number(value).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

/**
 * Gmail web compose URL. Used instead of `mailto:` because many visitors have
 * no desktop mail app configured, so `mailto:` silently does nothing.
 * Open it in a new tab (see `newTab`).
 */
export const composeMail = (to, { subject, body } = {}) => {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params}`;
};

export const newTab = { target: "_blank", rel: "noopener noreferrer" };

/** A plain mailto: link (opens the visitor's own email app). */
export const mailto = (to, { subject } = {}) =>
  `mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
