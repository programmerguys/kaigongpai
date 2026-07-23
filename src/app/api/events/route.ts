import { NextRequest, NextResponse } from "next/server";

const allowedKeys = new Set(["event", "source", "pathname", "landingPage", "referrer", "utm"]);
const allowedEvents = new Set(["cta_click", "lead_form_start", "lead_submission_success", "checklist_print"]);
const allowedUtmKeys = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]);

function cleanText(value: unknown, limit: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, limit) : "";
}

function safePagePath(value: unknown) {
  const text = cleanText(value, 500);
  if (!text) return "";
  try {
    const url = new URL(text, "https://kaigongpai.com");
    const params = new URLSearchParams();
    allowedUtmKeys.forEach((key) => {
      const item = cleanText(url.searchParams.get(key), 120);
      if (item) params.set(key, item);
    });
    const query = params.toString();
    return `${url.pathname}${query ? `?${query}` : ""}`.slice(0, 500);
  } catch {
    return "";
  }
}

function safeReferrer(value: unknown) {
  try {
    return new URL(cleanText(value, 500)).origin.slice(0, 200);
  } catch {
    return "";
  }
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !requestHost) return true;
  try {
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ ok: false }, { status: 415 });
  }
  if (!isSameOrigin(request)) return NextResponse.json({ ok: false }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!body || Array.isArray(body) || Object.keys(body).some((key) => !allowedKeys.has(key))) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const event = cleanText(body.event, 48);
  const source = cleanText(body.source, 120);
  const pathname = safePagePath(body.pathname);
  const landingPage = safePagePath(body.landingPage);
  const referrer = safeReferrer(body.referrer);
  const rawUtm = body.utm && typeof body.utm === "object" && !Array.isArray(body.utm)
    ? body.utm as Record<string, unknown>
    : {};

  if (!allowedEvents.has(event) || !source || !pathname.startsWith("/")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const utm = Object.fromEntries(
    Object.entries(rawUtm)
      .filter(([key]) => allowedUtmKeys.has(key))
      .map(([key, value]) => [key, cleanText(value, 120)])
      .filter(([, value]) => value),
  );

  console.info(JSON.stringify({
    event: "acquisition_event",
    action: event,
    source,
    pathname,
    landingPage,
    referrer,
    utm,
  }));

  return NextResponse.json({ ok: true });
}
