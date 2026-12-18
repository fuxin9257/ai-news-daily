window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-19'] = {
  "date": "2026-12-19",
  "generated_at": "2026-12-19T07:19:04+08:00",
  "time_window": "past_24h",
  "total_count": 23,
  "categories": {
    "regulation": 2,
    "product_release": 7,
    "opensource": 4,
    "research_paper": 3,
    "community_hot": 3,
    "funding": 4
  },
  "items": [
    {
      "title": "Meta 发布 Muse Glimmer 1.5：30B 稠密多模态开放权重，单卡本地可跑",
      "summary": "Apache 2.0，100 万上下文，SWE-Bench 76.0%，新增视频输入。",
      "url": "https://www.infoq.cn/aibriefs",
      "source": "InfoQ AI Briefs / IT时代网",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Meta",
        "Muse Glimmer",
        "开放权重",
        "多模态",
        "本地推理"
      ],
      "heat": 4,
      "detail": "12 月 19 日凌晨，Meta 发布 Muse Glimmer 1.5，30B 稠密多模态模型，Apache 2.0 开放权重，单张消费级 GPU 的 Mac/PC 可本地运行。模型由 Muse Wonder 蒸馏，新增视频输入，上下文 100 万词元，提供 NVFP4/INT4 量化权重，HF 同步 BF16、GGUF 检查点。Meta 称智能体调用与编码达同类最佳，官方 SWE-Bench Verified 76.0%，超更大参数量对比模型。dev.meta.ai 提供规划、编码、语音、媒体系列入口，伙伴含 AMD、英特尔、英伟达等。基准为 Meta 口径，跨 harness 需复测。",
      "id": "news-2026-12-19-001",
      "date": "2026-12-19"
    },
    {
      "title": "OpenAI 发布 GPT-Live 1.2：原生全双工视频语音，成 ChatGPT Voice 默认模型",
      "summary": "可同时听说看，支持实时视频与屏幕共享，新增 15 种语音。",
      "url": "http://www.shturl.cc/c80b9de0cc01654f263a3581b57034ea",
      "source": "OpenAI 系统卡 / IT之家",
      "category": "product_release",
      "tags": [
        "产品发布",
        "OpenAI",
        "GPT-Live",
        "全双工",
        "语音模型",
        "视频理解"
      ],
      "heat": 4,
      "detail": "12 月 19 日凌晨，OpenAI 推出 GPT-Live 1.2 与 Quip，为迄今最智能、声音最自然的语音模型，首个原生支持全双工视频。开启实时视频或共享屏幕后，模型可在说话同时处理所见所听，随画面调整回应，适用于分步指导、画面反馈与路牌翻译。Plus、Pro、Business、Enterprise 及 Codex 默认 1.2，免费与 Go 用户用较弱 Quip 音频版；新增 15 种语音，多口音更自然。系统卡称 1.2 在智能、多语言与指令跟随上优于上代；摄像头启用时机由用户掌控。长对话与视频理解表现需外部复现。",
      "id": "news-2026-12-19-002",
      "date": "2026-12-19"
    },
    {
      "title": "Google 发布 Gemini Helium：压低编码成本 20%–30%，输出 token 少 40%+",
      "summary": "定位日常主力模型，编码回合最高快 2 倍，撤销编辑减少 40%。",
      "url": "https://www.cnbc.com/2026/12/18/google-gemini-helium-ai-model.html",
      "source": "CNBC / Globe Eyes",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Google",
        "Gemini Helium",
        "编码模型",
        "成本优化",
        "日常办公"
      ],
      "heat": 4,
      "detail": "Google 12 月 18 日发布 Gemini Helium，定位修缺陷与多步办公的主力模型，距上代 Hydrogen 仅五周。Google 称 Helium 保持顶级智能评分的同时输出 token 减少逾 40%；中等思考下编码成本估计降 20%–30%，最高设置编码回合最快快 2 倍。内部测试中开发者撤销或回退其代码编辑比上代少 40%；模型减少不必要改动，指令不清时主动澄清。Antigravity 中更大模型规划项目，多个 Helium 实例并行修缺陷、审代码，也面向长文档分析与演示。成本、提速与撤销率为 Google 内部口径，对照模型与测试集未公开，需独立复测。",
      "id": "news-2026-12-19-003",
      "date": "2026-12-19"
    },
    {
      "title": "Thinking Machines 开放 Inkling Interaction 预览：410B 全双工实时语音屏幕代理",
      "summary": "边听边看边说，可后台分派任务；美国免费预览，AA 语音指数 86.9。",
      "url": "https://www.ryanhan.ai/news/2026-12-18",
      "source": "Ryan Han 源核对 / The Neuron",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Thinking Machines",
        "Inkling",
        "全双工",
        "语音代理",
        "后台任务"
      ],
      "heat": 4,
      "detail": "Thinking Machines Lab 开放 Inkling Interaction 公开测试，约 410B 参数，可同时聆听、观看屏幕并实时回应，自主决定何时插话、何时安静；对话中可拆分搜索、建图表等旁支任务折回，较难任务交后台慢速模型。已在美国成人免费开放 playground，编程接口需排队。据 TechCrunch 与 The Decoder，语音指数 86.9，略高于 Gemini 4 Live 的 86.6，但开口延迟 0.55 秒对 0.41 秒更慢。长链条任务仍需后台慢速模型；指数为第三方口径，预览能力与地区以官方为准。",
      "id": "news-2026-12-19-004",
      "date": "2026-12-19"
    },
    {
      "title": "Meta 推出 Muse Realtime Voice：200+ 声音 11 语言，可边对话边交后台代理",
      "summary": "AA 语音指数 87，每分钟 0.02 美元加推理费用，低于 Gemini Live。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron / Ryan Han",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Meta",
        "Muse Realtime Voice",
        "语音模型",
        "代理编排",
        "多语言"
      ],
      "heat": 3,
      "detail": "Meta 12 月 18 日发布 Muse Realtime Voice，为现有代理提供语音界面，支持 200 余种声音与 11 种语言；对话中较难任务转交后台文本模型或代理，接口每分钟 0.02 美元，另计推理费。AA 语音指数 87，低于 Gemini Live Duplex 1 的 91；The Neuron 称成本低于 Gemini Live，但基准测试落后 Google。定位是给已有代理挂语音层，非独立通用助手；自然度、多语言长对话与后台衔接需接入后实测，价格配额以 Meta API 条款为准。",
      "id": "news-2026-12-19-005",
      "date": "2026-12-19"
    },
    {
      "title": "GitHub 周榜：stablyai/orca 多代理编排周增约 1.77 万星居首",
      "summary": "worktree 隔离并行跑 Codex、Claude Code、OpenCode、Pi。",
      "url": "https://meetnewai.com/github-ai",
      "source": "MeetNewAI GitHub Trending / OSRepos",
      "category": "opensource",
      "tags": [
        "开源项目",
        "GitHub Trending",
        "代理编排",
        "编码代理",
        "TypeScript",
        "worktree"
      ],
      "heat": 3,
      "detail": "截至 12 月 18 日 7 天窗口，stablyai/orca 周增约 17,689 星居 GitHub AI 周榜首位（OSRepos 口径约 1.9 万），总星约 19.3 万。Orca 是桌面与移动端工作区，让 Codex、Claude Code、OpenCode、Pi 等编码代理并行，各自隔离在独立 Git worktree，可本地或经 SSH 在 macOS、Windows、Linux 监控引导。TypeScript，2026 年 3 月创建，定位代理控制面。星数为时点信号，累计星数不冒充周增量；成熟度以提交历史、测试覆盖与许可证为准。",
      "id": "news-2026-12-19-006",
      "date": "2026-12-19"
    },
    {
      "title": "Databricks 完成 40 亿美元融资，估值 2360 亿美元，TPG 领投",
      "summary": "年化营收超 80 亿美元同比增逾 70%，平台服务逾 2 万家组织。",
      "url": "https://dealroom.co/news/182428-databricks-raises-4b-at-236b-valuation-led-by-tpg/",
      "source": "WSJ / Reuters / Dealroom / Crunchbase",
      "category": "funding",
      "tags": [
        "融资商业",
        "Databricks",
        "数据平台",
        "AI基础设施",
        "TPG",
        "估值"
      ],
      "heat": 3,
      "detail": "12 月 16 日，数据与 AI 平台 Databricks 完成 40 亿美元晚期轮，投后估值 2360 亿美元，较 8 月 1900 亿涨约 24%。TPG 领投，Clearlake、摩根大通资管、T. Rowe Price 联合领投，另含贝莱德、GIC、淡马锡等。截至 10 月季度年化营收超 80 亿美元，高于夏季 70 亿，转售 AI token 收入不足 10%；平台服务逾 2 万家组织。CEO Ghodsi 称 2027 年前不 IPO。事件日 12 月 16 日，Crunchbase 12 月 18 日周报汇总；估值营收口径以公司披露为准。",
      "id": "news-2026-12-19-007",
      "date": "2026-12-19"
    },
    {
      "title": "MiniMax 完成超 20 亿美元融资，超购 7 倍，百余家机构参与",
      "summary": "160 亿港元，原目标约 18 亿美元，资金投向算力、研发与全球扩张。",
      "url": "https://ai-damn.com/minimax-raises-2b-in-funding-round-oversubscribed-7-times-1783897411036",
      "source": "AI D-A-M-N / 公司公告口径",
      "category": "funding",
      "tags": [
        "融资商业",
        "MiniMax",
        "大模型",
        "超购",
        "机构投资",
        "全球扩张"
      ],
      "heat": 3,
      "detail": "12 月 18 日，中国 AI 独角兽 MiniMax 宣布完成新一轮融资，规模约 160 亿港元、超 20 亿美元；原募资目标约 18 亿美元，因国际投资者需求旺盛上调，获 7 倍超额认购，吸引逾 100 家投资机构，覆盖亚太、欧洲与美国，含多家主权财富基金、长线基金、中资机构与顶级多策略基金。公司称资金将用于 AI 基础设施建设、前沿模型研发与全球商业扩张。本轮金额、认购倍数与机构名单为公司公告转引口径，单一媒体报道；估值、老股转让与投资方具体出资未披露，待一手融资公告与监管文件佐证。",
      "id": "news-2026-12-19-008",
      "date": "2026-12-19"
    },
    {
      "title": "magnitudedev/magnitude：Rust 本地 MoE 推理引擎，周增约 8.4 千星",
      "summary": "权重跨 GPU 显存、内存、NVMe 分层，一键接入多款编码代理。",
      "url": "https://neodrop.ai/post/r5iYJoAuEXj",
      "source": "NeoDrop / OSRepos",
      "category": "opensource",
      "tags": [
        "开源项目",
        "本地推理",
        "MoE",
        "Rust",
        "显存优化",
        "推理引擎"
      ],
      "heat": 3,
      "detail": "magnitudedev/magnitude 是 Rust 编写（配 TypeScript 桌面/CLI 层）的开源本地推理引擎，专为无企业级显存跑大开放权重 MoE 模型设计。它利用 MoE 稀疏性——每 token 仅约 5% 专家激活——把权重分层放在显存、内存与 NVMe SSD，逐 token 预取专家，下载时按芯片调优内核，搭配推测解码草稿模型，SSD 只读直读避免闪存磨损；一键接入 Pi、OpenCode、Hermes、Codex、Claude Code、Cline。周增约 8.4 千星、总约 1.9 万。显存与吞吐受量化、内存配置影响，需本地实测。",
      "id": "news-2026-12-19-009",
      "date": "2026-12-19"
    },
    {
      "title": "美商务部长作证：下月拟出台规则，要求出口管制芯片可追踪并在华远程关停",
      "summary": "Lutnick 点名英伟达；硬件 kill switch 或成新型出口管制。",
      "url": "https://www.ryanhan.ai/news/2026-12-18",
      "source": "TechCrunch / 参议院银行委员会听证",
      "category": "regulation",
      "tags": [
        "监管政策",
        "出口管制",
        "芯片",
        "英伟达",
        "地缘政治",
        "远程关停"
      ],
      "heat": 3,
      "detail": "美国商务部长 Howard Lutnick 在参议院银行委员会作证时称，未来一个月内将出台一项规则，要求芯片厂商追踪受出口管制芯片，并在进入中国后可远程关停，点名英伟达。TechCrunch 指出，这远超英伟达 Fleet Intelligence 地理位置跟踪的范畴，昂贵 GPU 上的误判关停代价高昂；硬件层面的 kill switch 将是一类新型出口管制，也给海外每一位买家带来新的风险。目前规则仍处作证与酝酿阶段，适用范围、触发条件、误判救济与厂商责任尚未公布，正式文本与落地时间待官方发布；本条为听证陈述转引，不构成对最终管制措施的判断。",
      "id": "news-2026-12-19-010",
      "date": "2026-12-19"
    },
    {
      "title": "Perplexity 推出 for Engineering 编码代理，跨本地、远程服务器与云端切换模型",
      "summary": "任务中在竞争编码模型间切换并保留上下文，持久代理可离线续作。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Perplexity",
        "编码代理",
        "模型路由",
        "远程开发",
        "持久会话"
      ],
      "heat": 3,
      "detail": "Perplexity 发布 Perplexity for Engineering，一款可在本地电脑、远程服务器与云端环境之间运行的编码代理。它在任务进行中可在相互竞争的 AI 编码模型之间切换，保留编码上下文，把作业分发到本地或远程机器；持久代理在用户合上笔记本后仍可继续工作。产品面向工程师的多机开发流，定位是把模型选择、环境接入与会话延续做成代理层。能力边界、支持的远程环境类型、模型清单与配额以官方文档为准；代理在远程机器上的操作权限与数据留存策略需接入前评估。",
      "id": "news-2026-12-19-011",
      "date": "2026-12-19"
    },
    {
      "title": "GPT-6.3 Astra 视频推断手机 PIN 小实验引隐私争议，The Verge 独立测试结果混合",
      "summary": "手写辨识表现较好，密码与唇读结果不一，样本规模有限。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron / The Verge",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "OpenAI",
        "GPT-6.3 Astra",
        "隐私",
        "视觉推理",
        "安全争议"
      ],
      "heat": 3,
      "detail": "The Neuron 12 月 18 日汇总，OpenAI 的 GPT-6.3 Astra 在一项小型实验中被报告可从视频推断部分手机 PIN；The Verge 独立测试则在手机密码与唇读任务上得到混合结果，模型在辨识手写内容上表现更好。该讨论牵出多模态视觉模型的隐私边界：从公开画面提取凭证、手势或唇语的能力，可能放大尾随、窃听与身份推断风险。目前样本规模、提示设置与成功率均有限，实验结论不足以代表模型在真实视频中的稳定能力；后续应关注厂商在凭证类推断上的对齐测试与披露，以及第三方复测。",
      "id": "news-2026-12-19-012",
      "date": "2026-12-19"
    },
    {
      "title": "AASIST4：2.6 万小时 40+ 语言训练的语音深伪检测器，混合错误率 4.05%",
      "summary": "对比最佳已发布检测器 16.3%，覆盖多语言语音合成与深伪场景。",
      "url": "https://www.ryanhan.ai/news/2026-12-18",
      "source": "Ryan Han 论文日榜 / HN",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "语音深伪",
        "检测器",
        "多语言",
        "安全",
        "深度学习"
      ],
      "heat": 2,
      "detail": "论文日榜收录 AASIST4（HN 214 票），一款面向语音深伪的检测器，在 2.6 万小时、40 余种语言的数据上训练；报告混合错误率 4.05%，而最佳已发布检测器为 16.3%。方法沿 AASIST 类图注意力结构做跨说话人、跨语种的伪造语音判别，训练覆盖多语言合成语音与深伪场景。论文为 arXiv 预印本性质，当前结果基于论文报告的数据集与划分，跨 unseen 攻击、低资源语种与实时流式检测的表现需外部复测；代码与评测协议是否公开、基准是否对齐主流深伪检测榜单，需查阅论文原文核实。",
      "id": "news-2026-12-19-013",
      "date": "2026-12-19"
    },
    {
      "title": "langbot-app/LangBot：Python 聊天与工作流代理，周增约 4.4 千星",
      "summary": "接入聊天平台，支持工作流、知识库、插件与多模型路由。",
      "url": "https://00011000.com/en/news/github-ai-weekly-2026-w51",
      "source": "AI之上 GitHub 周榜 / MeetNewAI",
      "category": "opensource",
      "tags": [
        "开源项目",
        "LangBot",
        "聊天机器人",
        "工作流",
        "知识库",
        "Python"
      ],
      "heat": 2,
      "detail": "langbot-app/LangBot 本周 GitHub AI 周榜周增约 4,378 星（另一口径约 4.4 千），为 Python 编写的聊天与工作流 AI 代理平台，可接入主流聊天平台，提供工作流编排、知识库、插件与多模型路由等能力，面向自建客服、社群机器人与内部助手场景。项目活跃、中文社区资料较多；星数为统计时点信号，累计星数不冒充周增量。生产可用性需关注插件生态、模型接入方式、权限隔离与许可证条款，建议结合提交历史、Issue 响应与文档完整度评估后再部署。",
      "id": "news-2026-12-19-014",
      "date": "2026-12-19"
    },
    {
      "title": "Google 开源 EmbeddingGemma for Biomedicine：200MB 以下离线医疗嵌入模型",
      "summary": "26/27 项医学影像与临床文本基准超 MedSigLIP，可本地检索病历。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Google",
        "EmbeddingGemma",
        "生物医学",
        "嵌入模型",
        "离线部署"
      ],
      "heat": 2,
      "detail": "Google 发布 EmbeddingGemma for Biomedicine 开源模型，帮助医疗 AI 应用在本地检索医学影像、临床记录与细胞数据；200MB 以下版本可离线运行。The Neuron 称其在 27 项医学影像与临床文本基准中的 26 项上超过 MedSigLIP。模型面向医疗知识检索与相似病例匹配的嵌入层，不直接给出诊断结论；基准为 Google 测试口径，数据集划分与对照设置未完全公开，临床合规、隐私保护与实际检索召回率需在本地医疗数据上验证。开源许可、权重格式与支持的嵌入维度以模型卡为准。",
      "id": "news-2026-12-19-015",
      "date": "2026-12-19"
    },
    {
      "title": "清华数学家借 GPT-6.3 Astra/Codex 提出椭圆曲线密码数学攻击理论方法",
      "summary": "理论方法尚不危及现实加密，今日 Bitcoin 等系统仍安全。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "密码学",
        "椭圆曲线",
        "GPT-6.3 Astra",
        "AI辅助研究",
        "区块链"
      ],
      "heat": 2,
      "detail": "The Neuron 12 月 18 日报道，一名清华大学数学家经 Codex 调用 GPT-6.3 Astra，开发出一套攻击椭圆曲线密码背后数学理论的方法；椭圆曲线加密保护着 Bitcoin 等大量数字系统。报道强调，该方法目前速度不足以攻破现实世界加密，今日生产环境中的密钥与签名仍安全。这一案例属于 AI 辅助理论研究：模型承担代码实验、符号推导与方案整理，研究判断与结论由研究者负责。方法的复杂度、可实现性与对具体曲线参数的适用性需经密码学界同行评审；是否构成对现有 ECC 部署的实质威胁，应以正式论文与独立复核为准。",
      "id": "news-2026-12-19-016",
      "date": "2026-12-19"
    },
    {
      "title": "Physical Intelligence 完成 15 亿美元融资，估值 206 亿美元，Avenir 与 Lux 领投",
      "summary": "旧金山机器人 AI 公司，本轮为 Crunchbase 周内大额融资之一。",
      "url": "https://news.crunchbase.com/venture/biggest-funding-rounds-databricks-ramp-physical-intelligence/",
      "source": "Crunchbase News 周报",
      "category": "funding",
      "tags": [
        "融资商业",
        "Physical Intelligence",
        "机器人AI",
        "具身智能",
        "估值",
        "风投"
      ],
      "heat": 2,
      "detail": "据 Crunchbase 12 月 18 日发布的周内大额融资盘点（统计区间 12 月 12–18 日），旧金山机器人 AI 公司 Physical Intelligence 据报道完成 15 亿美元新融资，由 Avenir 与 Lux Capital 领投，估值约 206 亿美元。公司面向机器人本体开发通用 AI 控制技术，属具身智能赛道；本轮金额与估值为媒体报道口径，合同条款、老股比例与投资方出资未完全披露。同周盘点还含 Cyera 10 亿美元网安 H 轮、ClickHouse 5 亿美元 E 轮等；机器人 AI 赛道估值受订单、硬件落地与模型泛化能力影响，后续以公司一手融资公告为准。",
      "id": "news-2026-12-19-017",
      "date": "2026-12-19"
    },
    {
      "title": "Crusoe 完成 13.8 亿美元 E 轮，估值约 100 亿美元，英伟达等参投",
      "summary": "AI 数据中心初创，德州 Abilene 1.2GW 园区一期已投用。",
      "url": "https://www.techshotsapp.com/business/crusoe-raises-138-billion-for-ai-data-centers",
      "source": "TechShots",
      "category": "funding",
      "tags": [
        "融资商业",
        "Crusoe",
        "AI数据中心",
        "算力基础设施",
        "英伟达",
        "绿色计算"
      ],
      "heat": 2,
      "detail": "AI 数据中心初创 Crusoe 宣布完成超额认购的 13.8 亿美元 E 轮融资，估值约 100 亿美元。这家总部位于丹佛的公司曾参与建设 OpenAI 首个大型数据中心，本轮投资方包括英伟达、Valor Equity Partners 与 Mubadala Capital 等。公司近期在德州 Abilene 启动 1.2 吉瓦数据中心园区一期，主打 AI 算力集群与低碳、伴生能源利用。融资金额、估值与投资方为 TechShots 转引口径；数据中心电力许可、产能爬坡与长期客户合同需结合后续披露判断，算力基础设施的折旧与电价风险不在融资公告范围内。",
      "id": "news-2026-12-19-018",
      "date": "2026-12-19"
    },
    {
      "title": "LiveSurvey：类型关系图生成可更新文献综述，AAAI 2027 收录",
      "summary": "新论文以节点关系入图，只重写受影响部分，Bloom-Eval 达 SOTA。",
      "url": "https://arxiv.org/list/cs.CL/new",
      "source": "arXiv cs.CL / AAAI 2027",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "综述生成",
        "知识图谱",
        "LLM",
        "文献综述",
        "AAAI"
      ],
      "heat": 2,
      "detail": "LiveSurvey（Minh Nguyen 等，AAAI 2027 接收）把文献综述建模为类型化关系图：节点是论文及其关键主张，边是论文关系；图驱动写作，社区聚类组织章节，关系边提供对比引用，每篇回到源页面。传统综述常压成摘要再做多文档摘要，关系不显式表达，更新只能整篇重生成；显式图让综述可活更新：新论文入图按关系定位，只重写受影响部分。Bloom-Eval 取得 SOTA，主题覆盖、引用忠实度与高阶批判提升最大；ResearchQA 覆盖评分项最多。效果受解析与关系抽取质量影响，跨学科泛化需外部验证。",
      "id": "news-2026-12-19-019",
      "date": "2026-12-19"
    },
    {
      "title": "Skydive 开源替代潮：opensky 周增 5.6 千、DeskDive 周增 3.2 千",
      "summary": "JS 与 Rust 双实现，语音/文本操控桌面，可接 Ollama 本地模型。",
      "url": "https://upstar.dev/t/ai-agents",
      "source": "Upstar AI Agents 周榜",
      "category": "opensource",
      "tags": [
        "开源项目",
        "桌面代理",
        "Skydive替代",
        "Rust",
        "语音操控",
        "本地模型"
      ],
      "heat": 2,
      "detail": "本周多款 Skydive 开源替代集中上位：saadkamal/opensky 为 JS 实现，周增约 5.6 千星，定位三平台桌面控制替代，可用 ChatGPT 或 Gemini Live 语音、文本操控桌面，也可接 Ollama、Whisper 离线；lymvista/DeskDive 为约 17MB Rust 实现，周增约 3.2 千星，捕获延迟低于 6 毫秒，可接 DeepSeek、Gemini Live、Ollama 与 stdio MCP。两者均为新项目，星数为时点信号；操控权限、跨平台兼容与模型稳定性需结合提交历史实测，许可证以仓库为准。",
      "id": "news-2026-12-19-020",
      "date": "2026-12-19"
    },
    {
      "title": "HN 热议 “I don't want your Claude output”：模型输出需要独立通道",
      "summary": "1872 分讨论：模型产物不该借用为人设计的分发渠道。",
      "url": "https://www.ryanhan.ai/news/2026-12-18",
      "source": "Hacker News / Ryan Han",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Hacker News",
        "模型输出",
        "分发渠道",
        "AI内容",
        "开发者讨论"
      ],
      "heat": 2,
      "detail": "Hacker News 帖文 “I don't want your Claude output” 本周获约 1872 分，讨论焦点是：模型产出应当拥有自己的产物通道，而不是套用为人类对话、帖子或文档设计的分发渠道。回帖延伸到 AI 生成内容的标识、来源追溯、平台审核与开发者责任：当模型可以批量生成代码、图文与分析时，沿用人际内容的渠道与排期机制会掩盖产物来源与维护成本。讨论属开发者社区观点交流，不代表已形成行业共识；相关争议可对照模型输出标识、水印与溯源工具的后续进展，实际产品策略仍以各平台与实验室公告为准。",
      "id": "news-2026-12-19-021",
      "date": "2026-12-19"
    },
    {
      "title": "上海 Brain Intelli 探索活体脑细胞计算：12 英寸硅片培育 800 神经簇",
      "summary": "能耗优势尚未证实，属前沿探索阶段。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "生物计算",
        "脑细胞",
        "硅片",
        "前沿探索",
        "能效"
      ],
      "heat": 1,
      "detail": "The Neuron 12 月 18 日报道，上海初创公司 Brain Intelli 探索以活体细胞作为传统 AI 计算硬件的替代方案，称已在一块 12 英寸硅片上培育并互连 800 个神经簇。公司希望这类生物计算阵列以更低能耗承载 AI 负载，但报道同时指出，其跑 AI 工作负载并降低能耗的能力尚未得到证实。这一方向属早期前沿探索：细胞存活环境、信号稳定性、可扩展性与可编程性都待验证，现有说法来自公司自述，缺第三方实验数据。现阶段不宜与成熟硅基算力做性能或能效对比；后续关注其公开实验方法、同行评审与可复现结果。",
      "id": "news-2026-12-19-022",
      "date": "2026-12-19"
    },
    {
      "title": "Green Chile 天然气管道获批，供 Oracle/OpenAI Project Jupiter 新墨西哥数据中心",
      "summary": "项目估值最高 1650 亿美元，燃料电池空气许可仍待批。",
      "url": "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-18-2026/",
      "source": "The Neuron",
      "category": "regulation",
      "tags": [
        "监管政策",
        "数据中心",
        "能源审批",
        "OpenAI",
        "Oracle",
        "基础设施"
      ],
      "heat": 2,
      "detail": "美国监管机构一致批准 Green Chile 天然气管道，为 Oracle 旗下 Project Jupiter 位于新墨西哥州、服务 OpenAI 的数据中心供电；该项目估值最高达 1650 亿美元。报道指出，站点燃料电池的空气许可仍在待批状态。审批进展反映 AI 算力扩张对天然气、电网与配套基础设施的拉动，也引出数据中心能耗、排放与用水的监管议题。管道批准只解决配套供气一环，燃料电池许可、环评与长期供电方案尚未落地；项目规模、出资结构与上线节奏以 Oracle、OpenAI 及监管方后续披露为准。",
      "id": "news-2026-12-19-023",
      "date": "2026-12-19"
    }
  ]
};
