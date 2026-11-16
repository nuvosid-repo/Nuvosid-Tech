import { checkResume, validateApplication } from "@/lib/forms";
import { MailConfigError, sendApplicationEmail } from "@/lib/mailer";
import { HONEYPOT, clientIp, isRateLimited } from "@/lib/spam";

export const runtime = "nodejs"; // nodemailer needs Node APIs

/** POST /api/careers — multipart form (fields + resume file) → email with the resume attached. */
export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (form.get(HONEYPOT)) return Response.json({ ok: true });

  if (isRateLimited(`careers:${clientIp(request)}`, { max: 3 })) {
    return Response.json({ error: "Too many applications. Please try again in a few minutes." }, { status: 429 });
  }

  const { data, errors } = validateApplication(Object.fromEntries(form));
  const file = form.get("resume");
  const resumeError = checkResume(typeof file === "object" ? file : null);
  if (resumeError) errors.resume = resumeError;
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });

  // Name the attachment after the applicant so it's easy to find later.
  const ext = file.name.split(".").pop().toLowerCase();
  const safeName = data.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "applicant";
  const resume = {
    filename: `Resume-${safeName}.${ext}`,
    content: Buffer.from(await file.arrayBuffer()),
    contentType: file.type || undefined,
  };

  try {
    await sendApplicationEmail(data, resume);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[api/careers]", err);
    const msg =
      err instanceof MailConfigError
        ? "Email is not configured on the server yet."
        : "We couldn't send your application right now.";
    return Response.json({ error: msg }, { status: 500 });
  }
}
