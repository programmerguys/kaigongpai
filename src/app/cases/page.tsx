import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "案例材料准备中",
  description: "开工派只发布获得授权且可以说明测量口径的客户案例。当前案例材料正在整理。",
  alternates: { canonical: "/cases" },
  robots: { index: false, follow: true },
};

const caseRequirements = [
  ["问题与基线", "项目开始前的业务流程、问题、数据条件和可比较基线。"],
  ["实施过程", "实际做了什么、连接了哪些系统、有哪些人工环节和限制。"],
  ["结果与口径", "结果如何测量、时间范围是什么、哪些变化不能归因于项目。"],
  ["客户授权", "公司名称、图片、引语和业务信息只在获得明确授权后公开。"],
] as const;

export default function CasesPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero cases-hero honest-cases-hero">
          <span className="eyebrow">客户案例</span>
          <h1>案例材料正在整理</h1>
          <p>开工派不会把设计示意、模拟数字或未经客户授权的内容当作案例。我们只发布能够说明问题、过程、测量口径和限制的真实材料。</p>
        </section>

        <section className="section case-method honest-case-method">
          {caseRequirements.map(([title, description], index) => (
            <article key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{description}</p></article>
          ))}
        </section>

        <section className="case-quote honest-case-note">
          <blockquote>真实案例的价值不在于数字看起来大，而在于采购者能看懂：什么条件下做了什么，结果如何测量，边界在哪里。</blockquote>
          <cite>— 开工派案例发布原则</cite>
        </section>

        <section className="about-cta">
          <h2>先了解我们的服务方式</h2>
          <p>在案例材料公开前，你可以先查看 FDE 合作流程、适用场景与 AI 电商客服产品能力。</p>
          <div className="button-row"><Link className="button button-gold" href="/demos/ai-commerce-support">查看产品原型演示</Link><Link className="button button-outline-light" href="/products/ai-commerce-support">查看设计伙伴招募</Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
