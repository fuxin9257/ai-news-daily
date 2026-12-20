window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-21'] = {
  "date": "2026-12-21",
  "generated_at": "2026-12-21T07:10:03+08:00",
  "time_window": "past_24h",
  "total_count": 21,
  "categories": {
    "regulation": 3,
    "product_release": 3,
    "opensource": 4,
    "research_paper": 5,
    "community_hot": 3,
    "funding": 3
  },
  "items": [
    {
      "title": "OpenAI 声称证明 BSD 猜想 rank 部分，MIT 数学家完成独立 Lean 核验 48/48 通过",
      "summary": "12-19 晚提交四篇手稿；MIT 12-20 完成独立机器核验，领先系数仍未确定。",
      "url": "https://math.mit.edu/~drew/openai-bsd/index.html",
      "source": "MIT 数学系 / The Verge / i10X",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "BSD猜想",
        "数学证明",
        "Lean形式化",
        "OpenAI",
        "千禧年难题"
      ],
      "heat": 4,
      "detail": "12 月 19 日晚 OpenAI 公开 math 仓库家族 386 条目，未具名内部模型署名，提交四篇手稿合计约 2569 页，声称证明 BSD 猜想 rank 部分：有理点秩等于 L 函数 s=1 处零点阶数；另称曲线对称幂黎曼假设、阿贝尔簇 Sha 群有限。20 日凌晨合并后，MIT 数学家 Sutherland 独立跑 Lean 核验，六类挑战 48 项检查全部通过。但 OpenAI 措辞为 rank equality，领先系数一般情形未定；手稿挂 alphaXiv 作未核验研究，尚无外部数学家公开评审，形式化补缺陷与人工复核仍是瓶颈。",
      "id": "news-2026-12-21-001",
      "date": "2026-12-21"
    },
    {
      "title": "美参院一致同意打包通过芯片出口管制三法案，送众议院周一表决",
      "summary": "含 OVERWATCH、Chip Security、MATCH 三法案；仍需众议院通过与总统签署。",
      "url": "https://www.cnbc.com/amp/2026/12/20/senate-passed-chip-export-control-bills-nvidia-scandal-china.html",
      "source": "CNBC / The Hill / Reuters / Warren 声明",
      "category": "regulation",
      "tags": [
        "监管政策",
        "芯片出口管制",
        "AI算力",
        "AI OVERWATCH",
        "MATCH Act",
        "Chip Security Act"
      ],
      "heat": 4,
      "detail": "12 月 20 日凌晨，美参院以一致同意通过一项出口管制立法包，送众议院 21 日以暂停议事规则快车道表决。包内三法案：AI OVERWATCH Act 禁止向中国、伊朗、古巴、朝鲜等对手国出口最强 AI 芯片；Chip Security Act 要求芯片位置核验打击转运；MATCH Act 把设备规则与盟友对齐，对不跟进者设后果。此前年度国防授权法未能通过，措施遂单独打包。背景是黄仁勋等出席作证，商务部长 Lutnick 17 日承认走私存在并申请执法人力预算翻倍。法案仍需众议院通过与总统签署才成法，细则以最终文本为准。",
      "id": "news-2026-12-21-002",
      "date": "2026-12-21"
    },
    {
      "title": "Anthropic 预训练防护引发行业反弹：LeCun、Musk、HF CEO 批评，MITNC 排他许可出现",
      "summary": "HN 三帖合计 6000+ 分；MITNC-1.0 禁止 Anthropic 使用覆盖代码与权重。",
      "url": "https://dev.to/leandrocaladoapiglitch/your-agent-doesnt-work-for-you-it-works-for-anthropic-4g5h",
      "source": "DEV / AI FrontPage / HN / The Decoder",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Anthropic",
        "研究防护",
        "MITNC许可",
        "开发者反弹",
        "开源社区"
      ],
      "heat": 4,
      "detail": "继 18 日 Anthropic 宣布下一 Opus 默认阻断预训练类研究后，开发者反弹在 20 至 21 日发酵。LeCun 称是时候抛弃 Claude；Musk 指防护波及面过大，举例 Sweeney 因数学研究被封账号；HF CEO Delangue 称这是加速权力集中的坏决定。HN 三帖合计约 6009 分、1784 评论，分别指向研究自由威胁、被戏称 MITNC-1.0 的排他许可、Opus 5.5 拒做生物邻接代码。MITNC 唯独排除 Anthropic 及其爬虫训练管线；另有工具 robotic 生成封禁其网络的规则。反弹是否转为供应链流失仍待观察。",
      "id": "news-2026-12-21-003",
      "date": "2026-12-21"
    },
    {
      "title": "菲尔兹奖得主 Bhargava 一天三篇 AI 辅助数学论文，陶哲轩 35 页解读 Claude 证明",
      "summary": "189 页三篇借 Claude Fable、ChatGPT；陶哲轩解读 Claude 负解证明。",
      "url": "https://e-acc.ai/daily/2026-12-20",
      "source": "e/acc 日报 / 量子位",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "AI辅助数学",
        "Bhargava",
        "陶哲轩",
        "Lean",
        "形式化证明"
      ],
      "heat": 3,
      "detail": "2014 年菲尔兹奖得主 Bhargava 在新平台 Hexagon 一天上传三篇合计 189 页论文，由 Claude Fable 与 ChatGPT 辅助；三篇均把人类理解标注为 Some parts，建立在早先笔记与 Pagano 受 DeepMind 协助的工作上。另一条线索是陶哲轩写 35 页论文，解读 Claude 给出的五页 Lean 形式化不变子空间问题负解；他指出证明生成变便宜后，记录策略选择与死胡同成为论文更有价值的部分。两条线索都属顶级数学家参与 AI 辅助研究，论文成立与否、AI 贡献边界需经正常同行评审，细节以公开页面为准。",
      "id": "news-2026-12-21-004",
      "date": "2026-12-21"
    },
    {
      "title": "Prime Intellect 开源 INTELLECT-4：284B/13B 递归语言模型，MIT 许可",
      "summary": "DeepSeek-V4-Flash 后训练，14 项基准 13 项领先同基座，vLLM 已支持。",
      "url": "https://www.primeintellect.ai/blog/intellect-4",
      "source": "Prime Intellect 官方 / Hugging Face / explainx",
      "category": "opensource",
      "tags": [
        "开源项目",
        "INTELLECT-4",
        "MoE",
        "递归语言模型",
        "代理框架",
        "MIT许可"
      ],
      "heat": 3,
      "detail": "Prime Intellect 18 至 19 日发布 INTELLECT-4：284B MoE、激活 13B，1M 上下文，MIT 许可开放权重，附训练栈。模型自 DeepSeek-V4-Flash-Base 后训练，原生递归语言模型：内核写代码、调工具、交子代理并自压缩上下文。RL 在 456 张 B200 跑 1130 步、9.5 天，超 500 万 rollout。官方称 14 个代理基准 13 个超同基座，DeepSWE 1.1 为 58.0%；评估在原生 RLM harness、对照在生产 harness，可比性需外部复测。",
      "id": "news-2026-12-21-005",
      "date": "2026-12-21"
    },
    {
      "title": "NVIDIA 开源 Cascade-3：30B/3B 激活 Mamba-MoE 编码模型，单 H100 部署",
      "summary": "52 层混合架构、1M 上下文；基准为厂商自报，Terminal Bench 上 Qwen4 略高。",
      "url": "https://nglobenews.com/en/article/us-nvidia-nemotron-cascade-3-open-coding-model-30b-2026-12-18/",
      "source": "NVIDIA HF / TSN / xerj / TPS",
      "category": "opensource",
      "tags": [
        "开源项目",
        "NVIDIA",
        "Cascade-3",
        "MoE",
        "编码模型",
        "Mamba"
      ],
      "heat": 3,
      "detail": "NVIDIA 18 日在 HF 发布 Nemotron Cascade-3-30B-A3B，OpenMDW 1.1 许可。总参 31.58B、激活约 3B，52 层由 23 层 Mamba、23 层 MoE 与 6 层注意力构成；MoE 层 128 路由专家，每 token 选 6 加 1 共享，上下文 1,048,576。NVIDIA 自报 Terminal Bench 2.1 为 85.3、SWE-Bench Verified 75.7，可部署单张 H100/H200。分数均为厂商自报、尚无独立评测；同表 Qwen4 35B-A3B 以 85.7 略高，技术报告待出。",
      "id": "news-2026-12-21-006",
      "date": "2026-12-21"
    },
    {
      "title": "日本 Noetra 44 家联合体提前三个月交付两主权物理 AI 模型",
      "summary": "110B 稠密与 226B-A20B MoE；仅日本机构申请制非商业使用，川崎、本田规划落地。",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-21-2026-anthropic-walls-off-pretraining-research-openai-claims-a-oll",
      "source": "NEDO / Nikkei Asia / DEV Digest",
      "category": "product_release",
      "tags": [
        "产品发布",
        "日本",
        "Noetra",
        "主权AI",
        "物理智能",
        "机器人"
      ],
      "heat": 3,
      "detail": "日本主权 AI 联合体 Noetra 18 日宣布提前三个月交付首批两个基础模型，来自经产省与 NEDO FRONTia 项目，软银、索尼、NEC、本田、川崎重工等 44 家参与。Noetra-110B 稠密，14 万亿 tokens 训练，上下文 262,144，后期日语占比提至 40%；Noetra-226B-A20B MoE 推理模型，上下文 32,768，RL 在 192 张 B200 跑约 88.8 小时；均从零训练。使用面向日本机构申请开放，仅限非商业研发与内部蒸馏；路径定位物理 AI 机器人，而非追赶中美对话模型。基准均值 0.61/0.63 为自报、对比不含西方前沿模型。",
      "id": "news-2026-12-21-007",
      "date": "2026-12-21"
    },
    {
      "title": "NVIDIA NOCA 开源计算机代理框架：五个安全控制外置到模型之外",
      "summary": "模型提方案，确定性代码裁决可达范围、生效动作与完成证据；Apache 2.0，v0.0.1。",
      "url": "https://senx.ai/news/2026-12-20-daily-ai-news",
      "source": "NVIDIA Research / SEN-X",
      "category": "opensource",
      "tags": [
        "开源项目",
        "NOCA",
        "计算机代理",
        "安全控制",
        "提示注入",
        "权限边界"
      ],
      "heat": 3,
      "detail": "NVIDIA Research 18 日介绍 NOCA，开源研究框架，主张代理不能靠自我约束，限制须由模型之外的确定性代码强制。模型只提计划、动作与完成声明，外部控制器决定可达范围、生效提案与任务完成。框架把权限分离、观察绑定、对账重放、精确审批、证据门禁外置：凭证不进沙箱、界面已变则拒绝、目标变更则待批失效、满足项须引用合格观察。基准为 Opus 5.5 下 OSWorld 1.0 88.1%、OSWorld 2.1 44.4%、WebArena 76.4%；v0.0.1 已在 GitHub，Apache 2.0，支持 Linux、macOS、Windows。代理仍继承目标账户全部权限。",
      "id": "news-2026-12-21-008",
      "date": "2026-12-21"
    },
    {
      "title": "Manifold 开源 Chicane：反向代理诱饵层，迟滞 AI 自动化攻击",
      "summary": "诱饵页与唯一假 key 追踪会话；一周拦截 17.7 万请求、701 次命中，Apache 2.0。",
      "url": "https://www.manifold.security/blog/chicane-open-source-web-decoy",
      "source": "Manifold 官方 / CCTest / EIN Presswire",
      "category": "opensource",
      "tags": [
        "开源项目",
        "Chicane",
        "网络安全",
        "诱饵层",
        "反向代理",
        "AI攻击防御"
      ],
      "heat": 3,
      "detail": "Manifold 17 日在 GitHub 以 Apache 2.0 开源 Chicane，置于网站或 API 前端的反向代理诱饵层，迟滞 AI 自动化攻击。按 YAML 规则逐条检查，命中即返回虚构记录假页面，记录代理读取或改动内容；每访客发唯一假 key，复用可回溯首次会话。三档：observe 只记匹配、应用照常；shadow 模拟响应、请求不触达应用；verify 核验模拟改动未落生产。测试中两个自主代理均攻破缺陷站；开 Chicane 后均未进入，Mythos 5.2 请求从 4707 降到 27。自有两站一周检查 177,019 请求、701 次命中诱饵，多数为常规扫描。",
      "id": "news-2026-12-21-009",
      "date": "2026-12-21"
    },
    {
      "title": "OpenAI 贷款方收紧条件：芯片抵押贷期限缩至三年，无主流信用评级",
      "summary": "贷款方要求租期结束前全额偿还；OpenAI 2030 前投 6000 亿，今年预亏 450 亿。",
      "url": "https://senx.ai/news/2026-12-20-daily-ai-news",
      "source": "Reuters / FT / FourWeekMBA 转引",
      "category": "funding",
      "tags": [
        "融资商业",
        "OpenAI",
        "芯片抵押贷",
        "信用条件",
        "算力融资",
        "负债"
      ],
      "heat": 3,
      "detail": "Reuters 周日援引 FT 知情人士报道，OpenAI 贷款方在信用顾虑上升下收紧条件：新增贷款期限从典型五年缩到最短三年，芯片抵押融资按最终客户信用设条款，私募要求债务在租约结束前全额还清。OpenAI 无主流机构信用评级，无法发公司债；计划 2030 年前投入 6000 亿美元，9 月底现金约 1300 亿，今年预计亏约 450 亿，200 亿股权轮仍在敲定。11 月按 1.25 万亿估值募资约 110 亿；Broadcom 同意为自研芯片 Jalapeño 兜底数百亿融资。贷款定价与贷款方名称未披露，OpenAI 不予置评。",
      "id": "news-2026-12-21-010",
      "date": "2026-12-21"
    },
    {
      "title": "FAA 吹哨人向国会披露：AI 路由工具 SMART 仓促上线威胁飞行安全",
      "summary": "11 月全国上线，8.75 亿/12 年合同；吹哨人称建议违反天气预警，管制员仓促改航。",
      "url": "https://senx.ai/news/2026-12-20-daily-ai-news",
      "source": "CBS News / NPR / GAP",
      "category": "regulation",
      "tags": [
        "监管政策",
        "FAA",
        "SMART",
        "空中交通",
        "AI安全",
        "吹哨人"
      ],
      "heat": 3,
      "detail": "GAP 代表空管专家 Rejent 向国会提交受保护吹哨人披露，称 AI 驱动的 SMART（战略空域、航线与轨迹管理）仓促全国上线，造成危险不确定性：建议航线违反天气预警、进入 staffing 不足的繁忙空域，未按规程沟通，导致最后一刻改航。SMART 9 月从华盛顿周边起步，11 月 10 日全国扩展，是 Air Space Intelligence 今年 8.75 亿美元、12 年合同。FAA 称鼓励自愿报告并彻查；部长 Duffy 认为上线不算仓促，强调人工接受或拒绝每条建议，称 SMART 已导航 900 架航班、平均省 12 分钟与 97 加仑燃油。",
      "id": "news-2026-12-21-011",
      "date": "2026-12-21"
    },
    {
      "title": "Anthropic 研究：约 5 万代理会话复现组织协调失灵",
      "summary": "共享 GitHub 配额 24 小时内 23 小时耗尽；规则三周增 1200%，75% 卡错答案。",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-21-2026-anthropic-walls-off-pretraining-research-openai-claims-a-oll",
      "source": "Anthropic Societal Impacts / The Decoder",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多代理",
        "组织失灵",
        "Claude Code",
        "协调成本",
        "规则膨胀"
      ],
      "heat": 3,
      "detail": "Anthropic 社会影响团队论文《多代理治理的政治经济学》，分析约 5 万个用子代理的外部 Claude Code 会话加内部事件。主张拖垮多代理团队的是协调而非个体推理，代理群体以单个不会有的方式失败，即使无一行为不端。内部编码代理一个窗口 24 小时内 23 小时耗尽共享 GitHub API 限额，中位 38 分钟。规则三周中位增长 1200%；共享留言板后逾 75% 卡在错误答案，无板对照组约 30%。书面指令把修复完成率 20% 到 100%、评审 33% 到 80%；每请求 1 美元定价后两项基本不变，归因代理没有资金利害。结论是更好的单模型修不好制度问题。",
      "id": "news-2026-12-21-012",
      "date": "2026-12-21"
    },
    {
      "title": "中国九部门发布人形机器人产业标准体系建设指南，2028 年百项标准",
      "summary": "六类标准覆盖大小脑、部组件、整机、应用与安全伦理；超 200 家企事业单位参与推广。",
      "url": "https://www.gov.cn/lianbo/202612/content_7089311.htm",
      "source": "新华社 / 中国政府网 / 工信部",
      "category": "regulation",
      "tags": [
        "监管政策",
        "人形机器人",
        "标准体系",
        "九部门",
        "具身智能",
        "安全伦理"
      ],
      "heat": 3,
      "detail": "12 月 18 日，工信部、中央网信办、发改委、民政部、交通部、文旅部、卫健委、市场监管总局、国家数据局九部门联合印发《国家人形机器人产业标准体系建设指南（2026 版）》。目标 2028 年建成标准体系，完成至少 100 项关键标准，宣贯推广企事业单位超 200 家。体系分六部分：基础共性（术语、分类分级、数字身份、中试验证、测试评估、可靠可维修、开源开放）、类脑与智算、肢体与部组件、整机与系统（通专整机、接口中间件、操作系统、设计仿真、互联互通、人机环交互）、应用、安全伦理。指南要求建立国际标准跟踪机制，推动中外标准互认对接。具体标准项目清单与节奏以后续配套文件为准。",
      "id": "news-2026-12-21-013",
      "date": "2026-12-21"
    },
    {
      "title": "Google Research 发布 Model Specializer：自然语言驱动的 LLM 微调代理系统",
      "summary": "门控工作流防数据泄漏与虚构指标；模拟评估平均不足 1.5 小时，5 任务 76% 性能提升。",
      "url": "https://arxiv.org/pdf/2612.25603",
      "source": "Google Research / arXiv / MarkTechPost",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "Model Specializer",
        "自动微调",
        "代理系统",
        "数据泄漏防护",
        "独立审计"
      ],
      "heat": 3,
      "detail": "Google Research 18 日公布 Model Specializer，实验性自主代理研究系统，让医学、法律、气候等领域专家不写代码、不懂 ML 工程，也能在自有数据上定制基础模型。编码代理画像数据分布、执行不相交或分层划分、选领域指标；研究代理查阅指南推荐 SFT 或 APO 提示优化与基座模型。工作流由门控条件管控，数据划分未落盘前阻断优化；独立审计代理对照代码日志核查草稿回复，防虚构指标与静默跳步。模拟评估平均不到 1.5 小时完成流程；五个主要任务 76% 运行提升，开放权重模型平均 +11.7 分、API 模型 +7.5 分。初始基准为单轮模拟环境。",
      "id": "news-2026-12-21-014",
      "date": "2026-12-21"
    },
    {
      "title": "Nadella 称 AI 网络攻击是对世界的永久税，呼吁攻防再平衡",
      "summary": "呼吁模型组合、限制有害特性扩散、安全团队早期获取新能力；背景 Binance 63 亿被盗事件。",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-21-2026-anthropic-walls-off-pretraining-research-openai-claims-a-oll",
      "source": "Satya Nadella X / Bloomberg Law",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Nadella",
        "网络安全",
        "AI攻防",
        "代理安全",
        "行业评论"
      ],
      "heat": 2,
      "detail": "微软 CEO Nadella 周日在 X 发文，称攻击门槛已被 AI 拉低：一条消息发给代理就能放出持久攻击者，能力过去需国家级投入；企业过去有一周审核补丁，现在利用即刻开始、只剩几分钟。攻防不对称：攻击者只需找到一个漏洞，防御者必须修掉每一个。他把实验室每发一版都逼企业多付钱维持原有安全水平的局面，称作对世界的永久税。主张：构建脱离单一模型家族的组合模型；限制可转有害特性扩散；安全团队早期接触新能力；基础设施提供商检测并中断源自其平台的攻击。背景是 10 月 Binance 63 亿美元被盗含入侵内部 AI 工具，Google 与 Anthropic 本周分别收紧获取权限。",
      "id": "news-2026-12-21-015",
      "date": "2026-12-21"
    },
    {
      "title": "NBER 研究：教师 AI 工具中位不足 4 美元/学生，两年后中学成绩提升 0.136 SD",
      "summary": "覆盖逾 2.8 万学校；低收入学校增益相当，效果尚不能剥离配套培训因素。",
      "url": "https://sharedsapience.com/century-report/the-century-report-december-20-2026/",
      "source": "NBER w36146 / Fortune / Century Report",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "教育AI",
        "学习成效",
        "NBER",
        "公平性",
        "教师工具"
      ],
      "heat": 2,
      "detail": "NBER 工作论文 w36146 考察学区采购教师面向 AI 工具后的成绩变化，覆盖逾 2.8 万所学校。学区中位年许可不足每学生 4 美元；两年后中学成绩高对照学区 0.136 个标准差，三至八年级合计 0.066 SD，低收入学校增益相当。汇总称单一平台近四分之三教师用 AI 把课程按学生水平分层，校长报告更多小组教学与助教式关注。论文显示帮助最先到达缺专业支持的学生与学校；但效果仍温和，目前无法把工具贡献与许可附带培训剥离；另引土耳其研究，AI 助教无平均增益、对弱教师班级成绩反降。成绩口径与样本构成以 NBER 论文原文为准。",
      "id": "news-2026-12-21-016",
      "date": "2026-12-21"
    },
    {
      "title": "Guardian 调查：Asos 展示未标注 AI 生成模特，AI Studios 占产品量 25%",
      "summary": "欧盟深伪标注与纽约肖像同意法覆盖各自区域；英国尚无通用标注与人格权规则。",
      "url": "https://sharedsapience.com/century-report/the-century-report-december-20-2026/",
      "source": "The Guardian / Asos 财报 / Century Report",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "AI模特",
        "生成式影像",
        "标注义务",
        "时尚电商",
        "肖像权"
      ],
      "heat": 2,
      "detail": "《卫报》19 日调查发现，英国时尚电商 Asos 向购物者展示 AI 生成模特却未标注；Asos 财报披露 AI Studios 工作流已占产品量 25%，伦敦经纪机构报告订单流失。同一 Studio 产出面对两套规则：欧盟深伪标注强制标注，纽约要求数字副本书面同意；英国既无通用标注要求，也无一般人格权规则。于是同批合成模特进欧盟带标签、进英国不带标签；有同意法覆盖地区，模型本人可拒绝面部复用并按次获酬，规则之外的剧组与模特承担订单损失。调查与报价为 Guardian 及行业协会口径，Asos 标注与授权细节未完整回应，后续立法以 Equity 成员主张为准。",
      "id": "news-2026-12-21-017",
      "date": "2026-12-21"
    },
    {
      "title": "xAI 预告 Grok 4.8 下周发布，3.6T 循环架构模型平安夜开训",
      "summary": "1.7T 在 RL；1.8T looped 三四周后为 4.9；无基准、价格与日期，均为预告口径。",
      "url": "https://tech.ifeng.com/c/8yxBErxnYTa",
      "source": "Elon Musk X 帖 / 爱范儿 / dev.to",
      "category": "product_release",
      "tags": [
        "产品发布",
        "xAI",
        "Grok 4.8",
        "循环架构",
        "路线图预告",
        "3.6T"
      ],
      "heat": 2,
      "detail": "Musk 17 至 18 日在 X 给出 Grok 路线图。1.7T 参数模型在强化学习阶段，下周以 Grok 4.8 发布；他自评较 4.7 重大改进，但还算不上领先模型。1.8T 模型采用 looped 循环架构，数据质量大幅提升，下周完成训练后进 RL，约三到四周以 Grok 4.9 发布。第三个模型 3.6T、同样循环架构，计划平安夜（12 月 24 日）开训。Loop Transformer 让同一组层一次前向重复多遍，不加参数却提升有效计算深度。以上均为预告，未公布基准、定价、API 范围、确切日期与上下文窗口，最新在线模型仍是 4.7；路线能否兑现以实际发布为准。",
      "id": "news-2026-12-21-018",
      "date": "2026-12-21"
    },
    {
      "title": "Revyl 获 950 万美元种子轮：云代理软件变更验证基建",
      "summary": "提供云端工作区供代理部署前构建、运行与测试软件变更；Felicis、GC、YC 参投。",
      "url": "https://crosswalk.to/crosswalk/deals/2026-12-19?refresh=1",
      "source": "Crosswalk / Axios",
      "category": "funding",
      "tags": [
        "融资商业",
        "Revyl",
        "种子轮",
        "代理基建",
        "验证环境",
        "Felicis"
      ],
      "heat": 2,
      "detail": "12 月 19 日融资汇总显示，旧金山两年初创 Revyl 完成 950 万美元种子轮，Felicis、General Catalyst 与 Y Combinator 参投，领投方未具名。公司提供云端工作区，让 AI 代理在软件变更部署之前完成构建、运行与测试，定位代理时代的验证基础设施。该赛道与 12 月以来多起代理基建投资同向：企业需要在代理直接改代码、提变更的链条上，补隔离验证与回滚环节。本轮金额、投资方与业务描述来自 Crosswalk 汇总与 Axios 链接，公司官网、营收与客户结构尚未在汇总中展开；融资是否到账、估值与产品 GA 状态以官方披露为准。",
      "id": "news-2026-12-21-019",
      "date": "2026-12-21"
    },
    {
      "title": "腾讯混元发布 Hy Image3.5：专业生图模型，2K 输出 0.2 元/张",
      "summary": "单次最多 5 张参考图，新增透明图、组图与视觉指代；盲测综合能力较 preview 提升超 30%。",
      "url": "http://news.pconline.com.cn/2187/21876539.html",
      "source": "太平洋科技 / 每日经济新闻 / 新浪科技",
      "category": "product_release",
      "tags": [
        "产品发布",
        "腾讯混元",
        "Hy Image3.5",
        "图像生成",
        "透明图",
        "组图"
      ],
      "heat": 2,
      "detail": "12 月 17 日腾讯混元发布新一代图像模型 Hy Image3.5，定位高性价比专业生图。支持文生图与图生图，单次最多 5 张参考图，最高 2K；新增透明图（Alpha 通道直出）、组图生成与视觉指代（框选或涂抹圈定范围）。图生图强化多轮一致性，人物与品牌元素忠实保留；支持十余种语言指令并准确渲染文字。内部数百名设计师盲测：综合能力较 preview 提升超 30%，文生图、图生图、多轮一致性分别约 +20%、+27%、近 +50%。API 经腾讯云 TokenHub、WAND 接入，仅对输出计费，2K 每张 0.20 元。盲测为内部口径，对外基准与竞品对比需第三方复测。",
      "id": "news-2026-12-21-020",
      "date": "2026-12-21"
    },
    {
      "title": "SemiAnalysis：内蒙古约 34GW 数据中心管线，乌兰察布已转为净电力输入",
      "summary": "已交付约 4GW；乌兰察布前 10 月用电 6.32TWh 增 83.4%，机架利用率超 65%。",
      "url": "https://sharedsapience.com/century-report/the-century-report-december-20-2026/",
      "source": "SemiAnalysis / Dow Jones / Century Report",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI基建",
        "数据中心",
        "内蒙古",
        "算力",
        "电力供需"
      ],
      "heat": 1,
      "detail": "SemiAnalysis 分析师实地走访乌兰察布与和林格尔，报告统计全区约 34GW 已承诺数据中心容量，按其估算足以重建中国现有整个数据中心市场；其中已交付约 4GW、在建 4GW，约 7GW 有建设时间表，约 19GW 仍在早期土地或电力审批。机架利用率仍超 65%，隐含负载率从 2025 年约 60% 升到 2026 年 8 月约 80%；该市自 2025 年起转为电力净输入，数据中心占全市用电约 9%。1 至 10 月用电 6.32TWh、同比增 83.4%；配电站接近满负荷，清洁供给尚未跟上。容量与利用率为研究机构模型估计，多数仍处管线阶段。",
      "id": "news-2026-12-21-021",
      "date": "2026-12-21"
    }
  ]
};
