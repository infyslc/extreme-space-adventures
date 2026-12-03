"use client";

import Link from "next/link";
import Script from "next/script";
import { useRef, useState } from "react";
import { CONTACT_LIMITS, validateContact, type ContactErrors } from "@/lib/contact";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error" | "fallback";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [message, setMessage] = useState("");
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState({ name: "", email: "", message: "" });

  function markStart() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    setDraft(values);
    const check = validateContact(values);
    setErrors(check.errors);
    if (!check.ok) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      const first = (["name", "email", "message"] as const).find((k) => check.errors[k]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: String(data.get("website") ?? ""),
          startedAt: startedAt.current || Date.now(),
          turnstileToken: String(data.get("cf-turnstile-response") ?? "") || undefined,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fields?: ContactErrors;
      };
      if (res.ok && json.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      if (json.error === "unavailable") {
        setStatus("fallback");
        return;
      }
      if (json.fields) setErrors(json.fields);
      setStatus("error");
      setMessage(json.message ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "success") {
    return (
      <div className="panel p-8 text-center md:p-12" role="status">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-teal/15 text-teal">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h2 className="display text-3xl">Message received.</h2>
        <p className="lead mx-auto mt-3">Thank you for saying hello. One of the crew will write back as soon as we can.</p>
        <button type="button" className="btn btn-ghost mt-7" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  if (status === "fallback") {
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Hello from ${draft.name || "a visitor"}`)}&body=${encodeURIComponent(draft.message)}`;
    return (
      <div className="panel p-8 md:p-10" role="status">
        <h2 className="display text-2xl">The form is resting. Email works.</h2>
        <p className="lead mt-3">
          The site could not send your message just now, so nothing has gone through yet. Your words are still here. Open
          your email app with them pre-filled, or write to us directly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={href}>
            Email {SITE.email}
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
            Back to the form
          </button>
        </div>
      </div>
    );
  }

  const describe = (k: keyof ContactErrors) => (errors[k] ? `${k}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="panel grid gap-6 p-6 md:p-10" onFocusCapture={markStart}>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-display text-sm font-semibold text-white">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.name}
            defaultValue={draft.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describe("name")}
            className="field"
            placeholder="Ada Lovelace"
          />
          {errors.name && (
            <p id="name-error" className="mt-2 text-sm text-ember">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block font-display text-sm font-semibold text-white">
            Your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.email}
            defaultValue={draft.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describe("email")}
            className="field"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-2 text-sm text-ember">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-display text-sm font-semibold text-white">
          What is on your mind?
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          maxLength={CONTACT_LIMITS.message}
          defaultValue={draft.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describe("message")}
          className="field resize-y"
          placeholder="A question about a flight, a photo, a balloon of your own..."
        />
        {errors.message && (
          <p id="message-error" className="mt-2 text-sm text-ember">
            {errors.message}
          </p>
        )}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {TURNSTILE_SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" />
        </>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p className="text-sm text-faint">We only use your details to reply. See the{" "}
          <Link href="/privacy" className="text-teal underline underline-offset-4 hover:text-white">
            privacy page
          </Link>
          .
        </p>
      </div>

      <div aria-live="assertive" role="alert" className={message && status === "error" ? "rounded-xl border border-ember/50 bg-ember/10 px-4 py-3 text-sm text-[#ffd2c6]" : "sr-only"}>
        {status === "error" ? message : ""}
      </div>
    </form>
  );
}
