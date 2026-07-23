export type GuideItem = {
  title: string;
  text: string;
};

export type GuideSection = {
  id: string;
  heading: string;
  intro?: string;
  items?: readonly GuideItem[];
  note?: string;
};

export type GuideSource = {
  label: string;
  publisher: string;
  url: string;
};

export type GuideWorksheet = {
  label: string;
  title: string;
  intro: string;
  rows: readonly { term: string; detail: string }[];
  footnote?: string;
};

export type Guide = {
  slug: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  answer: string;
  updated: string;
  readingTime: string;
  keywords: readonly string[];
  sections: readonly GuideSection[];
  faq: readonly { question: string; answer: string }[];
  sources: readonly GuideSource[];
  worksheet?: GuideWorksheet;
};

export const guides: readonly Guide[] = [
  {
    slug: "enterprise-ai-deployment",
    eyebrow: "企业 AI 部署指南",
    title: "企业 AI 部署怎么开始：从场景诊断到上线验收",
    shortTitle: "企业 AI 部署怎么开始",
    description:
      "一份面向中小企业负责人的 AI 落地指南：如何选择首个场景、准备数据与系统条件、安排试运行，并建立可以检查的验收标准。",
    answer:
      "企业 AI 部署不应从购买模型开始，而应先选定一个有业务负责人、有真实输入、有明确输出、能小范围试运行的流程。首个项目的目标不是覆盖全公司，而是让一条流程形成可运行、可接管、可验收的闭环。",
    updated: "2026-07-22",
    readingTime: "约 8 分钟",
    keywords: ["企业 AI 部署", "企业 AI 落地", "FDE 驻场", "AI 工作流", "AI 项目验收"],
    sections: [
      {
        id: "fit",
        heading: "先判断：这个场景是否值得做",
        intro: "一个适合进入实施的 AI 场景，通常同时满足下面四个条件。缺少其中一项时，先补条件往往比直接开发更省成本。",
        items: [
          { title: "有明确负责人", text: "有人能解释当前流程、协调使用人员，并对最终是否可用作出判断。" },
          { title: "有真实输入", text: "存在订单、会话、文档、表格或系统记录等可供梳理的业务材料。" },
          { title: "有可检查输出", text: "能说清楚系统完成后应该生成什么、更新什么，或者帮助谁完成哪一步。" },
          { title: "允许小范围试跑", text: "可以先在少量数据、少数人员或一个业务环节中验证，再决定是否扩大。" },
        ],
      },
      {
        id: "materials",
        heading: "第一次诊断需要准备什么",
        intro: "不需要先写完整需求文档。把下面几类材料准备到能够共同查看的程度，就足以开始判断。",
        items: [
          { title: "当前流程", text: "用实际步骤说明一项工作从哪里开始、经过谁、在哪些系统里完成。" },
          { title: "样本材料", text: "提供经过授权和必要脱敏的输入、输出样本，用于识别规则与例外。" },
          { title: "系统清单", text: "列出正在使用的客服、ERP、CRM、知识库、表格或内部工具，以及可用接口。" },
          { title: "风险边界", text: "标出哪些内容不能外发、哪些动作必须人工确认、哪些结果需要保留记录。" },
        ],
      },
      {
        id: "delivery",
        heading: "从诊断到上线的五个阶段",
        items: [
          { title: "1. 场景诊断", text: "确认业务目标、现状、数据条件、系统依赖和不做什么，形成实施范围。" },
          { title: "2. 可运行样板", text: "用真实但受控的样本跑通主流程，同时记录失败情况和需要人工判断的位置。" },
          { title: "3. 系统接入", text: "连接经授权的数据与系统，把 AI 输出放回员工实际使用的工作入口。" },
          { title: "4. 试运行", text: "让真实使用人员参与，观察准确性、异常、人工接管和维护成本。" },
          { title: "5. 验收交接", text: "按照启动前约定的场景和交付物检查，并交付操作、权限与维护说明。" },
        ],
      },
      {
        id: "deployment",
        heading: "云端、专有环境还是私有化",
        intro: "部署方式不是越重越好。应根据数据敏感性、现有基础设施、模型选择、访问范围和内部维护能力共同决定。",
        items: [
          { title: "云端服务", text: "适合允许使用外部服务、希望快速验证、内部运维资源有限的场景。" },
          { title: "专有环境", text: "适合需要独立权限、网络和数据边界，但仍希望减少底层运维负担的项目。" },
          { title: "私有化部署", text: "适合有明确合规要求、具备基础设施和维护能力，并愿意承担持续运维成本的企业。" },
        ],
        note: "是否能够私有化不等于是否应该私有化。应把模型更新、监控、备份、安全修复和故障责任一起纳入判断。",
      },
      {
        id: "acceptance",
        heading: "验收不要只看一次演示",
        intro: "可持续运行的验收标准，至少要覆盖正常流程、异常流程、人工接管和后续维护。",
        items: [
          { title: "任务完成", text: "系统能否在约定的输入条件下完成目标步骤，并输出可用结果。" },
          { title: "失败处理", text: "输入不完整、知识冲突、接口不可用或模型不确定时，系统如何提示和降级。" },
          { title: "人工责任", text: "哪些动作由系统建议、哪些可以自动执行、哪些必须由人确认。" },
          { title: "可追踪维护", text: "知识、规则、权限和版本由谁更新，发生问题时能否定位到原因。" },
        ],
      },
    ],
    faq: [
      { question: "小公司也适合做企业 AI 部署吗？", answer: "适合，但应从一个高频、边界清楚的流程开始。团队规模不是决定因素，是否有负责人、真实材料和试运行条件更重要。" },
      { question: "需要先买模型或服务器吗？", answer: "通常不需要。应先完成场景与数据评估，再根据调用规模、数据边界和维护能力选择模型及部署方式。" },
      { question: "首个 AI 项目应该覆盖多少流程？", answer: "建议先闭环一条流程。一次覆盖太多岗位和系统，会让需求、责任和验收标准同时失焦。" },
      { question: "如何判断项目可以扩大？", answer: "试运行后，应确认主要任务能够完成、异常有处理方式、人工接管清楚、维护责任可承担，再讨论扩大范围。" },
    ],
    sources: [
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "Creating helpful, reliable, people-first content", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
    ],
  },
  {
    slug: "ai-agent-vendor-selection",
    eyebrow: "采购与选型",
    title: "AI Agent 外包服务商怎么选：签约前要问的 10 个问题",
    shortTitle: "AI Agent 服务商怎么选",
    description:
      "企业选择 AI Agent、AI 工作流或定制开发服务商时，应检查哪些能力、合同交付物和风险边界，避免只看演示和模型名称。",
    answer:
      "选择 AI Agent 服务商时，重点不是对方展示了多少模型，而是能否说明真实流程、数据边界、系统接入、人工接管、验收方法和后续维护。一个可靠的方案应把失败情况与双方责任写进交付范围。",
    updated: "2026-07-22",
    readingTime: "约 7 分钟",
    keywords: ["AI Agent 外包", "企业 AI 服务商", "AI 外包公司", "AI 项目选型", "AI 工作流开发"],
    sections: [
      {
        id: "questions",
        heading: "签约前先问这 10 个问题",
        items: [
          { title: "1. 先落哪条流程？", text: "让服务商用你的业务语言描述输入、步骤、使用人和输出，而不是只讲平台能力。" },
          { title: "2. 哪些条件下做不了？", text: "确认数据缺失、接口限制、权限不足和模型不确定时的处理方式。" },
          { title: "3. 需要哪些数据？", text: "问清数据用途、保存位置、访问权限、保留周期和项目结束后的处理。" },
          { title: "4. 如何接入现有系统？", text: "确认使用正式接口、文件交换还是人工中转，以及失败后的恢复方式。" },
          { title: "5. 哪些动作必须人工确认？", text: "涉及价格、承诺、删除、发送、审批或敏感判断时，应有明确接管规则。" },
          { title: "6. 用什么验收？", text: "验收应基于任务和场景样本，不应只看一次准备好的演示。" },
          { title: "7. 谁维护知识和规则？", text: "上线后商品、政策、话术、组织和业务规则都会变化，需要明确维护入口和责任人。" },
          { title: "8. 费用由什么构成？", text: "区分诊断、开发、第三方服务、模型调用、部署、维护和后续变更。" },
          { title: "9. 交付哪些材料？", text: "至少确认系统、配置、操作说明、权限说明、验收记录和维护边界。" },
          { title: "10. 退出时怎么办？", text: "确认数据导出、账号移交、第三方依赖、停服和项目结束后的责任。" },
        ],
      },
      {
        id: "evidence",
        heading: "不要把这些当作充分证据",
        items: [
          { title: "只展示漂亮界面", text: "界面只能证明设计完成，不能证明系统在真实输入和异常情况下可用。" },
          { title: "只报通用准确率", text: "没有样本范围、计算方法和业务上下文的数字，不能替代你的项目验收。" },
          { title: "只强调模型品牌", text: "模型是组件之一；数据、系统连接、责任边界和维护方式同样决定结果。" },
          { title: "只承诺全部自动化", text: "真实流程通常存在例外和责任判断。完全不谈人工接管，往往意味着风险尚未被识别。" },
        ],
      },
      {
        id: "scope",
        heading: "合同和范围中至少写清楚什么",
        items: [
          { title: "目标流程", text: "系统服务的岗位、输入、输出和不包含的事项。" },
          { title: "双方职责", text: "客户提供的数据、接口、测试人员与确认时限，以及服务商负责的开发、部署和支持。" },
          { title: "验收样本", text: "正常、边界和失败场景各用什么材料检查，结果由谁确认。" },
          { title: "变更方式", text: "新增系统、规则或范围如何评估，避免所有变化都被含糊地归入原合同。" },
          { title: "持续费用", text: "模型调用、第三方软件、基础设施、维护和升级是否另行计费。" },
        ],
        note: "服务商无法保证平台收益、审批结果或不存在的业务数据。把不可控结果写成必达承诺，通常不是更可靠的方案。",
      },
    ],
    faq: [
      { question: "AI Agent 外包和普通软件外包有什么不同？", answer: "除了界面与系统开发，还需要持续处理模型不确定性、知识更新、评估样本、人工接管和运行成本。" },
      { question: "可以先要求服务商免费做完整方案吗？", answer: "可以先做范围有限的诊断或样板，但完整流程梳理、数据接入和验收设计本身就是专业工作，应明确边界与成果。" },
      { question: "报价最低的服务商是否更适合试水？", answer: "应比较同一交付范围。低价如果省略系统接入、试运行、交接或维护，最终比较的可能不是同一种服务。" },
      { question: "服务商必须驻场吗？", answer: "不一定。涉及多岗位协同、现场系统或复杂流程时，驻场和深度共创更有价值；边界清楚的单点项目可以远程推进。" },
    ],
    sources: [
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "Secure by Design", publisher: "CISA", url: "https://www.cisa.gov/securebydesign" },
    ],
  },
  {
    slug: "ai-workflow-vs-ai-app",
    eyebrow: "方案对比",
    title: "AI 小程序、AI Agent 与 AI 工作流：企业应该先做哪个",
    shortTitle: "AI 小程序还是 AI 工作流",
    description:
      "从使用入口、流程复杂度、系统接入和责任边界比较 AI 小程序、AI Agent 与 AI 工作流，帮助企业选择第一个可落地项目。",
    answer:
      "如果需求只是让用户在一个入口完成单一、稳定的任务，可以先做 AI 小程序或轻量应用；如果任务跨越多个系统、岗位和判断节点，应先梳理 AI 工作流；AI Agent 适合需要根据上下文选择步骤和工具的流程，但必须保留权限、限制和人工接管。",
    updated: "2026-07-22",
    readingTime: "约 6 分钟",
    keywords: ["AI 小程序开发", "AI 工作流", "AI Agent", "企业 AI 应用", "AI 系统外包"],
    sections: [
      {
        id: "difference",
        heading: "三者解决的问题不同",
        items: [
          { title: "AI 小程序或轻量应用", text: "首先是一个使用入口，适合问答、生成、查询、提交等边界清楚的单一任务。" },
          { title: "AI 工作流", text: "首先是一组业务步骤，负责连接人员、数据、规则和系统，把结果送到下一环节。" },
          { title: "AI Agent", text: "首先是一种执行方式，可以根据上下文选择工具和步骤，适合存在一定变化但仍能定义权限边界的任务。" },
        ],
      },
      {
        id: "choose-app",
        heading: "这些情况可以先做 AI 小程序",
        items: [
          { title: "任务单一", text: "例如查询一类信息、生成固定格式内容或完成一次表单式交互。" },
          { title: "用户明确", text: "使用对象、入口和权限比较清楚，不需要跨多个岗位协作。" },
          { title: "系统连接较少", text: "主要依赖一个知识源或一个接口，失败时也容易回到人工处理。" },
        ],
      },
      {
        id: "choose-workflow",
        heading: "这些情况应该先梳理 AI 工作流",
        items: [
          { title: "跨多个系统", text: "输入来自客服、ERP、CRM、表格或文档，结果还要回写到其他系统。" },
          { title: "跨多个岗位", text: "不同环节需要运营、客服、财务、主管或技术人员参与和确认。" },
          { title: "存在例外和审批", text: "正常步骤之外还有缺失数据、冲突、敏感内容、金额或承诺等需要人工判断。" },
          { title: "结果需要追踪", text: "需要知道谁触发、系统做了什么、为什么转人工以及后续如何复盘。" },
        ],
      },
      {
        id: "agent",
        heading: "什么时候才需要 Agent",
        intro: "当任务无法用一条固定路径完成，但仍能定义允许使用的工具、数据和停止条件时，Agent 才有实际意义。",
        items: [
          { title: "可选步骤", text: "系统需要根据输入决定先查知识、读取文件、调用接口还是向用户追问。" },
          { title: "受限工具", text: "Agent 只能使用经过授权的工具，并受到参数、权限和动作范围限制。" },
          { title: "明确停止条件", text: "遇到不确定、敏感或超出权限的情况时，停止自动执行并交给人。" },
        ],
        note: "Agent 不是“更高级的小程序”。如果流程、数据和权限尚未梳理，增加自主性只会扩大不确定性。",
      },
      {
        id: "path",
        heading: "更稳妥的第一步",
        items: [
          { title: "先画出现有流程", text: "记录真实人员、系统、输入、输出和例外，而不是从理想状态开始。" },
          { title: "选一个闭环", text: "挑选能在有限范围内独立完成、又有明确业务价值的一段流程。" },
          { title: "再决定产品形态", text: "根据使用入口和系统复杂度，决定做轻量应用、工作流还是受限 Agent。" },
        ],
      },
    ],
    faq: [
      { question: "AI 小程序开发一定比 AI 工作流便宜吗？", answer: "不一定。成本取决于数据、接口、权限、复杂度和维护范围，不能只按页面数量判断。" },
      { question: "企业可以直接做多 Agent 系统吗？", answer: "技术上可以，但首个项目更适合先闭环一个流程。多 Agent 会增加协调、评估、权限和故障定位成本。" },
      { question: "已经买了 AI 工具，还需要工作流吗？", answer: "工具解决局部能力，工作流解决能力如何进入岗位、系统和责任链。是否需要取决于当前使用是否已经形成稳定闭环。" },
      { question: "应该先做内部工具还是面向客户的产品？", answer: "通常先从内部、可控、能快速获得反馈的流程验证更稳；面向客户的产品还要额外处理体验、承诺和服务风险。" },
    ],
    sources: [
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
    ],
  },
  {
    slug: "ai-customer-service-deployment",
    eyebrow: "AI 客服落地",
    title: "企业 AI 客服怎么部署：知识、转人工与验收清单",
    shortTitle: "企业 AI 客服部署指南",
    description:
      "AI 客服上线前需要准备哪些商品知识、平台接口、人工接管规则与测试样本，以及如何用真实会话完成试运行和验收。",
    answer:
      "AI 客服部署的核心不是让模型回答所有问题，而是建立可维护的知识来源、明确可回答范围、设计不确定和敏感问题的转人工规则，并用真实会话样本验证。上线后还需要持续更新知识和复盘失败会话。",
    updated: "2026-07-22",
    readingTime: "约 7 分钟",
    keywords: ["AI 客服", "AI 电商客服", "智能客服部署", "客服知识库", "AI 客服转人工"],
    sections: [
      {
        id: "inputs",
        heading: "上线前先准备四类材料",
        items: [
          { title: "商品与服务知识", text: "商品参数、使用方式、适配范围、库存或服务规则，以及内容的维护责任人。" },
          { title: "交易与售后规则", text: "发货、退换、补发、优惠、赔付等规则，并明确哪些内容会因平台或活动变化。" },
          { title: "真实会话样本", text: "覆盖常见问法、口语、省略、错别字、连续追问和典型异常的历史对话。" },
          { title: "人工处理规则", text: "现有客服在什么情况下升级主管、查看订单、作出承诺或结束会话。" },
        ],
      },
      {
        id: "knowledge",
        heading: "知识库不是把文件全部上传",
        intro: "知识进入系统前，需要确认来源、有效期、冲突处理和更新责任。否则 AI 只是更快地重复过期信息。",
        items: [
          { title: "来源可追踪", text: "每条关键规则能回到具体商品、政策、文档或经过确认的运营结论。" },
          { title: "版本可维护", text: "规则变化时能更新或失效旧内容，而不是不断叠加互相冲突的答案。" },
          { title: "范围可限制", text: "不同店铺、商品、地区或活动的知识能够分开使用，避免串用。" },
        ],
      },
      {
        id: "handoff",
        heading: "这些情况应该转人工",
        items: [
          { title: "知识不足或冲突", text: "找不到可靠依据、多个来源不一致，或用户提供的信息不足。" },
          { title: "需要交易判断", text: "涉及改价、赔付、承诺、退款、特殊库存或超出规则的处理。" },
          { title: "敏感与升级会话", text: "投诉、威胁、隐私、平台争议或用户明确要求人工。" },
          { title: "系统状态异常", text: "订单、库存或接口不可用时，不应猜测结果，应说明情况并转交。" },
        ],
      },
      {
        id: "pilot",
        heading: "用真实会话做分阶段试运行",
        items: [
          { title: "离线回放", text: "先用历史会话检查回答依据、拒答、追问和转人工是否符合规则。" },
          { title: "内部辅助", text: "让 AI 先给客服建议，由人工确认后发送，收集错误和知识缺口。" },
          { title: "受控自动接待", text: "只开放边界清楚的问题，并保留一键转人工和会话追踪。" },
          { title: "持续复盘", text: "定期查看失败、转人工、知识更新和用户重复追问，决定下一步是否扩大。" },
        ],
      },
      {
        id: "acceptance",
        heading: "AI 客服验收应该检查什么",
        items: [
          { title: "回答有依据", text: "关键答案来自允许使用且仍然有效的知识，不凭空补全政策或承诺。" },
          { title: "边界执行正确", text: "不该回答、需要追问和必须转人工的会话能按规则处理。" },
          { title: "上下文不串线", text: "不同买家、店铺、商品和会话的信息不会被错误混用。" },
          { title: "运营可以维护", text: "业务人员能够更新知识、查看失败原因并调整规则，而不是每次都依赖开发。" },
        ],
        note: "具体指标和阈值应使用企业自己的会话样本共同确定，不应直接套用无法验证的行业数字。",
      },
    ],
    faq: [
      { question: "AI 客服可以完全替代人工吗？", answer: "不建议把完全替代作为上线前提。更合理的目标是让边界清楚、重复出现的问题由 AI 处理，把不确定和高风险会话交给人。" },
      { question: "没有整理好的知识库能部署吗？", answer: "可以从现有文档和会话开始诊断，但上线前需要完成来源确认、冲突处理和维护责任设计。" },
      { question: "应该先接所有店铺吗？", answer: "建议先选知识相对稳定、会话量和业务负责人都适合试运行的范围，验证后再扩展。" },
      { question: "AI 客服最容易忽略什么？", answer: "通常是知识失效、转人工体验、接口异常和上线后的维护责任，而不是首次演示的回答效果。" },
    ],
    sources: [
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "Secure by Design", publisher: "CISA", url: "https://www.cisa.gov/securebydesign" },
    ],
  },
  {
    slug: "ai-project-acceptance-checklist",
    eyebrow: "项目验收工具",
    title: "企业 AI 项目怎么验收：一份可直接使用的检查清单",
    shortTitle: "企业 AI 项目验收清单",
    description:
      "企业 AI 系统完成演示后，如何用真实样本检查正常流程、失败情况、人工接管、运行记录和维护责任，并形成可以签字确认的验收结果。",
    answer:
      "企业 AI 项目验收应从双方事先确认的业务流程和样本出发，同时检查正常结果、边界输入、失败处理、人工接管、日志追踪与维护方式。一次准备好的演示只能证明系统能够运行，不能替代对真实场景和交付材料的验收。",
    updated: "2026-07-24",
    readingTime: "约 9 分钟",
    keywords: ["企业 AI 项目验收", "AI 系统验收清单", "AI 项目交付", "AI 工作流验收", "AI 项目测试"],
    worksheet: {
      label: "一页验收表",
      title: "开会前先把这六格填完",
      intro: "每一格都应由具体负责人确认，不能只写“效果良好”或“达到预期”。",
      rows: [
        { term: "目标流程", detail: "谁在什么条件下，用系统完成哪一步工作；哪些事项明确不在本次范围内。" },
        { term: "验收样本", detail: "正常、边界、失败和恢复样本分别来自哪里，由谁脱敏并确认可以使用。" },
        { term: "通过标准", detail: "每类样本如何判断通过、条件通过或不通过，是否允许人工修正后继续。" },
        { term: "人工接管", detail: "哪些情况必须停止自动处理，交给哪个岗位，并携带哪些上下文和记录。" },
        { term: "交付材料", detail: "系统、配置、权限、操作说明、测试记录、已知问题和维护说明分别由谁接收。" },
        { term: "上线结论", detail: "通过、带条件通过、整改后复验或暂缓上线，并写明未完成事项和日期。" },
      ],
      footnote: "验收表用于把责任和证据放在同一页，不替代合同、信息安全审查或企业内部审批。",
    },
    sections: [
      {
        id: "scope",
        heading: "先固定验收对象，不要临场改题",
        intro: "验收开始前，应能用一段话说清楚本次系统服务谁、处理什么输入、输出什么结果，以及什么不属于本次交付。",
        items: [
          { title: "业务流程", text: "写出触发条件、使用岗位、处理步骤和结果去向，避免只用“智能助手”“自动化平台”等宽泛名称。" },
          { title: "版本与环境", text: "记录本次验收使用的系统版本、知识版本、模型或服务配置、接口环境与权限范围。" },
          { title: "排除事项", text: "尚未接入的系统、未覆盖的业务类型和需要后续变更的需求，应明确列为范围外事项。" },
          { title: "确认人员", text: "业务负责人、实际使用人、IT 或安全人员分别确认自己负责的部分，不能只由开发人员自测。" },
        ],
      },
      {
        id: "samples",
        heading: "样本至少覆盖四种情况",
        items: [
          { title: "正常样本", text: "资料完整、规则明确、接口正常，用于确认主流程和基本输出是否可用。" },
          { title: "边界样本", text: "输入含糊、信息缺失、多个规则接近或连续追问，用于检查系统会不会越界补全。" },
          { title: "失败样本", text: "知识冲突、接口超时、权限不足、文件损坏或服务不可用，用于检查提示、降级和责任边界。" },
          { title: "恢复样本", text: "人工补充信息、接口恢复或重新提交后，系统能否从正确位置继续，而不是重复或丢失处理记录。" },
        ],
        note: "验收样本应来自企业自己的真实流程并完成必要授权和脱敏。不能只使用服务商为演示专门准备的理想样本。",
      },
      {
        id: "observe",
        heading: "不仅看答案，还要看过程是否可观察",
        items: [
          { title: "结果可检查", text: "输出内容、格式、写入位置和后续使用方式符合启动前约定。" },
          { title: "依据可追踪", text: "关键回答或判断能回到允许使用的知识、规则、数据或明确的人工输入。" },
          { title: "接管有上下文", text: "转交人工时应保留用户问题、已完成步骤、引用材料和转交原因，避免让人重新问一遍。" },
          { title: "操作有记录", text: "能够查到谁触发、系统做了什么、何时失败、是否重试以及最终由谁确认。" },
        ],
      },
      {
        id: "responsibility",
        heading: "把人的责任写进验收",
        items: [
          { title: "业务负责人", text: "确认流程、规则、结果是否能进入实际工作，并决定哪些边界可以接受。" },
          { title: "实际使用人", text: "用真实任务试跑，反馈系统是否增加额外步骤、是否容易误用以及接管是否顺畅。" },
          { title: "IT 与安全", text: "检查账号、权限、数据流向、日志、备份、接口和故障处理是否符合内部要求。" },
          { title: "交付方", text: "说明已知限制、第三方依赖、持续费用、维护入口和超出范围后的处理方式。" },
        ],
      },
      {
        id: "handover",
        heading: "交付完成不等于代码能运行",
        items: [
          { title: "运行材料", text: "可访问的系统、必要配置、依赖说明、部署或启动方式以及账号权限清单。" },
          { title: "操作材料", text: "面向真实使用人的操作说明、异常处理、人工接管和常见问题。" },
          { title: "验收记录", text: "样本、结果、问题、修复与复验记录，以及双方确认的遗留事项。" },
          { title: "维护材料", text: "知识和规则由谁更新、服务由谁监控、故障找谁、变更如何评估。" },
        ],
      },
      {
        id: "decision",
        heading: "最后只能得出四种结论",
        items: [
          { title: "通过", text: "约定范围内的流程和材料完成，未发现影响上线使用的问题。" },
          { title: "带条件通过", text: "主流程可以使用，但有明确限制、临时人工步骤或限期完成的遗留事项。" },
          { title: "整改后复验", text: "存在影响结果、接管、安全或维护的关键问题，需要修复并重新使用同类样本检查。" },
          { title: "暂缓上线", text: "数据、接口、权限、责任或业务流程尚不具备条件，继续上线会放大风险。" },
        ],
      },
    ],
    faq: [
      { question: "AI 项目可以只看准确率验收吗？", answer: "不建议。准确率必须有样本范围、计算方法和业务上下文，同时还要检查失败处理、人工接管、权限、日志与维护责任。" },
      { question: "验收样本应该由谁提供？", answer: "通常由企业业务团队提供并确认授权范围，交付方协助分类、脱敏和设计测试矩阵，最终样本集应由双方确认。" },
      { question: "第三方模型升级后需要重新验收吗？", answer: "如果升级可能影响输出、工具调用、权限或成本，应进行与影响范围相称的回归测试；关键流程不应默认自动接受变化。" },
      { question: "带条件通过是否等于项目完成？", answer: "只有当条件、责任人、完成日期和限制写清楚时才有意义。未记录的口头承诺不应作为上线依据。" },
      { question: "验收后发现新问题怎么办？", answer: "应按维护与变更机制区分缺陷、配置问题、新需求和第三方故障，并保留问题、处理和复验记录。" },
    ],
    sources: [
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "Artificial Intelligence Risk Management Framework: Generative AI Profile", publisher: "NIST", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" },
      { label: "Secure by Design", publisher: "CISA", url: "https://www.cisa.gov/securebydesign" },
    ],
  },
  {
    slug: "ai-customer-service-launch-checklist",
    eyebrow: "上线前检查",
    title: "AI 客服上线前检查清单：最后 72 小时要确认什么",
    shortTitle: "AI 客服上线前检查清单",
    description:
      "AI 客服已经完成开发和演示后，如何在正式上线前检查知识版本、会话测试、人工接管、监控、回滚和首周运营安排。",
    answer:
      "AI 客服上线前应做一次 Go/No-Go 检查：冻结并标记当前知识版本，用真实会话覆盖正常、模糊、敏感和系统异常，确认人工接管能够收到完整上下文，同时安排监控、暂停开关、回滚方案和首周复盘负责人。",
    updated: "2026-07-24",
    readingTime: "约 8 分钟",
    keywords: ["AI 客服上线清单", "智能客服上线", "AI 客服测试", "AI 客服转人工", "AI 客服验收"],
    worksheet: {
      label: "Go / No-Go 表",
      title: "上线会议只确认这六件事",
      intro: "任一关键项没有负责人或无法现场说明，都不应默认勾选通过。",
      rows: [
        { term: "知识版本", detail: "当前生效的商品、政策、活动和售后规则已标记版本、有效期与维护人。" },
        { term: "测试会话", detail: "正常、模糊、敏感、冲突和接口异常样本已经回放并记录结果。" },
        { term: "人工接管", detail: "转人工条件、接收岗位、排队方式、上下文携带和无人接听时的处理已验证。" },
        { term: "运行开关", detail: "可以按店铺、商品、问题类型或时段限制范围，并能快速暂停自动接待。" },
        { term: "首周值班", detail: "谁看失败会话、谁补知识、谁改规则、谁处理系统问题已有排班或明确责任。" },
        { term: "上线结论", detail: "开放范围、开始时间、观察周期、暂停条件和下一次复盘时间已经记录。" },
      ],
      footnote: "“最后 72 小时”是上线准备阶段的工作名称，不代表所有项目都必须使用固定时长。",
    },
    sections: [
      {
        id: "knowledge-freeze",
        heading: "先冻结一个可追踪的知识版本",
        intro: "上线前继续无序上传文档，会让测试结果失去参照。应先确定本次上线究竟使用哪些内容。",
        items: [
          { title: "来源清单", text: "列出商品资料、服务说明、平台政策、活动规则和历史话术的来源与负责人。" },
          { title: "有效范围", text: "标明知识适用的店铺、商品、地区、渠道和时间，避免不同范围之间串用。" },
          { title: "冲突处理", text: "当多个来源不一致时，确定优先级、停止回答条件和需要谁确认。" },
          { title: "更新入口", text: "运营人员知道在哪里修改、何时生效、如何回退以及修改后需要复测哪些会话。" },
        ],
      },
      {
        id: "conversation-pack",
        heading: "用一组真实会话做最后回放",
        items: [
          { title: "常见问题", text: "检查高频商品、使用、发货和售后问题能否依据当前知识稳定回答。" },
          { title: "模糊表达", text: "覆盖错别字、省略、口语、指代不清和连续追问，观察系统是否先追问而不是猜测。" },
          { title: "敏感问题", text: "覆盖赔付、改价、投诉、隐私、平台争议和用户明确要求人工的情况。" },
          { title: "系统异常", text: "模拟订单、库存或接口不可用，确认系统不会编造状态或无限重试。" },
          { title: "上下文隔离", text: "检查不同买家、商品、店铺和会话之间的信息不会错误混用。" },
        ],
      },
      {
        id: "handoff",
        heading: "人工接管必须走完一整次",
        items: [
          { title: "触发正确", text: "知识不足、敏感规则、交易判断、系统异常和用户要求人工时能够按约定触发。" },
          { title: "信息完整", text: "人工能看到问题、历史会话、已引用知识、已执行动作和转交原因。" },
          { title: "队列清楚", text: "明确进入哪个队列、由谁接、超时怎么办、非工作时间如何提示。" },
          { title: "接回可控", text: "人工处理完成后，是否恢复 AI 接待、何时恢复以及如何避免重复回复都应有规则。" },
        ],
      },
      {
        id: "control",
        heading: "上线范围、暂停和回滚要可操作",
        items: [
          { title: "小范围开放", text: "先限定店铺、商品、问题类型、用户比例或时段，而不是一次打开全部流量。" },
          { title: "暂停条件", text: "连续错误、知识冲突、接口异常、投诉升级或人工队列拥堵达到什么情况时应暂停。" },
          { title: "暂停方式", text: "业务值班人员能否在不等待开发的情况下关闭自动接待或缩小范围。" },
          { title: "回滚内容", text: "知识、规则、配置和接口版本分别如何恢复，回滚后如何验证服务恢复。" },
        ],
      },
      {
        id: "first-week",
        heading: "首周不是观察流量，而是补运行机制",
        items: [
          { title: "每日看失败会话", text: "区分知识缺口、规则问题、接口故障、用户表达和产品能力边界。" },
          { title: "记录转人工原因", text: "不是追求转人工越少越好，而是确认该转的能转、不该转的是否可通过知识或流程改进。" },
          { title: "控制变更节奏", text: "知识和规则修改要有记录，重要变更用同类样本复测后再生效。" },
          { title: "固定复盘会议", text: "业务、客服、运营和技术共同决定扩大范围、继续观察、回退或停止。" },
        ],
        note: "上线初期不要用未经定义的“解决率”“准确率”替代会话复盘。先确保错误能被发现、接管和修正。",
      },
    ],
    faq: [
      { question: "AI 客服上线前需要停止更新知识吗？", answer: "不需要长期停止，但应冻结一个用于验收和首发的版本。上线后的更新需要记录变更、影响范围和必要的回归测试。" },
      { question: "为什么一定要测试人工接管？", answer: "因为高风险和不确定会话最终要由人负责。只验证触发按钮、不验证队列、上下文和接回流程，不能证明接管真正可用。" },
      { question: "可以直接开放全部店铺吗？", answer: "不建议。先选择知识稳定、负责人明确、能够及时复盘的范围，更容易发现问题并控制影响。" },
      { question: "什么情况应该暂停 AI 客服？", answer: "当关键知识冲突、接口持续异常、敏感问题处理错误、人工队列无法承接或无法定位原因时，应缩小范围或暂停。" },
      { question: "上线后最先看哪个指标？", answer: "先看失败和转人工会话是否可发现、可解释、可处理，再结合企业自己的业务目标定义其他指标。" },
    ],
    sources: [
      { label: "Artificial Intelligence Risk Management Framework: Generative AI Profile", publisher: "NIST", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" },
      { label: "OWASP Top 10 for LLM Applications", publisher: "OWASP GenAI Security Project", url: "https://genai.owasp.org/llm-top-10/" },
      { label: "Secure by Design", publisher: "CISA", url: "https://www.cisa.gov/securebydesign" },
    ],
  },
  {
    slug: "fde-on-site-collaboration-process",
    eyebrow: "服务方式",
    title: "FDE 驻场怎么合作：从第一次沟通到上线交接",
    shortTitle: "FDE 驻场合作流程",
    description:
      "企业考虑 FDE 前线部署工程师驻场或深度共创时，第一次沟通要准备什么、现场如何推进、双方怎样决策，以及如何完成试运行、验收和交接。",
    answer:
      "FDE 驻场合作不是把一个工程师长期派到客户现场，而是让业务、使用人员、IT 与工程师围绕一条真实流程共同工作：先确认问题和边界，再用真实材料迭代可运行版本，持续记录决策与例外，最后按双方约定的场景完成试运行、验收和维护交接。",
    updated: "2026-07-24",
    readingTime: "约 8 分钟",
    keywords: ["FDE 驻场", "前线部署工程师", "企业 AI 驻场", "AI 项目共创", "企业 AI 落地服务"],
    worksheet: {
      label: "首次沟通卡",
      title: "第一次聊之前准备这六项",
      intro: "不需要先写完整需求书。能把下面六项说明白，就足以判断是否值得进入场景诊断。",
      rows: [
        { term: "真实问题", detail: "当前哪一步最耗时、容易错或无法推进；不要先把问题写成“需要一个 AI Agent”。" },
        { term: "流程负责人", detail: "谁能解释现状、协调使用人员，并对结果是否可用作出判断。" },
        { term: "样本材料", detail: "一组经过授权和必要脱敏的真实输入、输出、异常或历史记录。" },
        { term: "现有系统", detail: "涉及哪些客服、ERP、CRM、知识库、表格、接口和账号权限。" },
        { term: "风险边界", detail: "哪些数据不能外发、哪些动作必须人工确认、哪些结果需要保留审计记录。" },
        { term: "期望结果", detail: "希望哪条流程在什么范围内跑起来，以及准备怎样判断第一阶段是否值得继续。" },
      ],
      footnote: "开工派会先判断条件是否具备；不适合使用 AI 或暂时不值得实施的场景，也应在诊断阶段说明。",
    },
    sections: [
      {
        id: "first-call",
        heading: "第一次沟通先确认是不是同一个问题",
        items: [
          { title: "从现状开始", text: "请实际使用人描述现在怎样完成任务、在哪些系统之间移动、哪里需要反复判断。" },
          { title: "确认业务目标", text: "目标应落到缩短哪一步、减少哪类错误、补齐哪种能力或形成什么可检查输出。" },
          { title: "识别依赖", text: "数据、接口、权限、现场设备、第三方平台和内部审批是否具备条件。" },
          { title: "明确不做什么", text: "不承诺未经验证的效果，不把无负责人、无数据或无验收方式的想法直接进入开发。" },
        ],
      },
      {
        id: "diagnosis",
        heading: "场景诊断输出的是范围，不是 PPT",
        items: [
          { title: "流程图", text: "记录触发、人员、系统、判断点、例外和结果去向，作为后续共同工作的参照。" },
          { title: "样本与规则", text: "整理真实输入输出、知识来源、业务规则和需要人工决定的情况。" },
          { title: "实施边界", text: "确定第一阶段覆盖的岗位、数据、系统和动作，以及明确排除的事项。" },
          { title: "验收草案", text: "在开发前就写出准备使用哪些样本、怎样判断可用、失败时应该发生什么。" },
        ],
      },
      {
        id: "cadence",
        heading: "驻场期间按问题节奏推进，不按工位计时",
        items: [
          { title: "短周期演示", text: "围绕真实流程持续展示可运行版本，让业务人员尽早指出理解偏差。" },
          { title: "现场确认", text: "遇到规则、口径和例外时，由有责任的业务人员及时确认，而不是由工程师代替业务猜测。" },
          { title: "接口协作", text: "IT 或系统负责人参与权限、测试环境、接口、日志和故障处理，避免最后才发现无法接入。" },
          { title: "决策记录", text: "重要范围变化、规则确认、风险接受和暂缓事项都留下简短记录，防止口头结论丢失。" },
        ],
      },
      {
        id: "roles",
        heading: "双方至少需要四种角色",
        items: [
          { title: "业务负责人", text: "决定优先级、协调资源，并对流程和业务结果作最终确认。" },
          { title: "一线使用人", text: "提供真实任务、参与试跑，判断系统是否适合日常工作。" },
          { title: "IT 或安全接口人", text: "处理系统接入、账号权限、数据边界、日志和内部技术要求。" },
          { title: "FDE 工程师", text: "把业务问题转成可运行系统，暴露限制，推进迭代并交付运行和维护材料。" },
        ],
        note: "如果企业只有一个提出想法的人，却没有流程负责人和实际使用人，驻场也无法替代内部决策。",
      },
      {
        id: "pilot",
        heading: "试运行时把例外当成主要工作",
        items: [
          { title: "限定范围", text: "从少量人员、数据或单一环节开始，避免问题还不可见时扩大影响。" },
          { title: "记录失败", text: "区分知识缺口、规则冲突、接口故障、权限问题和超出能力边界的任务。" },
          { title: "人工接管", text: "验证谁能接、收到什么信息、如何继续以及处理完成后系统怎样恢复。" },
          { title: "共同复盘", text: "业务、使用人、IT 与工程师共同决定修正、扩大、保持范围或停止。" },
        ],
      },
      {
        id: "handover",
        heading: "验收和交接要让项目离开个人也能运行",
        items: [
          { title: "按场景验收", text: "用双方确认的正常、边界和失败样本检查，而不是只看最终界面。" },
          { title: "交付运行说明", text: "说明使用方式、账号权限、配置、第三方依赖、故障和暂停方法。" },
          { title: "交付维护边界", text: "知识、规则、系统、模型和接口分别由谁维护，变更如何评估。" },
          { title: "确定后续关系", text: "明确进入持续陪跑、按需支持、内部接管或暂时结束，并记录未完成事项。" },
        ],
      },
    ],
    faq: [
      { question: "FDE 驻场必须每天在办公室吗？", answer: "不一定。驻场形式取决于现场系统、协作密度和项目阶段；关键是工程师能进入真实工作流并及时与有责任的人共同决策。" },
      { question: "没有技术团队可以合作吗？", answer: "可以评估，但企业仍需要业务负责人和实际使用人。涉及内部系统、权限或安全时，还需要能协调相关资源的接口人。" },
      { question: "第一次沟通需要完整需求文档吗？", answer: "不需要。准备真实流程、样本、系统清单、风险边界和期望结果，更有助于判断项目是否值得做。" },
      { question: "驻场周期一般多久？", answer: "没有适用于所有项目的固定周期。周期取决于流程复杂度、数据和接口条件、协作响应、试运行范围及验收要求。" },
      { question: "什么项目不适合直接驻场开发？", answer: "没有负责人、没有真实材料、无法确认权限边界、只需要概念展示或要求在不了解数据前承诺固定效果的项目，不适合直接进入实施。" },
    ],
    sources: [
      { label: "AI Risk Management Framework Playbook", publisher: "NIST", url: "https://airc.nist.gov/airmf-resources/playbook/" },
      { label: "AI Risk Management Framework", publisher: "NIST", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { label: "Secure by Design", publisher: "CISA", url: "https://www.cisa.gov/securebydesign" },
    ],
  },
] as const;

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
