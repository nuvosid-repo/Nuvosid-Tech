"use client";

import { useEffect, useRef, useState } from "react";
import { openings } from "@/data/careers";
import { site } from "@/data/site";
import { useApp } from "@/context/AppContext";
import Icon from "@/components/ui/Icon";
import { EXPERIENCE, RESUME_ACCEPT, checkResume, validateApplication } from "@/lib/forms";
import { cx } from "@/lib/utils";
import "./ApplyDialog.scss";

const OPEN_EVENT = "careers:apply";
export const GENERAL = "General application";
const ROLES = [...openings.map((r) => r.title), GENERAL];

const EMPTY = {
  role: GENERAL,
  name: "",
  email: "",
  phone: "",
  experience: EXPERIENCE[0],
  location: "",
  portfolio: "",
  message: "",
  website: "",
};

/** Any button on the page can open the application form for a role. */
export function ApplyButton({ role = GENERAL, className, icon = "arrow-up-right", children }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: role }))}
    >
      <span>{children}</span>
      <Icon name={icon} />
    </button>
  );
}

const formatSize = (b) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`);

/**
 * Job application form in a native <dialog>. Sends fields + resume to
 * /api/careers, which emails them (resume attached) to the company inbox.
 */
export default function ApplyDialog() {
  const dialog = useRef(null);
  const fileInput = useRef(null);
  const { lenisRef } = useApp();
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(null); // { name, email, role } of the last application

  // Open on request from any <ApplyButton>
  useEffect(() => {
    const open = (e) => {
      setForm((f) => ({ ...f, role: e.detail || GENERAL }));
      setErrors({});
      setStatus("");
      setState((s) => (s === "sent" ? "idle" : s));
      dialog.current?.showModal();
      lenisRef.current?.stop();
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [lenisRef]);

  const close = () => dialog.current?.close();
  const onClose = () => lenisRef.current?.start();

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const pickFile = (f) => {
    setFile(f || null);
    setErrors((er) => ({ ...er, resume: f ? checkResume(f) || undefined : undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (state === "sending") return;
    const { errors: next } = validateApplication(form);
    const resumeError = checkResume(file);
    if (resumeError) next.resume = resumeError;
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      setState("idle");
      dialog.current?.querySelector("[aria-invalid='true']")?.focus();
      return;
    }

    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    body.append("resume", file);

    setState("sending");
    setStatus("Uploading your application…");
    try {
      const res = await fetch("/api/careers", { method: "POST", body });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setSent({ name: form.name, email: form.email, role: form.role });
        setForm(EMPTY);
        setFile(null);
        if (fileInput.current) fileInput.current.value = "";
        setState("sent");
        setStatus("");
        return;
      }
      if (json.errors) setErrors(json.errors);
      throw new Error(json.error || "Please check the highlighted fields.");
    } catch (err) {
      setState("error");
      setStatus(`${err.message || "Something went wrong."} You can also email your CV to ${site.contact.email}.`);
    }
  };

  const field = (name) => ({
    id: `apply-${name}`,
    name,
    value: form[name],
    onChange: update,
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `apply-${name}-error` : undefined,
  });
  const err = (name) =>
    errors[name] ? (
      <p id={`apply-${name}-error`} className="apply__error">
        {errors[name]}
      </p>
    ) : null;

  return (
    <dialog
      ref={dialog}
      className="apply"
      aria-labelledby="apply-title"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && close()} // click on backdrop
      data-lenis-prevent
    >
      <div className="apply__panel">
        <header className="apply__head">
          <div>
            <p className="apply__eyebrow mono">Apply to Nuvosid</p>
            <h2 id="apply-title">{state === "sent" ? "Application sent" : form.role}</h2>
          </div>
          <button type="button" className="apply__close" aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
        </header>

        {state === "sent" ? (
          <div className="apply__done" role="status">
            <span className="apply__done-icon">
              <Icon name="check" />
            </span>
            <p>
              Thanks, {sent?.name.split(" ")[0]}! We&apos;ve received your application for{" "}
              <strong>{sent?.role}</strong>. Our team reviews every profile and will reach out on {sent?.email} if
              there&apos;s a fit.
            </p>
            <button type="button" className="btn-c btn-c--primary" onClick={close}>
              <span>Done</span>
              <Icon name="check" />
            </button>
          </div>
        ) : (
          <form className="apply__form" onSubmit={onSubmit} noValidate aria-busy={state === "sending"}>
            <div className="apply__hp" aria-hidden="true">
              <label htmlFor="apply-website">Website</label>
              <input type="text" tabIndex={-1} autoComplete="off" {...field("website")} />
            </div>

            <div className="apply__grid">
              <div className="apply__field apply__field--full">
                <label htmlFor="apply-role">Position *</label>
                <select {...field("role")}>
                  {ROLES.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
                {err("role")}
              </div>
              <div className="apply__field">
                <label htmlFor="apply-name">Full name *</label>
                <input type="text" autoComplete="name" {...field("name")} />
                {err("name")}
              </div>
              <div className="apply__field">
                <label htmlFor="apply-email">Email *</label>
                <input type="email" inputMode="email" autoComplete="email" {...field("email")} />
                {err("email")}
              </div>
              <div className="apply__field">
                <label htmlFor="apply-phone">Phone *</label>
                <input type="tel" inputMode="tel" autoComplete="tel" {...field("phone")} />
                {err("phone")}
              </div>
              <div className="apply__field">
                <label htmlFor="apply-experience">Experience</label>
                <select {...field("experience")}>
                  {EXPERIENCE.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
              <div className="apply__field">
                <label htmlFor="apply-location">Current city</label>
                <input type="text" autoComplete="address-level2" {...field("location")} />
              </div>
              <div className="apply__field">
                <label htmlFor="apply-portfolio">Portfolio / LinkedIn</label>
                <input type="url" inputMode="url" placeholder="https://" {...field("portfolio")} />
                {err("portfolio")}
              </div>

              <div className="apply__field apply__field--full">
                <span className="apply__label" id="apply-resume-label">
                  Resume *
                </span>
                <label
                  className={cx("apply__drop", file && "has-file", errors.resume && "is-invalid")}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    pickFile(e.dataTransfer.files?.[0]);
                  }}
                >
                  <input
                    ref={fileInput}
                    type="file"
                    name="resume"
                    accept={RESUME_ACCEPT}
                    aria-labelledby="apply-resume-label"
                    aria-invalid={Boolean(errors.resume) || undefined}
                    aria-describedby={errors.resume ? "apply-resume-error" : "apply-resume-hint"}
                    onChange={(e) => pickFile(e.target.files?.[0])}
                  />
                  <Icon name={file ? "check" : "arrow-up"} />
                  {file ? (
                    <span>
                      <strong>{file.name}</strong>
                      <small>{formatSize(file.size)} · click to change</small>
                    </span>
                  ) : (
                    <span>
                      <strong>Upload your resume</strong>
                      <small id="apply-resume-hint">PDF or Word, up to 4 MB — click or drop the file here</small>
                    </span>
                  )}
                </label>
                {err("resume")}
              </div>

              <div className="apply__field apply__field--full">
                <label htmlFor="apply-message">Why Nuvosid? (optional)</label>
                <textarea rows={4} {...field("message")} />
              </div>
            </div>

            <div className="apply__submit">
              <button type="submit" className="btn-c btn-c--primary" disabled={state === "sending"}>
                <span>{state === "sending" ? "Sending…" : "Submit application"}</span>
                <Icon name="send" />
              </button>
              <p className={cx("apply__status", state === "error" && "is-error")} role="status" aria-live="polite">
                {status}
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
