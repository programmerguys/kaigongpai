import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AcquisitionLink } from "@/components/acquisition-link";
import { LeadSection } from "@/components/lead-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: { absolute: "开工派 AI 电商客服原型演示｜产品共创与设计伙伴招募" },
  description:
    "查看开工派 AI 电商客服高保真原型和 Cloudflare 开发版 v0.1 可演示纵向切片。页面使用模拟数据，不代表真实平台接入或已上线 SaaS。",
  alternates: { canonical: "/demos/ai-commerce-support" },
  openGraph: {
    type: "website",
    title: "开工派 AI 电商客服原型演示｜产品共创与设计伙伴招募",
    description: "公开查看产品原型、Cloudflare 开发版 v0.1 可演示路径与仍需平台验证的边界。",
    url: `${siteUrl}/demos/ai-commerce-support`,
    images: [{ url: "/assets/product-ui/operations-dashboard-v1.webp", alt: "开工派 AI 电商客服运营工作台" }],
  },
};

const demoScreens = [
  {
    index: "01",
    eyebrow: "知识进入系统",
    title: "先让运营确认，再交给 AI 使用",
    description:
      "高保真原型用于讨论知识确认体验；Cloudflare 开发版 v0.1 可以演示人工回复生成待确认知识、确认后再用模拟问题试聊命中。",
    image: "/assets/product-ui/ai-learning-review-v1.webp",
    alt: "开工派 AI 电商客服知识学习与运营人员确认界面",
    checks: ["开发版切片能生成待确认知识", "确认后才能用于下一次试聊", "真实商品知识导入方式仍需评估"],
  },
  {
    index: "02",
    eyebrow: "人工接管",
    title: "拿不准的会话，把上下文一起交给人",
    description:
      "Cloudflare 开发版 v0.1 可以在模拟会话里演示风险或低置信问题转人工。页面不连接真实买家消息，真实平台转接方式仍需平台验证。",
    image: "/assets/product-ui/buyer-profile-v2.webp",
    alt: "开工派 AI 电商客服转人工时展示买家问题与会话上下文",
    checks: ["可演示风险与低置信转人工", "可演示人工回复进入知识确认", "不代表真实平台消息已接入"],
  },
  {
    index: "03",
    eyebrow: "运营复盘",
    title: "让知识、规则与异常保持可维护",
    description:
      "工作台已有完整高保真交互原型，用于讨论未来的会话、知识和审计工作方式；除 Cloudflare 开发版 v0.1 纵向切片外，其余模块仍是产品蓝图。",
    image: "/assets/product-ui/operations-dashboard-v1.webp",
    alt: "开工派 AI 电商客服运营工作台展示会话、知识和人工接管情况",
    checks: ["原型可以浏览和交互", "界面数字全部是模拟数据", "模块是否进入实现由共创验证决定"],
  },
] as const;

const workflow = [
  ["壹", "模拟提问", "在 Cloudflare 开发版 v0.1 中输入一个试聊模拟问题，不接收真实平台买家消息。"],
  ["贰", "带来源回答", "确定性检索命中 D1 已确认知识时展示回答和来源；没有可靠依据时不把猜测包装成事实。"],
  ["叁", "风险转人工", "风险或低置信问题进入人工处理路径，当前仅演示本地流程。"],
  ["肆", "形成待确认知识", "人工回复后生成一条待确认知识，不自动把人工话术当成事实。"],
  ["伍", "确认后再试聊", "运营确认知识后，用新的模拟问题验证是否命中，并在 Cloudflare D1 保留会话、知识和审计记录。"],
] as const;

const evidenceGroups = [
  {
    title: "演示输入",
    label: "带什么来",
    items: ["一组真实或经脱敏的商品资料", "三到五个常见买家问题", "一条必须转人工的业务规则", "当前知识和售后规则的维护方式"],
  },
  {
    title: "可观察输出",
    label: "现场看什么",
    items: ["回答是否能对应到已确认知识", "信息不足时是否会追问或停止", "转人工是否携带必要上下文", "运营人员是否能更新知识和规则"],
  },
  {
    title: "验收清单",
    label: "如何判断",
    items: ["典型问题按预期回答或追问", "高风险问题按规则转交人工", "错误和缺失知识能被发现并修正", "权限、记录和维护责任有明确归属"],
  },
  {
    title: "能力边界",
    label: "不承诺什么",
    items: ["不把未经确认的聊天内容当成事实", "不在知识不足时编造商品承诺", "不替代需要人工决策的售后与纠纷处理", "不在接入前承诺固定效果或平台范围"],
  },
] as const;

