// Server-only: sends form submissions to the company inbox over SMTP.
// Never import this from a client component (it reads secret env vars).
//
// Required environment variables (see .env.example):
//   SMTP_USER  – the Gmail address that sends the mail (e.g. nuvosid.tech@gmail.com)
//   SMTP_PASS  – a Gmail *App Password* (16 characters), NOT the normal password
// Optional:
//   MAIL_TO    – where submissions are delivered (defaults to SMTP_USER)
//   SMTP_HOST / SMTP_PORT – defaults to Gmail (smtp.gmail.com : 465)
import nodemailer from "nodemailer";
import { site } from "@/data/site";

let transporter;

export class MailConfigError extends Error {}

function getTransporter() {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    throw new MailConfigError("SMTP_USER / SMTP_PASS are not set — see .env.example.");
  }
  if (!transporter) {
    const port = Number(SMTP_PORT);
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return transporter;
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/**
 * Builds a clean, email-client-safe HTML table (inline styles only) plus a
 * plain-text version from a list of [label, value] rows.
 */
function render({ heading, rows, message, messageLabel = "Message" }) {
  const filled = rows.filter(([, v]) => v);
  const text = [
    heading,
    "",
    ...filled.map(([k, v]) => `${k}: ${v}`),
    ...(message ? ["", `${messageLabel}:`, message] : []),
  ].join("\n");

  const cell = "padding:10px 14px;border-bottom:1px solid #eee;font-size:14px;vertical-align:top;";
  const html = `<!doctype html><html><body style="margin:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#111">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e5e5e5">
<tr><td style="background:#0a0a0a;color:#fff;padding:18px 22px;font-size:17px;font-weight:bold">${escapeHtml(heading)}</td></tr>
<tr><td style="padding:8px 8px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${filled
  .map(
    ([k, v]) =>
      `<tr><td style="${cell}width:150px;color:#666;font-weight:bold">${escapeHtml(k)}</td><td style="${cell}">${
        /^https?:\/\//.test(v) ? `<a href="${escapeHtml(v)}" style="color:#0a7d4f">${escapeHtml(v)}</a>` : escapeHtml(v)
      }</td></tr>`
  )
  .join("")}
</table></td></tr>
${
  message
    ? `<tr><td style="padding:18px 22px"><div style="font-size:13px;color:#666;font-weight:bold;margin-bottom:6px">${escapeHtml(
        messageLabel
      )}</div><div style="font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</div></td></tr>`
    : ""
}
<tr><td style="padding:14px 22px;background:#fafafa;color:#888;font-size:12px">Sent from the ${escapeHtml(
    site.name
  )} website · Reply to this email to respond directly.</td></tr>
</table></td></tr></table></body></html>`;
  return { html, text };
}

const submittedAt = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";

async function send({ subject, replyTo, attachments, ...content }) {
  const t = getTransporter();
  const from = process.env.SMTP_USER;
  const { html, text } = render(content);
  await t.sendMail({
    from: { name: `${site.name} Website`, address: from },
    to: process.env.MAIL_TO || from,
    replyTo, // "Reply" in Gmail goes straight to the visitor
    subject,
    text,
    html,
    attachments,
  });
}

export function sendContactEmail(d, meta = {}) {
  return send({
    subject: `New enquiry — ${d.name}${d.service ? ` (${d.service})` : ""}`,
    replyTo: { name: d.name, address: d.email },
    heading: "New project enquiry",
    rows: [
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Company", d.company],
      ["Service", d.service || "Not specified"],
      ["Budget", d.budget],
      ["Page", meta.page],
      ["Submitted", submittedAt()],
    ],
    messageLabel: "Project details",
    message: d.message,
  });
}

export function sendApplicationEmail(d, resume) {
  return send({
    subject: `Job application — ${d.role} — ${d.name}`,
    replyTo: { name: d.name, address: d.email },
    heading: `New application: ${d.role}`,
    rows: [
      ["Role", d.role],
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Experience", d.experience],
      ["Location", d.location],
      ["Portfolio / LinkedIn", d.portfolio],
      ["Resume", resume ? `${resume.filename} (attached)` : "Not attached"],
      ["Submitted", submittedAt()],
    ],
    messageLabel: "Cover note",
    message: d.message,
    attachments: resume ? [resume] : undefined,
  });
}

export function sendNewsletterEmail(d, meta = {}) {
  return send({
    subject: `New newsletter subscriber — ${d.email}`,
    replyTo: d.email,
    heading: "New newsletter sign-up",
    rows: [
      ["Email", d.email],
      ["Signed up from", meta.page],
      ["Submitted", submittedAt()],
    ],
  });
}
