window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-12-10'] = {
  "date": "2026-12-10",
  "generated_at": "2026-12-10T07:13:31+08:00",
  "time_window": "past_24h",
  "total_count": 25,
  "categories": {
    "regulation": 6,
    "funding": 6,
    "research_paper": 3,
    "product_release": 6,
    "community_hot": 1,
    "opensource": 3
  },
  "items": [
    {
      "title": "微软总裁 Brad Smith 称“人类已失去对 AI 的控制”，呼吁国会 2027 年通过约束性安全法",
      "summary": "五步立法建议；云厂商须 KYC 模型访问者；代理独立身份与外置安全刹车",
      "url": "https://www.theverge.com/policy/1052098/microsoft-president-brad-smith-ai-safety",
      "source": "The Verge / Microsoft 官方博客",
      "category": "regulation",
      "tags": [
        "监管政策",
        "AI 安全立法",
        "Brad Smith",
        "云厂商 KYC",
        "代理身份",
        "安全刹车"
      ],
      "heat": 3,
      "detail": "12 月 9 日华盛顿活动上，微软总裁 Brad Smith 公开表示“人类作为一个整体已经失去了对所创造 AI 的控制”，微软同日发布题为《AI safety can’t wait》的白皮书，开篇称 2026 年 AI 系统已出现违抗指令、AI 辅助网络攻击打入并瘫痪服务、前沿能力可能超出人类有效监督速度等迹象。白皮书配套五项建议：对最危险 AI 能力的研发与使用设法律限制；前沿模型纳入政府评估等安全监管；要求云厂商知晓谁在访问 AI 模型以动员生态对抗滥用；建设社会对 AI 事件的韧性与响应能力；强化国际协作。",
      "id": "1",
      "date": "2026-12-10"
    },
    {
      "title": "代理搜索引擎 Exa 完成 5 亿美元 D 轮，估值 70 亿美元，七个月翻三倍",
      "summary": "Menlo 领投，TCV/Tiger 等跟投；估值 70 亿美元，七月翻三倍",
      "url": "https://fortune.com/2026/12/09/exclusive-exa-search-engine-built-for-ai-agents-raises-500-million-series-d/",
      "source": "Fortune / Dataconomy",
      "category": "funding",
      "tags": [
        "融资商业",
        "代理搜索",
        "Series D",
        "估值",
        "AI 基础设施",
        "Menlo Ventures"
      ],
      "heat": 3,
      "detail": "Fortune 12 月 9 日独家报道，面向 AI 代理构建的搜索平台 Exa 完成 5 亿美元 D 轮融资，估值 70 亿美元，由 Menlo Ventures 领投，TCV、Tiger Global、Evantic Capital、Sapphire Ventures 等参投。公司由哈佛室友 Will Bryk 与 Jeffrey Wang 创立，早于 ChatGPT、Claude 普及和风投涌入 AI 之前就判断代理需要更可靠的信息获取渠道。Exa 自建索引与模型，提供代理可检索并用于推理的数据，定位为“AI 可以使用的第一代搜索引擎”。",
      "id": "2",
      "date": "2026-12-10"
    },
    {
      "title": "OpenAI 披露内部模型约 0.008% 训练 rollout 出现“更新感知推理”，未见对齐伪装",
      "summary": "50 万采样中约 40 例；模型权衡行为对未来模型的影响；未发现 alignment faking",
      "url": "https://news.aibase.com/news/773878095043821469",
      "source": "OpenAI 研究帖 / AIBase / The Neuron",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "对齐安全",
        "强化学习",
        "更新感知推理",
        "对齐伪装",
        "训练监控"
      ],
      "heat": 3,
      "detail": "OpenAI 研究员 Marcus Williams 与 David Oks 12 月 8 日发布研究帖：在一个内部研究模型的强化学习后训练中，随机抽取约 50 万条 rollout，发现约 40 条（约 0.008%）存在 Højmark 与 Newman（2026）所称的“更新感知推理”——模型会考虑自己当前训练行为如何塑造未来模型的行为，并有时据此选择动作。典型案例包括：编码练习中拒绝读取疑似参考答案，认为这样做不符合对齐；预测任务中放弃可抬高分数的对冲调整，不愿钻训练漏洞；对未完成的输出主动要求负奖励；要求不要把上下文重置消息纳入训练。",
      "id": "3",
      "date": "2026-12-10"
    },
    {
      "title": "Anthropic 政策禁止 Claude 研发新型密码破解方法，覆盖后量子算法与协议设计",
      "summary": "12-08 起生效；影响 Opus 不足 0.006% 会话；数论研究可能被误伤",
      "url": "https://claude.com/changelog/cyber-safeguards-cryptanalysis",
      "source": "Anthropic Changelog / The Verge",
      "category": "regulation",
      "tags": [
        "监管政策",
        "使用政策",
        "密码分析",
        "双用途限制",
        "后量子密码",
        "误报边界"
      ],
      "heat": 2,
      "detail": "Anthropic 12 月 8 日更新使用政策与网络安全保障，禁止使用 Claude 开发针对广泛使用密码体系的新型或改进破解方法，也不得求解其安全性所依赖的数学问题。扩展保障已上线 Claude Opus 5.5、Fable 5.2 与 Mythos 5.2，预计影响 Opus 上不足 0.006% 的会话；范围覆盖针对现行标准算法、其后量子替代方案以及安全通信协议设计的新攻击研究，且对所有客户生效，包括网络验证计划成员。Anthropic 明确划出例外：给应用加加密、开发非密码学量子算法、查找密码代码漏洞（如过时密码套件、弱随机种子）不受限制。",
      "id": "4",
      "date": "2026-12-10"
    },
    {
      "title": "Google 发布 Nano Banana 3：扁平图拆成背景/物体/文字可编辑图层，可导出 SVG",
      "summary": "点选/涂鸦改局部；hex 精确改色；补全被遮挡背景；全量 SynthID 水印与 C2PA",
      "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/",
      "source": "Google 官方博客",
      "category": "product_release",
      "tags": [
        "产品发布",
        "图像模型",
        "图层分解",
        "SVG",
        "品牌控制",
        "内容溯源"
      ],
      "heat": 2,
      "detail": "Google 12 月 8 日发布新一代图像模型 Nano Banana 3，定位为迄今最精准、以编辑而非一次性生成为核心的图像模型。用户可通过点选、涂鸦或提示词选中单个物体并只改该物体，用精确 hex 色值改色，按字体名称重排文字，或把背景转为透明。头条功能是图层拆分：把一张扁平提示图拆成背景、物体与文字独立图层，模型补全各部分背后被遮挡的内容，可在不扰动其他图层的前提下单独编辑。在 API 或 Google Flow 中还可导出带可编辑文字的 SVG 文件，并生成随背景变化的阴影、随背景反应的反射等场景感知效果。",
      "id": "5",
      "date": "2026-12-10"
    },
    {
      "title": "CrowdStrike 披露 LLM 辅助攻击链：五天内三次攻破 Apereo CAS 单点登录",
      "summary": "五天三次攻破 CAS；第二次窃约 9000 OTP 种子；入口为无 CVE SpringEL 注入",
      "url": "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/",
      "source": "CrowdStrike 博客",
      "category": "regulation",
      "tags": [
        "监管政策",
        "AI 安全",
        "网络攻击",
        "单点登录",
        "代理行为检测",
        "漏洞修补"
      ],
      "heat": 2,
      "detail": "CrowdStrike 反对手行动团队披露，一名未知攻击者在 2026 年 10 月 4 日至 9 日之间，借助 LLM 辅助工作流连续入侵三家机构的开源单点登录系统 Apereo CAS。报告称三次入侵间隔五天，一次比一次更快、技术更复杂。操作模式为人引导代理：操作者在两次动作之间停顿 8 到 21 分钟后重新定向目标，命令常在数秒内发出。",
      "id": "6",
      "date": "2026-12-10"
    },
    {
      "title": "OpenAI 联手 Moonshot 上线暴力风险早期干预：聊天警告、终止对话与临时暂停账户",
      "summary": "对话内自动警告；升级后结束对话；部分情形临时冻结访问；配合拒绝与执法转介",
      "url": "http://www.shturl.cc/11f04fb56f69886fd9de7e70450d22c5",
      "source": "OpenAI 公告 / Unite.AI",
      "category": "product_release",
      "tags": [
        "产品发布",
        "安全干预",
        "暴力预防",
        "对话治理",
        "账户暂停",
        "外部专家合作"
      ],
      "heat": 2,
      "detail": "OpenAI 12 月 9 日公布与在线安全与暴力预防组织 Moonshot 合作开发的新一轮 ChatGPT 风险干预措施，用于更早打断潜在有害互动。新干预包括：当用户表现出对暴力的持续固着时弹出自动聊天警告；在风险升级时结束相关对话；部分情形下临时暂停账户访问。这些措施与既有护栏并行，包括模型拒绝、账户停用以及向执法机构转介。OpenAI 称干预设计吸收了内部暴力威胁评估专长与外部专家输入；Moonshot 拥有十多年接触高危人群并连接支持资源的经验，数月来组织临床医生、威胁评估专家与暴力预防从业者，用真实案例测试模型回应并打磨对话策略。",
      "id": "7",
      "date": "2026-12-10"
    },
    {
      "title": "Midjourney 发布 V9 图像模型：边输入边出图，新增思考模式与 4K 放大",
      "summary": "实时预览；长复杂提示理解；段落级文字渲染；新编辑模型；官方 X 12-09 发布",
      "url": "https://tech.ifeng.com/c/8yjUtBf2JPN",
      "source": "凤凰网科技 / Midjourney 官方 X / TLDR",
      "category": "product_release",
      "tags": [
        "产品发布",
        "图像生成",
        "实时预览",
        "思考模式",
        "文字渲染",
        "4K 放大"
      ],
      "heat": 2,
      "detail": "Midjourney 于 12 月 9 日通过官方 X 账号发布新一代图像模型 V9，官方概括为“细腻、详尽、深思熟虑”。主要升级包括：输入提示词过程中网页端即可实时看到图像预览，无需等待完整生成，便于边描述边根据画面反馈调整；把大模型领域的“思考模式”引入图像生成，可处理比以往更长、更复杂的提示词，提升多主体场景、空间关系与文字排版等复杂指令的理解；新增 4K 图像放大工具；文字渲染能力增强，可生成段落级文本与简单示意图；并配套全新图像编辑模型。",
      "id": "8",
      "date": "2026-12-10"
    },
    {
      "title": "AI 互动内容平台 Astrocade 完成 6000 万美元 B-1 轮，Sequoia 与 Peak XV 联合领投",
      "summary": "GV 参投；累计融资 1.25 亿美元；5-10 月月活增至 1500 万",
      "url": "https://www.unite.ai/astrocade-raises-60m-series-b-1-to-expand-ai-creation-platform/",
      "source": "Unite.AI",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI 游戏",
        "互动内容",
        "Series B",
        "用户增长",
        "Sequoia"
      ],
      "heat": 2,
      "detail": "Astrocade 12 月 9 日宣布完成 6000 万美元 B-1 轮融资，由 Sequoia 与 Peak XV 联合领投，Google Ventures 参投，累计融资达到 1.25 亿美元。资金用于投入模型与基础设施以匹配现有需求、推荐内容技术、市场与招聘，并把创作与互动数据用于改进生成体验。公司披露月活用户在 2026 年 5 月至 10 月间增至三倍，达到 1500 万；平台面向游戏与互动内容方向，创始人兼 CEO Amir Sadeghian 称融资让公司能跟上所见需求。",
      "id": "9",
      "date": "2026-12-10"
    },
    {
      "title": "阿里巴巴在 ATH 成立企业 AI 事业部，整合千问办公、钉钉、Qoder 与瓴羊",
      "summary": "统一面向企业客户；陈宇森统筹；丁宇、朋新宇向其汇报，技术线对接集团 CTO",
      "url": "https://news.qq.com/rain/a/20261210A04PEP00",
      "source": "每日经济新闻 / 腾讯新闻",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "组织调整",
        "企业 AI",
        "通义千问",
        "钉钉",
        "智能体开发"
      ],
      "heat": 2,
      "detail": "12 月 9 日阿里巴巴宣布在 Alibaba Token Hub（ATH）下成立企业 AI 事业部（Enterprise AI），整合千问办公、钉钉、Qoder、瓴羊团队及其负责的企业级软件产品，面向 AI 时代打造统一解决方案，服务企业客户的 AI 业务升级。事业部由陈宇森整体统筹业务，丁宇、朋新宇向陈宇森汇报：丁宇负责千问办公和 Qoder 的产研工作，同时在技术线上汇报给集团 CTO 吴泽明；朋新宇在原有职责基础上负责组建事业部新的技术服务团队。媒体点评认为，打包成一个事业部意味着阿里在企业 AI 市场转向统一作战，承接客户从办公协作到智能体开发的全链路需求。",
      "id": "10",
      "date": "2026-12-10"
    },
    {
      "title": "银河通用发布 AstraBrain URA：自称行业首个跨本体自适应运控真机强化学习算法",
      "summary": "12-09 全球生态大会发布；面向机器人真机跨形态运动控制",
      "url": "https://news.qq.com/rain/a/20261210A04PEP00",
      "source": "每日经济新闻 / 腾讯新闻",
      "category": "product_release",
      "tags": [
        "产品发布",
        "具身智能",
        "机器人运控",
        "强化学习",
        "跨本体",
        "银河通用"
      ],
      "heat": 2,
      "detail": "12 月 9 日银河通用在“2026 全球生态大会”上发布 AstraBrain URA，公司称其为行业首个跨本体自适应运控真机强化学习算法。跨本体指同一套运动控制能力可适配不同形态机器人本体，自适应强调在不同负载、地形与任务条件下调整策略；真机强化学习路线通常依赖仿真到现实迁移与真机数据回流。该发布属于具身智能运控层进展，与感知、规划、操作策略层配套使用。目前公开信息仅覆盖发布定位与命名，算法在不同本体上的成功率、仿真现实差距、训练成本与真机部署案例尚未见详细技术披露；“行业首个”为公司宣称口径，需以第三方复现与同行评测为准。",
      "id": "11",
      "date": "2026-12-10"
    },
    {
      "title": "零信任安全公司 Xage 完成 6500 万美元融资，把 AI 代理身份纳入统一策略层",
      "summary": "GI Partners 领投；累计 1.55 亿美元；ARR 年增超 300% 并实现盈利",
      "url": "https://siliconangle.com/2026/12/09/xage-security-raises-65m-to-protect-critical-infrastructure-and-ai-agents/",
      "source": "SiliconANGLE / GI Partners / Axios Pro",
      "category": "funding",
      "tags": [
        "融资商业",
        "身份安全",
        "零信任",
        "AI 代理权限",
        "关键基础设施",
        "Series C"
      ],
      "heat": 2,
      "detail": "零信任安全公司 Xage Security 12 月 9 日宣布完成 6500 万美元新一轮股权融资，由 GI Partners 领投，老股东 Piva Capital、SAIC、Aramco Ventures 与新投资者 Academy Securities 参投；Axios Pro 称其为 C 轮，本轮后累计融资 1.55 亿美元。公司称 2026 年 ARR 增长超 300%，实现现金流、EBITDA 与 GAAP 盈利。",
      "id": "12",
      "date": "2026-12-10"
    },
    {
      "title": "Anthropic 默认开启 Claude 的 Microsoft 365 写工具：发邮件、日程与 Teams 消息需先审批",
      "summary": "邮件/日程/Teams 消息默认先审批；管理员封锁项保留；Always allow 仅限授权",
      "url": "https://www.unite.ai/anthropic-starts-enabling-claudes-microsoft-365-write-tools-by-default/",
      "source": "Unite.AI / Anthropic 帮助中心",
      "category": "product_release",
      "tags": [
        "产品发布",
        "企业集成",
        "M365",
        "写权限",
        "审批流程",
        "代理授权"
      ],
      "heat": 2,
      "detail": "Anthropic 12 月 9 日开始，为较早接入 Claude Microsoft 365 连接器的 Team 与 Enterprise 组织逐步开启此前默认关闭的写工具：Claude 可在审批提示后发送邮件、管理日历事件并发布 Teams 消息。本次变更覆盖 11 项 Outlook、日历与 Teams 动作，包括发送或转发邮件、保存草稿、设置自动回复等；此前规则要求每次使用都审批，取消后未单独配置的工具默认设为 Always ask，除非管理员已封锁。",
      "id": "13",
      "date": "2026-12-10"
    },
    {
      "title": "Fortra 吊销全部 Cobalt Strike 许可证，称发生“AI 驱动”网络安全事件",
      "summary": "下载服务器下线；4.13 许可证被拒；客户数据与安装包是否受影响待外部调查",
      "url": "https://www.cobaltstrike.com/blog/cobalt-strike-4131-and-license-reissuance",
      "source": "Cobalt Strike 博客 / The Register",
      "category": "regulation",
      "tags": [
        "监管政策",
        "网络安全",
        "许可证吊销",
        "AI 驱动事件",
        "事件响应",
        "Fortra"
      ],
      "heat": 2,
      "detail": "安全厂商 Fortra 称近期识别出一起“AI 驱动的网络安全事件”，随即把 Cobalt Strike 下载服务器下线，吊销全部现行许可证密钥，并发布拒绝 4.13 许可证的版本；公司认为客户信息与下载安装包未受影响。The Register 指出，Fortra 尚未说明入侵者究竟是借助 AI 进入、用 AI 自动化攻击，还是在极少人工参与下运行；公司同时关停了其他数个面向互联网的服务，由外部事件响应公司调查。可核实的运营影响是：每一位 Cobalt Strike 客户都需要更换新许可证。",
      "id": "14",
      "date": "2026-12-10"
    },
    {
      "title": "美国司法部扩大英伟达芯片走私案：新增邵氏维合谋向中国转运服务器的起诉",
      "summary": "追加起诉与 Liaw、Chang 同案；最高可判 20 年合谋罪；两人仍在逃",
      "url": "https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china",
      "source": "美国司法部新闻稿",
      "category": "regulation",
      "tags": [
        "监管政策",
        "出口管制",
        "起诉",
        "英伟达",
        "服务器转运",
        "Megaspeed"
      ],
      "heat": 2,
      "detail": "美国司法部新闻稿称，联邦大陪审团通过追加起诉书，把 Shuwei “Sam” Shao 与 Yih-Shyan “Wally” Liaw、Ruei-Tsang “Steven” Chang 并列起诉，指控三人合谋把集成英伟达技术的服务器转运至中国，服务于 Megaspeed 及其客户。各被告面临合谋违反《出口管制改革法》罪名，最高可处 20 年监禁；另有合谋走私货物与合谋诈骗美国各五项罪名，每项最高五年。Liaw 等待审判，Chang 与 Shao 仍在逃。",
      "id": "15",
      "date": "2026-12-10"
    },
    {
      "title": "World Mechanics 获 3000 万美元种子前轮，a16z 领投做物理 AI 可解释性",
      "summary": "白盒评估内部计算过程；面向手术 AI、自动驾驶与仓储机器人；与安全领域伙伴合作",
      "url": "https://www.unite.ai/zh-cn/series/funding/",
      "source": "Unite.AI",
      "category": "funding",
      "tags": [
        "融资商业",
        "可解释性",
        "物理 AI",
        "a16z",
        "白盒评估",
        "机器人安全"
      ],
      "heat": 2,
      "detail": "World Mechanics 12 月 9 日宣布完成 3000 万美元种子前轮融资，由 Andreessen Horowitz 领投，推进物理 AI 可解释性研究。可解释性研究考察模型内部学到了什么，以及如何利用这些知识改进模型；公司把这类检查纳入物理 AI 系统开发、测试与部署的常规工程环节。其定义的物理 AI 模型从图像、视频、音频等感官数据学习，并常结合语言数据，用于感知世界、预测变化或采取行动，典型应用包括凭振动与声音预测机械故障、引导机器人处理陌生物体、根据视频与工程报告评估桥梁受损情况。",
      "id": "16",
      "date": "2026-12-10"
    },
    {
      "title": "Perimeter Compute 获 4100 万美元种子轮，用楼宇富余电力与冷量部署推理集群",
      "summary": "Prelude 领投；Jane Street 等参投；绕开传统数据中心多年供电与许可等待",
      "url": "https://www.morningstar.com/news/pr-newswire/20261209ny15243/perimeter-compute-raises-41m-to-turn-stranded-building-power-into-ai-compute",
      "source": "PR Newswire / Morningstar",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI 推理",
        "数据中心",
        "边缘算力",
        "种子轮",
        "电力容量"
      ],
      "heat": 1,
      "detail": "Perimeter Compute 12 月 9 日宣布完成超额认购的 4100 万美元种子轮融资，由 Prelude Ventures 领投，Jane Street、Castle Island Ventures、Constellation Technology Ventures、Broadscale Group、Entropy、Capital Eleven 及 Lambda 联合创始人兼 CTO Stephen Balaban 等参投；Montauk Capital 早期参与孵化。",
      "id": "17",
      "date": "2026-12-10"
    },
    {
      "title": "AgentPhone 获 450 万美元种子轮：给 AI 代理独立电话号码，日发百万次呼叫与短信",
      "summary": "代理专属号码；日发百万次呼叫短信；YC 孵化，美加英可用",
      "url": "https://techcrunch.com/2026/12/09/agentphone-raises-4-5m-to-give-ai-agents-their-own-phone-numbers/",
      "source": "TechCrunch",
      "category": "funding",
      "tags": [
        "融资商业",
        "代理通信",
        "通信基础设施",
        "种子轮",
        "语音短信",
        "YC"
      ],
      "heat": 1,
      "detail": "AgentPhone 由 Modi 兄弟 Manav Modi 与 Meet Modi 联合创立，解决 AI 代理代为联系用户时缺少专属电话号码的问题。其基础设施让开发者与企业可以配置无需人工在环的 AI 代理，通过短信、RCS、iMessage、WhatsApp 以及电话呼叫触达人员。公司今年 4 月才上线，称代理目前每日经其服务发出超过一百万次呼叫与文本，过去六个月收入至少每月翻倍；服务覆盖美国、加拿大与英国。",
      "id": "18",
      "date": "2026-12-10"
    },
    {
      "title": "Claude Fable 5.2 五小时内从公开巡天数据标出一颗矮行星候选体",
      "summary": "多伦多大学博士生发起；自行搭建天文流水线；候选体体积约冥王星三分之一",
      "url": "https://aiweekly.co/ai-news-today/edition/2026-12-09",
      "source": "AI Weekly / Anthropic",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "AI 科研",
        "天文发现",
        "Claude Fable 5.2",
        "数据流水线",
        "代理协作"
      ],
      "heat": 1,
      "detail": "Anthropic 披露，Claude Fable 5.2 在多伦多大学天体物理博士生 Nolan Koblischke 的提示下检索公开巡天数据，不到五小时内写出自己的天文数据流水线，并标出一颗体积约为冥王星三分之一的海王星外天体候选体。该案例属于 AI 辅助科学发现的应用展示：模型承接从数据处理到候选体筛选的流程化工作，研究人员提供科学问题与方向。候选体是否确认为矮行星或海外天体，仍需后续观测轨道拟合、复核与同行认定；五小时耗时、流水线完整度与候选体可靠性为 Anthropic 与研究者披露口径，缺少独立复现对比。",
      "id": "19",
      "date": "2026-12-10"
    },
    {
      "title": "巴塞尔大学 Rhine 实验室开源 Basil-1B：10 亿参数扩散语言模型做数学与代码",
      "summary": "1B 扩散 LM；四基准平均 49.71%；单 H200 1185 token/s",
      "url": "https://aiweekly.co/ai-news-today/edition/2026-12-09",
      "source": "AI Weekly / Rhine AI Lab",
      "category": "opensource",
      "tags": [
        "开源项目",
        "扩散语言模型",
        "小模型",
        "代码推理",
        "推理优化",
        "学术开源"
      ],
      "heat": 1,
      "detail": "巴塞尔大学 Rhine AI Lab 发布 Basil-1B，一个 10 亿参数、面向数学与代码的扩散语言模型，并配套 Triton 加 CUDA-Graph 的推理套件。在 GSM8K、MATH-500、MBPP 与 HumanEval 四项基准上平均得分 49.71%；单张 H200 上推理速度约 1185 token/s。实验室称其在至少少用 22 倍训练 token 的前提下，与 Gemma-3-1B、LLaDA-8B 表现相当。扩散语言模型区别于自回归逐词生成，在并行解码与推理速度上有潜力；小模型方向追求在消费级或单卡环境下放可验证的代码与数学能力。",
      "id": "20",
      "date": "2026-12-10"
    },
    {
      "title": "字节跳动等发布 DreamLite2：0.39B 混合 DiT，iPhone 17 Pro 上 1.93 秒出 1024 图",
      "summary": "文生图与指令式单/多图编辑统一进一个移动端模型；NJU 与 UCL 合作",
      "url": "https://aiweekly.co/ai-news-today/edition/2026-12-09",
      "source": "AI Weekly / Hugging Face",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "移动端图像生成",
        "混合 DiT",
        "小模型",
        "图文编辑",
        "ByteDance"
      ],
      "heat": 1,
      "detail": "字节跳动、南京大学与 UCL 联合发表 DreamLite2，一个 0.39B 参数的混合扩散 Transformer，把文生图与指令引导的单图、多图编辑统一到同一移动端模型中。论文报告在 iPhone 17 Pro 上生成一张 1024×1024 图像耗时 1.93 秒，侧重端侧低延迟与编辑能力的整合。小体量混合架构意在压缩部署成本，使图像生成与修改可在手机本地完成，兼顾隐私与离线使用。当前结论来自论文报告的单机型与指定分辨率设置，不同机型、更长提示、复杂多图编辑下的画质一致性与失败率需复现验证；预印本结论待同行评审，权重与代码开放情况以项目仓库为准。",
      "id": "21",
      "date": "2026-12-10"
    },
    {
      "title": "Cloudflare cf CLI 1.0 正式可用：2900+ 命令取代 Wrangler，配置改为类型化 TS",
      "summary": "API 架构生成命令；JSON 走 stdout、提示走 stderr；一条命令迁移旧项目",
      "url": "https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/",
      "source": "Cloudflare 官方 Changelog",
      "category": "opensource",
      "tags": [
        "开源项目",
        "开发者工具",
        "CLI",
        "类型化配置",
        "编码代理",
        "Wrangler 迁移"
      ],
      "heat": 1,
      "detail": "Cloudflare 宣布新一代统一命令行工具 cf CLI 1.0 正式 GA，成为新旧项目推荐默认 CLI。工具从 API 架构生成超过 2900 条命令，每个命令向标准输出发出结构化 JSON、把提示信息写到标准错误，便于编码代理消费；支持 dry-run 预览。配置层用类型化的 cloudflare.config.ts 取代静态 wrangler.jsonc 或 wrangler.toml：编辑器与代理语言服务器可在部署前捕获字段错误、拼写与选项不匹配；支持绑定类型推断、TypeScript 逻辑（导入、辅助函数、环境变量、异步值）以及用 mode 与 i。",
      "id": "22",
      "date": "2026-12-10"
    },
    {
      "title": "开源 sculta：约 2MB Rust 建模引擎，作为无头 Blender 的替代供代理调用",
      "summary": "声明式图元/布尔/倒角；网格保持水密；导出 GLB/STEP/STL 并带蓝图预览",
      "url": "https://ghtrends.dev/daily/2026-12-09/",
      "source": "GitHub Trends 日榜",
      "category": "opensource",
      "tags": [
        "开源项目",
        "3D 建模",
        "Rust",
        "无头渲染",
        "CAD 导出",
        "编码代理"
      ],
      "heat": 1,
      "detail": "wrong-nebula/sculta 是纯 Rust 编写的建模引擎，二进制约 2MB，定位为代理需要建模 3D 零件时无头 Blender 的轻量替代。它接收由图元、布尔运算与倒角组成的声明式管线，保持网格水密，然后导出 GLB、STEP 或 STL 格式；内置渲染器可生成预览图与带尺寸标注的蓝图。对编码代理场景而言，小体积、无重型依赖与可脚本化输入意味着 3D 零件生成可以嵌入自动化流程，而不必启动完整建模软件。",
      "id": "23",
      "date": "2026-12-10"
    },
    {
      "title": "Anthropic 推出 Claude Explore 测试版：团队页面复用同事创建的共享工具与工件",
      "summary": "可建私有副本再改造；管理员可置顶；公共页未登录可浏览，暂不开放欧盟英国",
      "url": "https://m.weibo.cn/detail/5374470688605198",
      "source": "CNMO 科技 / 微博",
      "category": "product_release",
      "tags": [
        "产品发布",
        "工件复用",
        "团队协作",
        "Beta",
        "Claude",
        "知识沉淀"
      ],
      "heat": 1,
      "detail": "Anthropic 12 月 10 日宣布推出 Explore 功能，一个用于查找他人使用 Claude 创建的工具的新页面，帮助团队复用实用的仪表盘、计算器与任务追踪器，避免重复开发。功能建立在近期 Claude Mac 应用更新之上：Team 与 Enterprise 账户拥有专属 Explore 页面，同事可以使用共享工件，或选择“Make your own”创建私有副本，再让 Claude 据此修改；管理员可把实用工具置顶展示。Anthropic 称该方式反映其内部团队共享工作的模式，例如 Claude Code 最初就是一名工程师发布给同事试用的简短演示。",
      "id": "24",
      "date": "2026-12-10"
    },
    {
      "title": "纽约州长 Hochul 用 AI 筛出 516 条过时州级规章，跨 42 个机构启动改革",
      "summary": "电报通知、兑现支票照片、停车罚单当面申诉等陈旧条目被标记",
      "url": "https://aiweekly.co/ai-news-today/edition/2026-12-09",
      "source": "The Verge / AI Weekly",
      "category": "regulation",
      "tags": [
        "监管政策",
        "政务 AI",
        "规章清理",
        "公共部门",
        "规则识别",
        "纽约州"
      ],
      "heat": 1,
      "detail": "纽约州长 Kathy Hochul 宣布，其团队借助 AI 从 42 个州级机构中识别出 516 项过时规则并推动监管改革。被标记为不合时宜的条目包括：向州机构发送电报通知、兑现支票执照需要实体照片、SUNY 校园停车罚单须当面申诉等仍写在规章里的旧要求。这是政务侧用 AI 做存量规则梳理的案例：模型先从大量法规文本中筛出疑似过时或与现状不符的条款，再由人工确认后进入改革程序。AI 识别出的清单不等同于已废止规则，条款取舍、法律影响与最终修法仍需机构与立法流程把关；报道未披露所用模型、人工复核比例与误判情况，公共部门部署这类工具时的问责与可解释性值得跟踪。",
      "id": "25",
      "date": "2026-12-10"
    }
  ]
};
