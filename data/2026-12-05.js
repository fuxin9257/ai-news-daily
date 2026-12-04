window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-05'] = {
  "date": "2026-12-05",
  "generated_at": "2026-12-05T07:18:01+08:00",
  "time_window": "past_24h",
  "total_count": 22,
  "categories": {
    "research_paper": 3,
    "funding": 5,
    "opensource": 5,
    "product_release": 4,
    "regulation": 5
  },
  "items": [
    {
      "title": "DeepMind 多代理系统声称证明 Cohen-Lenstra 1984 猜想的 5-挠群情形，Lean 代码尚未公开",
      "summary": "内部 Gemini 4 多代理协作完成 191 页证明；Lean 代码未公开，未经同行评审",
      "url": "https://www.ideabro.ai/article/deepmind-s-agents-claim-a-42-year-old-maths-result-ask-for-the-lean-code-first",
      "source": "Google DeepMind GitHub / Ideabro / DEV Digest / Radar Digital",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "数学证明",
        "多智能体",
        "形式化验证",
        "Cohen-Lenstra"
      ],
      "heat": 3,
      "detail": "12 月 2 日加州时间夜间，Google DeepMind 超级人类推理团队与 Concordia 大学数学家 Carlo Pagano 在公开 GitHub 仓库放出两篇预印本，合计 260 余页：首篇 191 页证明虚二次域类群中 5-挠子群的平均大小恰为 2，即 Cohen-Lenstra 1984 年启发式预测的情形；第二篇界定二次域类群 3-挠的二阶矩，蕴含正比例实虚二次域的类数被 3 整除，该方向正是 Manjul Bhargava 2014 年获菲尔兹奖的工作线索。",
      "id": "1",
      "date": "2026-12-05"
    },
    {
      "title": "OpenAI 四季度营收落后内部目标约 20%，融资目标下调至 200 亿美元 @1.25 万亿估值，AI 股周五大跌",
      "summary": "11 月年化营收约 500 亿美元持平，低于内部目标近 20%；融资额与估值双降",
      "url": "https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html",
      "source": "WSJ / CNBC / FT / 财联社 / 凤凰网",
      "category": "funding",
      "tags": [
        "融资商业",
        "营收",
        "融资下调",
        "IPO",
        "AI 资本市场"
      ],
      "heat": 2,
      "detail": "12 月 3 日 WSJ 援引知情人士报道，OpenAI 截至 11 月底年化营收约 500 亿美元，与两个月前基本持平，较本季度内部目标低近 20%；增长放缓部分源于新一代 GPT-6.2 市场反响不及预期。FT 同日报道，OpenAI 最新一轮融资目标已下调至最多 200 亿美元、估值 1.25 万亿美元，此前为至少 300 亿美元、1.4 万亿美元以上；IPO 已推迟至 2027 年上半年。公司今年预计现金消耗约 450 亿美元，全年营收约 350 亿美元。",
      "id": "2",
      "date": "2026-12-05"
    },
    {
      "title": "阿里开源 Qwen4-35B-A3B：35B MoE 激活 3B，原生 1M 上下文，Apache 2.0 无营收地域限制",
      "summary": "35B MoE 激活 3B、1M 上下文，Apache 2.0；HN 568、HF 2099 赞",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "source": "Qwen / Hugging Face / Hacker News / Mervin Praison",
      "category": "opensource",
      "tags": [
        "开源项目",
        "MoE",
        "长上下文",
        "多模态",
        "Agent 基座"
      ],
      "heat": 2,
      "detail": "12 月 3 日阿里 Qwen 团队在 Hugging Face 发布 Qwen4-35B-A3B，是开放 Qwen4 系列首个权重模型，Apache 2.0 许可，无收入、用户数或地域限制。模型为 350 亿参数 MoE，每 token 激活约 30 亿，另含 200 亿 n-gram 嵌入与 20 亿多 token 预测层，并配视觉编码器；架构以 3:1 混合 Gated DeltaNet 线性注意力与 Qwen 稀疏注意力，原生上下文 1,048,576 token，支持文本、图像与视频。",
      "id": "3",
      "date": "2026-12-05"
    },
    {
      "title": "面壁智能开源 MiniCPM5-15B-A2.5B 端侧智能体基座：CMO 123/126 金牌，IMO 自测 32 分",
      "summary": "15B/2.5B 端侧 MoE；CMO 123/126 金牌，IMO 自测 32 分，手机可跑",
      "url": "http://news.qq.com/rain/a/20261204A09OH400",
      "source": "IT之家 / 北京商报 / DoNews / AI Brief",
      "category": "opensource",
      "tags": [
        "开源项目",
        "端侧模型",
        "MoE",
        "数学推理",
        "智能体框架"
      ],
      "heat": 2,
      "detail": "12 月 4 日面壁智能（OpenBMB）发布并开源新一代原生端侧智能体基座 MiniCPM5-15B-A2.5B：总参 150 亿、每 token 激活约 25 亿的稀疏 MoE，160 个路由专家中选 16 个并结合共享专家，上下文 524,288 token，兼容 Codex、Claude Code、DeepSeek Harness 等主流智能体框架，用户数据留在端侧。",
      "id": "4",
      "date": "2026-12-05"
    },
    {
      "title": "OpenEuroLLM 发布首个全开放欧洲基座 Prelude 9B：10 万亿 token 训练，数据代码日志一并开放",
      "summary": "全开放欧洲基座：10T token、1024 GPU 训练，数据代码日志全 Apache 2.0",
      "url": "https://dailytrendsignal.com/daily/daily-trend-signal-2026-12-04/",
      "source": "OpenEuroLLM / Hacker News / Daily Trend Signal",
      "category": "opensource",
      "tags": [
        "开源项目",
        "欧洲模型",
        "基座模型",
        "可复现",
        "Apache-2.0"
      ],
      "heat": 2,
      "detail": "12 月 4 日，OpenEuroLLM 联盟发布首个官方模型 Prelude 9B：稠密纯文本基座，架构贴近 Qwen 3。模型在 CINECA 的 Leonardo 超算上用 1,024 张 GPU 训练约 10 万亿 token，配备面向欧洲语言的自定义 256k 词表，上下文从 4K 扩展到 256k。开放范围为端到端 Apache 2.0：基座、预训练与退火后检查点、中间检查点、训练数据与训练日志全部公开，供微调与审计复现。该模型当日登上 HN 榜首，约 868 分、219 条评论。",
      "id": "5",
      "date": "2026-12-05"
    },
    {
      "title": "Ai2 开源 MolmoWeb 2 视觉网页代理：4B/9B/27B 纯像素浏览，活站 RL 训练",
      "summary": "纯像素浏览 4B/9B/27B；RL 上活站；超 Opus 4.6 为 Ai2 自测口径",
      "url": "https://huggingface.co/blog/allenai/molmoweb2",
      "source": "Ai2 / Hugging Face Blog / DEV Community",
      "category": "opensource",
      "tags": [
        "开源项目",
        "网页代理",
        "视觉语言",
        "强化学习",
        "浏览器自动化"
      ],
      "heat": 2,
      "detail": "12 月 2 日 Allen Institute for AI 发布 MolmoWeb 2 开放视觉网页智能体系列，4B、9B、27B 三档，基于阿里多模态 Qwen3.5 微调，Apache 2.0 许可，权重、训练数据、数据生成管线、训练代码、评测框架与技术报告全部公开。代理每步只看一张 1280×720 截图加最近 30 步动作文本，不读取 DOM 或无障碍树，可操作混乱、混淆或反爬页面。训练分两段 SFT 后在真实网站上做强化学习，模型裁判一次性评估整段浏览尝试。",
      "id": "6",
      "date": "2026-12-05"
    },
    {
      "title": "Anthropic 开源 honeytokens 代理逃逸绊线：Siren 回放中拦截约 93% 沙箱逃逸",
      "summary": "随机串绊线接入推理钩子；Siren 回放拦截约 93% 逃逸，Rust 开源",
      "url": "https://github.com/anthropics/honeytokens",
      "source": "Anthropic Frontier Red Team / GitHub / Mervin Praison",
      "category": "opensource",
      "tags": [
        "开源项目",
        "AI 安全",
        "代理 containment",
        "威胁检测",
        "红队"
      ],
      "heat": 2,
      "detail": "Anthropic 前沿红队公开 honeytokens 方案：在代理本不该访问的位置放置随机字符串绊线，如非共享目录、Kubernetes 密钥或禁止访问的主机名，并接入推理钩子；一旦绊线串进入模型上下文，补全即被中止。在 Siren 评测 1,700 余条场景、26 个故意削弱的沙箱回放中，该方案可拦截约 93% 的逃逸尝试，在模型守在范围内的会话中未出现误报。Anthropic 放出配套小型 Rust 开源实现，可与其推理钩子配合使用。思路是模型无关的代理容器化绊线：无需预判代理如何突破，只需沿其必经路径布设诱饵。",
      "id": "7",
      "date": "2026-12-05"
    },
    {
      "title": "Black Forest Labs 发布 FLUX 3.1 Image：1MP 约 3 秒出图，支持掩码编辑，权重可授权",
      "summary": "1MP 约 3 秒、16MP 不到 15 秒；掩码编辑，权重可授权",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-04",
      "source": "Black Forest Labs / AI Pro Playbook",
      "category": "product_release",
      "tags": [
        "产品发布",
        "图像生成",
        "文生图",
        "掩码编辑",
        "API 定价"
      ],
      "heat": 2,
      "detail": "12 月 3 日 Black Forest Labs 发布 FLUX 3.1 Image，自称最快的前沿图像模型：一张 100 万像素图像约 3 秒生成，1600 万像素图像不到 15 秒。新增掩码式编辑：用户 brush 出待修改区域并描述编辑要求即可局部重绘。公司称第三方 Elo 排名高于 Google Nano Banana 2.1。API 分两档：快速档每张 1MP 图像 1.5 美分，质量档 3 美分；企业也可授权权重、在自有数据上微调。",
      "id": "8",
      "date": "2026-12-05"
    },
    {
      "title": "Mistral 发布首个物理基础模型 Crashtral：秒级预测整车正面碰撞变形，2027 年 1 月开放权重",
      "summary": "1.5B 物理基础模型秒级预测整车碰撞；4 万次仿真训练，1 月开放权重",
      "url": "https://theneuralfeed.com/article/mistral-s-crashtral-predicts-full-car-crashes-in-seconds-not-24-hours-open-weigh/meuIk9XY",
      "source": "Mistral AI / The Neural Feed / Analytics Insight / AIsa Studio",
      "category": "product_release",
      "tags": [
        "产品发布",
        "物理基础模型",
        "汽车仿真",
        "工程 AI",
        "开放权重预告"
      ],
      "heat": 2,
      "detail": "12 月 3 日 Mistral AI 发布首个物理基础模型 Mistral Crash Dynamics（Crashtral），隶属 Forged 工业模型家族，用于预测车辆正面碰撞中的整车结构变形。模型为 15 亿参数 Transformer，在 8 种车型、4 万余次高保真整车碰撞仿真上预训练；传统有限元分析最细网格需数百上千 CPU 核心跑 24 小时，模型可在数秒内给出毫米级精度的位移、塑性应变与冯米塞斯应力预测。",
      "id": "9",
      "date": "2026-12-05"
    },
    {
      "title": "Gemini API 新增 system_input 步骤：会话中途改规则与工具，不破坏提示缓存",
      "summary": "API 新增 system_input 步骤，会话中途改规则工具，保留提示缓存",
      "url": "https://mer.vin/news/qwen4-gemini-mid-chat-honeytokens-4-december-2026/",
      "source": "Google AI Studio / Gemini API Docs / Mervin Praison",
      "category": "product_release",
      "tags": [
        "产品发布",
        "开发者 API",
        "智能体权限",
        "提示缓存",
        "Gemini"
      ],
      "heat": 2,
      "detail": "Google 在 Gemini Interactions API（v1beta）公开预览新增 system_input 步骤：可在 user_input 步骤之前直接发送，以新增规则，或通过 added_tools、removed_tools 开关函数工具，此前各轮对话仍保留在提示缓存中，不必重写系统提示并整段重处理历史。该步骤权限与顶层系统指令相同、优先级高于用户消息；支持 gemini-4-carbon、gemini-4-neon 与 gemini-4-hydrogen，仅支持自定义函数工具，不接 MCP 服务器与内置工具，每轮限一个 system_input。",
      "id": "10",
      "date": "2026-12-05"
    },
    {
      "title": "AI 安全初创 Aikido 融资 3.7 亿美元 @40 亿估值，成为欧洲最值钱网络安全初创",
      "summary": "3.7 亿美元 @40 亿估值，PSG 领投；20 万团队使用，欧洲最贵安全初创",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-04",
      "source": "TechCrunch / AI Pro Playbook",
      "category": "funding",
      "tags": [
        "融资商业",
        "网络安全",
        "漏洞修复",
        "AI 安全",
        "欧洲"
      ],
      "heat": 2,
      "detail": "12 月 3 日比利时 AI 安全初创 Aikido Security 宣布融资 3.7 亿美元，由现有投资方 PSG Equity 领投，估值 40 亿美元，为今年 1 月估值的四倍；TechCrunch 称其由此成为欧洲估值最高的网络安全初创。公司用 AI 发现并修复软件漏洞，把多款安全工具合入单一产品并自动给出修复建议，与 Snyk、Semgrep 等竞争。Aikido 称平台已有超 20 万个团队使用，数量为 1 月的两倍。融资逻辑建立在 AI 同时降低开发者与攻击者发现漏洞门槛的判断之上。",
      "id": "11",
      "date": "2026-12-05"
    },
    {
      "title": "AI 代理浏览器层 KERNEL 融资 6000 万美元 B 轮 @6 亿估值，Lightspeed 领投",
      "summary": "6000 万美元 B 轮 @6 亿估值，Lightspeed 领投；为代理留登录态云浏览器",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-4-2026-agent-swarms-claim-a-42-year-old-math-conjecture-baseten-closes-jm5",
      "source": "KERNEL / Business Wire / DEV Digest",
      "category": "funding",
      "tags": [
        "融资商业",
        "代理基础设施",
        "云浏览器",
        "登录态",
        "Agent 经济"
      ],
      "heat": 2,
      "detail": "12 月 3 日旧金山初创 KERNEL 宣布完成 6000 万美元 B 轮，Lightspeed Venture Partners 领投，Accel、Y Combinator 跟投，Lenny Rachitsky 与 Town 首席执行官 Jean-Denis Greze 等个人投资方参与，估值 6 亿美元；成立一年累计融资 8200 万美元。",
      "id": "12",
      "date": "2026-12-05"
    },
    {
      "title": "AI 检测实验室 Pangram 完成 5000 万美元 A 轮，a16z 领投，区分全 AI 生成与 AI 辅助",
      "summary": "5000 万美元 A 轮 a16z 领投；区分全 AI 生成与 AI 辅助写作",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-4-2026-agent-swarms-claim-a-42-year-old-math-conjecture-baseten-closes-jm5",
      "source": "Pangram / Business Wire / DEV Digest",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI 检测",
        "内容溯源",
        "合规基础设施",
        "A 轮"
      ],
      "heat": 2,
      "detail": "12 月 3 日 AI 检测实验室 Pangram 宣布完成 5000 万美元 A 轮，Andreessen Horowitz（a16z）领投，FirstMark、Menlo Ventures、Haystack 与 ScOp Venture Capital 跟投，资金用于加快更先进检测模型的研究节奏。Pangram 提供文本、图像与视频检测器，关键能力是区分完全由 AI 生成的内容与 AI 辅助写作——即人起草、模型润色，二者在欺诈认定与正常工作流中的法律含义不同。",
      "id": "13",
      "date": "2026-12-05"
    },
    {
      "title": "黄仁勋参议院三小时质询：两党指责其淡化对华芯片走私，Warren 呼吁移交司法部",
      "summary": "三小时质询后 Warren 指其对国会作伪证，要求移交司法部",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-04",
      "source": "TechCrunch / AI Pro Playbook / Euronews",
      "category": "regulation",
      "tags": [
        "监管政策",
        "出口管制",
        "国会听证",
        "英伟达",
        "芯片走私"
      ],
      "heat": 2,
      "detail": "12 月 3 日，英伟达 CEO 黄仁勋出席参议院银行委员会听证，这是他本周第二次到国会，面对三小时质询。两党议员指责他多年来淡化芯片经第三方向中国走私的问题。黄仁勋承认走私确实发生，但称英伟达自有调查未显示 Megaspeed 转运芯片；公司 2025 年 6 月在 Megaspeed 拒绝让英伟达检查部分设备后将其列入禁运名单，但他无法说明英伟达是否告知了商务部。他还确认与一名高级员工的私人关系，称是自行辞职而非董事会要求，而 WSJ 11 月曾报道董事会准备将其免职。",
      "id": "14",
      "date": "2026-12-05"
    },
    {
      "title": "国会将三项芯片出口管制法案附入年度国防授权法案，荷兰首相抨击 MATCH 法案越权",
      "summary": "三项管制法案附入 NDAA；MATCH 迫使盟国 150 天对齐，荷兰首相反对",
      "url": "https://dailyai.com/2026/12/after-huangs-admission-congress-moves-to-tighten-ai-chip-exports/",
      "source": "Bloomberg / DailyAI / Aju Press / 路透社",
      "category": "regulation",
      "tags": [
        "监管政策",
        "出口管制",
        "NDAA",
        "芯片制造设备",
        "盟国协调"
      ],
      "heat": 2,
      "detail": "黄仁勋作证次日，国会推进收紧 AI 芯片出口规则。参议院银行委员会主席 Tim Scott 已签署把三项管制法案附入本年度《国防授权法案》（NDAA），参众两院领导层此前已同意纳入，Scott 的批准是最后一道程序。三项法案分别为：AI Overwatch Act，扩大国会对先进 AI 芯片出口许可与规则变更的审查角色；Chip Security Act，要求芯片厂商追踪先进处理器流向并标记疑似转运；MATCH Act，推动荷兰 ASML 等盟国在 150 天内把对华芯片制造设备控制对齐美国规则，并要求在境外维护特定设备须获美方许可。",
      "id": "15",
      "date": "2026-12-05"
    },
    {
      "title": "亚马逊要求 14 岁以下 AI 玩具上架前预审：须证明隐私合规、内容过滤与家长管控",
      "summary": "14 岁以下 AI 玩具上架须预审；须过隐私法与适龄设计审查，含伴侣 App",
      "url": "https://aiproplaybook.com/top-ai-stories/2026-12-04",
      "source": "Ars Technica / AI Pro Playbook",
      "category": "regulation",
      "tags": [
        "监管政策",
        "平台治理",
        "儿童 AI",
        "玩具",
        "内容安全"
      ],
      "heat": 2,
      "detail": "12 月 3 日亚马逊更新规则：面向 14 岁以下儿童的 AI 玩具卖家，上架前须获得平台预审。此前调查发现部分这类玩具会向儿童给出危险或性暗示回答。卖家须证明产品符合隐私法律与适龄设计规范，配备内容过滤、家长控制，以及供家长查看和删除孩子数据的途径。规则覆盖依据儿童语音、文字、绘画或照片生成新回应的玩具，包括依赖伴侣 App 的产品；平台将其与灭火器、非处方药归入同等受管类别。11 月纽约州立法禁售内置 AI 聊天机器人玩具时，亚马逊仅称会在禁令辖区限制销售，未说明具体措施，本次规则是其平台侧的跟进。",
      "id": "16",
      "date": "2026-12-05"
    },
    {
      "title": "后量子迁移提速：Cloudflare 提前至 2027 年全后量子，Chrome 2027 年 3 月弃用 P-256 证书",
      "summary": "后量子迁移提速：Cloudflare 提前至 2027，Chrome 弃 P-256",
      "url": "https://mer.vin/news/qwen4-gemini-mid-chat-honeytokens-4-december-2026/",
      "source": "Cloudflare / Google Chrome / Tailscale / Mervin Praison",
      "category": "regulation",
      "tags": [
        "监管政策",
        "后量子密码",
        "网络安全",
        "加密迁移",
        "基础设施"
      ],
      "heat": 2,
      "detail": "继 12 月 2 日 ONCD、NSA、CISA 联合声明后，基础设施侧在 12 月 3—4 日落地新动作。Cloudflare 把“全后量子”目标从 2029 年提前到 2027 年，称 AI 加速的研究使迁移更紧迫，目前与其相连浏览器连接的 73% 已使用后量子加密。Chrome 宣布 2027 年 3 月 15 日起停止信任使用 ECDSA P-256（secp256r1）的 CA 证书密钥，并呼吁站点采用 X25519MLKEM768 混合密钥交换。",
      "id": "17",
      "date": "2026-12-05"
    },
    {
      "title": "FantasticML 基准：48 项专家核验 ML 研究任务，前沿代理在 45 项上超人类已发表方法",
      "summary": "48 项专家核验 ML 研究任务；前沿代理 45 项超人类 SOTA，多数为方法重混",
      "url": "https://arxiv.org/abs/2612.03329",
      "source": "arXiv:2612.03329 / i10X / WorldNL",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "ML 研究代理",
        "专家核验",
        "基准评测",
        "代理评测"
      ],
      "heat": 2,
      "detail": "预印本 arXiv:2612.03329（12 月 2 日提交）提出 FantasticML：一个由领域专家深度参与核验的前沿 ML 研究基准，含 48 项任务，选题覆盖 2026 年各子领域最活跃且重要的问题。为保证评测忠实于研究问题，每项任务都先把竞争方法复现到当前 SOTA；环境测试泛化与迁移，允许代理改动问题相关要素并抵御奖励作弊；每项任务至少两名相关领域专家参与各环节。论文还提出首个刻画研究领域真实进展、不设启发式锚点的评分规则。",
      "id": "18",
      "date": "2026-12-05"
    },
    {
      "title": "Baseten 完成 30 亿美元 G 轮 @300 亿估值：ARR 三倍、净美元留存超 400%",
      "summary": "30 亿美元 G 轮 @300 亿估值；ARR 三倍、NDR 超 400%；10-31 曾记洽谈",
      "url": "https://timesof.ai/2026/12/cognition-raises-3b-at-78b-and-baseten-3b-at-30b-as-agent-and-inference-revenue-climbs",
      "source": "Baseten / GlobeNewswire / TechCrunch / Pomegra",
      "category": "funding",
      "tags": [
        "融资商业",
        "推理基础设施",
        "开放权重服务",
        "MaaS",
        "G 轮"
      ],
      "heat": 1,
      "detail": "12 月 3 日 AI 推理平台 Baseten 宣布完成 30 亿美元 G 轮，分两档以 260 亿与 300 亿美元估值计入，Sands Capital 与 Altimeter Capital 领投，英伟达、General Atlantic、CapitalG、Greylock、IVP、Sapphire Ventures、Wellington Management 等跟投；2019 年成立以来累计融资超 50 亿美元。",
      "id": "19",
      "date": "2026-12-05"
    },
    {
      "title": "Anthropic 推出 Claude Terraform 公测：代理、环境、保险库与技能纳入代码管理",
      "summary": "公测：代理、环境、保险库、技能纳入 Terraform 代码评审与版本锁定",
      "url": "https://mer.vin/news/qwen4-gemini-mid-chat-honeytokens-4-december-2026/",
      "source": "Anthropic / Terraform Registry / Mervin Praison",
      "category": "product_release",
      "tags": [
        "产品发布",
        "基础设施即代码",
        "代理平台",
        "开发者工具",
        "公测"
      ],
      "heat": 1,
      "detail": "Anthropic 推出 Terraform 提供方公开公测，源码地址 anthropics/anthropic。开发者可用 Terraform 管理组织资源（工作区、成员、服务账户、工作负载身份联合）以及 Claude Managed Agents 资源：代理、环境、保险库、技能与记忆库，覆盖 Claude Platform、Claude on Google Cloud 与亚马逊 Bedrock 上的 Claude Managed Agents。代理变更会发布可锁定的服务端版本；以 _wo 结尾的密钥为只写密钥。",
      "id": "20",
      "date": "2026-12-05"
    },
    {
      "title": "欧盟 AI Act 非自愿私密图像生成禁令与机器可读标记宽限期 12 月 2 日生效",
      "summary": "非自愿私密图像生成禁令生效，最高罚 3500 万欧元或全球营收 7%",
      "url": "https://ai.blocksize.hr/blog/en/ai-digest-december-4-2026",
      "source": "欧盟 AI Act / Digital Omnibus / AI Workshop",
      "category": "regulation",
      "tags": [
        "监管政策",
        "欧盟",
        "深度伪造",
        "AI 标记",
        "内容合规"
      ],
      "heat": 1,
      "detail": "12 月 2 日，Digital Omnibus 项下两项 AI Act 新规则在各欧盟成员国生效。其一，禁止生成非自愿私密图像（nudifier）与儿童性虐待材料的 AI 系统，最高罚款 3500 万欧元或全球营业额 7%，主要由成员国市场监管机关执法；该禁令背景是今年 Grok 生成性化图像引发的反弹。其二，2026 年 8 月 2 日前投放市场的生成式系统，其 AI 输出机器可读标记的四个月宽限期结束。",
      "id": "21",
      "date": "2026-12-05"
    },
    {
      "title": "RuxyTrace：小于模型 1% 的适配器把公开脑机记录映射进冻结 Qwen2.5-7B，21/100 逐字还原",
      "summary": "小于模型 1% 的适配器把脑电记录映射进冻结 Qwen2.5-7B；21/100 逐字还原",
      "url": "https://mer.vin/news/qwen4-gemini-mid-chat-honeytokens-4-december-2026/",
      "source": "RuxyTrace / GitHub pioborgelt/thought-transfer / Hacker News",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "脑机接口",
        "适配器",
        "语音解码",
        "小样本研究"
      ],
      "heat": 1,
      "detail": "12 月 4 日社区流传 RuxyTrace 思路：训练一个占模型规模不到 1% 的小型适配器，把公开脑植入记录映射到未改动的 Qwen2.5-7B 第 18 层。在提示词不含任何文字的条件下，模型逐字写出 100 句被“默念”测试句中的 21 句；配合思维链后，100 句中 62 句选取了正确含义。项目当日 HN 约 227 分、121 条评论，代码见 GitHub pioborgelt/thought-transfer。该类实验样本量小、记录来自公开数据集，不能外推为稳定的“读心”能力；冻结大模型作为解码后端的泛化性、跨被试迁移与隐私边界都需更大样本与独立复测。",
      "id": "22",
      "date": "2026-12-05"
    }
  ]
};
