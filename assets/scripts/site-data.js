window.siteData = {
  profile: {
    name: "王天一",
    tagline: "关注 AI 产品、Agent 与真实价值创造",
    intro: "我更感兴趣的是把前沿 AI 能力真正嵌入现实工作流，做出能被别人持续使用的产品。",
    status: "这里放着我的经历、项目作品，以及我对 AI 的长期关注与判断。",
    education: [
      {
        degree: "硕士",
        school: "南加州大学",
        major: "数据科学",
        period: "2026.02 - 2027.07"
      },
      {
        degree: "本科",
        school: "香港中文大学（深圳）",
        major: "金融工程",
        period: "2021.09 - 2025.06"
      }
    ],
    avatar: "/assets/images/avatar.jpg",
    wechatChannel: {
      title: "天一的思考",
      subtitle: "个人公众号｜从初中开始持续写作与记录思考",
      image: "/assets/images/wechat-channel.png",
      articleUrl: "https://mp.weixin.qq.com/s/WlZNMfmnLvUUwjf2Em6sBQ"
    }
  },
  focusAreas: [
    "Agentic AI",
    "群体智能",
    "世界模型",
    "复杂系统"
  ],
  signalStats: [
    {
      value: "4",
      label: "核心实习经历"
    },
    {
      value: "3",
      label: "代表项目"
    },
    {
      value: "1",
      label: "长期写作入口"
    }
  ],
  vision: [
    "Agentic AI 会深度嵌入人类社会，渗透的深度和广度都可能超出想象。",
    "群体智能会显著放大 AI 的能力边界，AI 作为协同社群可能涌现出一定独立性。",
    "世界模型的发展会继续推动具身智能加速，未来 5 到 10 年通用人形机器人的能力会快速跃迁。",
    "我希望开发真正为别人创造价值的 AI 产品，并长期研究复杂系统与涌现。"
  ],
  homeNav: [
    {
      title: "实习经历",
      href: "/experience/",
      description: "美团、ATM、国投、信达等经历，聚焦真实业务问题与结果。"
    },
    {
      title: "项目作品",
      href: "/projects/",
      description: "Paimon Desktop、skill-mcp-agent、ClassAudio 等代表项目。"
    },
    {
      title: "联系方式",
      href: "/contact/",
      description: "邮箱、电话 / 微信，以及进一步沟通入口。"
    }
  ],
  experience: [
    {
      slug: "meituan",
      org: "美团",
      role: "AI/数据产品经理",
      period: "2025.05 - 2025.08",
      keyword: "AI 落地 / 推荐链路",
      title: "在金服场景推动 AI 经营分析与产品推荐落地",
      summary: "围绕经营分析和产品推荐场景，设计并推动 AI 应用落地，提升分析效率并促进推荐转化。",
      highlights: [
        "设计可交付分析报告的 AI 经营分析应用，串联查询、数据处理、异动分析和报告输出链路。",
        "通过 few-shot 提示词工程优化异动识别，报告异常采纳率达到 90%+，召回率接近 100%。",
        "设计画像压缩、产品推荐、场景触达、对客表达的 AI 推荐链路，将历史样本推荐命中率从 58% 提升到 82%。"
      ]
    },
    {
      slug: "atm-capital",
      org: "ATM CAPITAL",
      role: "AI产品实习生",
      period: "2024.12 - 2025.03",
      keyword: "资讯系统 / 产品迭代",
      title: "用 AI 资讯产品提升投研团队的信息获取效率",
      summary: "围绕投资团队获取 AI 行业资讯效率低的问题，主导产品选型、初版智能体搭建和后续迭代。",
      highlights: [
        "主导选型 Coze 平台，自主搭建抓取、筛选、分类、摘要流程，推动智能体初版上线。",
        "构建训练数据并亲自负责模型训练，将资讯召回率从 60% 提升至 100%，分类准确率从 30% 提升至 80%。",
        "基于数据监测推动两轮产品迭代，推出飞书定时推送与深度搜索功能，周活跃覆盖 80% 投研团队。"
      ]
    },
    {
      slug: "sdic",
      org: "国投证券",
      role: "行业分析实习生",
      period: "2024.06 - 2024.09",
      keyword: "研究框架 / 结构化资料",
      title: "为电力行业深度研究搭建信息与分析支撑",
      summary: "面向电力行业研究需求增长的背景，搭建结构化资料库并输出专题研究成果。",
      highlights: [
        "搜集整合 30+ 政策 / 行研报告与 10+ 家上市公司资料，搭建结构化数据库。",
        "主导完成电力改革与信息化专题报告，形成政策、市场、标的三层递进框架。",
        "研究成果多次被组会引用，并作为深度报告参考资料使用。"
      ]
    },
    {
      slug: "cinda",
      org: "信达澳亚基金",
      role: "研究咨询部实习生",
      period: "2023.06 - 2023.09",
      keyword: "行业研究 / 财务分析",
      title: "参与行业研究与财务分析支持",
      summary: "在分析师指导下参与行业研究报告撰写，并整理财务分析材料。",
      highlights: [
        "撰写啤酒行业研究报告，梳理头部企业发展战略与产品价格带数据。",
        "参考美日不同价格段产量时间序列，分析啤酒行业向高端化发展的趋势。",
        "结合路演与财报信息，绘制公司财务数据分析表。"
      ]
    }
  ],
  projects: [
    {
      slug: "paimon-desktop",
      name: "Paimon Desktop",
      subtitle: "桌面 AI 操作系统",
      period: "2026.02 - 2026.03",
      role: "产品设计与核心实现",
      hook: "把 AI 从对话工具推向任务执行系统。",
      value: "让非技术知识工作者从对话式 AI 走向可交付结果的任务执行系统。",
      summary: "围绕深度研究、信息处理与内容生产场景，打造支持资料收集、整理与文档输出闭环的桌面 AI Agent。",
      image: "/assets/images/project-paimon.png",
      githubUrl: "https://github.com/tianyiwang630-ship-it/Paimon-Desktop.git"
    },
    {
      slug: "skill-mcp-agent",
      name: "skill-mcp-agent",
      subtitle: "轻量级可扩展 AI 系统操作框架",
      period: "2026.01 - 2026.02",
      role: "框架设计与开发",
      hook: "面向自有产品可嵌入、可扩展、可控的 Agent 基础设施。",
      value: "为自有 AI 产品提供可嵌入、可扩展、可控的系统操作 Agent 能力。",
      summary: "实现文件系统操作、命令执行、MCP Server 自动发现和 Skills 动态加载，复刻并重构 Agent 核心能力。",
      image: "/assets/images/project-skillmcp.png",
      githubUrl: "https://github.com/tianyiwang630-ship-it/skill-mcp-agent.git"
    },
    {
      slug: "class-audio",
      name: "ClassAudio",
      subtitle: "课堂转写 + AI 笔记 + 集成问答",
      period: "2025.12 - 2026.01",
      role: "产品设计与应用开发",
      hook: "把课堂音频转成可追问、可结构化吸收的知识流。",
      value: "让英文课堂场景中的术语识别、结构化笔记和即时追问体验显著提升。",
      summary: "通过课堂主题引导与上下文注入提升专业术语识别精度，并将实时转写转化为结构化知识点与问答体验。",
      image: "/assets/images/project-class-audio.png",
      githubUrl: "https://github.com/tianyiwang630-ship-it/ClassAudio---AI-Powered-Intelligent-Classroom-Transcription-System.git"
    }
  ],
  contact: {
    email: "twang121@usc.edu",
    phone: "18923817830",
    githubLabel: "tianyiwang630-ship-it",
    githubUrl: "https://github.com/tianyiwang630-ship-it",
    wechatHint: "电话同微信，可直接联系。"
  }
};
