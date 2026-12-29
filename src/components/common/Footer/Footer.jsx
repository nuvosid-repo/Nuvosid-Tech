"use client";

import { useRef, useState } from "react";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { footerColumns, legalLinks, site } from "@/data/site";
import SmartLink from "@/components/ui/SmartLink";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/common/Logo/Logo";
import { composeMail, newTab } from "@/lib/utils";
import { validateNewsletter } from "@/lib/forms";
import "./Footer.scss";

export default function Footer() {
  const ref = useRef(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(".footer__reveal", { autoAlpha: 1 });
        gsap.from(".footer__tagline .footer__line > span", {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
        });
        gsap.from(".footer__col, .footer__newsletter", {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.07,
          scrollTrigger: { trigger: ".footer__grid", start: "top 92%", toggleActions: "play none none none" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status.type === "sending") return;
    const honeypot = e.currentTarget.website?.value || "";
    try {
      const { errors } = validateNewsletter({ email });
      if (errors.email) {
        setStatus({ type: "error", message: errors.email });
        return;
      }
      setStatus({ type: "sending", message: "Subscribing…" });
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: honeypot }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.errors?.email || json.error || "Something went wrong.");
      setStatus({ type: "success", message: "Thanks — you're on the list. We'll be in touch soon." });
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", message: `${err.message} Please try again.` });
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer ref={ref} className="footer" aria-labelledby="footer-heading">
      <div className="container">
        <div className="row g-5 align-items-end footer__top">
          <div className="col-lg-7">
            <p className="eyebrow">Engineering Digital Futures</p>
            <h2 id="footer-heading" className="footer__tagline display-md mt-3 footer__reveal" data-reveal="">
              <span className="footer__line"><span>Think Success. Think</span></span>{" "}
              <span className="footer__line"><span>Growth. Think</span></span>{" "}
              <span className="footer__line"><span className="text-gradient">Nuvosid.</span></span>
            </h2>
          </div>
          <div className="col-lg-5">
            <form className="footer__newsletter surface" onSubmit={onSubmit} noValidate>
              <label htmlFor="newsletter-email" className="footer__newsletter-title">
                Intelligence Dispatch
              </label>
              <p className="footer__newsletter-text">
                Occasional insights on engineering, design and emerging technology. No spam.
              </p>
              {/* Honeypot — hidden from people, catches bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="footer__hp"
              />
              <div className="footer__field">
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={status.type === "error"}
                  aria-describedby="newsletter-status"
                  required
                />
                <button type="submit" aria-label="Subscribe" disabled={status.type === "sending"}>
                  <Icon name="arrow-right" />
                </button>
              </div>
              <p id="newsletter-status" className={`footer__status is-${status.type}`} role="status" aria-live="polite">
                {status.message}
              </p>
            </form>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__col footer__about">
            <Logo variant="full" />
            <p>{site.description}</p>
            {site.social.length > 0 && (
            <ul className="footer__social" aria-label="Social media">
              {site.social.map((s) => (
                <li key={s.label}>
                  {s.href && s.href !== "#" ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                      <Icon name={s.icon} />
                    </a>
                  ) : (
                    // Profile URL not supplied yet — shown as a non-interactive badge.
                    <span className="is-pending" title={`${s.label} — profile link coming soon`}>
                      <Icon name={s.icon} />
                      <span className="sr-only">{s.label} (coming soon)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            )}
          </div>

          {footerColumns.map((col) => (
            <nav className="footer__col" key={col.title} aria-label={col.title}>
              <h3 className="footer__title">{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink href={l.href} className="link-underline">
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer__col">
            <h3 className="footer__title">Contact</h3>
            <ul className="footer__contact">
              <li>
                <Icon name="mail" />
                <a href={composeMail(site.contact.email)} {...newTab} className="link-underline">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <Icon name="phone" />
                <span className="footer__phones">
                  {site.contact.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="link-underline">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
              <li>
                <Icon name="pin" />
                <span>{site.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.label}>
                <SmartLink href={l.href} className="link-underline">
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
