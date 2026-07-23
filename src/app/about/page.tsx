import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AcquisitionLink } from "@/components/acquisition-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "关于开工派与 CyberPoet LLC",
  description: "开工派由 CyberPoet LLC 运营，提供企业 AI 落地与 FDE 工程师驻场共创服务，并在共创 AI 电商客服产品。",
  alternates: { canonical: "/about" },
};

const principles = [
  ["壹", "先判断值不值得做", "不从模型名称或趋势出发。先理解业务目标、现有流程、数据和系统条件，不适合直接开发的场景会先说明。"],
  ["贰", "交付范围写清楚", "系统、接口、部署、双方职责和验收方式在开工前确认，避免用模糊的“智能化”替代可检查的交付物。"],
  ["叁", "人的责任不能消失", "需要人工判断、审批或承担风险的环节，不因为用了 AI 就被隐藏。产品和流程必须保留人工接管与追踪方式。"],
] as const;

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="about-declaration about-truthful">
          <span className="eyebrow gold">关于开工派</span>
          <h1>让 AI 进入业务现场，<br />也进入验收标准。</h1>
          <p>开工派是由 CyberPoet LLC 运营的企业 AI 落地服务品牌。我们以 FDE（Forward Deployed Engineer，前线部署工程师）驻场或深度共创方式，帮助企业从场景诊断走到系统上线和后续维护。</p>
        </section>

        <section className="about-intro section-split section">
          <div><span className="eyebrow">公司信息</span><h2>CyberPoet LLC</h2></div>
          <div>
            <p>运营品牌：开工派</p>
            <p>产品方向：AI 电商客服（产品共创与设计伙伴招募期）</p>
            <p>创始人：暂不公开</p>
            <p>公开邮箱：<a className="text-link" href="mailto:contact@kaigongpai.com">contact@kaigongpai.com</a></p>
          </div>
        </section>

        <section className="section about-rules">
          <div className="section-heading align-left"><span className="eyebrow">服务原则</span><h2>开工前，先把三件事说清楚</h2></div>
          <div className="rule-grid">
            {principles.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="team-section about-product-band">
          <div className="team-copy">
            <span className="eyebrow">产品共创中</span>
            <h2>AI 客服设计伙伴招募</h2>
            <p>当前有可交互高保真原型和 Cloudflare 开发版 v0.1 纵向切片，尚不是已上线 SaaS。招募愿意从单店、单场景受控试点的商家一起验证。</p>
            <Link className="button button-primary" href="/products/ai-commerce-support">查看招募条件</Link>
          </div>
          <div className="about-product-image">
            <Image src="/assets/product-ui/ai-learning-review-v1.webp" alt="AI 电商客服产品原型，使用模拟数据展示知识确认界面" fill sizes="(max-width: 760px) 100vw, 48vw" />
          </div>
        </section>

        <section className="about-cta">
          <h2>从一个真实业务问题开始</h2>
          <p>不需要先准备完整方案。说明当前流程、卡点和系统条件，我们先判断是否适合继续。</p>
          <div className="button-row"><AcquisitionLink className="button button-gold" href="/#consult" trackingSource="about-diagnosis">做场景判断</AcquisitionLink><a className="button button-outline-light" href="mailto:contact@kaigongpai.com">发送邮件</a></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
