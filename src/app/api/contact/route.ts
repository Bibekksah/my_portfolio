import { profile } from "@/data/profile";

const MAX_BODY_BYTES = 8_192;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorResponse(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return errorResponse("Submit the contact form using JSON.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return errorResponse("The submitted message is too large.", 413);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return errorResponse("The submitted message is too large.", 413);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody) as unknown;
  } catch {
    return errorResponse("The submitted message is not valid JSON.", 400);
  }

  if (!isRecord(payload)) {
    return errorResponse("Complete the contact form and try again.", 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return errorResponse("Unable to send this submission.", 400);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (!name || name.length > 80) {
    return errorResponse("Enter a name of 1–80 characters.", 400);
  }

  if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    return errorResponse("Enter a valid email address.", 400);
  }

  if (!message || message.length > 2_000) {
    return errorResponse("Enter a message of 1–2,000 characters.", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    return errorResponse(
      "Contact delivery is not configured yet. Please email me directly.",
      503,
    );
  }

  let providerResponse: Response;
  try {
    providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [profile.links.email],
        reply_to: email,
        subject: "New message from your portfolio",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      cache: "no-store",
    });
  } catch {
    console.error("Could not reach Resend while delivering a portfolio contact message.");
    return errorResponse("Your message could not be delivered. Please try again or email me directly.", 502);
  }

  if (!providerResponse.ok) {
    console.error("Resend rejected a portfolio contact message.", {
      status: providerResponse.status,
    });
    return errorResponse("Your message could not be delivered. Please try again or email me directly.", 502);
  }

  return Response.json({ message: "Message sent." });
}
