"use client";

import { useState, FormEvent } from "react";
import { Loader2, Send } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      message: data.get("message"),
      honeypot: data.get("website"), // hidden field — real users leave this blank
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        setStatus("error");
        setErrorMessage(result.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-teal-200 bg-teal-50 p-8 text-center">
        <h3 className="text-lg font-semibold text-teal-900">Thank you! Message received.</h3>
        <p className="mt-2 text-sm text-slate-600">
          We&apos;ll get back to you shortly at the email address you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-slate-700">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-teal-950 outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email *
          </label>
          <input
            id="email"
            name="email"
            required
            type="email"
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-teal-950 outline-none focus:border-teal-600"
          />
        </div>
      </div>

      <div>
        <label htmlFor="company" className="text-sm font-medium text-slate-700">
          Organization (optional)
        </label>
        <input
          id="company"
          name="company"
          type="text"
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-teal-950 outline-none focus:border-teal-600"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-slate-700">
          How can we help? *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-teal-950 outline-none focus:border-teal-600"
        />
      </div>

      {/* Honeypot field — hidden from real users via CSS, catches basic bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className="text-sm text-terracotta-600">{errorMessage}</p>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn-primary w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
