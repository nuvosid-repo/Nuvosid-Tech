import { validateContact } from "@/lib/forms";
import { MailConfigError, sendContactEmail } from "@/lib/mailer";
import { HONEYPOT, clientIp, isRateLimited } from "@/lib/spam";

export const runtime = "nodejs"; // nodemailer needs Node APIs

/** POST /api/contact — JSON body from the contact form → email to the company inbox. */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bot filled the hidden field: pretend success, send nothing.
  if (body?.[HONEYPOT]) return Response.json({ ok: true });

  if (isRateLimited(`contact:${clientIp(request)}`)) {
    return Response.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  const { data, errors } = validateContact(body ?? {});
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  try {
    await sendContactEmail(data, { page: request.headers.get("referer") || "" });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[api/contact]", err);
    const msg =
      err instanceof MailConfigError
        ? "Email is not configured on the server yet."
        : "We couldn't send your message right now.";
    return Response.json({ error: msg }, { status: 500 });
  }
}
