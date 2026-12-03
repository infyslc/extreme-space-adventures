import { NextResponse, type NextRequest } from "next/server";
import { validateContact } from "@/lib/contact";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000;
const MAX_FILL_MS = 1000 * 60 * 60 * 6;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_MAX;
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const json = (await res.json()) as { success?: boolean };
    return Boolean(json.success);
  } catch {
    return false;
  }
}

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return reply({ ok: false, error: "origin", message: "Request blocked." }, 403);
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "bad-request", message: "We could not read that message." }, 400);
  }

  if (typeof body.website === "string" && body.website.trim() !== "") {
    return reply({ ok: true });
  }

  if (rateLimited(ip)) {
    return reply({ ok: false, error: "rate", message: "That is a lot of messages. Please try again in a few minutes." }, 429);
  }

  const startedAt = Number(body.startedAt);
  const elapsed = Date.now() - startedAt;
  if (!Number.isFinite(startedAt) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) {
    return reply({ ok: false, error: "timing", message: "That was quick. Please read it over and send it again." }, 400);
  }

  const { ok, errors, values } = validateContact(body as Record<string, unknown>);
  if (!ok) return reply({ ok: false, error: "validation", fields: errors, message: "Please check the highlighted fields." }, 422);

  const links = values.message.match(/https?:\/\/|www\./gi) ?? [];
  if (links.length > 2) {
    return reply({ ok: false, error: "links", message: "Please leave out links, or send no more than two." }, 422);
  }

  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : undefined;
  if (!(await verifyTurnstile(token, ip))) {
    return reply({ ok: false, error: "challenge", message: "The spam check did not pass. Please reload and try again." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set. Message from %s <%s>:\n%s", values.name, values.email, values.message);
    }
    return reply({ ok: false, error: "unavailable", message: "Sending from the site is not switched on yet." }, 503);
  }

  const to = process.env.CONTACT_TO_EMAIL || SITE.email;
  const from = process.env.CONTACT_FROM_EMAIL || `${SITE.name} <onboarding@resend.dev>`;
  const safeName = values.name.replace(/[\r\n]+/g, " ");
  const subject = `Hello from ${safeName} via ${SITE.name}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject,
        text: `${values.message}\n\n--\nFrom: ${safeName} <${values.email}>\nSent from the ${SITE.name} contact form`,
        html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#111"><p style="white-space:pre-wrap">${esc(values.message)}</p><hr style="border:none;border-top:1px solid #ddd"><p style="color:#555;font-size:14px">From: ${esc(safeName)} &lt;${esc(values.email)}&gt;<br>Sent from the ${esc(SITE.name)} contact form</p></div>`,
      }),
    });
    if (!res.ok) {
      console.error("[contact] Resend responded %s: %s", res.status, await res.text());
      return reply({ ok: false, error: "unavailable", message: "We could not send that just now." }, 502);
    }
    return reply({ ok: true });
  } catch (err) {
    console.error("[contact] Resend request failed", err);
    return reply({ ok: false, error: "unavailable", message: "We could not send that just now." }, 502);
  }
}

export function GET() {
  return reply({ ok: false, error: "method" }, 405);
}
