import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "隐私政策与法律声明",
  description: "开工派官网隐私政策与法律声明，说明 CyberPoet LLC 如何处理咨询信息及网站内容边界。",
  alternates: { canonical: "/legal" },
  robots: { index: false, follow: true },
};

export default function LegalPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="legal-page">
        <header><span className="eyebrow">法律条款</span><h1>隐私政策与法律声明</h1><p>最后更新：2026 年 7 月 22 日</p></header>
        <div className="legal-warning" role="note"><strong>运营与联系信息</strong><p>开工派由 CyberPoet LLC 运营。隐私相关请求可发送至 contact@kaigongpai.com。本页面是官网公开说明，具体项目仍以双方签署的合同和数据处理约定为准。</p></div>

        <article id="privacy">
          <h2>隐私政策</h2>
          <h3>1. 我们收集的信息</h3>
          <p>当你主动提交预约咨询时，我们会处理你填写的手机号或微信号，以及用于识别咨询来源和保障系统安全的来源页面、页面地址、浏览器标识、国家或地区信息和按日哈希处理的 IP 标识。请不要在咨询框中提交账号密码、验证码、身份证件或客户敏感数据。</p>
          <h3>2. 使用目的</h3>
          <p>这些信息仅用于回应 AI 电商客服或企业 AI 项目咨询、安排产品演示、识别重复或异常提交，以及在形成合作后衔接必要的项目沟通。未经另行同意，不将咨询联系方式用于与本次目的无关的营销。</p>
          <h3>3. 保存与安全</h3>
          <p>咨询记录存放在开工派受控的 Cloudflare 数据库和服务链路中，并限制为完成线索处理所需的访问范围。未进入合作的咨询记录原则上保留不超过 180 天；如需履行合同、解决争议或满足法律要求，可能在必要期限内继续保留。</p>
          <h3>4. 你的权利</h3>
          <p>你可以通过 contact@kaigongpai.com 请求查询、更正或删除咨询信息，或撤回后续联系同意。我们会在核验请求人与记录关联后处理。</p>
          <h3>5. 服务提供方与跨区域处理</h3>
          <p>网站使用 Cloudflare 提供的网络、计算和数据存储服务，相关信息可能在服务提供方的全球基础设施中处理。若你不同意通过网站提交，可以改用上述邮箱先行联系，并只提供完成咨询所必需的信息。</p>
        </article>

        <article id="legal-notice">
          <h2>法律声明</h2>
          <h3>1. 内容准确性</h3>
          <p>官网用于说明开工派的服务方向、合作方式与产品能力。具体功能、接入平台、部署方式、价格、周期和效果均取决于项目范围、数据与系统条件，并以双方确认的合同、材料和验收标准为准。网站不以未经验证的通用数据替代项目验收。</p>
          <h3>2. 知识产权</h3>
          <p>开工派品牌、页面设计与自有内容由 CyberPoet LLC 或相应权利人依法享有权利。第三方品牌、商标与资料的权利归各自权利人所有。</p>
          <h3>3. 外部链接</h3>
          <p>网站可能链接到第三方服务；第三方的内容、可用性和数据处理方式由其自身负责。</p>
          <h3>4. 责任边界</h3>
          <p>AI 系统存在错误与不确定性，生产使用必须结合人工复核、权限控制、日志与应急流程。开工派不承诺平台收益、审核结果或绝对无误。</p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
