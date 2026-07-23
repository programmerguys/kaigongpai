import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home-hero";
import { HomeSolutions } from "@/components/home-solutions";
import { LeadSection } from "@/components/lead-section";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: { absolute: "开工派｜企业 AI 定制与 FDE 工程师驻场交付" },
  description:
    "开工派是由 CyberPoet LLC 运营的企业 AI 落地服务品牌，以 FDE 工程师驻场和深度共创方式，提供场景诊断、系统开发、上线验收与持续维护。",
  alternates: { canonical: "/" },
};

const deliverySignals = [
  "场景诊断",
  "FDE 工程师驻场",
  "系统开发",
  "上线验收",
  "人工接管",
  "持续维护",
  "AI 电商客服",
  "企业知识库",
  "工作流自动化",
  "部署与治理",
] as const;

const homepageGuides = [
  "ai-project-acceptance-checklist",
  "fde-on-site-collaboration-process",
  "ai-customer-service-launch-checklist",
].flatMap((slug) => {
  const guide = guides.find((item) => item.slug === slug);
  return guide ? [guide] : [];
});

const painPoints = [
  ["壹", "流程明确，系统却接不起来", "业务知道问题在哪里，但数据散在表格、ERP、客服或产线系统里，需要工程实施把模型、数据和流程真正连起来。"],
  ["贰", "演示能跑，生产环境不敢用", "概念验证完成后仍要处理权限、稳定性、人工兜底、审计和验收，才能把试验变成可维护的业务系统。"],
  ["叁", "外部方案太泛，内部没人推进", "通用产品覆盖不了具体规则，内部又缺少专门工程力量，需要有人进入现场，与业务和 IT 一起推进。"],
] as const;

const deliverySteps = [
  {
    number: "壹",
    phase: "场景诊断",
    title: "先把问题说清楚",
    description: "梳理业务目标、现有流程、数据条件、系统接口与风险边界，确认哪些适合用 AI，哪些不值得做。",
    points: ["场景清单与优先级", "依赖条件与风险边界", "双方确认的实施范围"],
  },
  {
    number: "贰",
    phase: "驻场共创",
    title: "和业务一起做出来",
    description: "工程师进入真实工作流，围绕数据、模型、界面和系统连接持续迭代，让一线人员从第一版就参与验证。",
    points: ["可运行系统与迭代记录", "权限与人工兜底规则", "真实使用人员共同试跑"],
  },
  {
    number: "叁",
    phase: "上线交接",
    title: "上线、验收、能维护",
    description: "按双方确认的场景和标准试运行，交付文档、操作方式与维护边界；需要陪跑的项目再进入持续服务。",
    points: ["验收材料与运行说明", "操作交接与维护计划", "后续迭代边界"],
  },
] as const;

const scenarioCards = [
  {
    label: "客服",
    sublabel: "商品与业务知识",
    title: "AI 电商客服产品共创",
    summary: "当前招募设计伙伴：先用模拟问题验证知识来源、风险转人工和人工经验回流，再讨论真实平台条件与受控试点。",
    photo: "电商运营中心现场",
    image: "/assets/scenes/ecommerce-ops.jpg",
    imageAlt: "电商运营团队在工作区查看业务系统",
  },
  {
    label: "履约",
    sublabel: "订单与供应链流程",
    title: "运营、库存与仓配流程",
    summary: "从订单、库存、排程到履约，先识别可以自动化的环节，再决定预测、规则或模型如何进入流程。",
    photo: "电商云仓履约现场",
    image: "/assets/scenes/warehouse-fulfillment.jpg",
    imageAlt: "仓储履约现场的分拣和输送设备",
  },
  {
    label: "内部",
    sublabel: "企业工作台",
    title: "企业知识库与内部 AI 工具",
    summary: "面向内部岗位的助手、工作台和流程自动化，重点处理数据权限、系统连接、人工责任与可维护性。",
    photo: "企业生产调度中心现场",
    image: "/assets/scenes/energy-control-room.jpg",
    imageAlt: "企业生产调度中心的工作现场",
  },
] as const;

