# 开工派官网

开工派（Kaigongpai）是由 **CyberPoet LLC** 运营的企业 AI 落地服务品牌。本仓库是 `kaigongpai.com` 的独立生产单一信源，包含官网、SEO/GEO、获客转化、D1 migration 和 Cloudflare Workers 部署配置。

## 技术栈

- Next.js 16 App Router
- React 19 + TypeScript strict
- Tailwind CSS 4（基础编译）+ 全站设计 token / 精确 CSS
- ESLint 9
- Cloudflare Workers + OpenNext
- Cloudflare D1 + Email Sending

## 路由

- `/`：首页
- `/products/ai-commerce-support`：AI 客服设计伙伴招募与产品成熟度边界
- `/demos/ai-commerce-support`：产品原型与 Cloudflare 开发版 v0.1 演示说明
- `/solutions`：解决方案
- `/guides`：企业 AI 落地知识中心
- `/guides/enterprise-ai-deployment`：企业 AI 部署指南
- `/guides/ai-agent-vendor-selection`：AI Agent 服务商选型指南
- `/guides/ai-workflow-vs-ai-app`：AI 小程序、工作流与 Agent 对比
- `/guides/ai-customer-service-deployment`：企业 AI 客服部署指南
- `/guides/ai-project-acceptance-checklist`：企业 AI 项目验收清单
- `/guides/ai-customer-service-launch-checklist`：AI 客服上线前检查清单
- `/guides/fde-on-site-collaboration-process`：FDE 驻场合作流程
- `/cases`：客户案例
- `/about`：关于我们
- `/legal`：隐私政策与法律声明示例
- `/api/leads`：预约咨询服务端入口

同时提供 `sitemap.xml`、`robots.txt`、Web App Manifest、Open Graph 图片和 404 页面。

## 本地开发

```bash
npm install
npm run db:migrate:local
npm run dev
```

质量检查：

```bash
npm run lint
npm run build
npm run cf-build
```

Cloudflare Workers 生产预览与部署：

```bash
npm run preview
npm run deploy
```

`wrangler.jsonc` 已固定到开工派所属的个人 Cloudflare 账号，避免误部署到其他组织。部署前仍建议先运行 `npx wrangler whoami` 核对当前 OAuth 主体。

生产入口：

- `https://kaigongpai.com`
- `https://www.kaigongpai.com`
- `https://kaigongpai.haipromail.workers.dev`（备用入口）

根域名与 `www` 通过 Cloudflare Worker Routes 指向同一套 OpenNext 应用。

## 预约咨询

浏览器只请求本站 `/api/leads`。OpenNext Worker 通过 `LEADS_DB` binding 直接写入唯一的 D1 线索库，不再依赖旧 Pages webhook。企业场景表单收集联系方式和一个业务问题；AI 客服设计伙伴表单再收集主要平台。服务端同时记录首访页、白名单 UTM 和外部来源域。

线索成功入库后，OpenNext Worker 通过 Cloudflare Email Sending 发送即时提醒。通知目标以 Worker secret `LEAD_NOTIFY_TO` 保存，不进入客户端包或仓库；发件地址为 `notifications@kaigongpai.com`。

首次初始化或新增 migration：

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

`LEAD_NOTIFY_TO` 与 `LEAD_HASH_SALT` 只通过 Cloudflare Worker secret 配置。

## 内容与收录原则

- 运营主体为 CyberPoet LLC；创始人暂不公开；公开联系方式仅使用 `contact@kaigongpai.com` 和微信二维码，不展示个人手机号
- 公开页面只呈现已经确认的业务事实，不发布未经材料支持的交付数量、客户续约率、价格、试用规则、团队规模、资质或效果指标
- AI 电商客服处于产品共创与设计伙伴招募期；只把高保真原型和 Cloudflare 开发版 v0.1 纵向切片写为可演示证据，不声称真实平台已接入或正式 SaaS 已上线
- `/cases` 在真实案例材料和客户授权齐备前保持 `noindex, follow`，也不进入站点地图
- 首页、产品页、解决方案页、知识页和关于页提供独立标题、描述、Canonical、结构化数据及语义化内容；同时提供 `sitemap.xml`、`robots.txt`、`llms.txt`、Manifest 和静态社交分享图
- 指南页使用服务采购者真实问题组织正文，包含直接答案、适用边界、验收清单、FAQ、更新时间与官方参考来源
- Cloudflare 已启用强制 HTTPS、`www` 到根域名的永久跳转和 Crawler Hints

## 后续需要补齐

- 已获授权的客户名称、Logo、现场图片、项目范围、结果数据及验证方式
- AI 电商客服的真实平台接入范围、产品状态、商业价格、试用规则和服务边界
- 可公开验证的安全、合规或行业资质
- 预约咨询下游去重与线索状态管理机制
- 正式商业运营前的隐私政策与法律声明法务复核

正式项目范围、报价和验收标准以双方合同为准。
