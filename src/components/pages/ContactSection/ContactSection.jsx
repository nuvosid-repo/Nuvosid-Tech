"use client";

import { useState, useSyncExternalStore } from "react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import "./ContactSection.scss";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BUDGETS = ["Not sure yet", "Under $5k", "$5k – $15k", "$15k – $50k", "$50k+"];
function FieldError({ name, errors }) {
  return errors[name] ? (
    <p id={`contact-${name}-error`} className="contact__error">
      {errors[name]}
    </p>
  ) : null;
}

const noop = () => () => {};
const EMPTY = { name: "", email: "", company: "", service: null, budget: BUDGETS[0], message: "" };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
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

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Tell us a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      return;
    }

    // TODO: replace with an API route / form provider. For now the enquiry
    // opens the visitor's email client, pre-filled.
    const subject = `New project enquiry — ${values.service || "General"}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      `Service: ${values.service || "Not specified"}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ]
      .filter((l) => l !== false && l !== "")
      .join("\n");
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the enquiry ready to send. Prefer to write directly? Use the address on the left.");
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
                Share a few details about your project and we&apos;ll get back to you within one business day.
              </p>

              <ul className="contact__channels">
                <li>
                  <span className="contact__icon">
                    <Icon name="mail" />
                  </span>
                  <span>
                    <small className="mono">Email</small>
                    <a href={`mailto:${site.contact.email}`} className="link-underline">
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
                    <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="link-underline">
                      {site.contact.phone}
                    </a>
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
              <form className="contact__form surface" onSubmit={onSubmit} noValidate>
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
                  <div className="contact__field contact__field--full">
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
                  <button type="submit" className="btn-c btn-c--primary">
                    <span>Send Enquiry</span>
                    <Icon name="send" />
                  </button>
                  <p className="contact__status" role="status" aria-live="polite">
                    {status}
                  </p>
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