const faqs = [
  {
    question: "开工派是什么？",
    answer: "开工派是由 CyberPoet LLC 运营的企业 AI 落地服务品牌。我们以 FDE（前线部署工程师）驻场或深度共创方式，帮助企业把 AI 从方案接进真实业务流程。",
  },
  {
    question: "什么是 FDE 驻场共创？",
    answer: "FDE 是 Forward Deployed Engineer 的缩写。工程师不只远程交付代码，而是进入客户的业务现场，与业务和 IT 团队一起明确问题、开发系统、试运行和验收。具体驻场形式按项目范围确定。",
  },
  {
    question: "什么样的项目适合先聊？",
    answer: "适合已经存在真实流程、数据或系统环境，并且有明确业务负责人参与的项目。如果目标只是做展示、没有可用数据或无法安排业务人员参与，我们会先说明不适合直接进入开发。",
  },
  {
    question: "能否做私有化部署？",
    answer: "可以根据数据敏感性、现有基础设施、模型选择和维护能力评估部署方式。是否采用私有化、专有环境或云服务，需要在场景诊断后写入项目范围。",
  },
  {
    question: "如何报价和验收？",
    answer: "先确认场景、系统接口、数据条件、交付范围与双方职责，再形成报价。验收标准会在项目启动前约定，以能否完成目标流程和约定交付物为准。",
  },
  {
    question: "第一次沟通需要准备什么？",
    answer: "准备一个最想解决的业务问题、当前流程、参与岗位、使用中的系统，以及可提供的数据类型即可。首次沟通用于判断是否值得继续，不要求先整理完整方案。",
  },
] as const;

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "开工派｜企业 AI 定制与 FDE 工程师驻场交付",
      description: "开工派帮助企业把 AI 接进真实业务流程，从场景诊断、系统开发到上线验收和持续维护。",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: [{ "@id": `${siteUrl}/#organization` }, { "@id": `${siteUrl}/#service` }],
      primaryImageOfPage: `${siteUrl}/assets/kaigongpai-gold.png`,
      inLanguage: "zh-CN",
    },
    {
      "@type": "Service",
      "@id": `${siteUrl}/#service`,
      name: "开工派企业 AI 落地与 FDE 驻场共创",
      alternateName: "开工派 FDE 驻场服务",
      description: "从场景诊断、系统开发到上线验收和持续维护的企业 AI 落地服务。",
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "CN",
      serviceType: ["企业 AI 落地", "FDE 工程师驻场", "AI 应用开发", "AI 客服产品共创"],
      url: siteUrl,
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }}
      />
      <main id="main-content">
        <HomeHero />

        <section className="logo-wall" aria-label="开工派交付范围">
          <p>开 工 派 · 从 一 个 真 实 业 务 问 题 开 始</p>
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[...deliverySignals, ...deliverySignals].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}
            </div>
          </div>
        </section>

        <section className="section section-split pain-section" aria-labelledby="fit-title">
          <SectionHeading
            eyebrow="什么时候该开工"
            title={<>缺的不是又一个 AI 概念，<br />而是把它接进业务的人</>}
            description="开工派更适合已经有真实业务问题、现有流程和项目负责人的企业。我们先判断是否值得做，再讨论怎么做。"
            align="left"
          />
          <div className="pain-grid" id="fit-title">
            {painPoints.map(([number, title, description], index) => (
              <article className="paper-card pain-card" data-reveal style={{ transitionDelay: `${index * 80}ms` }} key={number}>
                <span className="serif-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section fde-section" id="service" aria-labelledby="service-title">
          <SectionHeading
            eyebrow="服务模式 · FDE"
            title="三步，把 AI 落进业务"
            description="每个项目的周期、驻场形式和技术方案都取决于实际场景。固定不变的是：先定义问题，再进入系统，最后按约定验收。"
          />
          <div className="step-grid" id="service-title">
            {deliverySteps.map((step, index) => (
              <article className="delivery-step" data-reveal style={{ transitionDelay: `${index * 90}ms` }} key={step.number}>
                <div className="delivery-step-top"><span>{step.number}</span><small>{step.phase}</small></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <ul>{step.points.map((point) => <li key={point}>· {point}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <HomeSolutions />

        <section className="section cases-summary" aria-labelledby="scenarios-title">
          <div className="section-head-row">
            <SectionHeading eyebrow="可评估的场景" title="场景讲得清，才值得开工" align="left" />
            <Link className="text-link" href="/solutions">全部方案 →</Link>
          </div>
          <p className="section-kicker" id="scenarios-title">不从“必须用大模型”出发。先理解人员、数据、规则与系统，再决定使用自动化、检索、预测、视觉或生成式 AI。</p>
          <div className="metric-grid">
            {scenarioCards.map((item, index) => (
              <article className="metric-card" data-reveal style={{ transitionDelay: `${index * 80}ms` }} key={item.title}>
                <div className="metric-photo">
                  <Image className="scene-image" src={item.image} alt={item.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <span className="image-caption">{item.photo}</span>
                </div>
                <strong>{item.label}</strong>
                <p>{item.sublabel}</p>
                <h3>{item.title}</h3>
                <small>{item.summary}</small>
              </article>
            ))}
          </div>
          <blockquote data-reveal>
            “先把能做与不能做说清楚，再让系统进入真实流程。”
            <cite>— 开工派交付原则</cite>
          </blockquote>
        </section>

        <section className="section product-preview" aria-labelledby="product-title">
          <div className="product-copy" data-reveal>
            <span className="eyebrow">产品共创 · 设计伙伴招募</span>
            <h2 id="product-title">先用一个真实客服问题，验证知识与人工接管闭环</h2>
            <p>开工派 AI 电商客服目前有可交互高保真原型和 Cloudflare 开发版 v0.1 纵向切片，尚不是已上线 SaaS。</p>
            <h3>申请成为 AI 客服设计伙伴</h3>
            <p>适合有稳定商品咨询、知识分散、有实际客服或运营人员，并愿意从单店、单场景受控试点的商家。</p>
            <Link className="button button-primary" href="/products/ai-commerce-support">查看招募条件 →</Link>
            <Link className="product-preview-demo-link" href="/demos/ai-commerce-support">查看当前原型演示 →</Link>
          </div>
          <div className="product-console" data-reveal aria-label="开工派 AI 电商客服产品原型，使用模拟数据">
            <div className="console-top"><span>产品原型 · 模拟数据</span><b>开发版 v0.1 可演示</b></div>
            <div className="console-body">
              <aside><strong>当前演示路径</strong><span>模拟提问</span><span>带来源回答</span><span>风险转人工</span><span>知识待确认</span></aside>
              <div className="chat-demo">
                <span className="chat-bubble buyer">这款商品适合什么使用场景？</span>
                <span className="chat-bubble ai">开发版会确定性检索已确认知识；遇到低置信或风险问题时转交人工。</span>
                <small>模拟会话 · 不连接真实店铺或买家消息</small>
              </div>
            </div>
          </div>
        </section>

        <section className="security-section" aria-labelledby="boundary-title">
          <div data-reveal>
            <span className="eyebrow gold">合作边界</span>
            <h2 id="boundary-title">把能做与不能做，<br />在开工前说清楚</h2>
            <p>AI 项目是否有效，取决于业务目标、数据条件、系统环境和团队参与。部署、权限、人工接管和维护责任都应写进项目范围。</p>
          </div>
          <div className="security-grid">
            {[
              ["部署方式", "根据数据敏感性、现有设施和维护能力评估云端、专有环境或私有化方案"],
              ["权限与审计", "按实际系统条件设计访问权限、操作记录和必要的追踪机制"],
              ["人工接管", "不确定、敏感或需要业务决策的动作，明确交由谁确认"],
              ["维护边界", "交付操作说明、知识与规则维护方式，并约定后续迭代责任"],
            ].map(([title, description], index) => (
              <article data-reveal style={{ transitionDelay: `${index * 70}ms` }} key={title}>
                <span>0{index + 1}</span><strong>{title}</strong><small>{description}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-guide-band" aria-labelledby="landing-guides-title">
          <div className="landing-guide-head">
            <span className="landing-kicker light">企业 AI 指南</span>
            <h2 id="landing-guides-title">先把选择题做对，<br />再投入开发</h2>
            <p>围绕企业负责人最常遇到的驻场合作、项目验收和客服上线问题，提供可以直接带进会议的一页清单。</p>
            <Link className="button button-outline-light" href="/guides">查看全部指南</Link>
          </div>
          <div className="landing-guide-list">
            {homepageGuides.map((guide, index) => (
              <Link href={`/guides/${guide.slug}`} key={guide.slug}>
                <span>0{index + 1}</span>
                <small>{guide.eyebrow}</small>
                <strong>{guide.shortTitle}</strong>
                <p>{guide.answer}</p>
                <em>阅读全文 →</em>
              </Link>
            ))}
          </div>
        </section>

        <section className="landing-faq" id="faq" aria-labelledby="faq-title">
          <div className="landing-faq-head">
            <span className="landing-kicker light">常见问题</span>
            <h2 id="faq-title">第一次聊之前，<br />先把这些说明白</h2>
            <p>以下信息更新于 <time dateTime="2026-07-24">2026 年 7 月 24 日</time>。</p>
          </div>
          <div className="landing-faq-list">
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary><span>0{index + 1}</span>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <LeadSection
          title="15 分钟，先判断这个场景值不值得做"
          description="留下一个真实业务问题和手机号或微信。我们先判断负责人、材料、系统条件与试点边界是否具备，再决定要不要继续。"
          source="home-ai-feasibility-check"
          note="不需要完整需求文档；不合适直接开发的场景也会明确说明"
        />
      </main>
      <SiteFooter />
    </>
  );
}
