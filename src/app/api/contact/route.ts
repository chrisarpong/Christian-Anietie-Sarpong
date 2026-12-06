import { NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/profile";
import { contactSchema } from "@/lib/contactSchema";
import { limitContactRequest } from "@/lib/contactRateLimit";

const maxRequestBodyBytes = 16 * 1024;

async function readJsonBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return { kind: "invalid" as const };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > maxRequestBodyBytes) {
      await reader.cancel();
      return { kind: "too-large" as const };
    }

    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      kind: "parsed" as const,
      body: JSON.parse(new TextDecoder().decode(body)) as unknown,
    };
  } catch {
    return { kind: "invalid" as const };
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json(
      { ok: false, error: "Cross-origin requests are not accepted." },
      { status: 403 }
    );
  }

  let rateLimit: Awaited<ReturnType<typeof limitContactRequest>>;
  try {
    rateLimit = await limitContactRequest(request);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Message delivery is temporarily unavailable. Please try again later.",
      },
      { status: 503 }
    );
  }

  if (!rateLimit.configured) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Message delivery is temporarily unavailable. Please try again later.",
      },
      { status: 503 }
    );
  }

  if (!rateLimit.success) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((rateLimit.reset - Date.now()) / 1000)
    );

    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages. Please wait before trying again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      }
    );
  }

  const parsedBody = await readJsonBody(request);
  if (parsedBody.kind === "too-large") {
    return NextResponse.json(
      { ok: false, error: "Request body is too large." },
      { status: 413 }
    );
  }

  if (parsedBody.kind === "invalid") {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(parsedBody.body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, company } = parsed.data;

  // Silent success when honeypot is triggered so bots do not retry.
  if (company.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery is not configured yet. Please reach out directly by email.",
      },
      { status: 500 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || profile.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Portfolio Contact <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send message at the moment. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unexpected error while sending message. Please try again.",
      },
      { status: 500 }
    );
  }
}
