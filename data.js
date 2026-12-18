window.SITE_DATA = {
  meta: {
    email: "wangjq990817@163.com",
    github: "https://github.com/ai-jiaqian",
    scholar: "https://scholar.google.com/citations?user=juEVuhUAAAAJ",
    bilibiliTalk: "https://www.bilibili.com/video/BV1jEZYBaEXn/",
    avatar: "assets/avatar.jpg",
    updatedAt: "2026-12"
  },

  ui: {
    en: {
      pageTitle: "Jiaqian Wang (王嘉乾) — Self-Evolving LLM Agents & Systems",
      nav: {
        about: "About",
        news: "News",
        publications: "Publications",
        systems: "Systems",
        honors: "Honors & Bio"
      },
      hero: {
        namePrimary: "Jiaqian Wang",
        nameSecondary: "王嘉乾",
        roleLines: [
          "Ph.D. Student, School of Cyber Engineering, <strong>Xidian University</strong> (advised by Prof. Yutao Qi)",
          "Visiting Ph.D. Student, School of Artificial Intelligence, <strong>Shanghai Jiao Tong University</strong> (advised by Prof. Muning Wen)"
        ],
        bio: "My research centers on <strong>memory-driven self-evolving LLM agents</strong>—enabling agents to learn continuously from execution feedback via non-parametric runtime reinforcement learning, test-time memory crystallization, and anti-degradation safeguards. I bridge research and real-world systems by deploying these methods into <strong>AI accelerator kernel optimization (Ascend NPU / GPU)</strong> and <strong>enterprise Text-to-SQL & agent platforms</strong>.",
        openNote: "Always happy to connect on LLM agent memory, reinforcement learning, kernel optimization, or research/engineering collaborations.",
        tags: [
          "Self-Evolving Agents",
          "Episodic Memory & RL",
          "NPU Kernel Optimization",
          "Text-to-SQL"
        ],
        actions: {
          scholar: "Google Scholar",
          scholarMeta: "160+ citations",
          github: "GitHub",
          email: "Email",
          copyEmail: "Copy email",
          copied: "Email copied",
          talk: "Talk"
        }
      },
      sections: {
        news: "News",
        publications: "Selected Publications & Preprints",
        pubNote: "* denotes equal contribution or corresponding author where specified. Double-blind manuscripts are listed as arXiv preprints.",
        systems: "Systems, Products & Industry Collaboration",
        education: "Education",
        grants: "Grants & Funding",
        honors: "Honors & Talks"
      },
      filters: {
        all: "All",
        published: "Peer-Reviewed",
        preprint: "Preprints"
      },
      bibCopy: "Copy BibTeX",
      bibCopied: "BibTeX copied",
      bibClose: "Close",
      footer: "Jiaqian Wang · Hosted on GitHub Pages · Last updated"
    },
    zh: {
      pageTitle: "王嘉乾 (Jiaqian Wang) — 自演化大模型智能体与系统",
      nav: {
        about: "简介",
        news: "动态",
        publications: "论文",
        systems: "系统与落地",
        honors: "荣誉与经历"
      },
      hero: {
        namePrimary: "王嘉乾",
        nameSecondary: "Jiaqian Wang",
        roleLines: [
          "<strong>西安电子科技大学</strong> · 网络与信息安全学院 · 博士研究生（导师：戚玉涛教授）",
          "<strong>上海交通大学</strong> · 人工智能学院 · 访问博士生（导师：温睦宁老师）"
        ],
        bio: "我的研究聚焦于<strong>基于可靠记忆的自演化大语言模型智能体</strong>，核心关注真实执行反馈下的非参数运行时记忆强化学习、测试时经验固化（Memory Crystallization）与长程演化防退化机制，并将相关方法落地于 <strong>AI 加速器底层算子自动优化（昇腾 NPU / GPU）</strong> 与 <strong>企业级 Text-to-SQL 及智能体系统</strong>。",
        openNote: "欢迎就大模型智能体记忆、强化学习、底层算子优化或产学研合作交流探讨。",
        tags: [
          "自演化智能体",
          "情景记忆与强化学习",
          "NPU 算子自动优化",
          "Text-to-SQL"
        ],
        actions: {
          scholar: "Google Scholar",
          scholarMeta: "160+ 引用",
          github: "GitHub",
          email: "邮箱",
          copyEmail: "复制邮箱",
          copied: "邮箱已复制",
          talk: "学术报告"
        }
      },
      sections: {
        news: "近期动态",
        publications: "代表论文与预印本",
        pubNote: "注：双盲审稿中稿件仅按 arXiv 预印本形式展示，遵循匿名评审规范。",
        systems: "产品、开源与产学研合作",
        education: "教育背景",
        grants: "科研与算力资助",
        honors: "荣誉奖项与学术报告"
      },
      filters: {
        all: "全部",
        published: "已发表 / 录用",
        preprint: "预印本"
      },
      bibCopy: "复制 BibTeX",
      bibCopied: "已复制 BibTeX",
      bibClose: "关闭",
      footer: "王嘉乾 · 部署于 GitHub Pages · 最近更新"
    }
  },

  news: [
    {
      date: "2026.12",
      en: "<strong>MemQ</strong> (our MemRL follow-up on provenance-DAG credit assignment) accepted to <strong>ICLR 2027</strong>!",
      zh: "MemRL 系列续作 <strong>MemQ</strong> 被 <strong>ICLR 2027</strong> 录用！"
    },
    {
      date: "2026.12",
      en: "Presented <strong>MemRL</strong> at <strong>NeurIPS 2026</strong> in Sydney. Leading our memory-driven kernel optimization collaboration with HiSilicon toward its upcoming preprint release.",
      zh: "赴悉尼参加 <strong>NeurIPS 2026</strong> 并展示 <strong>MemRL</strong>；负责的华为海思底层算子优化合作项目进入收尾与论文撰写阶段。"
    },
    {
      date: "2026.09",
      en: "<strong>MemRL</strong> accepted to <strong>NeurIPS 2026</strong> (co-first author; 200+ GitHub ★ and 160+ citations).",
      zh: "<strong>MemRL</strong> 被 <strong>NeurIPS 2026</strong> 录用（共同第一作者，共一第一；GitHub 200+ ★、引用 160+ 次）。"
    },
    {
      date: "2026.08",
      en: "Released <strong>Memory Crystallization</strong> preprint and open-source benchmark quantifying test-time compute reuse in Text-to-SQL.",
      zh: "发布一作预印本 <strong>Memory Crystallization</strong> 并开源评测代码，系统度量 Text-to-SQL 中测试时计算向可复用记忆的固化。"
    },
    {
      date: "2026.05",
      en: "<strong>EvoKernel</strong> accepted to <strong>ICML 2026</strong> (PMLR 306), transferring value-driven memory RL to Ascend NPU kernel synthesis.",
      zh: "合作论文 <strong>EvoKernel</strong> 被 <strong>ICML 2026</strong>（PMLR 306）录用，将价值驱动记忆 RL 落地至昇腾 NPU 算子合成。"
    },
    {
      date: "2026.03",
      en: "Delivered an invited talk at <strong>NICE Academic Community (#131)</strong> on runtime value-aware memory retrieval for self-evolving agents.",
      zh: "受邀担任 <strong>NICE 学术社区（第 131 期）</strong> 报告嘉宾，分享智能体运行时价值感知与自适应记忆检索。"
    },
    {
      date: "2025",
      en: "Won the <strong>National Gold Award</strong> at Huawei Ascend AI Innovation Contest 2025 (Startup Track) and received a <strong>¥500K MiraclePlus</strong> compute grant.",
      zh: "获<strong>华为昇腾 AI 创新大赛 2025 全国总决赛初创赛道金奖</strong>；获<strong>奇绩创坛 50 万元</strong>算力投资支持。"
    }
  ],

  publications: [
    {
      id: "memrl",
      category: "published",
      highlight: true,
      venueBadge: "NeurIPS 2026",
      venueTone: "accepted",
      year: "2026",
      title: "MemRL: Self-Evolving Agents via Runtime Reinforcement Learning on Episodic Memory",
      authorsHtml: {
        en: "<strong>Jiaqian Wang*</strong> (Co-First Author, 1st) et al.",
        zh: "<strong>王嘉乾*</strong>（共同第一作者，共一第一）等"
      },
      summary: {
        en: "A non-parametric runtime RL framework that freezes LLM weights and optimizes episodic memory retrieval via a Memory-Based MDP (Intent–Experience–Utility triplets + two-stage semantic/Q-value ranking), outperforming RAG, Self-RAG, Mem0, and MemP across HLE, BigCodeBench, ALFWorld, and Lifelong Agent Bench (+3.8% CSR, +6.2% on exploration-intensive tasks).",
        zh: "提出非参数化运行时记忆强化学习框架：冻结大模型主干权重，将情景记忆检索建模为 Memory-Based MDP（意图–经验–效用三元组 + 语义召回/Q 值价值感知两阶段重排），在 HLE、BigCodeBench、ALFWorld 与 Lifelong Agent Bench 上全面超越 RAG、Self-RAG、Mem0 与 MemP（累计成功率 +3.8%，探索密集型任务 +6.2%）。"
      },
      metrics: {
        en: ["200+ ★ GitHub", "160+ Citations", "+6.2% Exploration"],
        zh: ["200+ ★ GitHub", "160+ 引用", "探索任务 +6.2%"]
      },
      links: [
        { label: "NeurIPS Poster", url: "https://neurips.cc/virtual/2026/poster/154245" },
        { label: "arXiv", url: "https://arxiv.org/abs/2601.03192" },
        { label: "Code", url: "https://github.com/MemTensor/MemRL" },
        { label: "Talk", url: "https://www.bilibili.com/video/BV1jEZYBaEXn/" }
      ],
      bibtex: `@inproceedings{wang2026memrl,
  title     = {MemRL: Self-Evolving Agents via Runtime Reinforcement Learning on Episodic Memory},
  author    = {Wang, Jiaqian and others},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  eprint    = {2601.03192},
  archivePrefix = {arXiv}
}`
    },
    {
      id: "memq",
      category: "published",
      highlight: true,
      venueBadge: "ICLR 2027",
      venueTone: "accepted",
      year: "2027",
      title: "MemQ: Integrating Q-Learning into Self-Evolving Memory Agents over Provenance DAGs",
      authorsHtml: {
        en: "Junwei Liao, Haoting Shi, Ruiwen Zhou, <strong>Jiaqian Wang</strong>, Shengtao Zhang, Wei Zhang, Ying Wen, Zhiyu Li, Feiyu Xiong, Bo Tang, Weinan Zhang, Muning Wen",
        zh: "Junwei Liao, Haoting Shi, Ruiwen Zhou, <strong>王嘉乾</strong>, Shengtao Zhang, Wei Zhang, Ying Wen, Zhiyu Li, Feiyu Xiong, Bo Tang, Weinan Zhang, Muning Wen"
      },
      summary: {
        en: "Extends MemRL's single-step episodic memory Q-values to multi-step TD(λ) eligibility-trace credit assignment over provenance DAGs under an Exogenous-Context MDP, improving average held-out (+2.53pp), final runtime (+4.23pp), and cumulative (+2.13pp) success rates across five agentic and code benchmarks.",
        zh: "将 MemRL 的单步情景记忆 Q 值扩展为经验溯源有向无环图（Provenance DAG）上的多步 TD(λ) 资格迹信用传播，并在外生上下文 MDP 框架下统一建模，在 5 个交互、代码生成与智能体基准上相对最强基线分别提升平均泛化成功率 +2.53pp、终局运行成功率 +4.23pp、累计成功率 +2.13pp。"
      },
      metrics: {
        en: ["+4.23pp Runtime SR", "+2.53pp Held-Out", "Provenance DAG"],
        zh: ["终局成功率 +4.23pp", "泛化 +2.53pp", "溯源 DAG"]
      },
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2605.08374" },
        { label: "Code", url: "https://github.com/jwliao-ai/MemQ" }
      ],
      bibtex: `@inproceedings{liao2027memq,
  title     = {MemQ: Integrating Q-Learning into Self-Evolving Memory Agents over Provenance DAGs},
  author    = {Liao, Junwei and Shi, Haoting and Zhou, Ruiwen and Wang, Jiaqian and Zhang, Shengtao and Zhang, Wei and Wen, Ying and Li, Zhiyu and Xiong, Feiyu and Tang, Bo and Zhang, Weinan and Wen, Muning},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027},
  eprint    = {2605.08374},
  archivePrefix = {arXiv}
}`
    },
    {
      id: "evokernel",
      category: "published",
      highlight: true,
      venueBadge: "ICML 2026",
      venueTone: "accepted",
      year: "2026",
      title: "Towards Cold-Start Drafting and Continual Refining: A Value-Driven Memory Approach with Application to NPU Kernel Synthesis",
      authorsHtml: {
        en: "Yujie Zheng*, Zhuo Li*, Shengtao Zhang, <strong>Jiaqian Wang</strong>, Junjie Sheng, Junchi Yan, Weinan Zhang, Ying Wen, Bo Tang, Muning Wen",
        zh: "Yujie Zheng*, Zhuo Li*, Shengtao Zhang, <strong>王嘉乾</strong>, Junjie Sheng, Junchi Yan, Weinan Zhang, Ying Wen, Bo Tang, Muning Wen"
      },
      summary: {
        en: "Transfers value-driven memory RL to data-scarce Huawei Ascend NPU (Ascend C) kernel synthesis via a two-stage cold-start drafting and continual refining loop with stage-specific Q-values—boosting frontier model kernel correctness from 11% to 83% with 3.6× speedup over initial drafts.",
        zh: "将价值驱动记忆强化学习迁移至数据稀缺的华为昇腾 NPU（Ascend C）算子代码合成，构建「冷启动起草—编译剖析反馈—持续精炼」双阶段闭环，在不微调权重下将前沿模型算子正确率由 11% 提升至 83%，相对初稿加速 3.6×。"
      },
      metrics: {
        en: ["PMLR 306", "11% → 83% Accuracy", "3.6× Speedup"],
        zh: ["PMLR 306", "正确率 11% → 83%", "3.6× 加速"]
      },
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2603.10846" }
      ],
      bibtex: `@inproceedings{zheng2026evokernel,
  title     = {Towards Cold-Start Drafting and Continual Refining: A Value-Driven Memory Approach with Application to NPU Kernel Synthesis},
  author    = {Zheng, Yujie and Li, Zhuo and Zhang, Shengtao and Wang, Jiaqian and Sheng, Junjie and Yan, Junchi and Zhang, Weinan and Wen, Ying and Tang, Bo and Wen, Muning},
  booktitle = {International Conference on Machine Learning (ICML)},
  series    = {PMLR},
  volume    = {306},
  year      = {2026},
  eprint    = {2603.10846},
  archivePrefix = {arXiv}
}`
    },
    {
      id: "memory-crystallization",
      category: "preprint",
      highlight: true,
      venueBadge: "arXiv 2026",
      venueTone: "preprint",
      year: "2026",
      title: "From Test-Time Scaling to Reusable Memory: Measuring Crystallization in Text-to-SQL",
      authorsHtml: {
        en: "<strong>Jiaqian Wang</strong>, Yutao Qi*, Wenjin Hou, Yuanxi Che, Muning Wen",
        zh: "<strong>王嘉乾</strong>, 戚玉涛*, 侯文进, 车沅熹, 温睦宁"
      },
      summary: {
        en: "Defines and systematically measures Memory Crystallization—converting test-time execution-feedback SQL repair trajectories into reusable persistent memory. Controlled single-variable experiments decouple replay, cross-question retention, and held-out transfer, lifting first-turn BIRD accuracy by +4.34pp (capturing 44.4% of on-demand repair ceiling).",
        zh: "定义并系统度量「记忆固化（Memory Crystallization）」问题——将测试时执行反馈 SQL 修复轨迹转化为持久化可复用经验。通过固定单次求解器的单变量受控实验解耦重放、跨题留存与同库未见迁移，在 BIRD 上将首轮准确率提升 +4.34pp（捕获按需多轮修复 44.4% 上限空间）。"
      },
      metrics: {
        en: ["First Author", "+4.34pp BIRD", "44.4% Ceiling"],
        zh: ["第一作者", "BIRD +4.34pp", "捕获 44.4% 上限"]
      },
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2608.07213" },
        { label: "Code", url: "https://github.com/ai-jiaqian/text-to-sql-memory-crystallization" }
      ],
      bibtex: `@article{wang2026crystallization,
  title   = {From Test-Time Scaling to Reusable Memory: Measuring Crystallization in Text-to-SQL},
  author  = {Wang, Jiaqian and Qi, Yutao and Hou, Wenjin and Che, Yuanxi and Wen, Muning},
  journal = {arXiv preprint arXiv:2608.07213},
  year    = {2026}
}`
    },
    {
      id: "egrefine",
      category: "preprint",
      highlight: false,
      venueBadge: "arXiv 2026",
      venueTone: "preprint",
      year: "2026",
      title: "EGRefine: An Execution-Grounded Optimization Framework for Text-to-SQL Schema Refinement",
      authorsHtml: {
        en: "<strong>Jiaqian Wang</strong>, Yutao Qi*, Wenjin Hou, Yu Pang, Rui Yang",
        zh: "<strong>王嘉乾</strong>, 戚玉涛*, 侯文进, 庞宇, 杨锐"
      },
      summary: {
        en: "Formalizes database schema governance for Text-to-SQL as a constrained optimization problem (NP-hard; solved via column-level greedy decomposition over non-invasive SQL VIEWs). Replaces subjective LLM judgments with execution-grounded verification, enabling refine-once, serve-many gains across Dr.Spider, BIRD, and BEAVER.",
        zh: "首次将数据库 Schema 治理形式化为带约束优化问题（证明 NP-hard 并提出列级贪心分解），依托数据库 VIEW 在原库零改动下保持查询等价；用真实 SQL 执行验证替代 LLM 主观打分，实现「离线精炼一次、服务多下游模型」，在 Dr.Spider、BIRD、BEAVER 三基准验证有效。"
      },
      metrics: {
        en: ["First Author", "Refine-Once Serve-Many"],
        zh: ["第一作者", "零改动 VIEW 治理"]
      },
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2605.00628" },
        { label: "Code", url: "https://github.com/ai-jiaqian/EGRefine" }
      ],
      bibtex: `@article{wang2026egrefine,
  title   = {EGRefine: An Execution-Grounded Optimization Framework for Text-to-SQL Schema Refinement},
  author  = {Wang, Jiaqian and Qi, Yutao and Hou, Wenjin and Pang, Yu and Yang, Rui},
  journal = {arXiv preprint arXiv:2605.00628},
  year    = {2026}
}`
    },
    {
      id: "oracle",
      category: "published",
      highlight: false,
      venueBadge: "ACL Findings",
      venueTone: "accepted",
      year: "2026",
      title: "From Query to Logic: Ontology-Driven Multi-Hop Reasoning in LLMs",
      authorsHtml: {
        en: "Haonan Bian, Yutao Qi*, Rui Yang, Yuanxi Che, <strong>Jiaqian Wang</strong>, Heming Xia, Ranran Zhen",
        zh: "Haonan Bian, 戚玉涛*, 杨锐, 车沅熹, <strong>王嘉乾</strong>, Heming Xia, Ranran Zhen"
      },
      summary: {
        en: "A training-free framework that dynamically constructs question-centric knowledge ontologies and first-order logic (FOL) sub-problem decompositions, injecting structured evidence into LLM multi-hop reasoning for competitive accuracy with interpretable reasoning chains.",
        zh: "提出训练无关的问题中心知识本体动态构建与一阶逻辑（FOL）子问题分解框架，将结构化证据注入大模型多跳推理，兼顾精度与推理链可解释性。"
      },
      metrics: {
        en: ["Training-Free", "Interpretable FOL"],
        zh: ["训练无关", "可解释逻辑推理"]
      },
      links: [],
      bibtex: `@inproceedings{bian2026oracle,
  title     = {From Query to Logic: Ontology-Driven Multi-Hop Reasoning in LLMs},
  author    = {Bian, Haonan and Qi, Yutao and Yang, Rui and Che, Yuanxi and Wang, Jiaqian and Xia, Heming and Zhen, Ranran},
  booktitle = {Findings of the Association for Computational Linguistics (ACL)},
  year      = {2026}
}`
    }
  ],

  systems: [
    {
      name: { en: "ZhiYuan (智员)", zh: "智员（ZhiYuan）" },
      badge: { en: "Production · Indie Creator", zh: "已上线 · 独立开发" },
      summary: {
        en: "Cross-platform enterprise & personal LLM Agent workspace (Mac/Windows desktop + cloud backend) integrating multi-tool orchestration, human-in-the-loop workflows, team RBAC, and token metering. Deployed across 5 enterprise clients and 100+ personal users.",
        zh: "独立开发并运营的跨端企业与个人智能体平台（Mac/Windows 桌面端 + 云端架构），覆盖多工具编排、人机协同工作流、企业团队权限与 Token 计费管控；已接入 5 家企业客户与 100+ 个人用户。"
      },
      stack: ["Agent Orchestration", "Desktop + Cloud", "RBAC & Metering"],
      links: [
        { label: { en: "Enterprise", zh: "企业版" }, url: "https://www.zhiyuanworks.com" },
        { label: { en: "Personal", zh: "个人版" }, url: "https://personal.zhiyuanworks.com" }
      ]
    },
    {
      name: { en: "HiSilicon Kernel Optimization", zh: "华为海思底层算子优化合作" },
      badge: { en: "Project Lead · Ongoing", zh: "项目负责人 · 在研" },
      summary: {
        en: "Building a memory-driven, hardware-in-the-loop bilevel optimization framework for complex Ascend NPU (CANN / Ascend C) and GPU operators (Attention, MoE, GroupedMatmul), combining upper-level structural evolution, lower-level parameter solving, and memory-to-weight distillation.",
        zh: "承接昇腾全国金奖工作，全权负责与华为海思的深度合作项目，面向昇腾 NPU（CANN / Ascend C）与 GPU 上 Attention、MoE、GroupedMatmul 等高复杂度算子，构建基于记忆机制的硬件在环双层优化与在线记忆蒸馏框架。"
      },
      stack: ["Ascend C / CANN", "Bilevel Optimization", "Memory Distillation"],
      links: []
    },
    {
      name: { en: "Proma (Open Source)", zh: "Proma（开源智能体项目）" },
      badge: { en: "Core Contributor · AGPL-3.0", zh: "核心贡献者 · AGPL-3.0" },
      summary: {
        en: "Designed and implemented the agent memory and retrieval subsystem—including a standalone local-first memory service module (~/.proma/) and MemOS integration for persistent cross-session recall.",
        zh: "负责开源 LLM Agent 项目 Proma 中智能体记忆与检索子系统的架构设计与开发，落地独立记忆服务模块（memory-service）、本地优先存储与 MemOS 检索能力集成。"
      },
      stack: ["TypeScript", "Electron / Bun", "Memory Service"],
      links: [
        { label: { en: "GitHub", zh: "GitHub 仓库" }, url: "https://github.com/proma-ai/Proma" }
      ]
    },
    {
      name: { en: "Enterprise Data & Knowledge Agents", zh: "企业级数据智能体与知识图谱" },
      badge: { en: "Enterprise Deployments", zh: "企业真实部署" },
      summary: {
        en: "Built ZhiHang AI (RBAC-enforced safe Text-to-SQL engine + custom MCP Server, piloted at a water-engineering software enterprise), EasyWrite (private multi-agent long-form writing system), and a human-in-the-loop enterprise Knowledge Graph governance platform.",
        zh: "研发「知航 AI」（带 RBAC 权限过滤的安全 Text-to-SQL 引擎与自建 MCP Server，已在水利软件企业落地试用）、「EasyWrite」私有化多智能体长文写作平台，以及人在环消歧治理的企业知识图谱系统。"
      },
      stack: ["FastAPI", "PostgreSQL", "LangGraph", "MCP"],
      links: []
    }
  ],

  education: [
    {
      period: "2024 – 2028*",
      school: { en: "Xidian University", zh: "西安电子科技大学" },
      detail: {
        en: "Ph.D. Student, School of Cyber Engineering · Advisor: Prof. Yutao Qi",
        zh: "网络与信息安全学院 · 博士研究生（预计）· 导师：戚玉涛教授"
      }
    },
    {
      period: "Visiting",
      school: { en: "Shanghai Jiao Tong University", zh: "上海交通大学" },
      detail: {
        en: "Visiting Ph.D. Student, School of Artificial Intelligence · Advisor: Prof. Muning Wen",
        zh: "人工智能学院 · 访问博士生 · 导师：温睦宁老师"
      }
    },
    {
      period: "2022 – 2024",
      school: { en: "Xidian University", zh: "西安电子科技大学" },
      detail: {
        en: "M.S., School of Cyber Engineering",
        zh: "硕士研究生"
      }
    },
    {
      period: "2018 – 2022",
      school: { en: "Xi'an Univ. of Posts & Telecom.", zh: "西安邮电大学" },
      detail: {
        en: "B.S.",
        zh: "本科"
      }
    }
  ],

  grants: [
    {
      year: "2026",
      title: { en: "MiraclePlus (奇绩创坛) Compute Grant", zh: "奇绩创坛 · 算力投资" },
      detail: {
        en: "¥500,000 RMB compute investment (PI, Self-Evolving Agents)",
        zh: "获 50 万元人民币算力支持（项目负责人，自演化智能体方向）"
      }
    },
    {
      year: "2026",
      title: { en: "Xidian University Innovation & Entrepreneurship Grant", zh: "西安电子科技大学 · 大学生创新创业计划" },
      detail: {
        en: "¥50,000 RMB funding (7 recipients university-wide; self-evolving enterprise KG & organizational memory)",
        zh: "获 5 万元人民币立项资助（全校仅 7 席；自演进企业知识图谱与组织记忆平台）"
      }
    },
    {
      year: "2025",
      title: { en: "Fundamental Research Funds for Central Universities (YJSJ25011)", zh: "中央高校基本科研业务费项目（YJSJ25011）" },
      detail: {
        en: "PI, Completed (2025.01–2025.12) · Reliable LLM Plan Generation via Causal Inference (1 journal paper published)",
        zh: "项目负责人，已结题（2025.01–2025.12）· 基于因果推断的大语言模型可靠预案生成方法研究（发表核心期刊论文 1 篇）"
      }
    }
  ],

  honors: [
    {
      year: "2025",
      title: {
        en: "National Gold Award — Huawei Ascend AI Innovation Contest 2025",
        zh: "华为昇腾 AI 创新大赛 2025 全国总决赛 · 初创赛道金奖"
      },
      detail: {
        en: "Startup Track Finalist Gold Award for MemRL-powered CANN Operator Synthesis Agent (with SJTU collaborators; Cert. ADC4020250002427)",
        zh: "获奖作品《MemRL：基于记忆强化的 CANN 算子生成智能体》（与上海交大合作参赛，证书编号 ADC4020250002427）"
      }
    },
    {
      year: "2026",
      title: {
        en: "Invited Speaker — NICE Academic Community (#131)",
        zh: "受邀学术报告 — NICE 学术社区（第 131 期）"
      },
      detail: {
        en: "Talk on runtime value-aware memory retrieval for self-evolving agents (130K+ community reach).",
        zh: "专题报告《让记忆学会“进化”：探索智能体的运行时价值感知与自适应检索》（全网 13 万+ 学者关注平台）。"
      },
      link: {
        label: { en: "Bilibili Replay", zh: "B站回放" },
        url: "https://www.bilibili.com/video/BV1jEZYBaEXn/"
      }
    },
    {
      year: "2026",
      title: {
        en: "Technical Media Feature — AI Tech Review (AI 科技评论)",
        zh: "专业媒体专题报道 — AI 科技评论"
      },
      detail: {
        en: "Featured coverage of MemRL alongside open-source community adoption (200+ GitHub stars, 160+ citations).",
        zh: "MemRL 获《AI 科技评论》等专业 AI 技术媒体专题报道。"
      }
    }
  ]
};
