import Image from "next/image";
import { cx } from "@/lib/utils";
import "./Logo.scss";

// Official NUVOSID Technology logo, keyed to transparent PNGs from the supplied artwork
// (the ® mark was removed — the trademark is not registered yet).
// Dark mode uses the original white lettering; light mode swaps white for near-black
// (the green TECHNOLOGY gradient is unchanged). The visible version is switched in CSS
// via [data-theme], so there is no hydration flicker. `variant` only changes the size.
const LOGO = { width: 1187, height: 447, dark: "/images/logo-nuvosid-dark.png", light: "/images/logo-nuvosid-light.png" };
const VARIANTS = { wordmark: LOGO, full: LOGO };

export default function Logo({ variant = "wordmark", className, priority = false }) {
  const v = VARIANTS[variant] || VARIANTS.wordmark;
  // `priority` is deprecated in Next 16. Every instance shares the navbar file (already
  // downloaded), so all load eagerly; above-the-fold ones also get high fetch priority.
  const loadProps = priority ? { loading: "eager", fetchPriority: "high" } : { loading: "eager" };
  return (
    <span className={cx("logo", `logo--${variant}`, className)}>
      <Image
        src={v.dark}
        width={v.width}
        height={v.height}
        alt="NUVOSID Technology"
        className="logo__img logo__img--dark"
        {...loadProps}
        sizes="(max-width: 768px) 120px, 240px"
      />
      <Image
        src={v.light}
        width={v.width}
        height={v.height}
        alt=""
        aria-hidden="true"
        className="logo__img logo__img--light"
        {...loadProps}
        sizes="(max-width: 768px) 120px, 240px"
      />
    </span>
  );
}
