import { NextRequest, NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database } from "@cloudflare/workers-types";

const allowedKeys = new Set([
  "contact",
  "source",
  "intent",
  "platform",
  "problem",
  "landingPage",
  "referrer",
  "utm",
  "website",
]);
const allowedIntents = new Set(["enterprise-diagnosis", "ai-support-design-partner"]);
const allowedUtmKeys = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]);

type LeadRuntimeEnv = {
  LEADS_DB?: D1Database;
  LEAD_HASH_SALT?: string;
  LEAD_NOTIFICATION_EMAIL?: {
    send(message: {
      to: string;
      from: string;
      subject: string;
      text: string;
      html: string;
    }): Promise<unknown>;
  };
  LEAD_NOTIFY_TO?: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
  })[character] ?? character);
}

function safePathname(pageUrl: string) {
  if (!pageUrl) return "unknown";
  try {
    return new URL(pageUrl, "https://kaigongpai.com").pathname.slice(0, 160) || "/";
  } catch {
    return "invalid";
  }
}

function cleanText(value: unknown, limit: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, limit) : "";
}

function safePageUrl(value: string) {
  if (!value) return "";
  try {
    const url = new URL(value, "https://kaigongpai.com");
    const safeParams = new URLSearchParams();
    allowedUtmKeys.forEach((key) => {
      const item = cleanText(url.searchParams.get(key), 120);
      if (item) safeParams.set(key, item);
    });
    const query = safeParams.toString();
    return `${url.pathname}${query ? `?${query}` : ""}`.slice(0, 500);
  } catch {
    return "";
  }
}

function safeReferrer(value: string) {
  try {
    const url = new URL(value);
    return url.origin.slice(0, 200);
  } catch {
    return "";
  }
}

async function sha256Hex(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((item) => item.toString(16).padStart(2, "0")).join("");
}

