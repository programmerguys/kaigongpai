"use client";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const LANDING_KEY = "kaigongpai:first-landing";
const REFERRER_KEY = "kaigongpai:external-referrer";

export type AcquisitionContext = {
  landingPage: string;
  referrer: string;
  utm: Partial<Record<(typeof UTM_KEYS)[number], string>>;
};

function trimValue(value: string, limit: number) {
  return value.trim().slice(0, limit);
}

function currentPath() {
  const url = new URL(window.location.href);
  const safeParams = new URLSearchParams();
  UTM_KEYS.forEach((key) => {
    const value = trimValue(url.searchParams.get(key) ?? "", 120);
    if (value) safeParams.set(key, value);
  });
  const query = safeParams.toString();
  return `${url.pathname}${query ? `?${query}` : ""}`.slice(0, 500);
}

function externalReferrer() {
  if (!document.referrer) return "";
  try {
    const url = new URL(document.referrer);
    if (url.origin === window.location.origin) return "";
    return url.origin.slice(0, 200);
  } catch {
    return "";
  }
}

export function getAcquisitionContext(): AcquisitionContext {
  const path = currentPath();
  const referrer = externalReferrer();

  let landingPage = path;
  let storedReferrer = referrer;
  try {
    landingPage = sessionStorage.getItem(LANDING_KEY) || path;
    storedReferrer = sessionStorage.getItem(REFERRER_KEY) || referrer;
    if (!sessionStorage.getItem(LANDING_KEY)) sessionStorage.setItem(LANDING_KEY, path);
    if (referrer && !sessionStorage.getItem(REFERRER_KEY)) sessionStorage.setItem(REFERRER_KEY, referrer);
  } catch {
    // 隐私模式或存储被禁用时，仍使用当前页面的安全上下文。
  }

  const landingUrl = new URL(landingPage, window.location.origin);
  const utm: AcquisitionContext["utm"] = {};
  UTM_KEYS.forEach((key) => {
    const value = trimValue(landingUrl.searchParams.get(key) ?? "", 120);
    if (value) utm[key] = value;
  });

  return {
    landingPage: landingPage.slice(0, 500),
    referrer: storedReferrer.slice(0, 200),
    utm,
  };
}

export function trackAcquisitionEvent(event: string, source: string) {
  if (typeof window === "undefined") return;
  const payload = JSON.stringify({
    event,
    source,
    pathname: window.location.pathname,
    ...getAcquisitionContext(),
  });

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/events", new Blob([payload], { type: "application/json" }));
    return;
  }

  void fetch("/api/events", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: payload,
    keepalive: true,
  });
}
