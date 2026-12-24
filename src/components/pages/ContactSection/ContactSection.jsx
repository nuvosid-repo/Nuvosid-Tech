"use client";

import { useState, useSyncExternalStore } from "react";
import { serviceOptions } from "@/data/services";
import { site } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import { cx, mailto } from "@/lib/utils";
import { validateContact } from "@/lib/forms";
import "./ContactSection.scss";

function FieldError({ name, errors }) {
  return errors[name] ? (
    <p id={`contact-${name}-error`} className="contact__error">
      {errors[name]}
    </p>
  ) : null;
}

const noop = () => () => {};
const EMPTY = { name: "", email: "", phone: "", company: "", service: null, budget: "", message: "", website: "" };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // idle | sending | sent | error
  const [state, setState] = useState("idle");
  const [status, setStatus] = useState("");

  // Pre-select a service when arriving from /contact?service=<id>
  // (service stays null until the visitor picks one themselves).
  const search = useSyncExternalStore(noop, () => window.location.search, () => "");
  const preset = serviceOptions.find((o) => o.id === new URLSearchParams(search).get("service"))?.label ?? "";
  const values = { ...form, service: form.service ?? preset };

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const { errors: next } = validateContact(values);
    setErrors(next);
    if (Object.keys(next).length) {
      setState("idle");
      setStatus("");
      return;
    }

    setState("sending");
    setStatus("Sending your enquiry…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setState("sent");
        setStatus("");
        setForm(EMPTY);
        return;
      }
      if (json.errors) setErrors(json.errors);
      throw new Error(json.error || "Please check the highlighted fields.");
    } catch (err) {
      setState("error");
      setStatus(
        `${err.message || "Something went wrong."} You can also email us directly at ${site.contact.email}.`
      );
    }
  };

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: update,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <section className="contact section" aria-label="Contact details and enquiry form">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <FadeIn className="contact__info">
              <h2 className="display-sm">Contact details</h2>
              <p className="lead-c mt-3">
                Prefer to write or call? Reach us directly — or fill in the form and our team will get in touch.
              </p>

              <ul className="contact__channels">
                <li>
                  <span className="contact__icon">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small className="mono">Email</small>
                    <a href={mailto(site.contact.email)} className="link-underline">
                      {site.contact.email}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="contact__icon">
                    <Icon name="phone" />
                  </span>
                  <span>
                    <small className="mono">Phone</small>
                    {site.contact.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="link-underline">
                        {p}
                      </a>
                    ))}
                  </span>
                </li>
                <li>
                  <span className="contact__icon">
                    <Icon name="globe" />
                  </span>
                  <span>
                    <small className="mono">Website</small>
                    <a href={site.url} className="link-underline">
                      {site.url.replace(/^https?:\/\//, "")}
                    </a>
                  </span>
                </li>
                <li>
                  <span className="contact__icon">
                    <Icon name="pin" />
                  </span>
                  <span>
                    <small className="mono">Location</small>
                    {site.contact.location}
                  </span>
                </li>
              </ul>
            </FadeIn>
          </div>

          <div className="col-lg-7">
            <FadeIn delay={0.1}>
              {state === "sent" ? (
                <div className="contact__form contact__done surface" role="status">
                  <span className="contact__done-icon">
                    <Icon name="check" />
                  </span>
                  <h3>Thank you — we&apos;ve received your enquiry.</h3>
                  <p>Our team will review your requirements and get in touch with you.</p>
                  <button type="button" className="btn-c btn-c--ghost" onClick={() => setState("idle")}>
                    <span>Send another enquiry</span>
                    <Icon name="arrow-right" />
                  </button>
                </div>
              ) : (
              <form className="contact__form surface" onSubmit={onSubmit} noValidate aria-busy={state === "sending"}>
                {/* Honeypot — hidden from people, catches bots */}
                <div className="contact__hp" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input type="text" tabIndex={-1} autoComplete="off" {...field("website")} />
                </div>
                <div className="contact__grid">
                  <div className="contact__field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input type="text" autoComplete="name" required {...field("name")} />
                    <FieldError name="name" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input type="email" inputMode="email" autoComplete="email" required {...field("email")} />
                    <FieldError name="email" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-phone">Phone Number *</label>
                    <input type="tel" inputMode="tel" autoComplete="tel" required {...field("phone")} />
                    <FieldError name="phone" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-company">Company Name *</label>
                    <input type="text" autoComplete="organization" required {...field("company")} />
                    <FieldError name="company" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-service">Service Required *</label>
                    <select required {...field("service")}>
                      <option value="">Select a service</option>
                      {serviceOptions.map((o) => (
                        <option key={o.id} value={o.label}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    <FieldError name="service" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-budget">Estimated Budget *</label>
                    <input type="text" placeholder="e.g. ₹50,000 or not sure yet" required {...field("budget")} />
                    <FieldError name="budget" errors={errors} />
                  </div>
                  <div className="contact__field contact__field--full">
                    <label htmlFor="contact-message">Project Description *</label>
                    <textarea rows={6} required {...field("message")} />
                    <FieldError name="message" errors={errors} />
                  </div>
                </div>
                <div className="contact__submit">
                  <button type="submit" className="btn-c btn-c--primary" disabled={state === "sending"}>
                    <span>{state === "sending" ? "Sending…" : "Send Enquiry"}</span>
                    <Icon name="send" />
                  </button>
                  <p className={cx("contact__status", state === "error" && "is-error")} role="status" aria-live="polite">
                    {status}
                  </p>
                </div>
              </form>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
