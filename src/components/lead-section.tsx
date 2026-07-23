"use client";

import Link from "next/link";
import { FormEvent, useId, useRef, useState } from "react";
import { getAcquisitionContext, trackAcquisitionEvent } from "@/lib/acquisition";

type Status = "idle" | "pending" | "success" | "error";
export type LeadIntent = "enterprise-diagnosis" | "ai-support-design-partner";

export function LeadSection({
  title,
  description,
  source,
  note,
  intent = "enterprise-diagnosis",
}: {
  title: string;
  description: string;
  source: string;
  note?: string;
  intent?: LeadIntent;
}) {
  const inputId = useId();
  const platformId = `${inputId}-platform`;
  const problemId = `${inputId}-problem`;
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const started = useRef(false);
  const isDesignPartner = intent === "ai-support-design-partner";

  function trackFormStart() {
    if (started.current) return;
    started.current = true;
    trackAcquisitionEvent("lead_form_start", source);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const contact = String(formData.get("contact") ?? "").trim();
    const platform = String(formData.get("platform") ?? "").trim();
    const problem = String(formData.get("problem") ?? "").trim();
    const consent = formData.get("consent") === "on";

    if (contact.length < 5 || contact.length > 64) {
      setStatus("error");
      setMessage("请填写有效的手机号或微信号（5–64 个字符）。");
      form.querySelector<HTMLInputElement>("[name=contact]")?.focus();
      return;
    }
    if (isDesignPartner && (platform.length < 2 || platform.length > 80)) {
      setStatus("error");
      setMessage("请填写目前主要使用的电商平台。");
      form.querySelector<HTMLInputElement>("[name=platform]")?.focus();
      return;
    }
    if (problem.length < 5 || problem.length > 280) {
      setStatus("error");
      setMessage("请用 5–280 个字符说明一个最想先解决的问题。");
      form.querySelector<HTMLTextAreaElement>("[name=problem]")?.focus();
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("请先阅读并同意隐私政策。");
      form.querySelector<HTMLInputElement>("[name=consent]")?.focus();
      return;
    }

    setStatus("pending");
    setMessage("");
    const acquisition = getAcquisitionContext();
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          contact,
          source,
          intent,
          platform: isDesignPartner ? platform : undefined,
          problem,
          landingPage: acquisition.landingPage,
          referrer: acquisition.referrer,
          utm: acquisition.utm,
          website: String(formData.get("website") ?? ""),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) throw new Error(result.message || "提交失败，请稍后重试。");
      setStatus("success");
      setMessage(
        isDesignPartner
          ? "申请已收到。我们会联系你安排原型演示与适配评估。"
          : "问题已收到。我们会联系你完成首次可行性判断。",
      );
      trackAcquisitionEvent("lead_submission_success", source);
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "提交失败，请稍后重试。");
    }
  }

  return (
    <section className="lead-section" id="consult" aria-labelledby={`${inputId}-title`}>
      <div className="lead-glow" aria-hidden="true" />
      <h2 id={`${inputId}-title`} data-reveal>
        {title}
      </h2>
      <p data-reveal>{description}</p>
      {status === "success" ? (
        <div className="lead-success" role="status">
          <span aria-hidden="true">✓</span>
          {message}
        </div>
      ) : (
        <form className="lead-form" onSubmit={submit} onFocus={trackFormStart} noValidate data-reveal>
          <div className="lead-form-fields">
            <label htmlFor={inputId}>
              手机号或微信
              <input id={inputId} name="contact" autoComplete="tel" placeholder="二选一即可" maxLength={64} />
            </label>
            {isDesignPartner ? (
              <label htmlFor={platformId}>
                主要平台
                <input id={platformId} name="platform" autoComplete="off" placeholder="如淘宝、抖音、小红书" maxLength={80} />
              </label>
            ) : null}
            <label className="lead-problem-field" htmlFor={problemId}>
              {isDesignPartner ? "最想先解决的一个客服问题" : "最想先判断的一个业务问题"}
              <textarea
                id={problemId}
                name="problem"
                placeholder={isDesignPartner ? "例如：售后规则更新后，客服回答经常不一致" : "例如：客服知识分散，想判断是否适合先做一个受控试点"}
                maxLength={280}
                rows={3}
              />
            </label>
          </div>
          <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" disabled={status === "pending"}>
            {status === "pending" ? "正在提交…" : isDesignPartner ? "申请成为 AI 客服设计伙伴" : "提交问题，预约 15 分钟判断"}
          </button>
          <label className="lead-consent">
            <input name="consent" type="checkbox" />
            <span>我已阅读并同意<Link href="/legal#privacy">《隐私政策》</Link>，同意开工派为本次咨询联系我。</span>
          </label>
        </form>
      )}
      <span className={`lead-message ${status === "error" ? "is-error" : ""}`} role="status" aria-live="polite">
        {status === "error" ? message : note || "只收集本次联系所需信息，不索取账号、验证码或客户原始数据"}
      </span>
    </section>
  );
}
