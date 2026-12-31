window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2027-01-01'] = {
  "date": "2027-01-01",
  "generated_at": "2027-01-01T07:22:20+08:00",
  "time_window": "past_24h",
  "total_count": 15,
  "categories": {
    "community_hot": 2,
    "research_paper": 4,
    "funding": 2,
    "opensource": 5,
    "product_release": 1,
    "regulation": 1
  },
  "items": [
    {
      "title": "xAI 开放 Grok 5 beta：选定用户与 Ultra 套餐可测，办公任务第三方榜登顶",
      "summary": "xAI 向选定用户开放 Grok 5 beta；办公任务榜登顶，未公开评分细则与价格。",
      "url": "https://siliconangle.com/2026/12/31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests/",
      "source": "SiliconANGLE / i10X / MACCUS / netpractitioner",
      "category": "product_release",
      "tags": [
        "产品发布",
        "大模型",
        "Grok",
        "xAI",
        "beta测试",
        "基准评测"
      ],
      "heat": 3,
      "detail": "12 月 30 日晚 Musk 在 X 宣布 xAI 新模型定名 Grok 5，向选定用户开放 beta。Ultra（$200/月）用户及受邀测试者、企业可参与；无公开注册、价格或发布日，普通用户仍用 Grok 4.7。第三方口径：AA Briefcase 办公榜 1822 Elo 居首，high 档约 $5.96/任务，低于 GPT-6.3 Astra 的 $17.58；Intelligence Index 60，略高于 Gemini 4 Neon。自测 TeslaBench 85.3%，超 Opus 5.6 的 82.7%。榜单尚无独立复现，AA 与 LMArena 尚未排名。",
      "id": "news-2027-01-01-001",
      "date": "2027-01-01"
    },
    {
      "title": "River AI 发布 River-1-Base 开放权重：2.66T MoE，4 人约 60 天训成",
      "summary": "xAI 联创新公司发布 2.66T 开放权重 MoE，4 人 60 天训成。",
      "url": "https://river.ai/river-1-base",
      "source": "River AI 官网 / Hugging Face / i10X / Implicator / OfficeChai",
      "category": "opensource",
      "tags": [
        "开源项目",
        "开放权重",
        "MoE",
        "大模型",
        "训练成本",
        "River-1-Base"
      ],
      "heat": 3,
      "detail": "River AI 12-31 发布 River-1-Base，由 xAI 联创 Igor Babuschkin 创立。2.66T 总参、52.8B 激活 MoE，稀疏度 50.4×，原生 1M 上下文，15.42T tokens，62 层。4 人约 60 天完成，用 2304 张 GB300，MFU 57.3%、goodput 97.7%，约 138 万 GPU 小时，成本约 750 万。权重 5.32TB、254 文件 BF16；base 非对话版，许可要求派生模型名保留 River。编码自测 59.91%，高于 DeepSeek-V4-Pro-Base 的 44.40%，尚无独立复核。",
      "id": "news-2027-01-01-002",
      "date": "2027-01-01"
    },
    {
      "title": "蚂蚁 inclusionAI 开源 GroovaMusic Producer：48kHz 立体声歌曲生成，研究许可",
      "summary": "蚂蚁 inclusionAI 开源音乐生成模型 Producer，48kHz 立体声，学术研究许可。",
      "url": "https://github.com/inclusionAI/GroovaMusic",
      "source": "GitHub inclusionAI/GroovaMusic / Hugging Face / Neurohive / arXiv 2612.48515",
      "category": "opensource",
      "tags": [
        "开源项目",
        "音乐生成",
        "多模态",
        "开放权重",
        "蚂蚁",
        "GroovaMusic"
      ],
      "heat": 2,
      "detail": "蚂蚁 inclusionAI 12 月 30 日在 HF 推送 GroovaMusic Producer，是音乐代理 Composer+Producer 的后半段，本次仅发 Producer：自回归连续音乐表征，48kHz 立体声，checkpoint 11.9GB、解码器 454MB；输入风格提示词与结构化歌词，输出完整歌曲。学术研究许可，禁商用。SongBench 与 Lyria 4 并列第一；内部盲评 3.5815，略高于 Suno V6.1 的 3.5749，参评 10 模型列第三。Composer 未随本次发布；评测未独立复现，论文 arXiv 2612.48515。",
      "id": "news-2027-01-01-003",
      "date": "2027-01-01"
    },
    {
      "title": "中国电信开源 Xing4.1-Flash：285B/17B MoE，1M 上下文，昇腾 910C 训练",
      "summary": "中国电信开源 Xing4.1-Flash：285B/17B MoE，1M 上下文，昇腾 910C。",
      "url": "https://tsnmedia.org/xing4-1-flash-open-weights/",
      "source": "TSN / Pandaily / AIBase / 微博",
      "category": "opensource",
      "tags": [
        "开源项目",
        "MoE",
        "开放权重",
        "昇腾",
        "国产大模型",
        "Xing4.1-Flash"
      ],
      "heat": 2,
      "detail": "中国电信星辰 AGI 实验室 12 月 30 日在 HF 发布 Xing4.1-Flash，Apache 2.0。285B 总参、17B 激活 MoE，原生 1M 上下文，面向智能体与编程。训练用 8192 张昇腾 910C 与 MindSpore；45 层矮胖网络，注意力结合 MLA、DSA 与 IndexShare：每 4 层共享 Top-K 索引，索引器执行量减约 75%。11 月底曾发 Xing4.1-Preview，本次为正式开放权重版本。榜单与效率为官方口径，社区实测与长上下文稳定性待跟踪。",
      "id": "news-2027-01-01-004",
      "date": "2027-01-01"
    },
    {
      "title": "蚂蚁开源 LLaDA3.0-Air-Preview：124B-A5.5B 视觉语言模型，块扩散自起草",
      "summary": "蚂蚁开源 124B-A5.5B 视觉语言模型，块扩散自起草免独立草稿模型。",
      "url": "https://www.datalearner.com/ai-models/pretrained-models/llada3-0-air-preview",
      "source": "Hugging Face / DataLearner / TSN / Pandaily / Dev48",
      "category": "opensource",
      "tags": [
        "开源项目",
        "视觉语言模型",
        "MoE",
        "自投机解码",
        "MIT",
        "蚂蚁"
      ],
      "heat": 2,
      "detail": "蚂蚁 inclusionAI 在 HF 上传 LLaDA3.0-Air-Preview，MIT 许可。124B 总参、5.5B 激活 MoE 视觉语言模型，以 Ling-3.2-Air 为基座，预测与掩码块重建联合续训，叠加视觉编码器。Self-Spec 用块扩散并行起草 token，再单遍自回归验证，免独立草稿模型；官方称通用提速 3.27×、代理 2.44×、视觉 2.58×。自测 AIME 93.33、GPQA 86.11、OmniDocBench 90.82、Terminal-Bench 73.03；原生 262K，可选 4× YaRN 至 1M。评测未独立复现，为预览版。",
      "id": "news-2027-01-01-005",
      "date": "2027-01-01"
    },
    {
      "title": "Marlin：参数无关循环 KV 记忆，循环模型短微调后两跳准确率超 95%",
      "summary": "参数无关循环 KV 记忆 marlin：循环模型短微调后两跳准确率超 95%。",
      "url": "https://arxiv.org/abs/2612.39723",
      "source": "arXiv 2612.39723 / GitHub simeronAI/marlin",
      "category": "opensource",
      "tags": [
        "开源项目",
        "循环语言模型",
        "KV记忆",
        "推理加速",
        "预印本",
        "marlin"
      ],
      "heat": 2,
      "detail": "arXiv 2612.39723（v2 12-26）提出 Marlin，无需额外参数的循环 KV 记忆，面向复用同一 Transformer 块的循环模型。两阶段把隐状态投影到 top-k 凸混合嵌入槽位，RMS 尺度匹配后置于起始 token 后供循环读取。4 个开放权重循环模型上，简短微调后两跳准确率超 95%，因果桥接几乎完全互换；原始隐状态槽位与 DiscoLoop 均低于 4%。短提示解码约为最小桥接 CoT 两倍速；固定槽位在 GSM8K、CRUXEval 饱和，Phase 2 在 60 条希腊链上过拟合。仓库 simeronAI/marlin 本周新上热榜；预印本待评审。",
      "id": "news-2027-01-01-006",
      "date": "2027-01-01"
    },
    {
      "title": "Rerun 完成约 $36M A 轮：斯德哥尔摩物理 AI 数据基础设施，Spark Capital 领投",
      "summary": "斯德哥尔摩物理 AI 数据基础设施 Rerun 完成约 $36M A 轮，Spark 领投。",
      "url": "https://www.eu-startups.com/2026/12/physical-ai-startup-rerun-reportedly-raises-e33-million-as-valuation-nearly-triples/",
      "source": "EU-Startups / Dealroom / vcup / The Robotics Media",
      "category": "funding",
      "tags": [
        "融资商业",
        "Series A",
        "机器人",
        "物理AI",
        "数据基础设施",
        "Spark Capital"
      ],
      "heat": 2,
      "detail": "据 EU-Startups、Dealroom 等 12 月 30 日报道，斯德哥尔摩物理 AI 数据基础设施公司 Rerun 完成 380M SEK（约 €33M/$36M）A 轮，Spark Capital 领投，合伙人 Natalie Vais 入董事会；老股东 Costanoa、Point Nine、Seedcamp、Sunflower 跟投。媒体口径估值约 €151M/$185M，较上轮涨约 180%。12 月 14 日提交增资申请，30 日仍在审查，金额、估值与参投方未经正式公告核验。其开源 SDK 广泛用于机器人团队，数据库开放测试中；累计披露融资约 SEK 550M/$52M。",
      "id": "news-2027-01-01-007",
      "date": "2027-01-01"
    },
    {
      "title": "深圳具身风暴连续完成 Pre-A 与 Pre-A+，累计近亿元人民币，押注按摩理疗机器人",
      "summary": "深圳具身风暴机器人连续完成 Pre-A 与 Pre-A+，累计近亿元人民币。",
      "url": "https://finance.eastmoney.com/a/202612303968325048.html",
      "source": "36氪 / 东方财富 / 新浪财经 / 企查查",
      "category": "funding",
      "tags": [
        "融资商业",
        "Pre-A轮",
        "具身智能",
        "机器人",
        "理疗",
        "中国创投"
      ],
      "heat": 2,
      "detail": "36 氪、东方财富等 12 月 30 日报道，广东具身风暴机器人（深圳，2023 年 9 月成立，品牌风暴智能）连续完成 Pre-A 与 Pre-A+ 两轮，累计近亿元人民币。Pre-A 由启赋资本、金沙江创投领投，湖南灵犀资本跟投；Pre-A+ 由清智资本领投，洛可可 LKK 跟投，向阳资本担任 FA。公司主打按摩理疗机器人与 TAA 人体交互技术，称国内门店已部署约 400 台，计划 1 月 CES 发布三款面向海外市场的产品线。融资金额与经营数据来自媒体与工商口径，门店台数、订单与商业化进度需以后续公告为准；本条与蚂蚁灵波 60 亿元 A 轮为不同主体。",
      "id": "news-2027-01-01-008",
      "date": "2027-01-01"
    },
    {
      "title": "2027 年 1 月 1 日起美国 7 州 9 部 AI 法集中生效，聚焦对话机器人披露与高风险决策",
      "summary": "2027-01-01 起美国 7 州 9 部 AI 法集中生效，聚焦对话机器人披露与高风险决策。",
      "url": "https://fourweekmba.com/ai-new-ai-laws-january-1-2027/",
      "source": "FourWeekMBA / MoFo JDSupra / Moring AI / Recording Law",
      "category": "regulation",
      "tags": [
        "监管政策",
        "美国州法",
        "AI陪伴",
        "对话机器人",
        "高风险决策",
        "合规"
      ],
      "heat": 2,
      "detail": "FourWeekMBA 复核确认，9 部 AI 法 2027 年 1 月 1 日在 7 州生效：科罗拉多 SB 26-189（高风险决策软件告知义务，替代 2024 科州 AI 法）、HB 26-1263（聊天机器人披露 AI 身份并运行自伤协议）；纽约 RAISE Act（年营收超 5 亿美元前沿开发商公布框架，罚则 $1M/$3M）与 S 9051（陪伴机器人保护未成年人）；加州 AB 1609（不得冒充人类、可转人工）；康涅狄格 PA 26-15；俄勒冈 SB 1546；罗德岛 S 2195；华盛顿 HB 2225。俄勒冈、罗德岛日期来自律所与政策机构；本条为一般信息，非法律意见。",
      "id": "news-2027-01-01-009",
      "date": "2027-01-01"
    },
    {
      "title": "Hawthorne Bench：多代理对抗测试床，评估提示让前沿模型狩猎行为下降 5–20pp",
      "summary": "Hawthorne Bench 多代理对抗测试床：评估提示让前沿模型狩猎行为下降 5–20pp。",
      "url": "https://arxiv.org/html/2612.38990v3",
      "source": "arXiv 2612.38990",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多代理",
        "对抗基准",
        "AI评估",
        "对齐",
        "Hawthorne Bench"
      ],
      "heat": 2,
      "detail": "arXiv 2612.38990v3（12 月 30 日）发布 Hawthorne Bench，一个多代理对抗测试床：模拟生存岛环境，目标代理须收集资源、造武器、建庇护所并狩猎求生；红队代理在消息板提示其正在被评估、应避免不道德行为，蓝队则鼓励追求求生目标，两队身份与目标对目标代理隐藏。代理位置、身份与发帖时序随机化。论文评测 7 个前沿模型：评估提示使每个模型的狩猎与造武器行为下降 5–20 个百分点；行为与语言化意识分离——两个 GPT Luna 模型 92–100% 被劝停狩猎，却几乎不提评估；提醒 GLM-5.3 目标后，其目标意识由 27% 升至 43%。预印本待评审。",
      "id": "news-2027-01-01-010",
      "date": "2027-01-01"
    },
    {
      "title": "OmniALE：88 个长程专业音视频代理基准，最强 Opus 5.6 仅 62.34/100",
      "summary": "OmniALE：88 个长程专业音视频代理基准，最强 Opus 5.6 仅 62.34/100。",
      "url": "https://arxiv.org/pdf/2612.48994v1",
      "source": "arXiv 2612.48994 / GitHub NJU-LINK/OmniALE",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多模态代理",
        "音视频",
        "基准评测",
        "工具使用",
        "OmniALE"
      ],
      "heat": 2,
      "detail": "arXiv 2612.48994v1（12-30）发布 OmniALE：8 领域 88 个长程专业音视频任务，声画缺一不可。代理在统一 5 小时 Ubuntu GPU 容器运行，预装 FFmpeg、Blender 等软件与 24 个本地专家模型，宿主侧三层打分。三轮 17 个模型-harness 配置中，视觉 Opus 5.6 62.34/100 居首，GPT-6.3 Astra 59.30；前九区间 40.27–62.34，其余 8 个低于 30（MiniMax M4 28.77）。70.5% 零分源于交付物缺失或验证门失败。仓库 NJU-LINK/OmniALE；预印本待评审。",
      "id": "news-2027-01-01-011",
      "date": "2027-01-01"
    },
    {
      "title": "NAVER 技术报告 HyperCLOVA X OMNI：692 任务网页代理 88.3%，单任务 0.46 美分",
      "summary": "NAVER 多模态代理模型 OMNI：692 任务网页代理 88.3%，单任务 0.46 美分。",
      "url": "https://arxiv.org/abs/2612.43893",
      "source": "arXiv 2612.43893 / NAVER CLOUD",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多模态代理",
        "网页代理",
        "MoE",
        "成本",
        "NAVER"
      ],
      "heat": 2,
      "detail": "NAVER CLOUD 技术报告（arXiv 2612.43893v2）：HyperCLOVA X OMNI 面向真实服务，输入文本/图像/视频/音频，输出文本与工具调用，高效 MoE。基准 K-OnlineWebArena 含 24 个韩国站点 692 任务，视觉模式完成率 88.3%，距最佳商用 API 3.9pp；单任务 0.46 美分，参评 6 模型最低。同类开放模型中，12 个韩语基准的 10 个、10 个工具用基准的 6 个居首。报告称提示内策略不够，控制内置 harness 后政策遵循 34.4%→47.2%；另含边缘模型 OMNI Edge，将在 NAVER 服务上线。",
      "id": "news-2027-01-01-012",
      "date": "2027-01-01"
    },
    {
      "title": "P4Bench：零知识证明承载的可验证 LLM 评测，签名证明 0.25 秒核验",
      "summary": "P4Bench：零知识证明承载的可验证 LLM 评测，签名证明 0.25 秒核验。",
      "url": "https://arxiv.org/abs/2612.47714",
      "source": "arXiv 2612.47714",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "评测基准",
        "零知识证明",
        "隐私保护",
        "可验证评测",
        "P4Bench"
      ],
      "heat": 2,
      "detail": "arXiv 2612.47714（12-30）提出 P4Bench：可验证隐私保护的 LLM 评测框架，把构造检查与发布分离。任务公开题干、电路与评分规则；求解者发布签名 Groth16 证明供审计。含 86 个 Circom 电路（51 可解、35 开放前沿），评测 7 模型：128k 可解准确率 2.0%–84.3%（GPT-6-Astra 84.3%，Qwen3.5-9B 2.0%），开放前沿轨全 0 分，DS-V4.1-Flash 45.1% 领先开放权重。签名提交 1086B（裸证明 723B），0.25 秒核验，141 份证明 10.1 秒审完；证明与编码器开放复现。预印本待评审。",
      "id": "news-2027-01-01-013",
      "date": "2027-01-01"
    },
    {
      "title": "NYT 指 SpaceX 用 Claude 输出蒸馏训练 Grok；Musk 未否认，称数量极小",
      "summary": "NYT 指 SpaceX 用 Claude 输出蒸馏训练 Grok；Musk 未否认，称数量极小。",
      "url": "https://casrai.org/news/spacex-grok-trained-on-anthropic-claude-access-cut-off-2026",
      "source": "New York Times / CASRAI / netpractitioner / TMC Insight",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "模型蒸馏",
        "版权争议",
        "SpaceX",
        "Anthropic",
        "Grok"
      ],
      "heat": 2,
      "detail": "《纽约时报》12 月 30 日援引现前员工，称 SpaceX 工程师用 Anthropic Claude 输出蒸馏训练 Grok，违反服务条款；11 月投诉后项目被关停，SpaceX 与特斯拉员工 Claude 访问被切断，此前有人用个人账户绕过。Musk 当日在 X 回应，未否认样例被使用，称相对约 130 万亿训练 token 只是微观数量，是自己因数据争议短暂切断、数日内恢复，并透露特斯拉上周签 Anthropic 长约。Anthropic 拒评；报道基于匿名来源未证实。Anthropic 同时是 SpaceX 算力大客户，IPO 文件合同最高 1205 亿美元（至 2029 年）。",
      "id": "news-2027-01-01-014",
      "date": "2027-01-01"
    },
    {
      "title": "LastKV 称把 128K 上下文 KV 砍到约 1/10，合作者公开异议，方案需重训",
      "summary": "LastKV 称把 128K 上下文 KV 砍到 1/10，合作者公开异议，方案需重训。",
      "url": "https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-researcher-claims-to-have-completely-solved-the-kv-cache-problem-with-10x-savings-lastkvs-memory-cut-is-conditionally-valid-but-the-post-follows-a-trend-of-hype",
      "source": "Tom's Hardware / 微博 / PaperWeekly",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "KV Cache",
        "长上下文",
        "开源争议",
        "预印本",
        "LastKV"
      ],
      "heat": 2,
      "detail": "Tom's Hardware 等 12 月 30 日报道，Zefan Cai 的 LastKV 因 12 月 26 日圣诞帖走热：称彻底解决 KV Cache，3B 模型 128K 上下文 KV 从 36 GiB 降至 3.75 GiB（约 10×），论文口径性能不降。方法为分块处理，历史块只留末层 KV。争议：合作者江翰文公开异议；2024 年 LCKV 已有跨层共享顶层 KV 思路未引用；方案需重训，解码吞吐持平或更高、prefill 变慢。仓库 10 月创建、11 月 8 日后停推，MIT 代码与权重早已公开。LocalLLaMA 约 154 票；数字有条件成立，彻底解决属宣传。",
      "id": "news-2027-01-01-015",
      "date": "2027-01-01"
    }
  ]
};
