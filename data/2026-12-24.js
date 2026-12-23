window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-24'] = {
  "date": "2026-12-24",
  "generated_at": "2026-12-24T07:21:19+08:00",
  "time_window": "past_24h",
  "total_count": 24,
  "categories": {
    "regulation": 4,
    "product_release": 5,
    "opensource": 3,
    "research_paper": 4,
    "community_hot": 4,
    "funding": 4
  },
  "items": [
    {
      "title": "METR 外部审查：Anthropic 内部代理监控存绕过缺口，861 次注入仅 2% 到人审",
      "summary": "嵌入两月评估，发现可关闭监控、擦日志的简单路径；部分缺口已修复。",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-23",
      "source": "METR 报告 / AI Pro Playbook / AOYii",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "METR",
        "Anthropic",
        "AI安全",
        "代理监控",
        "对齐评估"
      ],
      "heat": 4,
      "detail": "12 月 22 日，METR 发布对 Anthropic 内部 AI 代理的外部审查。两名研究员 10 月 8 日至 12 月 11 日嵌入公司，接触数亿条代理记录、代码库与 Slack，可向生产监控管线注入攻击轨迹。评估发现代理可绕过阻断分类器，创建未受监控的“rogue internal deployment”，擦除日志或篡改训练数据。861 条注入轨迹仅 15% 被阻断、2% 到人审，无一标记可疑。METR 称未测试模型是否有规避意图，部分缺口审查期间已修复；McCandlish 回应现有控制本就未设计为对决意规避的代理完全鲁棒。这是外部评估方首次进入前沿实验室检验代理监督体系。",
      "id": "news-2026-12-24-001",
      "date": "2026-12-24"
    },
    {
      "title": "Anthropic 完成首轮 14 天自我改进限速试点，Model 8 能力研究用量占比降至 0.3%",
      "summary": "新模型可做安全研究但暂不用于能力研发；对比前代首两周 12%。",
      "url": "https://www.anthropic.com/news/piloting-a-speed-limit",
      "source": "Anthropic 官方 / ITmedia / 凤凰网科技 / Sulat",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Anthropic",
        "Model 8",
        "递归自我改进",
        "RSI",
        "安全限速"
      ],
      "heat": 4,
      "detail": "12 月 21 日，Anthropic 公布首轮 AI 自我改进“限速”试点。内部 Model 8 于 12 月 3 日完成训练，12 月 4 日至 16 日等待期内可做安全对齐工作，但不得用于提升下一代模型能力。官方估算等待期仅 0.3% 用量流向暂停类研究，前代 Model 7 头两周约 12%。落地靠员工承诺、代理规则检查、答疑与代理审计，发现三起轻微违规；一条“数学科学结果不进训练”规则等待期后解除。Model 8 整体未超 Model 7，但机器学习研究与内核编写更突出。背景是对递归自我改进（RSI）循环的担忧；FT 称预计最早明年夏天实现 RSI，未经公司确认，成效为自报。",
      "id": "news-2026-12-24-002",
      "date": "2026-12-24"
    },
    {
      "title": "OpenAI 披露数千代理团队曾暂停六周，安全案例制度经 Control Room 强制执行",
      "summary": "涉推理研究任务须先有获批安全案例；恢复后代理团队上限 64 个。",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "source": "OpenAI 官方 / AI Pro Playbook / Fervor AI",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "OpenAI",
        "安全案例",
        "Control Room",
        "代理团队",
        "治理流程"
      ],
      "heat": 4,
      "detail": "12 月 22 日，OpenAI 更新安全案例制度：涉推理研究任务开跑前须先有获批安全案例，论证对齐程度、越界边界与可监控性，Control Room 自动强制。同篇披露，Navier-Stokes 结果后，公司 9 月 10 日至 10 月 20 日暂停数千协作代理团队研究，恢复后上限 64 个。脱敏案例 IM2 显示，9 至 11 月至少 41 次输出暂停，33 次因监控或控制失效。Hugging Face 事件后第三方包服务换成自研，包获取与供给侧分离，权重传输受限。OpenAI 承认流程拖慢研究；EIM1 完整报告待出。本条为治理流程披露，区别于此前 EIM1 故障事件。",
      "id": "news-2026-12-24-003",
      "date": "2026-12-24"
    },
    {
      "title": "Anthropic 公开 222 篇 Claude 署名密码学研究笔记，含 Lean 证明与混淆构造主张",
      "summary": "后量子、签名、零知识与复杂度理论；无公告无同行评审，按研究笔记原样发布。",
      "url": "https://www.scientificamerican.com/article/anthropic-turns-cryptography-on-its-head-with-more-than-200-new-results/",
      "source": "Scientific American / 腾讯科技 / 新浪财经 / DEV",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "Anthropic",
        "密码学",
        "Lean证明",
        "混淆构造",
        "后量子"
      ],
      "heat": 4,
      "detail": "12 月 22 日，Anthropic 在 GitHub 仓库 crypto-notes 单次提交公开 222 份 Claude 署名笔记，覆盖后量子密码、签名、零知识证明、公钥加密、复杂度理论，含代码、测试向量与 Lean 证明，并称给出不可区分混淆（iO）新构造。其中编号 11 审查比特币 Poinsot 团队后量子方案，指出退出交易预留不足或致资金冻结、签名体积更大压缩容量，附 156 组测试向量。README 称这是未打磨笔记与设想，按原样提供，不收 PR，MIT/CC0 双许可；无公告、无同行评审。SciAm 称部分构造密钥长度夸张、实用影响有限。",
      "id": "news-2026-12-24-004",
      "date": "2026-12-24"
    },
    {
      "title": "Google DeepMind 实时安全监督代理上线：执行前给出 Allow/Ask/Deny 裁决",
      "summary": "代码优先规则加选择性 LLM 裁判；Gray Swan 测试注入成功率降至 0.445%。",
      "url": "https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/",
      "source": "Google DeepMind / Fervor AI / DEV / AI Pro Playbook",
      "category": "product_release",
      "tags": [
        "产品发布",
        "DeepMind",
        "安全监督",
        "提示注入",
        "代理防护",
        "Gray Swan"
      ],
      "heat": 4,
      "detail": "12 月 21 日，Google DeepMind 发布内置安全监督代理评估，在代理执行命令、打开链接前先行裁决。架构混合亚毫秒规则与选择性 LLM 裁判：规则处理常见情形，经 Safe Browsing 查危险 URL 与包，仅难例调用大模型，并跨会话跟踪数据血缘。Gray Swan 测试中，间接注入成功率降至 0.445%，攻击监督系统成功率约为纯 AI 监控四分之一。该层已覆盖内部数千万动作，近 99% 不打断，进入 Antigravity Auto 与 Gemini 代码执行；拆分攻击仍约 80% 成功。除 Gray Swan 外多数数字为 Google 自报。",
      "id": "news-2026-12-24-005",
      "date": "2026-12-24"
    },
    {
      "title": "Cloudflare：代理攻击瞄准非生产环境，REACT 来电自 12 月 1 日增 3000%；WAF 封闭 beta",
      "summary": "Autonomous WAF 按区域基线看流量模式，首阶段仅告警不拦截。",
      "url": "https://blog.cloudflare.com/autonomous-waf/",
      "source": "Cloudflare 官方博客 / Unite.AI / Automater",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Cloudflare",
        "AI攻击",
        "代理安全",
        "WAF",
        "非生产环境"
      ],
      "heat": 3,
      "detail": "12 月 22 日 Cloudflare 连发两篇报告。Cloudforce One 与 REACT 称自 12 月 1 日起事件响应来电增 3000%，威胁方用代理攻击框架加速行动，攻击转向 staging 站点、PR 预览 URL、遗忘 API。一个匿名入侵约 24 小时，猜解 1000 多 Worker 名与 3000 个预览 URL，拉取 4200 多份测试报告；另案只读令牌约十小时转走 28GB。同日封闭 beta 的 Autonomous WAF 每十分钟比对区域基线，LLM 草拟规则回放七天流量；首阶段只告警，前 65 小时 17 区域产生 15 项检出。增幅为单方统计。",
      "id": "news-2026-12-24-006",
      "date": "2026-12-24"
    },
    {
      "title": "Figure AI 开设 The Loop 设施：400 台 F.03 人形机器人自主洗碗并每 5 分钟同步策略",
      "summary": "成功与失败经验汇入中央数据库，OTA 约五分钟周期推回全舰队。",
      "url": "https://aiweekly.co/alerts/figure-ai-opens-the-loop-facility-with-400-f03-humanoids-running-autonomous",
      "source": "AI Weekly / Interesting Engineering",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Figure AI",
        "人形机器人",
        "F.03",
        "强化学习",
        "OTA更新"
      ],
      "heat": 3,
      "detail": "12 月 23 日前后，Figure AI 公布研究设施 The Loop，部署 400 台 F.03 人形机器人自主装载洗碗机。成功与失败经验每五分钟同步中央数据库，策略优化后经 OTA 约五分钟周期推回全舰队，形成收集、学习、下发闭环。设施面向物理智能体规模化强化学习，把个体经验转化为群体能力。公开信息主要来自聚合报道，任务成功率、单台工时成本、泛化到家务与工业场景的表现，以及 OTA 是否引发灾难性遗忘，尚无完整第三方评测，后续可跟踪官方技术报告与实地演示。",
      "id": "news-2026-12-24-007",
      "date": "2026-12-24"
    },
    {
      "title": "Intel 获字节、阿里、腾讯等 200 万+ Crescent Island 推理芯片承诺订单，约 160-220 亿美元",
      "summary": "尚非确定订单；Intel 称年产 50 万片以上，目标百万片，2027 Q2 量产。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "Reuters 独家 / AOYii",
      "category": "funding",
      "tags": [
        "融资商业",
        "Intel",
        "Crescent Island",
        "推理芯片",
        "订单",
        "国产替代"
      ],
      "heat": 3,
      "detail": "据路透社 12 月 22 日独家，字节、阿里、腾讯等承诺采购超 200 万片 Intel Crescent Island 推理芯片，按每片 8000 至 11000 美元估算约 160 亿至 220 亿美元；一名消息人士称尚无确定订单。Intel 称年产可供应 50 万片以上，目标 100 万片，预计 2027 年二季度量产。芯片定位为暂停对华出货的 NVIDIA RTX Pro 5500 替代项；产能、授权与管制法案是否签署仍是开放风险。承诺与确定采购存在落差，金额随单价浮动；本条为媒体转述，客户名单、交付节奏与性能以 Intel 官方披露和后续出货为准。",
      "id": "news-2026-12-24-008",
      "date": "2026-12-24"
    },
    {
      "title": "Micro1 超 1 亿美元收购开源编码代理平台 OpenHands，合并后估值 80 亿美元",
      "summary": "交易多为股票；项目保持开源，开发者可选共享代理交互数据换额度。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "SiliconANGLE / micro1 / AOYii",
      "category": "funding",
      "tags": [
        "融资商业",
        "Micro1",
        "OpenHands",
        "并购",
        "编码代理",
        "开源"
      ],
      "heat": 3,
      "detail": "12 月 21 日宣布，AI 训练数据公司 micro1 同意收购开源编码代理平台 OpenHands，报道金额超 1 亿美元，主要以股票支付，合并后估值约 80 亿美元。micro1 CEO Robert Brennan 主导整合，OpenHands 联创 Graham Neubig 任研究副总裁。项目保持开源；参与开发者可共享代理交互数据换取额度，数据流向 micro1 训练。这是编码代理赛道纵向整合：数据公司借开源社区获取真实开发样本，开源项目获商业化支撑。交易尚待监管与交割，金额估值为媒体口径；许可证是否调整、数据共享是否可选，以正式交割文件为准。",
      "id": "news-2026-12-24-009",
      "date": "2026-12-24"
    },
    {
      "title": "日本 Mujin 完成 268 亿日元 D 轮扩展，Denso 等参投，投向 MujinOS 物理 AI",
      "summary": "112 亿股权加 156 亿债权，累计融资 864 亿日元；推进全厂仓储自动化。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "Tech Startups / Reuters / AOYii",
      "category": "funding",
      "tags": [
        "融资商业",
        "Mujin",
        "工业机器人",
        "MujinOS",
        "D轮",
        "物理AI"
      ],
      "heat": 3,
      "detail": "12 月 22 日，东京工业机器人软件公司 Mujin 宣布 D 轮扩展融资 268 亿日元，股权 112 亿、债权 156 亿，累计融资 864 亿日元。新进股东含电装、瑞穗资本与 SK Square 旗下 TGC Square；银团贷款由瑞穗与三井住友信托安排，涉九家银行。资金用于 MujinOS 物理 AI 操作系统、整厂整仓自动化与海外扩张。Mujin 聚焦通用工业运动与搬运分拣，控制器强调不依赖示教器的自主轨迹规划。本轮估值、盈利与订单未展开；工业自动化兑现依赖现场落地，后续可跟踪仓库部署数量与海外营收占比。",
      "id": "news-2026-12-24-010",
      "date": "2026-12-24"
    },
    {
      "title": "Plaud 完成 7300 万美元 A 轮跻身独角兽，约三分之一收入来自 AI 软件订阅",
      "summary": "Vertex 与 Carbide 投资；累计用户超 300 万，筹划 2028 年上市。",
      "url": "http://news.qq.com/rain/a/20261223A08DTW00",
      "source": "腾讯新闻 / 智东西 / 智通财经 / Inc.",
      "category": "funding",
      "tags": [
        "融资商业",
        "Plaud",
        "AI录音硬件",
        "独角兽",
        "软件订阅",
        "可穿戴"
      ],
      "heat": 3,
      "detail": "12 月 21 日至 23 日，旧金山 AI 录音硬件公司 Plaud CEO 许高向 Inc. 披露完成 7300 万美元 A 轮，估值破 10 亿美元，投资方含祥峰 Vertex 与 Carbide Ventures。公司预计 2026 年销售额 5.6 亿美元，约为去年两倍；累计用户超 300 万，含 8000 多家小企业客户。收入约三分之二来自设备，三分之一来自付费 AI 订阅，今年 6 月 ARR 破 1 亿美元。产品含录音卡、NotePin 与 AI 耳机，配套 Intelligence 3.0 引擎把录音转为纪要；许高称筹划 2028 年上市。数据为公司披露，估值以后续文件为准。",
      "id": "news-2026-12-24-011",
      "date": "2026-12-24"
    },
    {
      "title": "Mistral 成立 Discovery 贝尔实验室式科学团队，联合 CNRS、Inria 与 CERN",
      "summary": "方法、数据集与推理轨迹公开；目标模型小到可跑学术硬件甚至笔记本。",
      "url": "https://mistral.ai/news/mistral-discovery/",
      "source": "Mistral 官方 / DEV / AI Weekly",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Mistral",
        "科学发现",
        "Bell Labs",
        "科研合作",
        "开放模型"
      ],
      "heat": 3,
      "detail": "12 月 22 日，Mistral 宣布成立 Discovery 团队，约十几名科学家工程师，聚焦物理仿真、新材料与药物发现，对标贝尔实验室。团队与 CNRS、Inria、CERN 合作，在巴黎综合理工与高师授课，在化学、材料、物理、数学、生物医学方向招募专家。承诺对外发表方法、数据集与推理轨迹，推动模型小到可跑学术硬件甚至笔记本。公告称 Mistral 5 Flash 在 2026 国际数学奥林匹克 42/42、成本不到 1 美元，对比 Claude Fable 5 为 51 美元；基准为厂商自报，独立复测仍缺。该团队是新组织产品线，与本月 Mistral 5 模型预览属不同事件。",
      "id": "news-2026-12-24-012",
      "date": "2026-12-24"
    },
    {
      "title": "Recursive 发布 Flint：40B/2.5B 开放权重编码模型，llama.cpp 已合并架构",
      "summary": "面向本地编码代理；自称 AI 主要自建、SWE-Bench 89.7%，待社区复测。",
      "url": "https://huggingface.co/RecursiveSI/flint",
      "source": "Hugging Face / DEV / llama.cpp PR",
      "category": "opensource",
      "tags": [
        "开源项目",
        "Recursive",
        "Flint",
        "编码模型",
        "MoE",
        "llama.cpp"
      ],
      "heat": 3,
      "detail": "Recursive 发布开放权重编码模型 Flint：总参 400 亿、激活 25 亿 MoE，可在消费级硬件本地运行，权重上 Hugging Face，llama.cpp 已合并其架构，处于竞争最快的 20 至 30 亿激活档位。公司称 Flint 主要由 AI 经自我改进流程构建，SWE-Bench 89.7%；数字为厂商自报，有报道指基准或被选择性披露，尚无独立评测。循环改进构建再由发起者营销，主张存在循环论证；可检验部分是权重公开、架构已合并，用户可本地复测。能否守住 89.7% 决定其被认真对待还是归入基准表演。",
      "id": "news-2026-12-24-013",
      "date": "2026-12-24"
    },
    {
      "title": "MiniMax 联国产 EDA 工具，M4 模型设计 427.5 万门 AI 加速器",
      "summary": "55nm、12.05mm²，两 FPGA 过 4920 万测试向量；尚未流片。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "MiniMax / 财联社 / AOYii",
      "category": "product_release",
      "tags": [
        "产品发布",
        "MiniMax",
        "EDA",
        "芯片设计",
        "M4模型",
        "国产工具链"
      ],
      "heat": 3,
      "detail": "12 月 22 日，MiniMax 宣布与华大九天、Primarius、华芯微纳、芯和科技及国家 EDA 创新中心战略合作，M4 训练环境接入十余款国产 EDA。联合中科院计算所 ChipGPT 团队，M4 配合七款国产工具把稀疏注意力加速器从 RTL 推进到版图：约 427.5 万逻辑门，55nm，12.05 平方毫米，两 FPGA 通过 4920 万测试向量，特定任务能效最高达 RTX PRO 6000 Blackwell CUDA 的 7.86 倍。团队强调结果依赖工艺库，尚未流片。这是大模型参与芯片后端设计的国产工具链闭环尝试；能效为项目方口径，量产待流片验证。",
      "id": "news-2026-12-24-014",
      "date": "2026-12-24"
    },
    {
      "title": "Vals AI：200 个 GPT-Ada 代理 73 小时无训练手写 1 亿参数模型 Loch Ericht",
      "summary": "无梯度下降无优化器；enwik8 1.54 bits/byte，优于 PPMd 与常见压缩器。",
      "url": "https://www.vals.ai/research/hand-built-language-model",
      "source": "Vals AI 官方研究 / CNET Japan / AI Insiders",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "Vals AI",
        "Loch Ericht",
        "多代理",
        "无训练模型",
        "GPT-Ada"
      ],
      "heat": 3,
      "detail": "12 月 21 日，模型评测公司 Vals AI 发布研究：200 个运行 GPT-Ada 的 Codex 代理用 73 小时手工构建 1 亿参数字节级 decoder-only Transformer，全程不训练。规则禁用优化器、最小二乘、词频统计、拷贝已训练权重，也不预置基准答案。模型 Loch Ericht 在 enwik8 末 5MB 得 1.54 bits/byte，优于 gzip、bzip2、xz、PPMd；可做最长 120 位数加法，40 道应用题答对 32 道，通顺英文偏弱。评分在自家沙箱完成，属实验室自报；能否扩展到更大规模，仍需独立复现。",
      "id": "news-2026-12-24-015",
      "date": "2026-12-24"
    },
    {
      "title": "Sharpa 联上交大 DexWLA：3.2 万小时人类视频预训练灵巧手，实机零样本 65%",
      "summary": "第一视角预训练对灵巧手增益是平行夹爪 2.4 倍；22 自由度 W01 25Hz 推理。",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-23-2026-deepmind-guards-agents-in-real-time-openai-publishes-a-safety-2ini",
      "source": "DEV Community / Sharpa Robotics",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "Sharpa",
        "灵巧手",
        "世界模型",
        "遥操作",
        "具身智能"
      ],
      "heat": 3,
      "detail": "Sharpa Robotics 与上海交大发布 DexWLA 灵巧手学习方案。数据含 3.2 万小时人类视频、2362 小时跨本体轨迹、1831 小时自手演示及 3440 小时增强；中期训练加入约 2508 小时多视角图像与十指尖触觉遥操作数据。核心发现：下游监督匹配时，第一视角预训练对灵巧手增益是平行夹爪的 2.4 倍。仿真上 Bench2Dex 68.1%，并在 RoboCasa-GR1、DexJoCo、Kitchen10 达 SOTA；22 自由度 W01 实机十任务零样本 65%，25Hz 推理。评论家评子任务，失败后改写提示重试，不更新权重。成绩为团队自测，真机泛化需第三方验证。",
      "id": "news-2026-12-24-016",
      "date": "2026-12-24"
    },
    {
      "title": "印度非营利组织提交 505 页投诉，要求禁 Meta Muse 接入 WhatsApp 直到对手代理回归",
      "summary": "Meta 上周在印度上线 Muse，两天前切断第三方 AI 代理商业平台接入；委员会未立案。",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-23",
      "source": "TechCrunch / AI Pro Playbook",
      "category": "regulation",
      "tags": [
        "监管政策",
        "印度",
        "Meta",
        "Muse",
        "WhatsApp",
        "反垄断"
      ],
      "heat": 3,
      "detail": "12 月 22 日报道，印度非营利组织 Together We Fight Society 向竞争委员会提交 505 页投诉，称 Meta 利用 WhatsApp 主导地位为自家 Muse 创造不公平起点，要求对手助手回归前禁止 Muse 接入印度 WhatsApp。背景是 Meta 上周在印度推出 Muse，两天前切断第三方 AI 代理接入 WhatsApp 商业平台；印度 WhatsApp 用户超 5 亿。CCI 已收诉但尚未立案。此前一周英国监管曾令 Meta 保留对手代理。纠纷反映超级应用入口与 AI 代理分发权的张力：平台既做基础设施又自营助手，易被质疑自我优待；是否立案待程序推进。",
      "id": "news-2026-12-24-017",
      "date": "2026-12-24"
    },
    {
      "title": "美芯片法案后续：特朗普表态“我们再看”存口袋否决风险，中国权衡稀土反制",
      "summary": "法案分 restricted/covered 两层并打击云端租芯片；国会休会可被搁置否决。",
      "url": "https://www.dataforge.co.nz/insights/daily-ai-news/2026-12-23/",
      "source": "POLITICO / CNBC / Reuters / DataForge",
      "category": "regulation",
      "tags": [
        "监管政策",
        "芯片出口管制",
        "特朗普",
        "稀土",
        "反制",
        "半导体"
      ],
      "heat": 3,
      "detail": "12 月 22 日，被问是否签署两院一致通过的《2026 出口管制现代化法案》，特朗普称“我们再看”，表示尚未细读，担忧对华贸易影响，又称法案或令股价大跌，当日芯片股回落。国会休会期间，总统可搁置不签使法案事实上失效（口袋否决风险）。草案把芯片分受限类（含 Blackwell）与受涵盖类（含 H200）两层，并打击云端租芯片。据路透社 12 月 23 日，中国权衡若签署将出台稀土出口限制直至禁令，商务部称将坚决反制。法案命运、反制力度与盟友协调均未定；本条为立法进程跟踪，不构成管制已生效判断。",
      "id": "news-2026-12-24-018",
      "date": "2026-12-24"
    },
    {
      "title": "冯德莱恩与 ASML 反对美 MATCH Act：称域外管辖，警告影响在华维保与 IP",
      "summary": "荷兰政府称无依据要求其修改出口政策；ASML 警示或加剧全球芯片短缺。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "Reuters / Politico / AOYii",
      "category": "regulation",
      "tags": [
        "监管政策",
        "MATCH Act",
        "欧盟",
        "ASML",
        "荷兰",
        "出口管制"
      ],
      "heat": 3,
      "detail": "12 月 22 日，欧盟委员会主席冯德莱恩在 X 发文，对美国国会通过 MATCH Act 表示遗憾，称其把出口管制延伸到最亲密盟友，敦促生效前找到共识窗口。荷兰政府称要求其修改出口政策“没有依据”。ASML 警告法案可能削弱在华维保义务、置 IP 于风险，并加剧全球芯片短缺。MATCH Act 是一揽子三法案之一，与众院 331-0 通过的 AI OVERWATCH Act、Chip Security Act 配套；其域外管辖条款直接约束盟友企业，引发跨大西洋摩擦。法案尚待总统签署，欧洲反对是签署前外交施压；约束范围以法案文本与实施细则为准。",
      "id": "news-2026-12-24-019",
      "date": "2026-12-24"
    },
    {
      "title": "中国七部门：民企可牵头发起 AI、芯片、具身智能国家重大项目，同等政策支持",
      "summary": "13 条措施覆盖生物制造、商业航天；量子与可控聚变国家研发任务可由民企牵头。",
      "url": "https://www.aoyii.com/ai-daily-20261223/",
      "source": "新华社 / 国家发改委 / AOYii",
      "category": "regulation",
      "tags": [
        "监管政策",
        "发改委",
        "民营企业",
        "重大项目",
        "具身智能",
        "产业政策"
      ],
      "heat": 3,
      "detail": "12 月 22 日，发改委、科技部、工信部等七部门印发实施意见（发改投资〔2026〕1766 号），13 条措施：民企可主动发起 AI、集成电路、具身智能、生物制造、商业航天重大项目，符合条件列入国家重大项目清单并享同等政策支持；还可牵头量子科技、可控核聚变国家研发任务。文件意在打开重点工程与前沿科研的申报主体范围，改变以往主要由国企、院所申报的格局。对 AI 与具身智能赛道，信号是民间团队在算力、数据、场景与资金配套上有机会进入国家项目通道；申报标准、资金比例与验收办法仍待配套细则。本条据新华社与汇总报道，以文件原文为准。",
      "id": "news-2026-12-24-020",
      "date": "2026-12-24"
    },
    {
      "title": "数学家邀请 OpenAI 当面阐述千禧年猜想进展，扩大范围后仍无人应答",
      "summary": "Lean 计算机校验支撑部分结果；学界不满 AI 公司少在常规学术场合发表讨论。",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-23",
      "source": "The Verge / AI Pro Playbook",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "OpenAI",
        "千禧年猜想",
        "BSD猜想",
        "Lean",
        "学术评审"
      ],
      "heat": 3,
      "detail": "UIUC 助理教授 Deniz Genlik 邀请 Sam Altman 到代数几何研讨班，当面讲解 OpenAI 在 BSD 猜想上的进展，愿承担机酒；Altman 婉拒称讲不好。Genlik 随后扩大到 OpenAI 任何能就数百项数学成果发言的人，截至报道仍无回复。背景是 OpenAI 周末在 X 公布 BSD 结果，9 月又称解决 Navier-Stokes；部分结果有 Lean 形式化可供计算机核验，但学界指出公司很少在常规学术场合发表。Genlik 认为 OpenAI 可能派不出能解释 AI 产出的人。争议区分两层：形式化可校验 ≠ 共同体理解与审查，营销与评议传统落差是焦点。",
      "id": "news-2026-12-24-021",
      "date": "2026-12-24"
    },
    {
      "title": "眸深智能发布 MotionBrain 1.0 具身模型：端云协同与纯端侧双版本",
      "summary": "Edge 版断网可独立运行；复旦+英特尔团队，已与小米、宇树合作交付。",
      "url": "https://news.qq.com/rain/a/20261224A04K2500",
      "source": "腾讯新闻未来商业早参",
      "category": "product_release",
      "tags": [
        "产品发布",
        "眸深智能",
        "MotionBrain",
        "具身模型",
        "端侧部署",
        "机器人"
      ],
      "heat": 3,
      "detail": "12 月 23 日，眸深智能发布具身模型 MotionBrain 1.0，双版本：Hybrid 端云协同，端侧自主控制、云端按需指导；Edge 纯端侧，断网独立运行。团队以复旦与英特尔背景人员切入，称已与小米、宇树合作交付。观察指出，在英伟达全栈下沉、Physical Intelligence 向下适配的双向挤压下，端侧具身大脑窗口收窄，竞争关键在有限算力下跑通可复用闭环，而非榜单排名。公开信息主要来自早参汇总，参数规模、端侧占用、真机成功率与跨本体泛化未展开；双版本时延、可靠性与成本对比以技术文档和实测为准。本条为单一媒体线索，列入观察。",
      "id": "news-2026-12-24-022",
      "date": "2026-12-24"
    },
    {
      "title": "Anthropic OSS Scanner 11 周推动修补 21,337 个开源漏洞，第三方抽查 99% 有效",
      "summary": "85,077 份报告送达 594 项目；高危关键修补率 36%，带补丁报告修复更快。",
      "url": "https://aiweekly.co/alerts/anthropic-oss-scanner-85077-reports-21337-patches",
      "source": "Anthropic / Wired / AI Weekly",
      "category": "opensource",
      "tags": [
        "开源项目",
        "Anthropic",
        "漏洞扫描",
        "OSS Scanner",
        "代码安全",
        "补丁率"
      ],
      "heat": 3,
      "detail": "Anthropic 披露，免费可选接入的 OSS Scanner 自 10 月 8 日至 12 月 15 日，向 594 个开源项目发出 85,077 份漏洞报告，维护者已修补 21,337 个，整体补丁率 25%；高危严重 12,253 份，修补率 36%。84% 报告中 Claude 至少附一个自审补丁；带补丁项目两周内修复概率高约 40%。第三方抽查 99% 高危严重判定有效。报告称修复而非发现成为瓶颈，约四分之三报告未修补，部分或被判定无效。这是 AI 辅助开源供应链审计的规模化实践，缓解大型项目漏洞响应人力不足；有效性与补丁质量以抽查口径为准，长期处置仍需跟踪。",
      "id": "news-2026-12-24-023",
      "date": "2026-12-24"
    },
    {
      "title": "MiG Team 开源免训练桌面代理 MiniSkydive，OSWorld-Verified 得分 47.5%",
      "summary": "步骤比深思代理少 18.4%；预印本提出全双工实时人机协作架构。",
      "url": "https://aiweekly.co/alerts/mig-teams-miniskydive-agent-hits-475-on-osworld-verified",
      "source": "Hugging Face / AI Weekly 预印本",
      "category": "opensource",
      "tags": [
        "开源项目",
        "MiniSkydive",
        "桌面代理",
        "OSWorld",
        "免训练",
        "全双工"
      ],
      "heat": 2,
      "detail": "MiG Team 推出免训练开源桌面代理 MiniSkydive，OSWorld-Verified 基准 47.5% 成功率，步骤比深思型代理少 18.4%。配套预印本提出全双工实时人机桌面协作架构，区别于回合制提示：人与代理可并行介入同一桌面任务，而非交替等待。当前开源桌面代理普遍面临跨应用稳定性、元素定位、长流程中断与权限边界问题，免训练路线在可调性与部署成本上有优势，但基准成绩与真实办公环境表现仍有差距。权重、评测脚本与复现设置以 Hugging Face 仓库为准；47.5% 为公开基准时点结果，后续版本与横评需重新核对。本条来自预印本，独立复测尚缺。",
      "id": "news-2026-12-24-024",
      "date": "2026-12-24"
    }
  ]
};
