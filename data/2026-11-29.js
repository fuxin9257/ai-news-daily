window.NEWS_DATA = window.NEWS_DATA || {};
window.NEWS_DATA['2026-11-29'] = {
  "date": "2026-11-29",
  "generated_at": "2026-11-29T07:23:37+08:00",
  "time_window": "past_24h",
  "total_count": 21,
  "categories": {
    "opensource": 5,
    "research_paper": 3,
    "product_release": 5,
    "funding": 3,
    "regulation": 4,
    "community_hot": 1
  },
  "items": [
    {
      "title": "微信视觉团队开源 WeMM-Ecom 电商多模态家族：0.8B 至 35B-A3B 五档，电商榜 74.4 分领先数百 B 旗舰",
      "summary": "五档多模态家族开源，电商榜 74.4 分领先旗舰，日均调用十亿级",
      "url": "https://arxiv.org/abs/2611.30662",
      "source": "微信视觉团队 / arXiv 2611.30662 / IT之家 / 新浪财经 / OSCHINA",
      "category": "opensource",
      "tags": [
        "开源项目",
        "多模态",
        "电商",
        "微信",
        "MoE"
      ],
      "heat": 3,
      "detail": "11 月 27 日，腾讯微信视觉团队开源 WeMM-Ecom 多模态家族，含 0.8B、2B、4B、9B 稠密模型与 35B-A3B MoE（每 token 激活 3B），基于 Qwen3.5 初始化，支持直答与思考双模式，开放 BF16、FP8、GPTQ、GGUF 全套权重。团队在 8 大电商场景 28 项电商基准与 64 项通用基准上评测：35B-A3B 以 74.4 分领先 HY4、DeepSeek-V4.1-Flash 等更大旗舰，2B 居轻量级通用模型第一。模型已服务微信电商数百业务流程，日均调用十亿量级，训练约 4470 亿 token。",
      "id": "1",
      "date": "2026-11-29"
    },
    {
      "title": "Anthropic 两篇可解释性研究揭「假遗忘」：23 个遗忘模型 14 个仍保留答案概率，调回数十个神经元知识即复活",
      "summary": "23 个遗忘模型 14 个仍保留答案概率，调回数十个神经元知识即复活",
      "url": "https://aiproducthub.cn/newsflash/anthropic-neuron-basis-unlearning-hides-hazardous-knowledge/",
      "source": "Anthropic Alignment Science / AI产品库 / 智源社区 / 新智元",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "模型遗忘",
        "可解释性",
        "AI安全",
        "Anthropic"
      ],
      "heat": 3,
      "detail": "Anthropic 11 月 25 日发布两篇研究：第一篇发现单神经元极少同时承担多任务；第二篇复查遗忘训练，用 WMDP-cyber 1987 道题测 23 个公开遗忘 checkpoint。四选一考法下部分模型正确率接近 25% 盲猜；改用答案概率比较法，23 个中有 14 个对遗忘前本会的题仍把正确答案排第一。单模型约 46 万神经元，仅调回几十个，被压制答案就重回第一。RMU、NPO、TAR 等把通用神经元激活推高 3 至 50 倍；K-FADE、CUT 剔除整体偏移后，正确答案首位比例从 32%–47% 回升到 72%–84%。",
      "id": "2",
      "date": "2026-11-29"
    },
    {
      "title": "Liquid AI 发布 d1.3-ultra 决策模型：AA 决策榜 76.4 并列第一，单任务成本较 Bison 31B 低约 60%",
      "summary": "AA 决策榜 76.4 并列第一，单任务成本较 Bison 31B 低约 60%",
      "url": "https://news.sulat.com/2026/11/28/liquid-ai-decision-model-ultra/",
      "source": "Liquid AI / Artificial Analysis / Sulat / DEV Community",
      "category": "product_release",
      "tags": [
        "产品发布",
        "决策模型",
        "Liquid AI",
        "基准评测",
        "API定价"
      ],
      "heat": 2,
      "detail": "Liquid AI 11 月 27 日发布 d1.3-ultra 决策模型，在 AA Decision Index v2.1 的 27 个决策模型中得分 76.4，与 Bison 31B 并列第一；未四舍五入为 76.43 对 75.88，领先约 0.55 分，较自家 d1.2-ultra 高 1.6 分。决策模型不生成文本，单次返回一组选项的校准概率，用于代理流水线的路由、分类与抽取。每百万索引任务约 133 美元，Bison 31B 约 345 美元，便宜约 60%；单任务 191 毫秒对对手 154 毫秒。",
      "id": "3",
      "date": "2026-11-29"
    },
    {
      "title": "腾讯混元发布 Hy3D 3.6 三维生成模型：面数升至 200 万、贴图 8K，水密网格加 PBR 材质，已上腾讯云 API",
      "summary": "文/图转生产级 3D，面数 200 万、贴图 8K，水密网格加 PBR 已上云",
      "url": "https://cloud.tencent.com/act/pro/hy3d-3.6",
      "source": "腾讯云 / 腾讯混元",
      "category": "product_release",
      "tags": [
        "产品发布",
        "3D生成",
        "腾讯混元",
        "PBR材质",
        "AIGC"
      ],
      "heat": 2,
      "detail": "腾讯混元 11 月 27 日发布 3D 生成大模型 Hy3D 3.6，支持文本或参考图输入生成生产级 3D 资产。面数上限升至 200 万，纹理贴图可选 2K、4K、8K，输出水密网格，附带金属度、粗糙度与法线贴图组成的 PBR 材质；AutoUV 展开可编辑，支持参考图纹理迁移，并做去光处理减少原图光照影响，无缝贴图改善接缝连贯。训练直接学习几何、纹理与材质分布，经 VAE 压缩为稀疏潜在表示后由 DiT 生成几何与纹理，后训练结合 SFT 与 DPO 提效。模型已上线腾讯云 API，页面显示限时 8 折。生成资产在拓扑修复、面数控制与引擎导入适配上仍需人工校验。",
      "id": "4",
      "date": "2026-11-29"
    },
    {
      "title": "火山引擎：豆包大模型已服务八成国内头部电视厂商，创维、长虹、海信、TCL 推出量产电视，双十一渠道销售额破亿",
      "summary": "服务八成头部电视厂商，双十一抖音电商渠道销售额破亿",
      "url": "https://m.ithome.com/html/1033718.htm",
      "source": "字节火山引擎 / IT之家 / 新浪财经 / 科创板日报",
      "category": "product_release",
      "tags": [
        "产品发布",
        "豆包大模型",
        "智能电视",
        "端侧AI",
        "火山引擎"
      ],
      "heat": 2,
      "detail": "11 月 27 日，字节火山引擎宣布豆包大模型已服务八成国内头部电视厂商，创维（含酷开）、长虹、海信、TCL（含雷鸟）等品牌均推出搭载豆包大模型的量产电视；双十一期间，这些品牌的豆包版电视在抖音电商渠道整体销售额突破 1 亿元。合作分三方：火山引擎输出模型与标准化接入方案，厂商完成硬件调校与系统适配，抖音电商承接渠道分发与成交转化。交互分实时语音智能体与云端智能体：前者用语音与多模态模型理解需求、衔接上下文；后者处理长程任务，可连接内容生成、豆包问答等能力。相比传统语音识别加小模型路由，大模型意图理解更自然，但唤醒率、误唤醒与离线能力取决于厂商系统实现。",
      "id": "5",
      "date": "2026-11-29"
    },
    {
      "title": "Sakana AI CEO 谈自研基础模型 Sawara：本月启动训练，2027 初出小规模版，面向日本工业制造与本地敏感部署",
      "summary": "本月启动 Sawara 训练，2027 初出小规模版，面向工业与本地部署",
      "url": "https://techdaily.media/2026/11/28/sakana-ai-ceo-says-homegrown-models-serve-broader-industrial-goals-beyond-national-security/",
      "source": "TechCrunch / Tech Daily / DiarioBitcoin / さいとうテックプラス",
      "category": "product_release",
      "tags": [
        "产品发布",
        "基础模型",
        "Sakana AI",
        "日本",
        "本地化部署"
      ],
      "heat": 2,
      "detail": "据 TechCrunch 11 月 28 日报道，Sakana AI CEO David Ha 披露本月启动自研基础模型 Sawara 训练，目标 2027 年初发布小规模版，随后再推更大版本。Sawara 长期支撑日本工业与制造业，短期瞄准网络安全等敏感场景本地部署；Ha 强调需求不止于国家安全，也包括受监管行业与本地化，但承认自研无法完全消除对海外模型与算力的依赖。公司此前已推出编排系统 Fugu、日语推理模型 Namazu Small。Ha 另表示无近期 IPO 计划。",
      "id": "6",
      "date": "2026-11-29"
    },
    {
      "title": "智元精灵 G2 在龙旗科技产线承担喇叭 BOX 安装并实现并线生产：从质检上下料延伸到精密装配",
      "summary": "从质检上下料延伸到喇叭 BOX 精密装配并线生产，同机跨工序复用",
      "url": "http://m.toutiao.com/group/7712847803991425572/",
      "source": "智元 / 证券时报 e公司 / IT之家 / 21财经",
      "category": "product_release",
      "tags": [
        "产品发布",
        "具身智能",
        "人形机器人",
        "产线落地",
        "智元"
      ],
      "heat": 2,
      "detail": "11 月 27 日，智元宣布精灵 G2 在龙旗科技产线部署再获突破：此前已在质检上下料工序并线稳定运行，此次拓展到精密装配环节，正式承担喇叭 BOX 安装任务并实现并线生产。官方称机器人从搬运型作业向精密操作型作业延伸，同一台无需定制改造即可胜任不同工序，跨工序复制能力在真实量产环境中再次得到验证。此前 6 月 23 日至 28 日，精灵 G2 曾在龙旗南昌工厂产线进行平板质检工段全工序直播，机器人、测试装备与传输轨道组成最小作业单元协作。本轮披露未给出装配节拍、良率、故障率与用人成本对比，长期稳定性与可复制订单规模仍需更多产线数据支撑。",
      "id": "7",
      "date": "2026-11-29"
    },
    {
      "title": "蚂蚁百灵开源 Ming-Image-0.2-Design：6B DiT 视觉设计模型，AA-Image-T2I v2.1 开放权重榜第一",
      "summary": "6B DiT 设计图模型 MIT 开源，AA-Image 榜开放权重第一",
      "url": "https://pandaily.com/inclusionai-ming-image-0-2-design-open-source",
      "source": "蚂蚁 inclusionAI / Pandaily / Ultrathink / DEV Community",
      "category": "opensource",
      "tags": [
        "开源项目",
        "文生图",
        "设计模型",
        "蚂蚁百灵",
        "MIT协议"
      ],
      "heat": 2,
      "detail": "蚂蚁 inclusionAI 团队开源 Ming-Image-0.2-Design，60 亿参数 DiT 文生图模型，MIT 许可，权重在 HF 的 inclusionAI/Ming-Image-0.2-Design，代码在 inclusionAI/Ming-Image 仓库。模型定位视觉设计，输出电商主图、UI 草稿、海报、建筑与空间渲染；相比 9 月 0.1 版改进复杂构图、光照与文字渲染。模型卡显示其在 AA-Image-T2I v2.1 开放权重榜第一，依据为 11 月 23 日初步结果、25 日快照；1095 分来自 Artificial Analysis。",
      "id": "8",
      "date": "2026-11-29"
    },
    {
      "title": "蚂蚁灵波开源 LingBot-Navi 导航模型并发布 Map 2.0：跨任务复用 3D 空间记忆，机器人端侧可跑",
      "summary": "Map 2.0 流式建图可纠偏，Navi 带跨任务 3D 空间记忆自然语言导航",
      "url": "https://www.ithome.com/1/033/445.htm",
      "source": "蚂蚁灵波 / IT之家 / 凤凰网科技 / 观察者网 / TPS",
      "category": "opensource",
      "tags": [
        "开源项目",
        "具身智能",
        "导航模型",
        "空间记忆",
        "蚂蚁灵波"
      ],
      "heat": 2,
      "detail": "11 月 27 日，蚂蚁灵波发布流式三维重建模型 LingBot-Map 2.0，并开源导航模型 LingBot-Navi。Map 2.0 从单目 RGB 连续画面实时重建三维空间，内部可随时修正漂移误差；Navi 依托 Map 2.0 构建跨任务复用的三维空间记忆，按自然语言查找目标、规划路线并导航到停靠点，现场变化可局部更新。两款模型分别针对长距离建图漂移、跨任务记不住路，无需预先地图。今年 4 月开源的 Map 1.0 GitHub Star 超 1.9 万；新模型可在 Jetson Thor 端侧运行，SLAM 学者 Andrew Davison 公开点赞。",
      "id": "9",
      "date": "2026-11-29"
    },
    {
      "title": "腾讯混元开放 Hy-MT3-30B-A3B 翻译模型 GGUF：覆盖 102 种语言，3B 激活，llama.cpp 本地可跑",
      "summary": "102 语言翻译 MoE，30B 总参 3B 激活，GGUF 供 llama.cpp 本地跑",
      "url": "https://tproger.ru/news/tencent-otkryla-modeli-perevodchiki-hy-mt3-na-102-yazyka-s-russkim/",
      "source": "腾讯混元 / Tproger / Nnets / FAV0",
      "category": "opensource",
      "tags": [
        "开源项目",
        "机器翻译",
        "GGUF",
        "llama.cpp",
        "腾讯混元"
      ],
      "heat": 2,
      "detail": "11 月 27 日，腾讯混元为 Hy-MT3-30B-A3B 翻译模型放出 GGUF 量化版，含 IQ2、Q4_K_M、Q8_0 三档，可经 llama.cpp 本地运行。MoE 架构，30B 总参、每 token 激活约 3B，覆盖 102 种语言，可接收术语、风格与格式指令，适合界面文案与游戏本地化。底层 Hy-MT3 家族 11 月 24 日发布，含 1.8B、7B、30B 三款，Apache 2.0 许可，30B-A3B 为最大型号。腾讯称测试中超所有受测非思考模型、接近顶级闭源思考模型，该表述为厂商口径，独立语言对表现待第三方复核。",
      "id": "10",
      "date": "2026-11-29"
    },
    {
      "title": "蚂蚁集团开源医疗模型 LingSante-3.1-flash：560B 总参 / 25B 激活 MoE，1M 上下文，MIT 许可",
      "summary": "医疗 MoE 560B 总参 25B 激活，1M 上下文，MIT 许可双平台上架",
      "url": "https://www.marktechpost.com/2026/11/28/ant-group-lingsante-3-1-flash-open-source-medical-ai/",
      "source": "蚂蚁 Afu 团队 / MarkTechPost / VintuxAI / Tech AI Magazine",
      "category": "opensource",
      "tags": [
        "开源项目",
        "医疗AI",
        "MoE",
        "长上下文",
        "蚂蚁集团"
      ],
      "heat": 2,
      "detail": "11 月 28 日，蚂蚁 Afu 团队发布并开源医疗模型 LingSante-3.1-flash：5600 亿总参、每 token 激活约 250 亿的 MoE，支持 100 万 token 上下文，MIT 许可，权重已上架 HF 与 ModelScope。稀疏设计下每 token 路由约 4.5% 网络，推理成本低于同规模稠密模型，参数池吸收临床指南、出院小结、试验文献与化验结果等广度文本；1M 窗口可单次放入完整病历或一摞文献而不必分块。",
      "id": "11",
      "date": "2026-11-29"
    },
    {
      "title": "苏黎世 AI 行政自动化初创 nextesy 完成 948 万欧元种子轮，Swisscom Ventures 领投，面向国际扩张",
      "summary": "瑞士 nextesy 种子轮 948 万欧元，Swisscom Ventures 领投做行政代理",
      "url": "https://startuprise.co.uk/swiss-ai-startup-nextesy-raises-e9-48-million-in-seed-funding-to-expand-internationally/",
      "source": "Startup Rise / Peepals Global / EU Information Service",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI代理",
        "行政自动化",
        "瑞士",
        "种子轮"
      ],
      "heat": 2,
      "detail": "11 月 28 日消息，苏黎世 AI 初创 nextesy 完成 948 万欧元（约 1040 万美元）种子轮，Swisscom Ventures 领投。公司用 AI 代理把企业行政与后台事务尽量自动化，目标让管理流程接近自动驾驶，资金用于产品完善与国际化扩张。传统运营商风投入局也显示渠道与合规客户资源对早期 AI 公司的价值。目前披露仅有轮次、金额与领投方，客户名单、留存率、人均工单量与毛利率未公开；行政场景涉及合同、薪酬与发票数据，权限边界、审计留痕与数据驻留是落地前提。本轮为媒体口径，待官方通稿与交割细节佐证。",
      "id": "12",
      "date": "2026-11-29"
    },
    {
      "title": "英乌国防 AI 初创 Pai Defence 获 500 万美元种子前轮：被动传感器网跟踪前线无人机，AI 从十万架次飞行学习",
      "summary": "500 万美元种子前轮，被动传感器网追踪前线无人机，已记 10 万架次",
      "url": "https://thedefensepost.com/2026/11/28/pai-defence-ai-drones/",
      "source": "The Defense Post / Kyiv Independent / Unmanned Airspace / Military AI",
      "category": "funding",
      "tags": [
        "融资商业",
        "国防AI",
        "无人机侦测",
        "被动传感",
        "乌克兰"
      ],
      "heat": 2,
      "detail": "英乌初创 Pai Defence 完成 500 万美元种子前轮，北欧风投 Gardar 领投，UA1、D3、Green Flag、Defence Builder、1991 Ventures、Motanka、WildField、TA Ventures、Angel One 跟投。公司搭建被动传感器网络，在乌克兰前线跟踪无人机，每段飞行记录发射地、航线与周边环境，AI 从真实战斗飞行学习机型识别与行为模式，目标预测敌方战术而非仅临近报警。CEO Tonia Zakorchemna 称系统已跟踪超 10 万架次，经实战测试准备量产；资金用于扩展传感器覆盖与改进算法。",
      "id": "13",
      "date": "2026-11-29"
    },
    {
      "title": "港股义合控股合营 TrioAI 停止全部商业运营：租用 GPU 服务器被收回，累计亏损 5371 万港元，账面值归零",
      "summary": "香港 AI 算力商 TrioAI 停运，GPU 被收回，累计亏 5371 万港元账面归零",
      "url": "http://m.toutiao.com/group/7713208345968050751/",
      "source": "义合控股中期业绩公告 / 新浪财经 / 今日头条",
      "category": "funding",
      "tags": [
        "融资商业",
        "AI算力",
        "停运清算",
        "GPU租赁",
        "港股"
      ],
      "heat": 2,
      "detail": "11 月 27 日，港股义合控股（01662.HK）中期业绩公告披露，合营企业、香港 AI 算力服务商 TrioAI 已停止全部商业运营，租用的高性能 GPU 服务器被出租方收回。入股以来 TrioAI 累计营收仅 63.3 万港元，累计亏损及开支 5371.1 万港元，股权账面价值降至零。公司正磋商债务重组，寻求战投或出售业务股权；若无法在期限内达成方案，将依法清算。此前 6 月 29 日公告曾披露 TrioAI 尝试贷款、引投资者与降租金维持运营，但股东拒绝追加贷款，出租方不接受降本方案。案例反映中小 AI 云厂商在租金与空置压力下的困境，债务承接与资产处置结果待公告。",
      "id": "14",
      "date": "2026-11-29"
    },
    {
      "title": "OpenAI 在圣何塞联邦法院反诉苹果：指其破坏供应商合作、限制挖角并窃取商业秘密，硬件竞争升级",
      "summary": "OpenAI 反诉苹果：指其破坏供应商合作、阻遏挖角并窃取商业秘密",
      "url": "https://m.weibo.cn/detail/5370486118418252",
      "source": "OpenAI 诉状 / 微博一手Video / 时差视频",
      "category": "regulation",
      "tags": [
        "监管政策",
        "知识产权",
        "OpenAI",
        "苹果",
        "诉讼"
      ],
      "heat": 2,
      "detail": "11 月 27 日，OpenAI 在加州圣何塞联邦法院对苹果提起反诉。诉状指控苹果破坏供应商合作关系，用不公平雇佣协议阻止人才跳槽、限制获取工程师，并窃取 OpenAI 商业秘密，使 7 月苹果先诉前员工 Tang Tan、Chang Liu 的案件演变为双向知识产权战。OpenAI 正准备自有硬件，苹果前设计师 Jony Ive 帮助其开发产品，首款预计为甜甜圈形智能音箱，两家将在硬件市场直接竞争。双方曾合作把 ChatGPT 整合进 iPhone、iPad 与 macOS，近期关系降温。诉状主张尚待法院认定，供应商施压与窃密的具体证据、损害金额未在媒体转述中完整披露。",
      "id": "15",
      "date": "2026-11-29"
    },
    {
      "title": "德国勃兰登堡消费者组织诉 OpenAI 爱尔兰实体：取消按钮措辞含混，单方改价条款被指违规",
      "summary": "消费者组织诉 OpenAI 爱尔兰：取消按钮措辞含混，单方改价条款违规",
      "url": "https://aitoolsrecap.com/Blog/openai-sued-germany-chatgpt-cancellation",
      "source": "Verbraucherzentrale Brandenburg / AIToolsRecap",
      "category": "regulation",
      "tags": [
        "监管政策",
        "消费者保护",
        "订阅合规",
        "OpenAI",
        "德国"
      ],
      "heat": 2,
      "detail": "德国消费者组织 Verbraucherzentrale Brandenburg 在勃兰登堡高等地区法院起诉 OpenAI Ireland Ltd，案号 7 UKl 7/26，11 月 23 日提交、25 日公布。这是禁令之诉，不索退款赔偿：其一，取消按钮标 Abbrechen，德语意为中断而非终止合同的 kündigen，消费者需猜测含义，点击后还立即展示广告，德国法要求取消措辞明确并通向确认页；其二，德语合同含 OpenAI 可按需调价条款，被认为允许单方变更价格、未界定触发条件。",
      "id": "16",
      "date": "2026-11-29"
    },
    {
      "title": "英伟达通知戴尔、超微暂停向新马泰印尼发运 AI 服务器，配合美商务部 11-16 临时最终规则",
      "summary": "暂停向新马泰印尼交付 AI 服务器，配合美出口管制，云商 90 天取证",
      "url": "https://www.eet-china.com/mp/a542182.html",
      "source": "金融时报 / 财联社 / 电子工程专辑 / 新浪财经",
      "category": "regulation",
      "tags": [
        "监管政策",
        "出口管制",
        "英伟达",
        "AI服务器",
        "供应链"
      ],
      "heat": 2,
      "detail": "据金融时报援引三名知情人士 11 月 26 日报道，英伟达已通知制造伙伴停止向马来西亚、新加坡、泰国、印尼发运搭载英伟达芯片的 AI 服务器；戴尔、超微等组装厂已告知四国买家订单暂不发货，何时恢复不明。诱因是美商务部 BIS 11 月 16 日临时最终规则，19 日登《联邦公报》生效：向上述四国及巴西出口特定先进 AI 芯片需许可证，数据中心算力租赁同时纳入管控，云服务商须 90 天内取证并证明最终用户不含受限实体。至少两家伙伴已暂停接单，有高管担心积压板卡。2025 年新加坡子公司营收 1040 亿美元、同比增 72%；暂停是否临时、许可节奏仍在研究。",
      "id": "17",
      "date": "2026-11-29"
    },
    {
      "title": "IT 管理员指微软 Copilot 可不经确认直接编辑企业 OneDrive/SharePoint 文件，关闭智能体与自动批准后仍存在",
      "summary": "Copilot 可不经确认直接改企业 OneDrive/SharePoint 文件，存合规风险",
      "url": "https://finance.sina.com.cn/tech/digi/2026-11-28/doc-inkafyfi0645122.shtml",
      "source": "Neowin / IT之家 / 新浪科技",
      "category": "regulation",
      "tags": [
        "监管政策",
        "企业AI",
        "权限治理",
        "Microsoft 365",
        "合规风险"
      ],
      "heat": 2,
      "detail": "据 Neowin 11 月 27 日报道，一名 IT 管理员指出部分新功能可能给 Microsoft 365 企业带来合规风险：拥有 Business Premium 订阅及 Copilot 许可证的用户，只需文字指令即可直接编辑 OneDrive 与 SharePoint 文件；Copilot 还可自行识别目标文件，用户不必指定文件名或明确确认。测试显示，即使未启用按量计费，关闭 Cowork 与 Code 智能体、禁用操作自动批准后情况仍存在；管理员还发现修改不够准确，用户可能在不知情下改动文档。",
      "id": "18",
      "date": "2026-11-29"
    },
    {
      "title": "预印本 RCI：相同 27B 代理自发形成枢纽并提升准确率 18 个百分点，无教师标签下第二代反超对照",
      "summary": "相同 27B 代理形成枢纽提准 18pp，无标签两代递进 4–6 代领先",
      "url": "https://arxiv.org/abs/2611.32606",
      "source": "arXiv 2611.32606 / The Agent Times / DAIR.AI Academy",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "多智能体",
        "递归集体智能",
        "基准评测",
        "arXiv"
      ],
      "heat": 2,
      "detail": "11 月 24 日提交的预印本 arXiv:2611.32606《Recursive Collective Intelligence》由 Lixuan He 等 12 位作者完成，名单含李飞飞、Guibas、Wetzstein、Yejin Choi。论文定义递归集体智能：智能体在无教师或外部标签下，用自身输出让下一代同等成本下更聪明。作者用同预算阶梯衡量团队：超过单智能体、超过算力匹配多数投票、超过 pass@n。",
      "id": "19",
      "date": "2026-11-29"
    },
    {
      "title": "TabbyML 20 个 AI 代理组队 4 天跑约 350 次实验优化 Quickwit：热查询耗时降 31%，ClickBench 数据湖类超此前公开成绩",
      "summary": "20 代理 4 天约 350 次实验，热查询降 31%，ClickBench 超公开成绩",
      "url": "https://news.qq.com/rain/a/20261127A057JJ00",
      "source": "TabbyML / 量子位 / 腾讯新闻 / The Independent AI / C114Pro",
      "category": "research_paper",
      "tags": [
        "研究论文",
        "AI工程",
        "多智能体",
        "搜索引擎",
        "ClickBench"
      ],
      "heat": 2,
      "detail": "TabbyML 公布系统工程实践：把 20 个 AI 代理组成的工程团队投入开源搜索引擎 Quickwit，人类只设定优化目标与工程约束。团队按 Investigator、Lead、Verification 三角色分工，分别负责瓶颈识别提方案、方案审查、实现验证，形成假设、测量、评审的自主循环，失败经验也作为共享知识。四天内自主开展约 350 次实验，保留 6 项过审优化。",
      "id": "20",
      "date": "2026-11-29"
    },
    {
      "title": "OpenRouter 近 30 天用量：DeepSeek 以 226 万亿 token 领跑，超过随后四款模型总和；价格弹性近月走平",
      "summary": "DeepSeek 226 万亿 token 领跑近 30 天用量，超后四款总和",
      "url": "https://iot.m.ofweek.com/2026-11/ART-132214-12003-30713992.html",
      "source": "OpenRouter / OFweek物联网 / 钛媒体 / 平台公开数据",
      "category": "community_hot",
      "tags": [
        "社区热点",
        "OpenRouter",
        "用量榜",
        "国产模型",
        "价格弹性"
      ],
      "heat": 2,
      "detail": "截至 11 月 22 日的 OpenRouter 近 30 天用量榜显示，DeepSeek 以 226 万亿 token 领跑，比随后四款模型加起来还多；国产 Flash 类模型在开发者调用中居前列，反映低价高吞吐路线对平台用量的拉动。另据平台与观察者引用数据，今年付费 token 增长约 44 倍，支出仅增约 7.6 倍，单 token 均价降约 83%；最近 4 周 token 增约 39% 而支出基本持平，降价主要集中在 Claude、GPT 等闭源模型，企业倾向把降价当成本节省而非新增用量，杰文斯悖论仍成立但弹性走弱。",
      "id": "21",
      "date": "2026-11-29"
    }
  ]
};
