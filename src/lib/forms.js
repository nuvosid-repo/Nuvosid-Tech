// Shared form rules — used by the browser forms (instant feedback) and the
// API routes (the real check; never trust the browser alone).

import { serviceOptions } from "@/data/services";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

export const SERVICE_LABELS = serviceOptions.map((o) => o.label);

const LIMITS = { short: 120, message: 5000 };

const str = (v, max = LIMITS.short) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Returns { data, errors } — errors is empty when the enquiry is valid. */
export function validateContact(input) {
  const data = {
    name: str(input.name),
    email: str(input.email),
    phone: str(input.phone, 30),
    company: str(input.company),
    service: str(input.service),
    budget: str(input.budget),
    message: str(input.message, LIMITS.message),
  };
  const errors = {};
  if (!data.name) errors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (!data.company) errors.company = "Please enter your company name.";
  if (!SERVICE_LABELS.includes(data.service)) errors.service = "Please choose the service you need.";
  if (!data.budget) errors.budget = "Please enter an estimated budget (for example ₹50,000 or \"not sure yet\").";
  if (data.message.length < 10) errors.message = "Please describe your project (at least 10 characters).";
  return { data, errors };
}

/** Returns { data, errors } for a newsletter sign-up. */
export function validateNewsletter(input) {
  const data = { email: str(input.email) };
  const errors = {};
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  return { data, errors };
}
