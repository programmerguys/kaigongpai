import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AcquisitionLink } from "@/components/acquisition-link";
import { LeadSection } from "@/components/lead-section";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "AI 电商客服设计伙伴招募｜产品共创与原型演示",
  description: "开工派 AI 电商客服处于产品共创与内测准备阶段。查看 Cloudflare 开发版 v0.1 可演示路径、产品原型和平台验证边界，申请成为设计伙伴。",
  alternates: { canonical: "/products/ai-commerce-support" },
};

const painPoints = [
  ["知识散在不同地方", "商品详情、活动规则、售后口径和优秀客服经验分散在页面、表格与聊天记录里，更新后难以同步。"],
  ["风险问题容易乱承诺", "议价、售后、退款或信息不足的咨询如果没有明确边界，自动回复可能给出不该给出的承诺。"],
  ["人工经验无法回流", "人工处理完问题后，经验常常继续留在聊天里，无法先确认、再变成下一次可复用的知识。"],
] as const;

const prototypeScreens = [
  {
    index: "壹",
    title: "人工回复如何变成待确认知识",
    description: "Cloudflare 开发版 v0.1 可以在模拟会话里把人工回复生成一条待确认知识，确认后再用新的模拟问题试聊命中。",
    bullets: ["当前演示使用试聊模拟输入", "新知识必须由人确认后再使用", "可查看来源与 D1 审计记录"],
    visual: "产品原型 / 模拟数据 · 知识确认",
    image: "/assets/product-ui/ai-learning-review-v1.webp",
    imageAlt: "AI 电商客服高保真产品原型，使用模拟数据展示知识确认界面",
  },
  {
    index: "贰",
    title: "低置信或风险问题如何转给人",
    description: "Cloudflare 开发版 v0.1 可以演示确定性知识检索的带来源回答，并在风险或低置信问题上进入人工处理路径；不连接真实店铺消息。",
    bullets: ["可演示带来源的本地回答", "可演示风险与低置信转人工", "真实平台转接仍需要后续验证"],
    visual: "产品原型 / 模拟数据 · 人工接管",
    image: "/assets/product-ui/buyer-profile-v2.webp",
    imageAlt: "AI 电商客服高保真产品原型，使用模拟数据展示人工接管界面",
  },
  {
    index: "叁",
    title: "未来工作台准备怎样组织会话与知识",
    description: "高保真原型已经形成完整界面和浏览器内交互，用于讨论工作方式；除 Cloudflare 开发版 v0.1 纵向切片外，其余模块仍是产品蓝图。",
    bullets: ["可查看和操作高保真交互原型", "原型数据不代表真实经营结果", "功能范围按设计伙伴反馈继续收敛"],
    visual: "产品原型 / 模拟数据 · 工作台蓝图",
    image: "/assets/product-ui/operations-dashboard-v1.webp",
    imageAlt: "AI 电商客服高保真产品原型，使用模拟数据展示运营工作台",
  },
] as const;

const readinessGroups = [
  {
    label: "当前可演示",
    title: "Cloudflare 开发版 v0.1 纵向切片",
    items: [
      "模拟提问与带来源回答",
      "风险或低置信问题转人工",
      "人工回复生成待确认知识",
      "确认后试聊命中",
      "会话、知识与审计写入 Cloudflare D1",
    ],
  },
  {
    label: "正在实现",
    title: "从纵向切片走向受控试点",
    items: [
      "围绕真实商家问题收敛工作流",
      "补齐知识维护与人工协作体验",
      "定义单店、单场景试点边界",
      "把原型蓝图逐步变成可验证实现",
      "评估生成式模型或 RAG 的真实必要性与质量",
    ],
  },
  {
    label: "需要平台验证",
    title: "尚不能作为已上线能力承诺",
    items: [
      "真实电商平台账号接入",
      "真实买家消息自动接收与发送",
      "生成式模型或 RAG 的生产效果",
      "生产环境安全、多租户与权限",
      "准确率、SLA、转化率与经营结果",
      "固定上线时间与固定价格",
    ],
  },
] as const;

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "开工派 AI 电商客服设计伙伴招募",
  description: "开工派 AI 电商客服处于产品共创与内测准备阶段，提供高保真原型和 Cloudflare 开发版 v0.1 纵向切片演示。",
  url: `${siteUrl}/products/ai-commerce-support`,
  isPartOf: { "@id": `${siteUrl}/#website` },
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "zh-CN",
};

