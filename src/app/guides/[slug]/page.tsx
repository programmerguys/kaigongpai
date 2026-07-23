import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AcquisitionLink } from "@/components/acquisition-link";
import { LeadSection } from "@/components/lead-section";
import { PrintChecklistButton } from "@/components/print-checklist-button";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getGuide, guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site-url";

type GuidePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

function formatGuideDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: [...guide.keywords],
    alternates: { canonical: `/guides/${guide.slug}` },
    authors: [{ name: "开工派", url: `${siteUrl}/about` }],
    openGraph: {
      type: "article",
      title: `${guide.title}｜开工派`,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      publishedTime: `${guide.updated}T00:00:00+08:00`,
      modifiedTime: `${guide.updated}T00:00:00+08:00`,
      section: guide.eyebrow,
      tags: [...guide.keywords],
    },
  };
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleUrl = `${siteUrl}/guides/${guide.slug}`;
  const relatedGuides = guides
    .filter((item) => item.slug !== guide.slug)
    .map((item, index) => ({
      item,
      index,
      score: item.keywords.filter((keyword) => guide.keywords.includes(keyword)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map(({ item }) => item);
  const isCustomerServiceGuide = [
    "ai-customer-service-deployment",
    "ai-customer-service-launch-checklist",
  ].includes(guide.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${articleUrl}#article`,
        headline: guide.title,
        description: guide.description,
        datePublished: `${guide.updated}T00:00:00+08:00`,
        dateModified: `${guide.updated}T00:00:00+08:00`,
        inLanguage: "zh-CN",
        mainEntityOfPage: articleUrl,
        author: { "@id": `${siteUrl}/#organization` },
        publisher: { "@id": `${siteUrl}/#organization` },
        about: [...guide.keywords],
        citation: guide.sources.map((source) => source.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "企业 AI 指南", item: `${siteUrl}/guides` },
          { "@type": "ListItem", position: 3, name: guide.shortTitle, item: articleUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main id="main-content">
        <article className="guide-article">
          <header className="guide-article-hero">
            <nav className="guide-breadcrumb" aria-label="面包屑导航">
              <Link href="/">首页</Link><span>/</span><Link href="/guides">企业 AI 指南</Link><span>/</span><span>{guide.shortTitle}</span>
            </nav>
            <span className="eyebrow gold">{guide.eyebrow}</span>
            <h1>{guide.title}</h1>
            <p className="guide-article-deck">{guide.description}</p>
            <div className="guide-article-meta">
              <span>开工派编辑</span>
              <time dateTime={guide.updated}>更新于 {formatGuideDate(guide.updated)}</time>
              <span>{guide.readingTime}</span>
            </div>
          </header>

          <div className="guide-article-layout">
            <aside className="guide-toc" aria-label="本文目录">
              <strong>本文目录</strong>
              {guide.sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.heading}</a>)}
              <a href="#faq">常见问题</a>
              <a href="#sources">参考来源</a>
            </aside>

            <div className="guide-article-body">
              <section className="guide-direct-answer" aria-labelledby="direct-answer-title">
                <span>先说结论</span>
                <h2 id="direct-answer-title">{guide.shortTitle}</h2>
                <p>{guide.answer}</p>
              </section>

              {isCustomerServiceGuide ? (
                <aside className="guide-product-bridge">
                  <div><span>产品共创中</span><strong>AI 客服设计伙伴招募</strong></div>
                  <p>当前有高保真原型和 Cloudflare 开发版 v0.1 纵向切片，可查看模拟提问、确定性来源回答、风险转人工与知识确认；尚未接入真实平台。</p>
                  <AcquisitionLink href="/products/ai-commerce-support" trackingSource={`guide-${guide.slug}-product-bridge`}>
                    查看招募条件 →
                  </AcquisitionLink>
                </aside>
              ) : null}

              {guide.worksheet ? (
                <section className="guide-worksheet" aria-labelledby="guide-worksheet-title">
                  <header>
                    <span>{guide.worksheet.label}</span>
                    <h2 id="guide-worksheet-title">{guide.worksheet.title}</h2>
                    <p>{guide.worksheet.intro}</p>
                  </header>
                  <dl>
                    {guide.worksheet.rows.map((row, index) => (
                      <div key={row.term}>
                        <dt><small>{String(index + 1).padStart(2, "0")}</small>{row.term}</dt>
                        <dd>{row.detail}</dd>
                      </div>
                    ))}
                  </dl>
                  {guide.worksheet.footnote ? <p className="guide-worksheet-footnote">{guide.worksheet.footnote}</p> : null}
                  <PrintChecklistButton source={`guide-${guide.slug}`} />
                </section>
              ) : null}

              {guide.sections.map((section, sectionIndex) => (
                <section className="guide-content-section" id={section.id} key={section.id}>
                  <div className="guide-section-number">0{sectionIndex + 1}</div>
                  <h2>{section.heading}</h2>
                  {section.intro ? <p className="guide-section-intro">{section.intro}</p> : null}
                  {section.items ? (
                    <div className="guide-item-list">
                      {section.items.map((item) => (
                        <div key={item.title}>
                          <h3>{item.title}</h3>
                          <p>{item.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {section.note ? <aside className="guide-note"><strong>边界提醒</strong><p>{section.note}</p></aside> : null}
                </section>
              ))}

              <section className="guide-content-section guide-faq" id="faq">
                <div className="guide-section-number">FAQ</div>
                <h2>常见问题</h2>
                <div className="guide-faq-list">
                  {guide.faq.map((item, index) => (
                    <details key={item.question} open={index === 0}>
                      <summary>{item.question}</summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="guide-sources" id="sources">
                <h2>参考来源与说明</h2>
                <p>以下官方资料用于校准风险、质量与安全原则；本文中的项目路径和选型建议由开工派结合企业 AI 实施场景整理。</p>
                <ul>
                  {guide.sources.map((source) => (
                    <li key={source.url}><a href={source.url} rel="noreferrer" target="_blank">{source.label}</a><span>{source.publisher}</span></li>
                  ))}
                </ul>
                <p className="guide-source-note">内容不构成对具体项目效果、价格或周期的统一承诺。实际方案以场景诊断、系统条件和双方确认的验收范围为准。</p>
              </section>
            </div>
          </div>
        </article>

        <section className="guide-related" aria-labelledby="related-title">
          <div className="guide-related-head">
            <span className="landing-kicker">继续阅读</span>
            <h2 id="related-title">把下一道选择题也做完</h2>
          </div>
          <div className="guide-related-grid">
            {relatedGuides.map((item) => (
              <Link href={`/guides/${item.slug}`} key={item.slug}>
                <small>{item.eyebrow}</small>
                <strong>{item.shortTitle}</strong>
                <span>阅读全文 →</span>
              </Link>
            ))}
          </div>
        </section>

        <LeadSection
          title={isCustomerServiceGuide ? "申请成为 AI 客服设计伙伴" : "把你的真实流程带过来"}
          description={
            isCustomerServiceGuide
              ? "提交主要平台、一个最痛的客服问题和手机号或微信。我们会联系你安排原型演示与适配评估。"
              : "告诉我们当前怎么做、卡在哪里、谁在使用，我们先做一次 15 分钟可行性判断。"
          }
          source={`guide-${guide.slug}`}
          intent={isCustomerServiceGuide ? "ai-support-design-partner" : "enterprise-diagnosis"}
          note={
            isCustomerServiceGuide
              ? "当前处于产品共创与内测准备阶段，不索取账号或买家原始信息"
              : "首次判断不要求完整需求文档，也不承诺未经诊断的周期或效果"
          }
        />
      </main>
      <SiteFooter />
    </>
  );
}
