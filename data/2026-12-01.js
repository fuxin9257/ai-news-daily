window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-01'] = {
  "date": "2026-12-01",
  "generated_at": "2026-12-01T07:14:53+08:00",
  "time_window": "past_24h",
  "total_count": 17,
  "categories": {
    "product_release": 5,
    "regulation": 1,
    "opensource": 2,
    "community_hot": 2,
    "funding": 3,
    "research_paper": 4
  },
  "items": [
    {
      "title": "马斯克系编程产品整合为 Grok Build：Cursor 更名桌面应用，智能体窗口重建后响应提速 3 倍",
      "summary": "Cursor 更名 Grok Build，配 TUI；@Cursor 12-07 改 @Build",
      "url": "https://forum.cursor.com/t/cursor-is-now-grok-build/179623",
      "source": "Cursor 官方论坛 / IT之家 / 9to5Mac / TipRanks The Fly",
      "category": "product_release",
      "tags": [
        "产品发布",
        "AI编程",
        "Cursor",
        "Grok",
        "品牌整合"
      ],
      "heat": 3,
      "detail": "11 月 30 日，SpaceXSI 宣布把原 SpaceXSI 与 Cursor 两条 AI 编程产品线统一到 Grok Build 品牌之下：Cursor 成为 Grok Build 桌面应用，Grok Build TUI 作为配套终端产品，沿用 Cursor 智能体框架与第三方模型支持；官方称 IDE、云代理与会话、第三方模型均保持原样工作。同步重建的 Agents Window 响应速度提升约 3 倍，网页版与桌面版跑在同一底座，云代理和项目跨端一致。",
      "id": "1",
      "date": "2026-12-01"
    },
    {
      "title": "OpenAI 提议为超级智能设动态能力上限，Anthropic 同日呼吁前沿 AI 监管框架含自我改进限速",
      "summary": "OpenAI 主张跨阶段安全证明与困惑度阈值，Anthropic 提风险评估与改进限速",
      "url": "https://www.tipranks.com/news/the-fly/ai-daily-openai-anthropic-push-guardrails-amid-accelerating-ai-race-thefly-news",
      "source": "TipRanks The Fly / DoNews / OpenAI 博客 / Anthropic",
      "category": "regulation",
      "tags": [
        "监管政策",
        "AI安全",
        "超级智能",
        "行业自律",
        "自我改进"
      ],
      "heat": 3,
      "detail": "11 月 30 日，OpenAI CEO Sam Altman 与总裁 Greg Brockman 发布博客，支持持续推进 AI 发展，但认为能力越强的系统越应受到演进式安全保障与限制：呼吁建立超级智能共享行业标准，要求开发者在跨越关键能力阈值前证明具备充分安全措施；公司以模型困惑度（perplexity）作为阈值指标，并公布相关度量以建立共同基准。OpenAI 称 9 月曾因安全审查暂停最强模型训练，宁可不造超级智能，也不以损害人类对未来的控制为代价。",
      "id": "2",
      "date": "2026-12-01"
    },
    {
      "title": "字节跳动发布音频创作模型 Seed Audio 1.5：单次生成延长至 6 分钟，支持 30 语种视频翻配",
      "summary": "Seed Audio 1.5 新增视频参考与音轨拆分，6 分钟生成、30 语种翻配",
      "url": "https://c.m.163.com/news/a/LD1UCQH00512B07B.html",
      "source": "每日经济新闻 / 网易新闻 / 字节跳动 Seed",
      "category": "product_release",
      "tags": [
        "产品发布",
        "音频生成",
        "视频翻配",
        "字节跳动",
        "剪映即梦"
      ],
      "heat": 2,
      "detail": "11 月 30 日，字节跳动推出新一代音频创作模型 Seed Audio 1.5，面向专业音频创作场景升级多项能力：新增视频参考与音轨拆分能力，单次音频生成时长由 2 分钟提升至 6 分钟；支持 30 个语种视频翻配，可保留原人声的音色、情绪、呼吸等细节，适配出海内容生产需求。目前模型已接入即梦、剪映等应用，API 即将登陆火山引擎。产品路径是以视频参考和音轨拆分切入影视配声与出海翻配，把音频能力嵌入剪映、即梦生产流，而非独立音频工具；其优势在生态协同，独立竞争力受限于宿主应用规模，翻配音色保真度、长时一致性与各语种口型匹配效果仍需在实际项目中检验。",
      "id": "3",
      "date": "2026-12-01"
    },
    {
      "title": "Belfort 发布首个全程运行于密文的 LLM：Bel-0 基于 Llama 3.1 8B，同态加密下约每秒 2 token",
      "summary": "Bel-0 研究预览：提示词全程密文，FHE 推理约 2 tok/s，128 位安全",
      "url": "https://belfortlabs.com/blog/bel-0",
      "source": "Belfort Labs 官方博客 / 官方 PDF / TMCnet / TopFive",
      "category": "product_release",
      "tags": [
        "产品发布",
        "同态加密",
        "隐私计算",
        "FHE",
        "LLM"
      ],
      "heat": 2,
      "detail": "11 月 30 日，Belfort 发布研究预览版 Bel-0，号称首个完全在加密数据上运行的大语言模型：在用户设备侧加密提示词，服务器端在全同态加密（FHE）状态下计算，服务器看不到提示词、模型激活值与答案，只有密钥持有方可以解密最终回答。模型服务的是 Meta Llama 3.1 8B Instruct，80 亿参数、32 层 Transformer；首 token 响应在 5 秒内，随后接近每秒 2 token，128 位加密强度，速度比已知最佳学术原型快 20 倍以上。",
      "id": "4",
      "date": "2026-12-01"
    },
    {
      "title": "谷歌 12 月 1 日切换：Gemini 4 Argon/Carbon 入门价翻倍，2.5 系列请求静默路由至新模型",
      "summary": "Argon/Carbon 优惠价到期翻倍至 $4/$20，2.5 模型静默改由 3.8/3.5 接替",
      "url": "https://dev.to/hiroki-ii-ai/ai-daily-digest-december-1-2026-anthropic-hits-the-brakes-openai-proposes-a-superintelligence-3oj4",
      "source": "DEV Community / Google AI Studio 变更日志",
      "category": "product_release",
      "tags": [
        "产品发布",
        "API定价",
        "模型路由",
        "Google Gemini",
        "兼容性"
      ],
      "heat": 2,
      "detail": "12 月 1 日起两项谷歌模型变更生效：其一，Gemini 4 Argon 与 Carbon 的 introductory 优惠价（输入 $2、输出 $10 每百万 token）于 11 月 30 日到期，当日翻倍至输入 $4、输出 $20；Neon 维持输入 $3、输出 $15。其二，自 12 月 1 日起，发往 gemini-2.5-pro 的请求由 gemini-3.8-flash 应答，gemini-2.5-flash 请求由 gemini-3.5-flash-lite 应答；接口仍返回 200，模型名字符串不变，但计费跟随实际应答模型。",
      "id": "5",
      "date": "2026-12-01"
    },
    {
      "title": "逐际动力 LIMX DAY 2026 发布技能商城与技能工坊，联合基石资本设立 X-World 生态基金",
      "summary": "发布技能商城与工坊，X-World 基金链接 30 多国 400 余家客户",
      "url": "http://m.toutiao.com/group/7713887422639899151/",
      "source": "金融界 / 每日经济新闻 / 逐际动力官方",
      "category": "product_release",
      "tags": [
        "产品发布",
        "具身智能",
        "人形机器人",
        "生态基金",
        "技能商城"
      ],
      "heat": 2,
      "detail": "11 月 30 日，通用人形机器人企业逐际动力在深圳召开 LIMX DAY 2026，创始人张巍集中发布 LimX Skill Store 技能商城与 LimX Skill Studio 技能工坊，并联合基石资本推出 X-World 生态基金，同步启动 X-World 全球伙伴计划。生态链路设计为：机器人上岗作业产生真实场景数据，数据回流数字产线反哺基座模型，持续生成更多高价值技能；生态基金为真实场景中的创新者提供资金、技术与渠道支撑。官方称其国际化基础已覆盖 30 多个国家、400 余家客户。张巍判断具身智能赛道难以一家独大，2026 年是场景落地元年。",
      "id": "6",
      "date": "2026-12-01"
    },
    {
      "title": "AI2 开源 Olmicro 五款混合小模型：275M 至 2.7B，80% Gated DeltaNet 循环层，附 1707 个中间检查点",
      "summary": "Olmicro 全开放混合架构小模型，64K 上下文，Apache 2.0，附训练数据与代码",
      "url": "https://www.unite.ai/ai2-releases-five-open-olmicro-models-for-small-scale-ai-research/",
      "source": "Allen Institute for AI / Unite.AI / AI Weekly / Dev48",
      "category": "opensource",
      "tags": [
        "开源项目",
        "小语言模型",
        "混合架构",
        "Gated DeltaNet",
        "AI2"
      ],
      "heat": 2,
      "detail": "11 月 30 日，艾伦人工智能研究所（AI2）发布 Olmicro 系列五款完全开放的基础语言模型，参数规模 275M、450M、810M、1.4B 与 2.7B，沿用一致训练配方以便跨规模对照研究。架构为 80% 循环 Gated DeltaNet 层叠加 20% 全注意力层，支持最长 64K token 上下文；65536 token 下上下文内存约 1.55 GiB，明显低于全注意力方案。全套发布含 1707 个每 1000 步保存的中间检查点、训练数据、代码与评测结果，Hugging Face 与 GitHub 开放，Apache 2.0 许可。",
      "id": "7",
      "date": "2026-12-01"
    },
    {
      "title": "llm.asm 走红 r/LocalLLaMA：100% NASM 汇编跑 Qwen3-0.6B，裸机镜像 24KB 启动，快于 llama.cpp",
      "summary": "纯汇编推理三阶段项目，无 C/libc，裸机启动 74-94ms，社区约 3.75k 星",
      "url": "https://www.ai-stat.ru/news/2026-11-30-bare-metal-inference-no-linux-llamacpp",
      "source": "r/LocalLLaMA / GitHub alesha-pro/llm.asm / Tom's Hardware / DEV Community",
      "category": "opensource",
      "tags": [
        "开源项目",
        "本地推理",
        "汇编",
        "裸机",
        "Qwen3"
      ],
      "heat": 2,
      "detail": "开发者 Alexey Fateev（GitHub 账号 alesha-pro）的 llm.asm 仓库本周在 r/LocalLLaMA 获得近 500 赞、140 余条评论，GitHub 星标约 3750、分叉 338，MIT 许可。项目分三个阶段：12KB 的 Qwen3-0.6B 推理程序、24.252KB 的裸机可启动操作系统、32KB 带实时盲文 TUI 的 Mini-GPT 训练器，全部用 x86-64 NASM 汇编写成，零 C、零 Rust、零 libc 与运行时依赖。",
      "id": "8",
      "date": "2026-12-01"
    },
    {
      "title": "GitHub 24 小时增速观察：Claude Code 技能与浏览器 MCP 工具走强，t3code 单日新增 1291 星",
      "summary": "代码代理技能、DevTools MCP、CLI 原生与远程控制类仓库进入增速榜",
      "url": "http://llmnews.gerryyang.com/",
      "source": "LLM News 仓库榜（近 24 小时星标增量）",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "GitHub趋势",
        "AI编程",
        "MCP",
        "开发者工具"
      ],
      "heat": 2,
      "detail": "llmnews 11 月 30 日前后按近 24 小时星标增量列出热门 AI/ML 仓库：pingdotgg/t3code 69.4k 总星、单日 +1291，用于从任意电脑或手机控制 Claude Code、Codex 等；HKUDS/CLI-Anything 62.0k、+767，目标是让所有软件具备 CLI 原生代理能力；ChromeDevTools/chrome-devtools-mcp 58.7k、+472，面向编码代理的浏览器调试 MCP；kajisho5/ffmpeg-skill 9.2k、+466，本地视频编辑工具集含 42 个 FFmpeg 工具与机器可读。",
      "id": "9",
      "date": "2026-12-01"
    },
    {
      "title": "DeepMind 新掌门专访：RSI 递归自我改进推动 Gemini 4 连续跃升，AGI 仍是首选目标但不放弃人类监督",
      "summary": "Kavukcuoglu 称能力跃升背后有 RSI 进展，AGI 为先，但人类监督不放任",
      "url": "https://m.weibo.cn/detail/5370879674417637",
      "source": "Financial Times 专访 / TipRanks The Fly / 微博 每天玩AI",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "DeepMind",
        "递归自我改进",
        "Gemini",
        "AGI"
      ],
      "heat": 2,
      "detail": "据 Financial Times 11 月 29 日专访，Google DeepMind 新任负责人 Koray Kavukcuoglu 表示，引领 AI 前沿是公司的 priority zero，率先抵达 AGI 仍是北极星；近两个月 Gemini 4 能力跃升、接连推出 Argon、Carbon、Hydrogen 与 Neon 四款模型，背后推手包括 RSI（递归自我改进）进展，即让 AI 参与升级自身。他同时强调谷歌绝不会完全放弃人类监督，警惕失控的超级智能风险。",
      "id": "10",
      "date": "2026-12-01"
    },
    {
      "title": "Nuvacore 完成超 2 亿美元融资、估值 22 亿美元：前 Nuvia 团队做面向 AI 代理的 Arm CPU",
      "summary": "超 $200M、估值 $2.2B，前 Nuvia 创始人组建，做代理负载 CPU，尚无产品",
      "url": "https://m.economictimes.com/tech/technology/chip-startup-nuvacore-raises-more-than-200-million-at-2-2-billion-valuation-to-build-new-cpu/articleshow/136297251.cms",
      "source": "Reuters / TechCrunch / Economic Times / Times of AI / Crypto Briefing",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI芯片",
        "CPU",
        "Arm",
        "Nuvia"
      ],
      "heat": 2,
      "detail": "11 月 30 日路透社等多家媒体报道，圣克拉拉芯片初创 Nuvacore 宣布完成超 2 亿美元融资，投后估值约 22 亿美元。公司由前 Nuvia 联合创始人 Gerard Williams、John Bruno 等人创立，方向是面向 AI 代理工作负载设计 Arm 架构 CPU；Williams 认为随着更多推理负载由通用处理器承接，CPU 需求最终可能超过 GPU。报道同时提示，公司目前尚无成型产品，投资人主要为团队既往记录买单；最终指令集架构选择、流片节奏、客户合同与融资具体条款未在公开材料中确认。",
      "id": "11",
      "date": "2026-12-01"
    },
    {
      "title": "印度工业视觉 AI 公司 Ripik.ai 完成 1400 万美元 B 轮：Gaja Capital 领投，扩数字孪生与机器人",
      "summary": "$14M B 轮，Gaja 领投，Accel/Force 跟投，250+ 部署、40 家客户",
      "url": "https://www.vccircle.com/gajacapital-leads-series-b-funding-in-industrial-ai-startup-ripik-ai?amp=1",
      "source": "VCCircle / Entrackr / Tech in Asia / Entrepreneur India",
      "category": "funding",
      "tags": [
        "融资商业",
        "工业AI",
        "计算机视觉",
        "数字孪生",
        "印度"
      ],
      "heat": 2,
      "detail": "11 月 30 日，印度诺伊达工业 AI 初创 Ripik.ai 宣布完成 1400 万美元 B 轮融资，由私募股权机构 Gaja Capital 领投，老股东 Accel 与 Force Ventures 跟投；本轮未披露估值。公司 2022 年由前麦肯锡副合伙人 Pinak Dattaray 创立，平台用摄像头、传感器与视觉 AI 代理实时监控钢铁、水泥、矿业等重工业的设备、物料与生产流程，已构建 200 余个专用视觉代理，完成 250 余处部署、服务全球 40 家客户，官方称 FY23 至 FY26 收入复合增速 115%，客户 EBITDA 改善最高约 10%。",
      "id": "12",
      "date": "2026-12-01"
    },
    {
      "title": "PocketRL：单张 RTX 5090 用强化学习训完 7B 模型，显存占用降 84%，全程成本 4.71 美元",
      "summary": "ActGRA 投影加 16 位带余数权重，7B 单卡 8 小时内训完，代码开源",
      "url": "https://arxiv.org/abs/2611.37942",
      "source": "arXiv:2611.37942 / DualverseAI",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "强化学习",
        "单卡训练",
        "显存优化",
        "RLVR"
      ],
      "heat": 2,
      "detail": "预印本 arXiv:2611.37942（11 月 27 日提交，20 页）提出低显存、低成本的 RLVR 代码库 PocketRL：可在单张 RTX 5090 上训练 7B 模型、四张卡训练 27B 模型，无需 CPU 卸载。两项核心设计：一是 ActGRA，把每层梯度与优化器状态投影到按该层输入激活拟合的小基向量上（QR 分解），比既往随机投影保留更多梯度；二是 16 位权重外加半字节保存舍入误差，避免小更新丢失，推理复用同一套 16 位权重以进一步省显存。",
      "id": "13",
      "date": "2026-12-01"
    },
    {
      "title": "DSArena：2038 张人类偏好票评估数据科学代理，Claude Opus 5 居首，人类更爱图表篇幅多的报告",
      "summary": "盲测 A/B 对比 12 个模型，2038 票/779 用户，人类与 LLM 裁判偏好存在系统差异",
      "url": "https://arxiv.org/abs/2611.36888",
      "source": "arXiv:2611.36888",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "数据科学代理",
        "人类偏好",
        "A/B评测",
        "奖励建模"
      ],
      "heat": 2,
      "detail": "预印本 arXiv:2611.36888（11 月 27 日提交，21 页）提出 DSArena：在线平台让用户提交自己的任务与数据集，把两份完整分析随机放在 A/B 位置，模型身份隐藏到投票前再揭晓。基于 779 名用户对 12 个 LLM 投出的 2038 张票，用 Bradley-Terry 估计排序，Claude Opus 5 居首，其后为 GPT-5.6 Sol 与 DeepSeek V4.1 Flash。对照主观投票理由与客观执行、报告特征发现，用户最常提及完整性；更长运行时间、更多图表与表格一致提高被偏好概率。",
      "id": "14",
      "date": "2026-12-01"
    },
    {
      "title": "AI 安全公司 Hardshell 获 500 万美元种子轮：把保护放在企业 AI 上游数据层，连接器继承既有权限",
      "summary": "$5M 种子轮，Moonshots 与 Good Growth 联合领投，主打数据层权限控制",
      "url": "https://www.unite.ai/hardshell-secures-5m-in-seed-capital-for-regulated-ai-rollouts/",
      "source": "Unite.AI / EIN Presswire / Hardshell 官网",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI安全",
        "数据层",
        "权限继承",
        "种子轮"
      ],
      "heat": 1,
      "detail": "11 月 30 日，AI 安全公司 Hardshell 宣布完成 500 万美元种子轮融资，由 Moonshots Capital 与 Good Growth Capital 联合领投，VTC Ventures、CAV Angels、Front Porch Venture Partners、Blu Ventures 及老股东与天使投资人跟投；两家领投方合伙人 Kelly Perdew、Carolyne LaSala 进入董事会。",
      "id": "15",
      "date": "2026-12-01"
    },
    {
      "title": "AutoAlphaBench：量化因子发现自主研究基准，3495 条任务记录暴露代理选题分配差距",
      "summary": "四档自主度评测因子研究，Opus 5.5 偏低产假设，Step 5 Preview 方向更优",
      "url": "https://arxiv.org/abs/2611.37610",
      "source": "arXiv:2611.37610",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "量化研究",
        "自主代理",
        "因子挖掘",
        "基准评测"
      ],
      "heat": 1,
      "detail": "预印本 arXiv:2611.37610（11 月 27 日提交）提出 AutoAlphaBench，评测 LLM 代理在量化因子发现中的自主研究能力，区分“问题值不值得研究”与“研究执行得好不好”两个层面。Easy 档由代理调查给定假设；Undirected、Directed、Sequential 三档在不同信息条件下由代理自选假设。基准覆盖 35 个批次、九种模型配置与 3495 条任务记录；轨迹分析显示研究分配上存在明显差距：Opus 5.5 反复探索低产出假设，而 Step 5 Preview 与 DeepSeek V4.1 Flash 更频繁地走到高产研究方向。",
      "id": "16",
      "date": "2026-12-01"
    },
    {
      "title": "EvidenceAgentBench：65 个 Cochrane 临床问题评测文献代理，隐藏综述后得分跌至 0.32–0.57",
      "summary": "65 PICO 问题本地推理评分，确定性措辞过强是主要失分点，代码数据开放",
      "url": "https://arxiv.org/abs/2611.37125",
      "source": "arXiv:2611.37125",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "医学AI",
        "证据综合",
        "临床代理",
        "基准评测"
      ],
      "heat": 1,
      "detail": "预印本 arXiv:2611.37125（11 月 27 日提交，32 页）提出 EvidenceAgentBench：65 个临床 PICO 问题，取自 2026 年 7 至 10 月发表的 50 篇 Cochrane 系统综述，新于主流商业模型训练截止线。代理检索 PubMed 与 Europe PMC 后提交结构化答案，LLM 裁判按条目专属 rubric 逐项打分：方向、效应量、GRADE 确定性及措辞、危害，以及未检索到引用、过度断言等扣分；推理与评分全部本地运行。",
      "id": "17",
      "date": "2026-12-01"
    }
  ]
};
