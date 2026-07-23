export const navLinks = [
  { label: "服务方式", href: "/#service" },
  { label: "解决方案", href: "/solutions" },
  { label: "AI 指南", href: "/guides" },
  { label: "关于我们", href: "/about" },
] as const;

export const homeSolutions = [
  {
    name: "电商供应链 · 工厂",
    title: "先找到产线真正卡住的地方",
    description:
      "围绕质检、排产、来单和库存等真实流程，先梳理数据来源、现场规则与现有系统，再判断视觉、预测或自动化应该进入哪一步。",
    points: ["从业务目标与现场流程开始，不先假定必须使用大模型", "评估 MES、ERP、表格与设备数据的接入条件", "按数据敏感性与维护能力选择部署方式"],
    caption: "产业带工厂产线现场",
    image: "/assets/scenes/factory-line.jpg",
    imageAlt: "家居电商代工厂的生产线与现场工程师",
  },
  {
    name: "商家运营 · 店铺",
    title: "把咨询、知识和人工接管连起来",
    description:
      "面向商品知识、售前接待、售后问题和运营复盘，建立可维护的知识体系，让 AI 处理边界清楚的任务，拿不准的及时交给人。",
    points: ["商品、文档和历史话术进入可维护的知识体系", "敏感、不确定或需要决策的会话转交人工", "围绕真实店铺流程评估平台接入与运营方式"],
    caption: "电商运营中心现场",
    image: "/assets/scenes/ecommerce-ops.jpg",
    imageAlt: "电商品牌运营团队与现场工程师",
  },
  {
    name: "仓配物流 · 履约",
    title: "从订单到履约，先梳理每个判断点",
    description:
      "围绕订单、库存、波次、分拣与履约，把人员、规则和系统连接画清楚，再决定使用预测、优化算法还是流程自动化。",
    points: ["识别高频、边界清楚、可小范围试跑的环节", "把异常、权限与人工确认写进实施范围", "用真实场景试运行，并按双方约定标准验收"],
    caption: "电商云仓履约现场",
    image: "/assets/scenes/warehouse-fulfillment.jpg",
    imageAlt: "电商云仓分拣线与现场工程师",
  },
  {
    name: "更多企业场景",
    title: "先诊断，再决定要不要开工",
    description:
      "企业知识库、内部助手、客服、运营和生产流程都可以进入评估，但是否适合实施取决于负责人、真实材料、系统条件与验收方式。",
    points: ["说明当前流程、参与岗位和最想解决的问题", "准备经授权并完成必要脱敏的真实样本", "明确系统接口、数据边界、人工责任与维护人"],
    caption: "企业生产调度中心现场",
    image: "/assets/scenes/energy-control-room.jpg",
    imageAlt: "企业生产调度中心的工作现场",
  },
] as const;

export const footerGroups = [
  {
    title: "服务",
    links: [
      { label: "FDE 驻场共创", href: "/#service" },
      { label: "企业 AI 解决方案", href: "/solutions" },
      { label: "常见问题", href: "/#faq" },
    ],
  },
  {
    title: "产品",
    links: [
      { label: "AI 客服设计伙伴招募", href: "/products/ai-commerce-support" },
      { label: "产品原型演示", href: "/demos/ai-commerce-support" },
    ],
  },
  {
    title: "指南",
    links: [
      { label: "企业 AI 项目验收", href: "/guides/ai-project-acceptance-checklist" },
      { label: "FDE 驻场合作流程", href: "/guides/fde-on-site-collaboration-process" },
      { label: "AI 客服上线检查", href: "/guides/ai-customer-service-launch-checklist" },
    ],
  },
  {
    title: "公司",
    links: [
      { label: "关于开工派", href: "/about" },
      { label: "隐私与法律", href: "/legal" },
    ],
  },
] as const;
