总是中文回复。

这是 `kaigongpai.com` 的独立生产仓库。官网代码、SEO/GEO、获客转化、D1 线索、Cloudflare 配置与部署文档只在这里维护，不在其它 workspace 保留可部署副本。

## 工作方式

- 用户要求直接在 `main` 开发，不创建功能分支；每次改动保持原子提交。
- 生产部署必须来自已经提交并推送的 `main` 精确状态。
- 视觉继续维护红色全屏首屏、毛笔字、客户案例与动态效果，不擅自整体改版。
- 公开事实必须真实、原创、可验证；禁止关键词垃圾页、虚构客户、虚构指标和虚假案例。
- 运营主体是 CyberPoet LLC；创始人暂不公开；公开联系方式使用 `contact@kaigongpai.com`，不公开个人手机号或私人通知邮箱。
- Cloudflare 只允许使用用户个人账号所属资产，禁止使用 Taku 或其它组织资产。
- 凭据、token、Cookie、验证码、`.dev.vars`、`.env`、客户联系方式和 D1 明细不得写入 git、日志、公开文档或页面。

## 产品事实边界

- AI 电商客服的产品实现与能力事实归产品仓库；官网只消费产品任务提供的明确 handoff。
- 当前公开成熟度是「产品共创 / 设计伙伴招募期」，不是已上线 SaaS。
- 当前可说：高保真交互原型、Cloudflare 开发版 v0.1 纵向切片、模拟提问、确定性知识检索的来源回答、风险/低置信转人工、人工回复形成待确认知识、确认后试聊命中、D1 持久化与审计。
- 当前不可说：真实平台已接入、真实消息自动收发、生成式模型/RAG 已上线、认证/正式多租户/SLA/准确率/转化率、客户案例、自动退款赔付、固定上线时间或价格。
- 开发验收地址不是公开 SaaS 入口；是否对外开放必须先取得产品 handoff。

## 发布前验证

至少运行：

```bash
npm run lint
npm run build
npm run cf-build
```

涉及线索链路时，还要使用唯一测试标识验证 D1 与邮件通知，并在完成后精确清理测试记录。

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