export default function ProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="main-content">
        <section className="product-hero page-section">
          <div className="product-hero-copy">
            <div className="product-status-badges">
              <span>设计伙伴招募</span>
              <span>产品共创中</span>
            </div>
            <h1>让客服知识，<br />不只留在聊天里</h1>
            <p>目前有可交互高保真原型和 Cloudflare 开发版 v0.1 纵向切片，可以演示一条从模拟提问、带来源回答、风险转人工到人工经验回流的闭环；它尚不是已上线 SaaS。</p>
            <div className="button-row">
              <AcquisitionLink className="button button-primary" href="#consult" trackingSource="ai-support-product-hero">
                申请成为 AI 客服设计伙伴
              </AcquisitionLink>
              <Link className="button button-secondary" href="/demos/ai-commerce-support">查看当前原型演示</Link>
            </div>
            <p className="product-scope-note">适合有稳定商品咨询、知识分散、有实际客服或运营人员，并愿意提供脱敏问题、从单店或单场景受控试点的商家。</p>
          </div>
          <div className="commerce-console" aria-label="AI 电商客服产品原型，使用模拟数据">
            <div className="commerce-sidebar">
              <strong>产品原型</strong>
              <span className="active">模拟提问</span>
              <span>来源依据</span>
              <span>待人工处理</span>
            </div>
            <div className="commerce-chat">
              <div className="console-top"><span>模拟数据 · Cloudflare 开发版 v0.1</span><b>可演示</b></div>
              <div className="message buyer">这两款有什么区别？我的情况更适合哪一款？</div>
              <div className="message ai">我可以先依据已确认的模拟商品资料做确定性检索；缺少使用条件，转人工补充确认。</div>
              <div className="message source">回答依据：D1 中的模拟知识条目</div>
              <div className="composer">当前操作：进入人工处理 <span>模拟流程</span></div>
            </div>
          </div>
        </section>

        <section className="section product-pains">
          <SectionHeading eyebrow="为什么需要它" title="客服自动化，难点不只在回复" description="知识是否准确、什么时候转人工、谁来更新规则，决定了产品能否进入真实接待流程。" />
          <div className="pain-grid three-columns">
            {painPoints.map(([title, description], index) => (
              <article className="paper-card" key={title}>
                <span className="serif-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section product-readiness-map" id="capabilities">
          <SectionHeading eyebrow="成熟度边界" title="哪些已经能演示，哪些仍要实现和验证" description="下面按当前事实拆开说明，不把产品原型、在建功能或平台假设包装成已上线能力。" />
          <div className="product-status-grid">
            {readinessGroups.map((group, index) => (
              <article className={`product-status-card status-${index}`} key={group.label}>
                <span>0{index + 1} · {group.label}</span>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section capability-section">
          <SectionHeading eyebrow="原型说明" title="用模拟数据，看清知识与人工协作路径" description="以下图片均为产品原型，不是已上线店铺后台，也不包含真实客户数据或经营指标。" />
          <div className="capability-list">
            {prototypeScreens.map((item, index) => (
              <article className={`capability-row ${index % 2 ? "is-reversed" : ""}`} key={item.index}>
                <div><span className="story-number">{item.index}</span><h3>{item.title}</h3><p>{item.description}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>✓ {bullet}</li>)}</ul></div>
                <div className={`capability-visual visual-${index}`}>
                  <Image className="product-ui-image" src={item.image} alt={item.imageAlt} fill sizes="(max-width: 760px) 100vw, 48vw" />
                  <span className="image-caption">{item.visual}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section" id="workflow">
          <SectionHeading eyebrow="设计伙伴共创流程" title="先演示与适配评估，再决定是否值得试点" inverse />
          <div className="workflow-grid">
            {[
              ["壹", "提交一个问题", "说明主要平台、一个最痛的客服问题和手机号或微信，不提交账号、Cookie、验证码或买家原始信息。"],
              ["贰", "看原型演示", "用模拟数据走完带来源回答、风险转人工、人工经验生成待确认知识的当前纵向切片。"],
              ["叁", "做适配评估", "讨论知识现状、客服团队、平台条件和单店、单场景试点边界，明确当前还做不到什么。"],
              ["肆", "双方决定下一步", "只有真实实现和平台条件能够支持时，才另行确定受控试点范围；本页不承诺上线时间或价格。"],
            ].map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="section pricing-section product-readiness" id="readiness">
          <SectionHeading eyebrow="申请前准备" title="只需要三类最少信息" description="首次申请不索取店铺账号、密码、Cookie、Token、验证码或买家原始信息。" />
          <div className="pricing-grid">
            {[
              ["手机号或微信", "二选一即可，用于联系你安排原型演示与适配评估。"],
              ["主要平台", "说明当前主要经营平台即可，不需要提供账号或任何登录材料。"],
              ["一个客服问题", "写下最想先解决的一个问题；如果需要材料，后续仅使用经授权、必要脱敏的样本。"],
            ].map(([title, description], index) => (
              <article className="price-card" key={title}><span className="serif-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <p className="product-guide-link">
            想先核对知识、转人工和验收条件？
            <Link href="/guides/ai-customer-service-deployment">先读部署指南 →</Link>
            <Link href="/guides/ai-customer-service-launch-checklist">再做上线前检查 →</Link>
          </p>
        </section>

        <LeadSection
          title="申请成为 AI 客服设计伙伴"
          description="目前处于产品共创与内测准备阶段。提交主要平台、一个最痛的客服问题和手机号或微信，我们会联系你安排原型演示与适配评估。"
          source="ai-support-design-partner"
          intent="ai-support-design-partner"
          note="不索取账号密码、Cookie、验证码、Token 或买家原始信息"
        />
      </main>
      <SiteFooter />
    </>
  );
}
