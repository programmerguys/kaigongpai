import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AcquisitionLink } from "@/components/acquisition-link";
import { LeadSection } from "@/components/lead-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "企业 AI 解决方案与适用场景",
  description: "开工派从业务流程、数据、系统与人工责任出发，评估客服知识、运营供应链和企业内部工具等 AI 落地场景。",
  alternates: { canonical: "/solutions" },
};

const solutions = [
  {
    id: "service-knowledge",
    number: "壹",
    eyebrow: "客服与知识工作",
    rail: "知识 · 接待 · 人工接管",
    title: "先把知识和责任边界理顺",
    description: "适合商品咨询、内部知识问答、业务规则检索等重复且有知识依据的工作。实施重点不只是生成回答，还包括知识确认、权限、引用依据和人工接管。",
    points: ["确认知识来源、更新责任与失效机制", "区分可自动回答、需要追问和必须转人工的问题", "保留必要的会话、知识变更和人工处理记录"],
    caption: "客服与运营工作场景",
    image: "/assets/scenes/ecommerce-ops.jpg",
    imageAlt: "电商运营人员在工作区处理业务信息",
  },
  {
    id: "operations",
    number: "贰",
    eyebrow: "运营与供应链流程",
    rail: "订单 · 库存 · 排程 · 履约",
    title: "从流程瓶颈，而不是模型名称开始",
    description: "适合已有订单、库存、生产或履约数据，并且能明确业务决策点的团队。先确定哪些环节需要规则、预测、优化或人工判断，再设计系统连接。",
    points: ["梳理现有流程、系统接口与数据质量", "明确模型建议如何进入实际决策和执行", "设计异常处理、人工确认与结果复盘"],
    caption: "仓储履约工作现场",
    image: "/assets/scenes/warehouse-fulfillment.jpg",
    imageAlt: "仓储履约现场的分拣输送设备",
  },
  {
    id: "internal-tools",
    number: "叁",
    eyebrow: "企业内部 AI 工具",
    rail: "助手 · 工作台 · 流程自动化",
    title: "让 AI 进入岗位，而不是增加一个入口",
    description: "适合需要在内部系统、文档和工作流之间完成检索、整理、填报或协同的岗位。目标是减少重复步骤，同时保持权限、审计和人工决策。",
    points: ["围绕具体岗位任务设计界面与步骤", "连接经授权的数据、文档和内部系统", "明确可自动执行与必须由人确认的动作"],
    caption: "企业内部生产调度工作场景",
    image: "/assets/scenes/energy-control-room.jpg",
    imageAlt: "企业生产调度中心的工作现场",
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero compact-hero">
          <span className="eyebrow">解决方案</span>
          <h1>先看真实流程，<br />再决定 AI 怎么进入</h1>
          <p>开工派不预设所有企业都需要同一种模型或产品。我们从业务目标、人员、数据、系统和风险边界出发，判断场景是否值得做以及如何实施。</p>
        </section>

        <nav className="solution-rail" aria-label="解决方案章节">
          {solutions.map((item) => <a href={`#${item.id}`} key={item.id}><span>{item.number}</span><strong>{item.eyebrow}</strong><small>{item.rail}</small></a>)}
        </nav>

        <div className="solution-page-list">
          {solutions.map((item, index) => (
            <section className={`solution-story ${index % 2 ? "is-reversed" : ""}`} id={item.id} key={item.id}>
              <div className="solution-story-copy">
                <span className="story-number">{item.number}</span>
                <span className="eyebrow">{item.eyebrow}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <ul>{item.points.map((point) => <li key={point}>✓ {point}</li>)}</ul>
                <div className="button-row">
                  <AcquisitionLink className="button button-primary" href="#consult" trackingSource={`solutions-${item.id}`}>
                    沟通这个场景
                  </AcquisitionLink>
                  {index === 0 ? <Link className="button button-secondary" href="/products/ai-commerce-support">查看 AI 电商客服</Link> : <Link className="button button-secondary" href="/#service">了解合作方式</Link>}
                </div>
              </div>
              <div className={`story-visual story-${index}`}>
                <Image className="scene-image" src={item.image} alt={item.imageAlt} fill sizes="(max-width: 760px) 100vw, 48vw" />
                <span className="image-caption">{item.caption}</span>
              </div>
            </section>
          ))}
        </div>

        <section className="other-industries solution-boundary">
          <div><span className="eyebrow gold">适用前提</span><h2>行业名称不是答案，实施条件才是</h2></div>
          <div className="other-grid">
            {[
              ["有业务负责人", "需要能说明当前流程、目标和优先级的人参与，而不是把项目完全交给外部团队猜。"],
              ["有可用数据或知识", "数据不必完美，但需要知道在哪里、由谁维护、是否有权限用于本项目。"],
              ["能进入现有系统", "如果结果无法回到员工使用的界面和流程，模型表现再好也难以形成业务价值。"],
            ].map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <LeadSection title="带一个真实流程来聊" description="说明当前怎么做、卡在哪里、谁在使用，我们先判断是否适合进入场景诊断。" source="solutions" />
      </main>
      <SiteFooter />
    </>
  );
}
