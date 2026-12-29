"use client";

import { useState, useSyncExternalStore } from "react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import { composeMail, cx, newTab } from "@/lib/utils";
import { BUDGETS, validateContact } from "@/lib/forms";
import "./ContactSection.scss";

function FieldError({ name, errors }) {
  return errors[name] ? (
    <p id={`contact-${name}-error`} className="contact__error">
      {errors[name]}
    </p>
  ) : null;
}

const noop = () => () => {};
const EMPTY = { name: "", email: "", phone: "", company: "", service: null, budget: BUDGETS[0], message: "", website: "" };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // idle | sending | sent | error
  const [state, setState] = useState("idle");
  const [status, setStatus] = useState("");

  // Pre-select a service when arriving from /contact?service=<id>
  // (service stays null until the visitor picks one themselves).
  const search = useSyncExternalStore(noop, () => window.location.search, () => "");
  const preset = services.find((s) => s.id === new URLSearchParams(search).get("service"))?.title ?? "";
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
              <h2 className="display-sm">Talk to our team</h2>
              <p className="lead-c mt-3">
                Share a few details about your project and our team will review your requirements and get in touch with you.
              </p>

              <ul className="contact__channels">
                <li>
                  <span className="contact__icon">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small className="mono">Email</small>
                    <a href={composeMail(site.contact.email)} {...newTab} className="link-underline">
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
                    <Icon name="pin" />
                  </span>
                  <span>
                    <small className="mono">Office</small>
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
                  <h3>Thank you — your enquiry is in.</h3>
                  <p>
                    We&apos;ve received your details and our team will get in touch with you. Need to talk sooner?
                    Call us on <span style={{ whiteSpace: "nowrap" }}>{site.contact.phones[0]}</span>.
                  </p>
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
                    <label htmlFor="contact-name">Full name *</label>
                    <input type="text" autoComplete="name" required {...field("name")} />
                    <FieldError name="name" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-email">Work email *</label>
                    <input type="email" inputMode="email" autoComplete="email" required {...field("email")} />
                    <FieldError name="email" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-phone">Phone</label>
                    <input type="tel" inputMode="tel" autoComplete="tel" {...field("phone")} />
                    <FieldError name="phone" errors={errors} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-company">Company</label>
                    <input type="text" autoComplete="organization" {...field("company")} />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-service">Service</label>
                    <select {...field("service")}>
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="contact__field">
                    <label htmlFor="contact-budget">Estimated budget</label>
                    <select {...field("budget")}>
                      {BUDGETS.map((b) => (
                        <option key={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="contact__field contact__field--full">
                    <label htmlFor="contact-message">Project details *</label>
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
