import { NextRequest, NextResponse } from "next/server";

// This route accepts contact form submissions from src/components/ContactForm.tsx.
//
// TODO (before go-live): wire this up to a real email provider so submissions
// actually reach the team. Two low-cost options that work well on Vercel:
//   1. Resend (https://resend.com) — generous free tier, simple API.
//   2. Formspree / Web3Forms — no backend code needed, swap the form action.
//
// Until then, submissions are validated and logged server-side only.

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, message, honeypot } = body ?? {};

    // Honeypot spam trap — bots tend to fill every field.
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // TODO: replace this with an actual send (Resend/SendGrid/Formspree, etc.)
    console.log("New contact form submission:", { name, email, company, message });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