const faqs = [
  {
    question: "这是真实客户案例吗？",
    answer:
      "不是。这是开工派用于说明当前产品设计和交付方法的公开样板演示，不包含客户名称、客户数据或未经授权的经营结果。真实客户案例只会在获得明确授权并能说明测量口径后发布。",
  },
  {
    question: "演示会直接连接我的店铺吗？",
    answer:
      "目前不会直接连接你的店铺。演示使用模拟数据和 Cloudflare 开发版 v0.1；真实平台接入、消息收发和权限方式尚未作为已完成能力，需要后续平台验证。",
  },
  {
    question: "AI 回答错误怎么办？",
    answer:
      "上线前需要建立知识确认、典型问题测试、人工接管和复盘更新机制。错误不能只靠修改一句提示词解决，应能定位知识来源、适用范围、触发规则和维护责任。",
  },
  {
    question: "哪些问题应该转人工？",
    answer:
      "知识不足、敏感承诺、议价、纠纷、退款判断以及需要业务授权的动作通常应进入人工接管。最终规则要结合你的商品、售后政策、客服团队和风险要求共同确认。",
  },
  {
    question: "演示后如何进入试运行和验收？",
    answer:
      "当前先进行原型演示和适配评估。只有真实实现与平台条件能够支持，并且双方另行确认范围后，才讨论单店、单场景受控试点；本页不承诺固定上线时间。",
  },
] as const;

const demoUrl = `${siteUrl}/demos/ai-commerce-support`;

const demoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${demoUrl}#webpage`,
      url: demoUrl,
      name: "开工派 AI 电商客服原型演示｜产品共创与设计伙伴招募",
      description: "开工派 AI 电商客服高保真原型、Cloudflare 开发版 v0.1 可演示路径与平台验证边界。",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: "AI 电商客服产品原型与设计伙伴共创",
      inLanguage: "zh-CN",
      dateModified: "2026-07-24",
    },
    {
      "@type": "HowTo",
      "@id": `${demoUrl}#workflow`,
      name: "AI 电商客服 Cloudflare 开发版 v0.1 原型演示流程",
      description: "从模拟提问、带来源回答、风险转人工，到人工回复形成待确认知识并在确认后再次试聊。",
      step: workflow.map(([number, name, text], index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: `${number} · ${name}`,
        text,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${demoUrl}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function AiCommerceSupportDemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(demoJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="main-content" className="demo-page">
        <section className="demo-hero">
          <div className="demo-hero-copy">
            <span className="eyebrow gold">产品原型 · 模拟数据 · 非客户案例</span>
            <h1>一条客服会话，<br />如何从知识走到人工接管</h1>
            <p className="demo-hero-lead">
              这页展示可交互高保真原型，以及已在 Cloudflare 开发环境验证的一条 v0.1 纵向切片。它用于产品共创和设计伙伴演示，不是已上线 SaaS，也不连接真实店铺消息。
            </p>
            <div className="button-row">
              <AcquisitionLink className="button button-gold" href="#consult" trackingSource="ai-support-demo-hero">
                申请成为 AI 客服设计伙伴
              </AcquisitionLink>
              <Link className="button button-outline-light" href="/products/ai-commerce-support">查看招募条件</Link>
            </div>
          </div>
          <div className="demo-hero-answer" aria-label="演示适用说明">
            <div>
              <span>当前可演示</span>
              <strong>模拟提问、确定性来源回答、风险转人工、知识确认与 D1 审计</strong>
            </div>
            <div>
              <span>适合谁</span>
              <strong>有稳定咨询、知识分散，并有实际客服或运营人员的商家</strong>
            </div>
            <p>
              以下界面均为产品原型并使用模拟数据。真实平台接入、消息收发、生产安全、效果指标、上线时间和价格都不是当前已完成承诺。
            </p>
          </div>
        </section>

        <section className="demo-intro-strip" aria-label="演示原则">
          <span>模拟提问</span><i>→</i><span>带来源回答</span><i>→</i><span>拿不准就转人工</span><i>→</i><span>人工经验待确认</span>
        </section>

        <section className="demo-screens" aria-labelledby="demo-screens-title">
          <div className="demo-section-heading">
            <span className="eyebrow">产品原型 / 模拟数据</span>
            <h2 id="demo-screens-title">不只看回复，<br />要看整套工作怎样被维护</h2>
            <p>三张界面用于讨论知识确认、人工接管和运营工作方式。只有明确标注的 Cloudflare 开发版 v0.1 纵向切片属于当前可演示实现，其余界面是产品蓝图。</p>
          </div>
          <div className="demo-screen-list">
            {demoScreens.map((screen, index) => (
              <article className={`demo-screen-row ${index % 2 ? "is-reversed" : ""}`} key={screen.index}>
                <div className="demo-screen-copy">
                  <span className="demo-screen-index">{screen.index}</span>
                  <small>{screen.eyebrow}</small>
                  <h3>{screen.title}</h3>
                  <p>{screen.description}</p>
                  <ul>{screen.checks.map((item) => <li key={item}>✓ {item}</li>)}</ul>
                </div>
                <figure className="demo-screen-figure">
                  <Image src={screen.image} alt={screen.alt} fill sizes="(max-width: 760px) 100vw, 54vw" />
                  <figcaption>{screen.eyebrow} · 产品原型 / 模拟数据</figcaption>
                </figure>
              </article>
            ))}
          </div>
        </section>

        <section className="demo-workflow" aria-labelledby="demo-workflow-title">
          <div className="demo-section-heading is-inverse">
            <span className="eyebrow gold">Cloudflare 开发版 v0.1 已验证路径</span>
            <h2 id="demo-workflow-title">从一个模拟问题，<br />到一条确认后的新知识</h2>
            <p>这条纵向切片可以在本地演示；不包含真实平台接入、真实消息自动收发或生产环境承诺。</p>
          </div>
          <ol>
            {workflow.map(([number, title, description]) => (
              <li key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="demo-evidence" aria-labelledby="demo-evidence-title">
          <div className="demo-section-heading">
            <span className="eyebrow">演示与验收</span>
            <h2 id="demo-evidence-title">看得见输入和边界，<br />才谈得上验收</h2>
            <p>演示不是只看一段顺利对话。更重要的是把输入、输出、失败情况、人工责任与维护方式摆在一起检查。</p>
          </div>
          <div className="demo-evidence-grid">
            {evidenceGroups.map((group, index) => (
              <article key={group.title}>
                <span>0{index + 1}</span>
                <small>{group.label}</small>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="demo-guide-bridge">
            <div>
              <span>上线前继续核对</span>
              <strong>AI 客服上线前检查清单</strong>
              <p>用一张 Go / No-Go 表检查知识版本、会话回放、人工接管、暂停回滚与首周复盘。</p>
            </div>
            <Link href="/guides/ai-customer-service-launch-checklist">打开上线清单 →</Link>
          </div>
        </section>

        <section className="demo-faq" id="faq" aria-labelledby="demo-faq-title">
          <div>
            <span className="eyebrow gold">常见问题</span>
            <h2 id="demo-faq-title">先把演示的边界，<br />说清楚</h2>
          </div>
          <div className="demo-faq-list">
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary><span>0{index + 1}</span>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <LeadSection
          title="申请成为 AI 客服设计伙伴"
          description="提交主要平台、一个最痛的客服问题和手机号或微信。我们会联系你安排原型演示与适配评估。"
          source="ai-support-prototype-demo"
          intent="ai-support-design-partner"
          note="公开页面不收集商品资料、账号、Cookie、验证码、Token 或买家原始信息"
        />
      </main>
      <SiteFooter />
    </>
  );
}
