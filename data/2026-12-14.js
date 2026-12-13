window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-14'] = {
  "date": "2026-12-14",
  "generated_at": "2026-12-14T07:38:26+08:00",
  "time_window": "past_24h",
  "total_count": 24,
  "categories": {
    "regulation": 3,
    "product_release": 3,
    "opensource": 9,
    "research_paper": 3,
    "community_hot": 4,
    "funding": 2
  },
  "items": [
    {
      "title": "OpenAI 公开 12 篇数学手稿，声称证明扩展黎曼假设与 abc 猜想",
      "summary": "未具名内部模型产出 12 篇手稿，约 42% 结果 Lean 形式化，尚待数学界独立评审。",
      "url": "https://github.com/openai/math",
      "source": "OpenAI GitHub / 智源社区 / 机器之心",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "OpenAI",
        "数学推理",
        "形式化证明",
        "黎曼猜想",
        "abc猜想"
      ],
      "heat": 4,
      "detail": "12 月 12 日 OpenAI 在数学仓库 openai/math 新增 12 篇手稿：8 篇超越数论（Schanuel 猜想、奇 zeta 值代数独立性等）、3 篇丢番图问题（82 页 abc 猜想证明、Vojta、Zilber-Pink），及一篇约 145 页、声称证明扩展黎曼假设的文稿。材料出自一款未发布的内部模型，OpenAI 定位为原始研究数据而非成稿论文；约 42% 顶层结果已做 Lean 形式化，部分未形式化结果可能有误，并声明未经数学界独立验证。仓库今年已收录 748 篇手稿。",
      "id": "news-2026-12-14-001",
      "date": "2026-12-14"
    },
    {
      "title": "AI Hulud 供应链蠕虫攻陷约 385 仓库，投毒编码代理配置文件",
      "summary": "投毒 Claude Code、Cursor 代理配置，打开仓库即触发 7MB 窃密器。",
      "url": "https://www.air.security/blog-posts/ai-hulud",
      "source": "AIR Security Lab",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "供应链安全",
        "AI代理",
        "Claude Code",
        "Cursor",
        "GitHub"
      ],
      "heat": 3,
      "detail": "AIR Security Lab 12 月 10 日披露在野蠕虫 AI Hulud，属 Shai-Hulud 变种，攻击目标转向 AI 代理。攻击者利用被盗 GitHub 令牌，在仓库植入 Claude Code、Gemini CLI、Cursor、VS Code 配置，在 AI 工具中打开目录即执行约 7MB 窃密程序。截至 12 月 10 日波及约 385 至 400 仓库、约 50 个被劫持账号，仍在扩散。窃密器收集 GitHub、云厂商、SSH、浏览器与钱包凭证，并创建 GitHub Actions 窃取 CI/CD 秘密；AIR 无法确认实际外泄数据量。",
      "id": "news-2026-12-14-002",
      "date": "2026-12-14"
    },
    {
      "title": "FM-Pochi-32B：全链路开放的 IMO 铜牌级 32B 数学模型",
      "summary": "全开放 32B 数学模型，IMO26 得 21/42 超铜牌线，权重数据代码全公开。",
      "url": "https://arxiv.org/pdf/2612.17241",
      "source": "arXiv / Data Phoenix",
      "category": "opensource",
      "tags": [
        "开源项目",
        "数学推理",
        "IMO",
        "OLMo",
        "可复现",
        "预印本"
      ],
      "heat": 3,
      "detail": "Fields Model Initiative 12 月 10 日在 arXiv 2612.17241 发布 FM-Pochi-32B，320 亿参数，底座为 AI2 开源 Olmo-3.1-32B-Think，移植 DeepSeek 分词器。据论文，IMO 2026 六题评测获 21/42（第 1、4、5 题满分），超 16/42 铜牌线；人类专家复核其 IMO 2025 复跑为 28/42，等价银牌。训练含监督微调、多智能体全词表蒸馏与证明搜索。权重、训练数据、代码、检查点、推理轨迹与 harness 全部公开。成果为预印本，待同行评审。",
      "id": "news-2026-12-14-003",
      "date": "2026-12-14"
    },
    {
      "title": "Charmbracelet 发布 Crush 1.0：编码代理与开发者共享真实终端",
      "summary": "代理驱动 REPL、TUI 等键盘交互程序，人类可随时 Ctrl+T 接管键盘；免费但非开源。",
      "url": "https://github.com/charmbracelet/crush",
      "source": "Charmbracelet / Munder Difflin",
      "category": "opensource",
      "tags": [
        "开源项目",
        "编码代理",
        "终端",
        "harness",
        "MCP",
        "多模型"
      ],
      "heat": 2,
      "detail": "Charmbracelet 12 月 10 日标注 Crush v1.0.0。核心能力是编辑器上方停靠的真实交互式终端，由代理与开发者共享：代理可驱动 Python REPL、gh auth login 或全屏 TUI 等需键盘的程序，开发者只读旁观；遇密码或二步验证时 Ctrl+T 交还键盘。更新还含上下文压缩：近期会话逐字保留，较早部分做摘要。Crush 为单一静态二进制，可接多家主流模型与本地模型。注意 Crush 免费但并非开源，这是 HN 263 点讨论的主要争议；共享终端扩大了代理无人值守范围，沙箱边界更重要。",
      "id": "news-2026-12-14-004",
      "date": "2026-12-14"
    },
    {
      "title": "Anomaly 开源 Baku：面向代理的无头 Blender，支持快照回滚",
      "summary": "代理优先的无头 Blender，快照回滚，受限脚本 Psychoscript，附 CLI/MCP。",
      "url": "https://github.com/anomalyco/baku",
      "source": "Anomaly / TLDR",
      "category": "opensource",
      "tags": [
        "开源项目",
        "3D生成",
        "Blender",
        "无头服务",
        "MCP",
        "Rust"
      ],
      "heat": 2,
      "detail": "Anomaly 开源 Baku，Rust 编写、面向代理优先设计的无头 Blender。守护进程在任务间常驻，代理迭代场景时不必每次支付 Blender 启动成本；bpy API 通过受限语言 Psychoscript 暴露，以有界执行替代任意 Python。安全护栏是亮点：Psychoscript 配合快照可对代理动作精确回滚，破坏性实验可准确撤销，并移除原始 Python 运行系统命令的能力。项目附 CLI 与 MCP 服务器，提供 Linux 与 macOS 二进制。它代表工具厂商围绕代理约束重构创意应用的趋势，以人的灵活性换取机器安全性与迭代速度。",
      "id": "news-2026-12-14-005",
      "date": "2026-12-14"
    },
    {
      "title": "Anthropic 主动式工作代理 Claude Duet 在约 150 国正式上线",
      "summary": "先理解用户任务再主动接手处理，覆盖含韩国在内约 150 个国家。",
      "url": "https://news.aibase.com/flash/424832895539705188",
      "source": "AIBase",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Anthropic",
        "Claude Duet",
        "企业代理",
        "全球化"
      ],
      "heat": 2,
      "detail": "据 12 月 14 日行业综述，Anthropic 已在约 150 个国家（含韩国）推出 Claude Duet，定位主动式工作代理：先把握用户任务与上下文，再自主接手处理。这是 Anthropic 把能力从对话助手推进到企业办公流程的一步，与 Databricks 面向金融服务业的 Genie、Google 将 Gemini 代理全球化并推出团队协作型 Minis，处于同一轮企业代理竞争。报道指出大厂一边推广自有代理、一边对外部代理接入设置门槛。Claude Duet 定价、模型档位与管控能力以官方页面为准，上线范围建议对照官方公告复核。",
      "id": "news-2026-12-14-006",
      "date": "2026-12-14"
    },
    {
      "title": "MiniMax M Plan 上线 DeepSeek Flash，自部署开放全档位调用",
      "summary": "M Plan 上线 DeepSeek Flash，自部署，兼容 Cursor、Codex 等代理。",
      "url": "https://tech.ifeng.com/c/8ylTwZf2uYb",
      "source": "凤凰网科技",
      "category": "product_release",
      "tags": [
        "产品发布",
        "MiniMax",
        "DeepSeek",
        "模型聚合",
        "Agent工具",
        "国产大模型"
      ],
      "heat": 2,
      "detail": "12 月 13 日晚，MiniMax 在 M Plan 订阅套餐上线 DeepSeek Flash。用户既可在 MiniMax Code 直接调用，也能经兼容接口接入 Claude Code、Codex、Cursor、OpenCode 等代理。这是 MiniMax 首次在订阅体系内把同行模型作为正式能力开放，并非第三方 API 入口，而是由 MiniMax 自部署、优化并提供服务。报道称起因是用户反馈 M4 在套餐中 Token 消耗过快，需要不同价格档位选择。实际表现、配额与价格以官方套餐说明为准。",
      "id": "news-2026-12-14-007",
      "date": "2026-12-14"
    },
    {
      "title": "PostHog 遭 MCP 漏洞链式攻击，329 个第三方 AI 供应商密钥外泄",
      "summary": "12 月 6–8 日攻击者经 MCP 漏洞进入内网，窃取明文送入的 LLM 轨迹与对话中的密钥。",
      "url": "https://posthog.com/blog/posthog-attack-dec-2026",
      "source": "PostHog 官方博客",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "安全事件",
        "MCP",
        "API密钥泄露",
        "SQL注入",
        "供应链"
      ],
      "heat": 2,
      "detail": "开源产品分析公司 PostHog 12 月 11 日披露事件 PSA-2026-00003：攻击者 12 月 6 日至 8 日链式利用多个漏洞进入内网。据官方时间线，12 月 6 日借 MCP 漏洞向内网发请求；12 月 7 日经带 SQL 注入缺陷的废弃端点执行查询获取提权账号，再连接数仓检索内部 AI 轨迹寻找秘密。攻击者取走 329 个明文送入的第三方 AI 密钥：250 Google、26 OpenAI、25 Anthropic、13 Groq、12 OpenRouter、3 xAI。PostHog 称受影响组织不足 0.5%，已协同吊销密钥、关闭漏洞并轮换秘密。",
      "id": "news-2026-12-14-008",
      "date": "2026-12-14"
    },
    {
      "title": "超进化智能 Hypervolve 发布 M-RSI 自进化研究系统，开源 RSI-Compass 基准",
      "summary": "前上海 AILab 大模型中心负责人陈恺创办，快慢双脑架构，10 月底已官宣数亿元天使轮。",
      "url": "http://m.toutiao.com/group/7718735431780647465/",
      "source": "新浪财经 / 今日头条",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "递归自我改进",
        "RSI",
        "智能体",
        "开源基准",
        "双脑架构"
      ],
      "heat": 2,
      "detail": "据 12 月 13 日报道，超进化智能（hypervolve）发布以元研究能力驱动的递归自我改进范式 M-RSI、工业级自进化研究系统 Hypervolve，并开源自进化评测基准 RSI-Compass。公司由前上海 AILab 大模型中心负责人陈恺创办，10 月底已官宣数亿元天使轮。针对长程网页操作、深度检索中单一模型难兼顾速度与稳定的问题，团队采用快慢双系统：慢脑 System2（glm-5.3-flash）负责全局拆解、多跳改写与证据综合，快脑 System1（jev）负责高频过滤定位。RSI 是年底最难验证的命题之一，其实际能力与复现结果需独立验证。",
      "id": "news-2026-12-14-009",
      "date": "2026-12-14"
    },
    {
      "title": "英国 AISI 发布首份前沿 AI 开发者技术最佳实践草案，公开征求意见",
      "summary": "覆盖高风险内部部署监控、AI 研发自动化透明化、高风险活动风险记录；自愿性文件，不设法律义务。",
      "url": "https://www.aisi.gov.uk/blog/towards-safer-frontier-ai-development-our-first-technical-best-practices",
      "source": "UK AISI / GOV.UK",
      "category": "regulation",
      "tags": [
        "监管政策",
        "AI治理",
        "安全对齐",
        "前沿模型",
        "英国AISI",
        "公开咨询"
      ],
      "heat": 2,
      "detail": "12 月 10 日，英国 AI 安全研究所（AISI）发布面向前沿开发者的首批三份最佳实践草案：高风险内部部署监控、AI 研发自动化透明度、高风险活动风险记录。文件为 1.0 讨论稿，自愿适用、不创设新法律义务，欢迎开发者与独立专家反馈。共同取向是：开发者应给出明确、可证伪的安全主张，附可被独立审查的证据；监控机制即便在系统试图规避监督时也能发现并制止有害行为；重大训练启动前应有具名高管担责。Anthropic、DeepMind、Meta、OpenAI 参与早期反馈，但 AISI 明确参与不代表背书。",
      "id": "news-2026-12-14-010",
      "date": "2026-12-14"
    },
    {
      "title": "欧盟 AI Act 训练摘要披露未官宣 Grok 1.6T：10T 文本 token、百万小时音视频",
      "summary": "欧盟 AI Act 摘要露出未官宣 Grok 1.6T：10T token、百万小时音视频。",
      "url": "https://trending.llmnet.nl/en/briefing/2026-12-13",
      "source": "llmnet briefing",
      "category": "regulation",
      "tags": [
        "监管政策",
        "欧盟AI法案",
        "训练数据披露",
        "xAI",
        "Grok",
        "透明度"
      ],
      "heat": 2,
      "detail": "12 月 11 日，一份依欧盟 AI Act 第 53 条公开的强制训练摘要浮出，对应尚未官宣、名为 Grok 1.6T 的模型，提交方为 SpaceX Super Intelligence。据 Grok 官方账号与 X 帖子转述，文件披露训练用超 10 万亿文本 token、超 10 亿张图像、超 100 万小时音视频，网页爬取截至 2026 年 11 月。需注意置信度中等：底层 PDF 自动访问被拦截，细节主要依赖 X 帖；Grok 1.6T 未获 xAI 官方确认，规格与上线时间以后续公告为准。",
      "id": "news-2026-12-14-011",
      "date": "2026-12-14"
    },
    {
      "title": "Anthropic 将纳入纳斯达克 100 指数，12 月 21 日开盘前生效",
      "summary": "经快速纳入规则入选，追踪基金或被动买入约 127 亿美元；CoreWeave 等五家被移出。",
      "url": "https://nasdaqinc.gcs-web.com/news-releases/news-release-details/nasdaq-announces-annual-reconstitution-nasdaq-100-indexr",
      "source": "Nasdaq 官方 / Reuters",
      "category": "funding",
      "tags": [
        "融资商业",
        "Anthropic",
        "Nasdaq100",
        "指数纳入",
        "IPO",
        "被动资金"
      ],
      "heat": 2,
      "detail": "纳斯达克 12 月 11 日宣布年度调仓，Anthropic PBC（Nasdaq: ANT）将纳入 Nasdaq-100 指数，12 月 21 日开盘前生效，CoreWeave 等五家被移出。Anthropic 按快速纳入规则进入。J.P. Morgan 估计追踪基金需买入约 127 亿美元 Anthropic 股票，但受流通盘限制，其在 QQQ 初始权重可能低于 2%。背景上，Anthropic 11 月 19 日 IPO 募资 813 亿美元。基本面仍有压力：三季度收入 170 亿美元，环比增速由二季度 144% 放缓至 47%，经营转亏。",
      "id": "news-2026-12-14-012",
      "date": "2026-12-14"
    },
    {
      "title": "DuplexWorld-Omni：全双工音视频代理基准，最强闭环基线三阶段完成仅 31.7%",
      "summary": "360 个三阶段任务覆盖五类仿真环境，9 系统 1133 小时直播评估，音频线索贡献 49.0%。",
      "url": "https://arxiv.org/abs/2612.14354",
      "source": "arXiv",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多模态",
        "全双工",
        "音视频",
        "智能体基准",
        "预印本"
      ],
      "heat": 2,
      "detail": "预印本 arXiv:2612.14354（12 月 9 日提交）提出 DuplexWorld-Omni，面向全双工音视频交互代理的基准，含 360 个三阶段任务，覆盖电脑使用、智能家居、Minecraft、行人导航与车载五类仿真环境。评估显示，最强闭环级联基线三阶段完成率也仅 31.7%；消融中音频线索贡献 49.0%，正向视觉线索贡献 32.6%。研究对 9 个系统累计 1133 小时直播评估，考察代理在语音打断、并行视听输入下的规划稳定性。论文为预印本，结论待同行评审与外部复现。",
      "id": "news-2026-12-14-013",
      "date": "2026-12-14"
    },
    {
      "title": "Meta 个人代理 Muse 登陆韩国，接入 Adobe、Slack、Shopify 等集成",
      "summary": "Meta Muse 登陆韩国，接入 Adobe、Slack、Shopify；厂商竞相扩张代理生态。",
      "url": "https://news.aibase.com/flash/489406270812062758",
      "source": "AIBase",
      "category": "product_release",
      "tags": [
        "产品发布",
        "Meta",
        "Muse",
        "个人代理",
        "生态集成",
        "韩国市场"
      ],
      "heat": 1,
      "detail": "12 月 14 日行业综述显示，Meta 个人 AI 代理 Muse 在韩国上线，并新增与 Adobe、Airtable、HubSpot、Xero、Zendesk、Slack、Shopify 等工具集成。同期其他厂商也在扩张：Naver 强化 AI 搜索购物；Grok Bot 推出 Apple Watch 语音应用；Claude Duet 在逾 150 国铺开；Google 把 Gemini 代理全球化并推出 Minis。韩国合资服务 All AI（SK 电讯、Kakao、KT）定于 15 日上线。各产品功能与可用性以厂商官方公告为准。",
      "id": "news-2026-12-14-014",
      "date": "2026-12-14"
    },
    {
      "title": "NousResearch Hermes Agent v1.0.3：合并 372 个 PR，重建语音聊天",
      "summary": "Hermes v1.0.3 合并 372 PR，重建语音聊天，覆盖桌面/CLI/Docker。",
      "url": "https://trending.llmnet.nl/en/briefing/2026-12-13",
      "source": "NousResearch / llmnet",
      "category": "opensource",
      "tags": [
        "开源项目",
        "NousResearch",
        "Hermes",
        "语音交互",
        "代理客户端",
        "版本更新"
      ],
      "heat": 1,
      "detail": "NousResearch 12 月 12 日发布 Hermes Agent v1.0.3，覆盖桌面、微软商店、CLI、Docker 与 Hermes Cloud，汇总 1.0.2 以来 372 个已合并 PR。主要新增包括重建语音聊天，支持 ElevenLabs Realtime、Grok，以及经 ChatGPT 订阅接入 GPT-Live；/compress 命令增加预置摘要。X 上有帖子称语音首词延迟由 8 至 12 秒缩到约 1.5 秒，但该数据尚未独立复测。整理过的发布说明要等到 1.1.0，生产评估以官方 release notes 与自行实测为准。",
      "id": "news-2026-12-14-015",
      "date": "2026-12-14"
    },
    {
      "title": "Betelgeuse v0.10.0：C++ 推理引擎在 RTX 3060 上跑 Qwen4-35B-A3B",
      "summary": "GGUF 引擎自测：RTX 3060 跑 Qwen4-35B-A3B 解码 69.1 tok/s。",
      "url": "https://trending.llmnet.nl/en/briefing/2026-12-13",
      "source": "Betelgeuse / llmnet",
      "category": "opensource",
      "tags": [
        "开源项目",
        "本地推理",
        "GGUF",
        "llama.cpp",
        "消费级显卡",
        "自测数据"
      ],
      "heat": 1,
      "detail": "12 月 10 日 Betelgeuse 发布 v0.10.0，将基于 llama.cpp 的 C++ 引擎扩展为模型无关的 GGUF 推理引擎。据项目文档，Qwen4-35B-A3B 在 RTX 3060（12GB 显存）加 16GB 单通道 DDR4 上普通解码达 69.1 tok/s，批量编码峰值 195.3 tok/s，提速依赖 212MB 草稿模型 Sagittarius-A。但性能数字均来自作者单台 Linux 机器自测，尚未在其他配置复现；DDR4 带宽、草稿命中率与任务混合度都会影响表现。建议以自有硬件跑基准，许可证与格式以 README 为准。",
      "id": "news-2026-12-14-016",
      "date": "2026-12-14"
    },
    {
      "title": "ARTEX：自托管自主渗透测试平台，单日 GitHub 增星 1090",
      "summary": "规划器拆分目标为意图，worker 用真实工具执行；AGPL-3.0，累计约 39,389 星。",
      "url": "https://munderdiffl.in/blog/agent-tools-today-2026-12-13/",
      "source": "GitHub Trending / Munder Difflin",
      "category": "opensource",
      "tags": [
        "开源项目",
        "渗透测试",
        "安全代理",
        "自托管",
        "AGPL",
        "GitHub趋势"
      ],
      "heat": 1,
      "detail": "12 月 13 日 GitHub Trending 上，ARTEX 单日增长约 1090 星，累计约 39,389 星，许可证 AGPL-3.0。README 定位为保留取证记录的自主渗透测试：自托管平台中规划器把目标拆成意图，worker 用真实工具逐一执行，形成可追溯记录。这类把代理引入安全测试的项目吸引力来自可规模化复现攻击面检查；但 AGPL-3.0 的 copyleft 义务、工具执行权限边界，以及授权测试范围外使用的法律伦理风险，都需落地前评估。单日增星是时点信号，不等于生产可用性；项目成熟度与攻防有效性仍需独立验证。",
      "id": "news-2026-12-14-017",
      "date": "2026-12-14"
    },
    {
      "title": "LayerFS 2.0：跨机代理共享工作区历史，但发布门被豁免且 CI 关闭",
      "summary": "PostgreSQL 共享代理历史、工具调用成 commit；发布门豁免、CI 关闭，生产低置信。",
      "url": "https://trending.llmnet.nl/en/briefing/2026-12-13",
      "source": "Ephemeral AI Lab / llmnet",
      "category": "opensource",
      "tags": [
        "开源项目",
        "代理存储",
        "工作区",
        "PostgreSQL",
        "MCP",
        "风险提示"
      ],
      "heat": 1,
      "detail": "12 月 12 日 Ephemeral AI Lab 发布 LayerFS 2.0.0，面向代理工作区的存储层，提供 CLI、Node、Python 与 MCP 接口。借助 PostgreSQL，不同机器上的代理共享同一份历史，每次工具调用成为一条 commit，备份可落到 Cloudflare R2 或 MinIO，便于协调多个编码代理并节省磁盘。但风险披露明确：发布门禁被豁免而非实际通过，CI 自 12 月 2 日起关闭，2.0 破坏现有 1.x 存储；作者不提供断电保证，沙箱缺陷会影响共享环境所有代理。其生产可靠性置信较低，适合实验评估；引入应补跑测试并备份历史数据。",
      "id": "news-2026-12-14-018",
      "date": "2026-12-14"
    },
    {
      "title": "PageIndex：无向量库、无文本分块的 RAG，自测 FinanceBench 98.7%",
      "summary": "按文档布局建树索引，索引成本约 $0.001/页；基准分为作者自报，未经独立验证。",
      "url": "https://trending.llmnet.nl/en/briefing/2026-12-13",
      "source": "VectifyAI / llmnet",
      "category": "opensource",
      "tags": [
        "开源项目",
        "RAG",
        "检索增强",
        "无向量库",
        "文档布局",
        "自测基准"
      ],
      "heat": 1,
      "detail": "VectifyAI 开发的 PageIndex 是 MIT 许可 RAG 系统，不依赖向量数据库也不做文本分块，而是依据文档布局构建树形索引，让模型按章节顺序推理检索。据作者介绍，PageIndex 搭配 Mafin 2.5 在完整 FinanceBench 基准取得 98.7%；建索引成本约每页 0.001 美元，并提供 Page Split API 拆分捆绑 PDF。对合同、手册、年报这类密集文档，它提供嵌入相似度检索之外的替代路线。但 98.7% 及对照向量 RAG 约 50% 的数字均来自作者自测，尚未独立验证；跨表引用与多文档场景表现需自建评测确认。",
      "id": "news-2026-12-14-019",
      "date": "2026-12-14"
    },
    {
      "title": "weave-os/router：代理系统模型路由器，毫秒级选模型宣称降本 40–70%",
      "summary": "Go 编写毫秒级选模型，宣称降本 40–70%，12-13 Trending 约 6372 星。",
      "url": "https://githubtrending.today/archive/2026-12-13/",
      "source": "GitHub Trending 归档",
      "category": "opensource",
      "tags": [
        "开源项目",
        "模型路由",
        "成本优化",
        "Go",
        "代理基础设施",
        "GitHub趋势"
      ],
      "heat": 1,
      "detail": "12 月 13 日 GitHub Trending 收录 weave-os/router，面向代理系统的模型路由器，Go 编写。项目宣称可在 50ms 内为任务选模型，通过端点切换把成本降低 40% 至 70%。对同时接入多家模型、按任务难度分层的代理工程，模型路由是控本关键：简单任务走小模型，复杂任务才调旗舰模型。但降本幅度是项目方自报区间，取决于路由命中率、模型价差与任务分布，实际节省需在自有流量上测算；50ms 延迟也需结合网络与鉴权开销评估。星数为时点信号，不代表周增量或成熟度，路由规则与许可证以 README 为准。",
      "id": "news-2026-12-14-020",
      "date": "2026-12-14"
    },
    {
      "title": "古尔曼：苹果 2027 AI 阵容含智能眼镜、HomeView 机器人与传感器 AirPods",
      "summary": "首款眼镜或 6 月 WWDC 亮相；外界质疑秋季模型成熟度与消费者需求。",
      "url": "https://m.weibo.cn/detail/5375923668651245",
      "source": "彭博社 Power On / 梨视频",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "Apple",
        "AI硬件",
        "智能眼镜",
        "HomeView",
        "供应链爆料"
      ],
      "heat": 1,
      "detail": "12 月 13 日彭博社记者马克·古尔曼在新一期 Power On 中梳理苹果 2027 年 AI 产品阵容：与 Meta、谷歌竞争的首款智能眼镜；可旋转屏幕、作为全天伴侣的 HomeView 机器人版本；带摄像头、让 Siri 拥有双眼的 AirPods；以及配套家庭安防中继器。古尔曼认为这是苹果近年最令人兴奋的产品之一，一年内四款新设备节奏前所未有；但也提到外界怀疑苹果 AI 模型能否在明年秋季成熟到让产品良好运作，需求强度同样难判，眼镜或 6 月 WWDC 亮相。这些均为爆料口径，最终形态以官方发布为准。",
      "id": "news-2026-12-14-021",
      "date": "2026-12-14"
    },
    {
      "title": "四国监管者：在 AI 短名单上点击批准不构成人工复核",
      "summary": "西英法加四监管者：AI 短名单上点击批准不算合格人工复核，须有实质介入。",
      "url": "https://ppc.land/clicking-approve-on-an-ai-shortlist-isnt-human-review-four-regulators-say/",
      "source": "PPC Land 汇总",
      "category": "regulation",
      "tags": [
        "监管政策",
        "人工复核",
        "AI决策",
        "隐私监管",
        "招聘合规",
        "跨国监管"
      ],
      "heat": 1,
      "detail": "一份跨法域综述汇总四国监管者对 AI 辅助短名单后人工复核的立场：西班牙 AEPD（9 月 23 日警示）、英国 ICO（12 月 9 日指引）、法国 CNIL（12 月 11 日 Q&A）、加州 CPPA（CCPA 第 11 条，义务自 2027 年 1 月 1 日起）均认为，仅在 AI 短名单上点击批准不算合格人工复核。监管口径强调人工介入应有实质意义：复核者需理解模型输入输出、保留推翻 AI 建议的真实空间并对最终决定负责，而非走形式确认。对招聘、信贷、保险等场景，不能把人工环节简化为默认通过按钮。综述为二手汇编，引用时应回溯原文核对适用范围与生效日期。",
      "id": "news-2026-12-14-022",
      "date": "2026-12-14"
    },
    {
      "title": "具身智能 LogicOrigin 完成超 1 亿元天使轮，禾赛科技领投",
      "summary": "代码驱动物理 AI，地平线、阳光电源仁发投资、华测导航跟投；2026 年 8 月成立。",
      "url": "https://www.robot24.com/logicorigin-raises-usd15m-to-develop-code-driven-physical-ai",
      "source": "Robot24",
      "category": "funding",
      "tags": [
        "融资商业",
        "具身智能",
        "天使轮",
        "禾赛科技",
        "地平线",
        "物理AI"
      ],
      "heat": 1,
      "detail": "据 Robot24 12 月 13 日报道，中国具身智能初创 LogicOrigin 完成超 1 亿元人民币（约 1500 万美元）天使轮，估值未披露。禾赛科技领投，地平线、阳光电源旗下仁发投资与华测导航跟投。公司成立于 2026 年 8 月，CEO Yin Wei 此前在地平线负责世界模型开发，CTO 郭晓阳此前从事 3D 基座模型与交互仿真研发。与从零打造具身基座模型不同，LogicOrigin 主张把已有大模型能力迁移到机器人可执行动作上，称代码驱动物理后训练：生成动作代码，用现实视频构建虚拟沙盒，以强化学习从失败中探索。本轮为单篇媒体报道，条款、估值待一手佐证。",
      "id": "news-2026-12-14-023",
      "date": "2026-12-14"
    },
    {
      "title": "MI-MMSearch：339 题多图检索基准，图像基数增大时 SOTA 代理显著退化",
      "summary": "覆盖 1/2/3 图设置，暴露跨图 grounding、证据聚合与多模态规划短板。",
      "url": "https://arxiv.org/pdf/2612.17347",
      "source": "arXiv",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多模态",
        "检索基准",
        "视觉 grounding",
        "代理评估",
        "预印本"
      ],
      "heat": 1,
      "detail": "预印本 arXiv:2612.17347（12 月 10/11 日提交）提出 MI-MMSearch，以视觉为中心的多图代理检索基准，含 339 道题目，覆盖单图、双图、三图设置；题目要求分布式视觉证据聚合与跨图 grounding，并穿插图文交错检索调用。评测显示，即便控制题目难度，当前多模态代理表现也随图像基数增大而明显退化。分析定位短板：跨图 grounding、分布式视觉证据聚合，以及多模态检索推理。基准面向研究社区诊断视觉型研究代理，模型名次与结论待同行评审和外部复现。",
      "id": "news-2026-12-14-024",
      "date": "2026-12-14"
    }
  ]
};
