import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import nodemailer from "nodemailer";
import { z } from "zod";
import type { ContactApiResponse } from "@/types";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be under 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(160, "Email address is too long."),
  company: z.string().trim().max(140).optional().default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(180, "Subject must be under 180 characters."),
  message: z
    .string()
    .trim()
    .min(15, "Please provide at least 15 characters describing your inquiry.")
    .max(4000, "Message must be under 4000 characters."),
  website: z.string().optional().default(""),
});

function hasSmtpConfig(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_RECIPIENT_EMAIL
  );
}

async function persistInquiry(record: Record<string, unknown>) {
  const storageDir = path.join(process.cwd(), "storage");
  await fs.mkdir(storageDir, { recursive: true });
  const filePath = path.join(storageDir, "contact-submissions.jsonl");
  await fs.appendFile(filePath, `${JSON.stringify(record)}\n`, "utf8");
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Malformed JSON request payload.",
      },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot check: reject automated bot submissions silently or with 400
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Automated submission rejected.",
      },
      { status: 400 }
    );
  }

  const referenceId = `NX-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const record = {
    referenceId,
    submittedAt,
    fullName: data.fullName,
    email: data.email,
    company: data.company || null,
    subject: data.subject,
    message: data.message,
  };

  try {
    await persistInquiry(record);
  } catch (err) {
    console.error("[contact-api] Failed to persist inquiry:", err);
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Server intake storage is unavailable. Please email us directly.",
      },
      { status: 500 }
    );
  }

  if (hasSmtpConfig()) {
    try {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure = process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER,
        to: process.env.CONTACT_RECIPIENT_EMAIL,
        replyTo: data.email,
        subject: `[Nexora Inquiry ${referenceId}] ${data.subject}`,
        text: [
          `Reference ID: ${referenceId}`,
          `Submitted At: ${submittedAt}`,
          `Full Name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Organization: ${data.company || "Not specified"}`,
          "",
          "Message:",
          data.message,
        ].join("\n"),
      });

      return NextResponse.json<ContactApiResponse>(
        {
          success: true,
          referenceId,
          deliveryMode: "smtp",
          submittedAt,
          message:
            "Your inquiry has been logged and dispatched via email to the Nexora Internationals team.",
        },
        { status: 201 }
      );
    } catch (mailError) {
      console.error("[contact-api] SMTP dispatch failed:", mailError);
      return NextResponse.json<ContactApiResponse>(
        {
          success: true,
          referenceId,
          deliveryMode: "intake-store",
          submittedAt,
          message:
            "Your inquiry was recorded in our server intake log, though live email relay encountered an error. Keep your reference ID for follow-up.",
        },
        { status: 201 }
      );
    }
  }

  return NextResponse.json<ContactApiResponse>(
    {
      success: true,
      referenceId,
      deliveryMode: "intake-store",
      submittedAt,
      message:
        "Your inquiry has been verified and recorded on our server intake log. Configure SMTP variables in .env.local to enable automatic email forwarding.",
    },
    { status: 201 }
  );
}
