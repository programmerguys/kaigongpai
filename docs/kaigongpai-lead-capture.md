# 开工派官网线索管道

## 当前状态

- 官网域名：`https://kaigongpai.com`
- Cloudflare Worker：`kaigongpai`
- 线索接口：`POST /api/leads`
- Cloudflare D1：`kaigongpai_leads`
- D1 binding：`LEADS_DB`
- 官网展示联系邮箱：`contact@kaigongpai.com`
- 官网公开手机号：不展示
- 邮件通知目标：由 Worker secret `LEAD_NOTIFY_TO` 保存，不进入公开仓库

## 表单链路

1. 用户在首页、解决方案、产品或指南页面打开对应咨询表单。
2. 企业场景表单提交联系方式与一个业务问题；设计伙伴表单再提交主要平台。
3. OpenNext Route Handler 做字段校验、同源检查、honeypot 过滤、来源记录和 IP 日哈希。
4. 当前 Worker 通过 `LEADS_DB` binding 直接写入 D1 `leads` 表。
5. OpenNext Worker 从 `notifications@kaigongpai.com` 向私有收件箱发送即时提醒。
6. 前端显示「已收到，我们会尽快联系你」。

## 查看线索

默认先看不含联系方式、姓名或需求原文的获客汇总：

```bash
cd /Users/haipro/workspace/kaigongpai
scripts/kaigongpai-acquisition-summary.sh
```

只有在需要跟进具体线索时，才在受控终端中运行明细脚本；不要把输出复制到报告、聊天或 git：

```bash
cd /Users/haipro/workspace/kaigongpai
scripts/list-kaigongpai-leads.sh 20
```

## Cloudflare Email Routing

已启用 `kaigongpai.com` Email Routing。

公开联系入口是 `contact@kaigongpai.com`；实际转发目标属于私有运行配置，不写入公开仓库。

## 通知与安全

- Worker secret `LEAD_NOTIFY_TO` 保存通知目标，不写入 git、公开页面或客户端包。
- Cloudflare `send_email` binding 只允许 `notifications@kaigongpai.com` 作为发件地址。
- D1 始终是线索单一信源；邮件仅用于即时提醒，通知失败不要求访客重复提交。
- 不要把客户联系方式写入 git、公开页面或长期记忆。
