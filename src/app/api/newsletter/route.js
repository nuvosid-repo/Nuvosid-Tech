import { validateNewsletter } from "@/lib/forms";
import { MailConfigError, sendNewsletterEmail } from "@/lib/mailer";
import { HONEYPOT, clientIp, isRateLimited } from "@/lib/spam";

export const runtime = "nodejs"; // nodemailer needs Node APIs

/** POST /api/newsletter — footer sign-up → email to the company inbox. */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (body?.[HONEYPOT]) return Response.json({ ok: true });

  if (isRateLimited(`newsletter:${clientIp(request)}`, { max: 3 })) {
    return Response.json({ error: "Too many attempts." }, { status: 429 });
  }

  const { data, errors } = validateNewsletter(body ?? {});
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  try {
    await sendNewsletterEmail(data, { page: request.headers.get("referer") || "" });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[api/newsletter]", err);
    const msg = err instanceof MailConfigError ? "Email is not configured on the server yet." : "We couldn't subscribe you right now.";
    return Response.json({ error: msg }, { status: 500 });
  }
}
