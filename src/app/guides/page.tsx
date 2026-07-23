import type { Metadata } from "next";
import Link from "next/link";
import { LeadSection } from "@/components/lead-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "企业 AI 落地指南与选型知识库",
  description:
    "开工派企业 AI 落地知识库：企业 AI 部署、项目验收、FDE 驻场合作、AI Agent 外包选型、AI 客服部署与上线检查指南。",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "企业 AI 落地指南与选型知识库｜开工派",
    description: "写给企业负责人、总助、运营和技术团队的 AI 部署与选型指南。",
    url: "/guides",
  },
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/guides#collection`,
  url: `${siteUrl}/guides`,
  name: "开工派企业 AI 落地指南",
  description: "面向企业 AI 部署、选型、项目验收、FDE 驻场合作和 AI 客服场景的公开知识库。",
  inLanguage: "zh-CN",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: ["企业 AI 部署", "AI 项目验收", "FDE 驻场", "AI Agent 外包", "AI 工作流", "AI 客服"],
  mainEntity: {
    "@type": "ItemList",
    itemListElement: guides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteUrl}/guides/${guide.slug}`,
      name: guide.title,
    })),
  },
};

export default function GuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="main-content">
        <section className="guide-index-hero">
          <span className="eyebrow gold">开工派知识库</span>
          <h1>企业 AI 落地，<br />先把选择题做对</h1>
          <p>
            写给正在寻找 AI 部署、AI Agent 外包、AI 客服或企业工作流方案的人。
            每篇内容都说明适合谁、需要准备什么、如何验收，以及哪些承诺不应该轻信。
          </p>
          <div className="guide-hero-meta">
            <span>公开阅读</span>
            <span>基于可核验来源</span>
            <span>更新于 2026 年 7 月</span>
          </div>
        </section>

        <section className="guide-index-section" aria-labelledby="guide-list-title">
          <div className="guide-index-heading">
            <span className="landing-kicker">核心指南</span>
            <h2 id="guide-list-title">从项目起点，读到验收边界</h2>
            <p>不是关键词文章库。每篇指南对应企业采购和落地过程中一个真实问题。</p>
          </div>
          <div className="guide-card-grid">
            {guides.map((guide, index) => (
              <article className="guide-card" key={guide.slug}>
                <div className="guide-card-top">
                  <span>0{index + 1}</span>
                  <small>{guide.eyebrow}</small>
                </div>
                <h2><Link href={`/guides/${guide.slug}`}>{guide.shortTitle}</Link></h2>
                <p>{guide.description}</p>
                <div className="guide-card-keywords" aria-label="主题关键词">
                  {guide.keywords.slice(0, 3).map((keyword) => <span key={keyword}>{keyword}</span>)}
                </div>
                <Link className="landing-text-link" href={`/guides/${guide.slug}`}>阅读全文 →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="guide-editorial-note" aria-labelledby="editorial-title">
          <div>
            <span className="landing-kicker light">内容原则</span>
            <h2 id="editorial-title">不把搜索优化，写成制造焦虑</h2>
          </div>
          <div>
            <p>开工派不会为了排名虚构案例、客户、资质或行业效果数字。文章中的方法用于帮助企业判断，不替代具体项目的场景诊断、合同范围和验收标准。</p>
            <p>引用外部资料时优先链接官方来源；业务判断会明确写成开工派的实践建议，并标注更新时间。</p>
          </div>
        </section>

        <LeadSection
          title="看完仍不确定，从一个流程开始聊"
          description="说明你想解决的业务问题、当前流程和正在使用的系统，我们先判断适合做应用、工作流还是暂时不做。"
          source="guide-index"
        />
      </main>
      <SiteFooter />
    </>
  );
}