async function queueLeadNotification(
  contact: string,
  source: string,
  pageUrl: string,
  intent: string,
  platform: string,
  problem: string,
  landingPage: string,
) {
  try {
    const { env, ctx } = await getCloudflareContext({ async: true });
    const runtimeEnv = env as LeadRuntimeEnv;
    if (!runtimeEnv.LEAD_NOTIFICATION_EMAIL || !runtimeEnv.LEAD_NOTIFY_TO) return;

    const createdAt = new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" });
    const text = [
      "开工派官网收到新的预约咨询。",
      `联系方式：${contact}`,
      `咨询类型：${intent}`,
      platform ? `主要平台：${platform}` : "",
      `问题：${problem}`,
      `来源：${source}`,
      `页面：${pageUrl || "未提供"}`,
      `首次落地：${landingPage || "未提供"}`,
      `时间：${createdAt}`,
    ].filter(Boolean).join("\n");

    ctx.waitUntil(
      runtimeEnv.LEAD_NOTIFICATION_EMAIL.send({
        to: runtimeEnv.LEAD_NOTIFY_TO,
        from: "notifications@kaigongpai.com",
        subject: intent === "ai-support-design-partner" ? "开工派官网有新的设计伙伴申请" : "开工派官网有新的场景判断申请",
        text,
        html: `<h2>开工派官网收到新的申请</h2><p><strong>联系方式：</strong>${escapeHtml(contact)}</p><p><strong>咨询类型：</strong>${escapeHtml(intent)}</p>${platform ? `<p><strong>主要平台：</strong>${escapeHtml(platform)}</p>` : ""}<p><strong>问题：</strong>${escapeHtml(problem)}</p><p><strong>来源：</strong>${escapeHtml(source)}</p><p><strong>页面：</strong>${escapeHtml(pageUrl || "未提供")}</p><p><strong>首次落地：</strong>${escapeHtml(landingPage || "未提供")}</p><p><strong>时间：</strong>${escapeHtml(createdAt)}</p>`,
      })
        .then(() => console.info("Lead notification sent"))
        .catch(() => console.error("Lead notification failed")),
    );
  } catch {
    // 线索已写入 D1；通知失败不应让访客重复提交。
  }
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ ok: false, message: "只接受 JSON 请求。" }, { status: 415 });
  }

  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && requestHost) {
    try {
      if (new URL(origin).host !== requestHost) {
        return NextResponse.json({ ok: false, message: "请求来源无效。" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, message: "请求来源无效。" }, { status: 403 });
    }
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "请求内容无效。" }, { status: 400 });
  }

  if (!body || Array.isArray(body) || Object.keys(body).some((key) => !allowedKeys.has(key))) {
    return NextResponse.json({ ok: false, message: "请求字段无效。" }, { status: 400 });
  }

  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const source = typeof body.source === "string" ? body.source.trim() : "";
  const intent = cleanText(body.intent, 48);
  const platform = cleanText(body.platform, 80);
  const problem = cleanText(body.problem, 280);
  const landingPage = safePageUrl(cleanText(body.landingPage, 500));
  const referrer = safeReferrer(cleanText(body.referrer, 200));
  const website = typeof body.website === "string" ? body.website.trim() : "";
  const rawUtm = body.utm && typeof body.utm === "object" && !Array.isArray(body.utm)
    ? body.utm as Record<string, unknown>
    : {};
  const utm = Object.fromEntries(
    Object.entries(rawUtm)
      .filter(([key]) => allowedUtmKeys.has(key))
      .map(([key, value]) => [key, cleanText(value, 120)])
      .filter(([, value]) => value),
  );

  if (website) return NextResponse.json({ ok: true });
  if (
    contact.length < 5
    || contact.length > 64
    || source.length < 1
    || source.length > 120
    || !allowedIntents.has(intent)
    || problem.length < 5
    || problem.length > 280
    || (intent === "ai-support-design-partner" && platform.length < 2)
  ) {
    return NextResponse.json({ ok: false, message: "请检查联系方式、平台和问题后重试。" }, { status: 400 });
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    const runtimeEnv = env as LeadRuntimeEnv;
    if (!runtimeEnv.LEADS_DB) {
      return NextResponse.json({ ok: false, message: "线索接收端尚未配置，请稍后再试。" }, { status: 503 });
    }

    const pageUrl = safePageUrl(request.headers.get("referer") ?? "");
    const needParts = [
      `意向：${intent === "ai-support-design-partner" ? "AI 客服设计伙伴" : "企业 AI 场景可行性判断"}`,
      platform ? `主要平台：${platform}` : "",
      `问题：${problem}`,
      landingPage ? `首次落地：${landingPage}` : "",
      Object.keys(utm).length ? `UTM：${new URLSearchParams(utm).toString()}` : "",
    ].filter(Boolean);
    const createdAt = new Date();
    const leadId = `lead_${createdAt.getTime()}_${crypto.randomUUID().slice(0, 8)}`;
    const country = cleanText(request.headers.get("cf-ipcountry"), 24);
    const ip = cleanText(request.headers.get("cf-connecting-ip"), 80);
    const day = createdAt.toISOString().slice(0, 10);
    const ipHash = ip
      ? await sha256Hex(`${day}:${runtimeEnv.LEAD_HASH_SALT || "kaigongpai-lead-capture"}:${ip}`)
      : "";

    await runtimeEnv.LEADS_DB.prepare(
      `INSERT INTO leads (
        id, created_at, status, source, page_url, name, contact, company, need,
        referrer, user_agent, cf_country, ip_hash
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        leadId,
        createdAt.toISOString(),
        "new",
        source,
        pageUrl || "/",
        "网站访客",
        contact,
        "",
        needParts.join("；"),
        referrer,
        cleanText(request.headers.get("user-agent"), 500),
        country,
        ipHash,
      )
      .run();

    await queueLeadNotification(contact, source, pageUrl, intent, platform, problem, landingPage);
    console.info(JSON.stringify({
      event: "lead_submission_success",
      source,
      pathname: safePathname(pageUrl),
    }));
  } catch {
    console.error(JSON.stringify({
      event: "lead_submission_failure",
      source,
      pathname: safePathname(request.headers.get("referer") ?? ""),
    }));
    return NextResponse.json({ ok: false, message: "暂时无法提交，请稍后重试。" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
