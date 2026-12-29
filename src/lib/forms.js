// Shared form rules — used by the browser forms (instant feedback) and the
// API routes (the real check; never trust the browser alone).

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

export const BUDGETS = ["Not sure yet", "Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "₹3,00,000+"];
export const EXPERIENCE = ["Fresher", "0–1 years", "1–3 years", "3–5 years", "5+ years"];

// Resume upload. Kept under 4 MB so it fits hosting request-size limits (e.g. Vercel's 4.5 MB).
export const RESUME_MAX_BYTES = 4 * 1024 * 1024;
export const RESUME_TYPES = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};
export const RESUME_ACCEPT = ".pdf,.doc,.docx";

const LIMITS = { short: 120, url: 300, message: 5000 };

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
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  return { data, errors };
}

/** Returns { data, errors } for a job application (resume checked separately). */
export function validateApplication(input) {
  const data = {
    role: str(input.role),
    name: str(input.name),
    email: str(input.email),
    phone: str(input.phone, 30),
    experience: str(input.experience),
    location: str(input.location),
    portfolio: str(input.portfolio, LIMITS.url),
    message: str(input.message, LIMITS.message),
  };
  const errors = {};
  if (!data.role) errors.role = "Please choose a role.";
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number.";
  if (data.portfolio && !/^https?:\/\/\S+\.\S+/i.test(data.portfolio))
    errors.portfolio = "Please enter a full link starting with https://";
  return { data, errors };
}

/** Returns { data, errors } for a newsletter sign-up. */
export function validateNewsletter(input) {
  const data = { email: str(input.email) };
  const errors = {};
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  return { data, errors };
}

/** Checks a File/Blob-like resume. Returns an error message or "". */
export function checkResume(file, { required = true } = {}) {
  if (!file || !file.size) return required ? "Please attach your resume (PDF or Word)." : "";
  const ext = file.name?.split(".").pop()?.toLowerCase();
  const okType = RESUME_TYPES[file.type] || ["pdf", "doc", "docx"].includes(ext);
  if (!okType) return "Resume must be a PDF or Word document.";
  if (file.size > RESUME_MAX_BYTES) return "Resume must be smaller than 4 MB.";
  return "";
}
