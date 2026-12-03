export type WorkCategory = "数字产品" | "影像" | "研究报告" | "演示设计" | "专题推送";
export type PortfolioWork = {
  id: string;
  title: string;
  category: WorkCategory;
  context: string;
  description: string;
  image?: string;
  href?: string;
  internalHref?: string;
  video?: string;
  slides?: string[];
  format: string;
};

const media = "/media/archive/";

export const teachingArticles: PortfolioWork[] = [
  ["ethics", "五育并举 · 德育篇", "N3MscNHMTwBq1oN4ZFNQLQ"],
  ["science-1", "五育并举 · 智育篇（一）", "s5B30ZRnpP3nN5lIQ7ll-g"],
  ["science-2", "五育并举 · 智育篇（二）", "21xTuTyuR6Gd8TEDvSJvhQ"],
  ["sports", "五育并举 · 体育篇", "xwn6nfxTLjktRaU6hEyy2Q"],
  ["arts", "五育并举 · 美育篇", "g3spfWXjyDNSHWc9wsx61w"],
  ["labor", "五育并举 · 劳育篇", "Zlnc5C3K8gZbR4-NtZJgpA"],
  ["summary", "这个夏天，我们共同写下成长答案", "TAQmIseKs0ez_V2eJ9jrew"],
].map(([id, title, token]) => ({
  id,
  title,
  category: "专题推送",
  context: "2026 / 山东临沂费县",
  description:
    id === "summary"
      ? "“沂脉相书，南开育梦”社会实践总结报道。"
      : "南开大学商学院赴山东临沂支教实践系列报道，记录五育课堂与孩子们的成长。",
  image: `${media}article-${id}.jpg`,
  href: `https://mp.weixin.qq.com/s/${token}`,
  format: "公众号原文",
}));

export const jingxianArticles: PortfolioWork[] = [
  ["jx-01", "宣城山水间的乡村振兴新图谱", "01-overview.jpg", "vzrb9n-QuSsApk0hDjQu3Q"],
  ["jx-02", "山腰的咖啡香，稻田的宇宙光", "02-village-cafe.jpg", "O4N83MBSB6hY3UqA2oWmGA"],
  ["jx-03", "厚岸留赤志，星火映云岭", "03-red-memory.jpg", "F-Hp-Se7SJUW8fb1MQcmTQ"],
  ["jx-04", "墨染涇上白雪，文秀筆舞龍蛇", "04-paper-culture.jpg", "STmpdnIXDCV7fi3fCdrICQ"],
  ["jx-05", "诗画共舞，古村新生", "05-villages.jpg", "uTLjeEvq8pCgXxLnvWBGQw"],
  ["jx-06", "宣纸故里行：探寻千年纸韵", "06-paper-company.jpg", "ADmmU85WERaf3ft8fxmBMA"],
].map(([id, title, img, token]) => ({
  id,
  title,
  category: "专题推送",
  context: "2025 / 安徽泾县调研",
  description: "南开大学赴安徽泾县社会实践田野纪实推送，记录古村文旅、非遗宣纸与红色文化现场。",
  image: `/media/field-notes/${img}`,
  href: `https://mp.weixin.qq.com/s/${token}`,
  format: "公众号原文",
}));

export const archiveWorks: PortfolioWork[] = [
  {
    id: "public-service",
    title: "执灯而行，让生命在奉献中粲然绽放",
    category: "演示设计",
    context: "2026 / 社会公益奖学金答辩",
    description: "将志愿服务、乡村支教和公益行动组织成一份个人叙事。内容编排、视觉设计与答辩呈现。",
    image: `${media}public-service-1.jpg`,
    slides: Array.from({ length: 6 }, (_, i) => `${media}public-service-${i + 1}.jpg`),
    format: "6 页 / 幻灯片画廊",
  },
  {
    id: "bankmind-demo",
    title: "BankMind 银账智核 · 操作实录演示",
    category: "影像",
    context: "2026 / 企业银行流水对账平台",
    description: "基于合成数据的完整产品实录：展示双侧导入、分层匹配、独立复核与调节表导出流程。",
    image: "/media/bankmind/cover-16x9.jpg",
    video: "/media/bankmind/bankmind-demo.mp4",
    format: "00:51 / 网页播放版",
  },
  {
    id: "taohuatan-demo",
    title: "桃花潭景区数字化平台 · 网站演示视频",
    category: "影像",
    context: "2026 / 国家级大创文旅平台",
    description: "展示桃花潭景区数字化平台的景点探索、路线规划、在线预约与社区交互体验。",
    image: "/media/taohuatan.png",
    video: "/media/taohuatan-demo.mp4",
    format: "网页演示视频",
  },
  {
    id: "xinhua",
    title: "新华网合作思政视频",
    category: "影像",
    context: "2026 / 合作剪辑",
    description: "参与新华网合作思政视频的剪辑制作，整理叙事结构、镜头节奏与字幕包装。素材由团队及合作摄制人员共同采集。",
    image: `${media}xinhua.jpg`,
    video: `${media}xinhua.mp4`,
    format: "08:05 / 网页播放版",
  },
  {
    id: "feixian-report",
    title: "乡村支教赋能基础教育发展研究",
    category: "研究报告",
    context: "2026 / 山东临沂费县",
    description: "《中国式现代化建设背景下乡村支教赋能基础教育发展的三重战略地位与优化路径研究》。2.2 万余字专题调研报告，团队共同成果。",
    href: `${media}feixian-report.docx`,
    format: "DOCX / 22.3 MB",
  },
  {
    id: "innovation",
    title: "以新为笔，向实而行",
    category: "演示设计",
    context: "2026 / 创新奖学金答辩",
    description: "以文旅研究、数字产品与教育实践为线索，用版式、图像与信息层级呈现跨领域探索。",
    image: `${media}innovation-1.jpg`,
    slides: Array.from({ length: 8 }, (_, i) => `${media}innovation-${i + 1}.jpg`),
    format: "8 页 / 幻灯片画廊",
  },
  {
    id: "bankmind-app",
    title: "BankMind 银账智核（Web 工作台 & 小程序）",
    category: "数字产品",
    context: "2026 / 大数据与会计分析",
    description: "把银行流水与企业账簿逐笔对齐的 AI 辅助对账平台，支持双端协同、独立复核与可回查审计留痕。",
    image: "/media/bankmind/cover-16x9.jpg",
    internalHref: "/work/bankmind",
    format: "Web + 小程序 / 专题页",
  },
  {
    id: "taohuatan-app",
    title: "桃花潭景区数字化平台",
    category: "数字产品",
    context: "2026 / 国家级大创",
    description: "围绕安徽泾县文旅资源打造的多页面数字化体验，整合景点探索、路线规划、在线预约与社区内容。",
    image: "/media/taohuatan.png",
    href: "https://jingxian-life-platform.vercel.app/",
    format: "React / 在线原型",
  },
  {
    id: "red-train-app",
    title: "RedClass 红色时光列车",
    category: "数字产品",
    context: "2026 / 费县小学课堂课件",
    description: "为小学主题班会设计的互动式网页课件，包含 23 个连续场景、课堂互动游戏与教师控制台。",
    image: "/media/red-train.png",
    href: "https://redclass.me/",
    format: "Vite + TS / 在线课件",
  },
  {
    id: "feixian-wiki",
    title: "山东临沂费县城北小学支教资源库",
    category: "数字产品",
    context: "2026 / 飞书知识库",
    description: "为支教团队搭建的课程教案与教学资源知识库，支持团队持续复用（需要登录飞书后查看）。",
    href: "https://nankai.feishu.cn/wiki/DNuVwoikAioB09k19cBc35fznXk?from=from_copylink",
    format: "Feishu Wiki",
  },
  {
    id: "bankmind-paper",
    title: "BankMind 银账智核 · 课程研究论文",
    category: "研究报告",
    context: "2026 / 公开节选",
    description: "系统阐述银企对账业务流程、分层匹配架构、独立复核边界与合成数据评测结果。",
    href: "/media/bankmind/research-excerpt.pdf",
    format: "PDF / 公开节选",
  },
  {
    id: "bankmind-slides",
    title: "BankMind 银账智核 · 课堂汇报演示",
    category: "演示设计",
    context: "2026 / 公开节选",
    description: "从市场痛点、技术架构、数据评测到产品走查的完整课堂答辩演示稿公开节选。",
    image: "/media/bankmind/slide-1.jpg",
    slides: Array.from({ length: 17 }, (_, i) => `/media/bankmind/slide-${i + 1}.jpg`),
    href: "/media/bankmind/slides-excerpt.pdf",
    format: "17 页 / 幻灯片画廊",
  },
  {
    id: "feixian-doc",
    title: "《沂脉相书，南开育梦》支教纪录片",
    category: "影像",
    context: "2026 / 山东临沂费县",
    description: "37 分 21 秒暑期支教实践纪录片，负责叙事结构与后期剪辑，素材由实践团队与合作摄制人员共同采集。",
    image: `${media}feixian-film.jpg`,
    href: "https://b23.tv/HBaMTcO",
    format: "37:21 / Bilibili",
  },
  {
    id: "jingxian-doc",
    title: "《泾县之旅》社会实践纪录片",
    category: "影像",
    context: "2025 / 安徽泾县",
    description: "从实地调研到长片剪辑，统筹选题、素材、叙事结构与多平台传播，获第八届全国大学生网络文化节优秀奖。",
    image: "/media/jingxian-poster.jpg",
    href: "https://b23.tv/5cBCZnB",
    format: "Bilibili 纪录片",
  },
  {
    id: "jinnan",
    title: "义暖津南，勇者之光",
    category: "影像",
    context: "2026 / 天津津南",
    description: "为天津市津南区公安局见义勇为表彰大会剪辑的宣传视频。以人物故事与现场素材组织叙事，完成后期剪辑。",
    image: `${media}jinnan.jpg`,
    video: `${media}jinnan.mp4`,
    format: "02:47 / 网页播放版",
  },
  {
    id: "wechat-video",
    title: "社会实践视频号作品",
    category: "影像",
    context: "2025 / 微信视频号",
    description: "以短视频记录调研现场、团队行动与地方文化，延展社会实践的传播边界。",
    image: "/media/jingxian-poster.jpg",
    href: "https://weixin.qq.com/sph/AIp8jc5tUw",
    format: "微信视频号",
  },
  {
    id: "policy",
    title: "皖南文旅康养与城乡融合资政建议",
    category: "研究报告",
    context: "2026 / 安徽泾县",
    description: "基于“人地协调”视角的团队调研与思考，围绕产业融合、利益联结、统筹治理和人才引育提出建议。",
    href: `${media}policy.pdf`,
    format: "PDF / 9 页 / 357 KB",
  },
  {
    id: "double-hundred",
    title: "泾县实践 · 双百团队汇报",
    category: "演示设计",
    context: "2026 / 实践成果汇报",
    description: "用实地影像、调研发现与成果展示串起泾县故事。团队项目汇报，承担演示文稿视觉设计与编排。",
    image: `${media}double-hundred-3.jpg`,
    slides: Array.from({ length: 17 }, (_, i) => `${media}double-hundred-${i + 1}.jpg`),
    href: `${media}double-hundred.pdf`,
    format: "17 页 / 幻灯片画廊",
  },
  {
    id: "jingxian-deck",
    title: "越万世泾年，兴方寸之美",
    category: "演示设计",
    context: "2026 / 文旅研究汇报",
    description: "“小而美”驱动泾县文旅资源价值活化与乡村“大振兴”的在地转化。以画册式演示呈现调研逻辑与实践成果。",
    image: `${media}jingxian-deck-1.jpg`,
    slides: Array.from({ length: 12 }, (_, i) => `${media}jingxian-deck-${i + 1}.jpg`),
    href: `${media}jingxian-deck.pdf`,
    format: "12 页 / 幻灯片画廊",
  },
  {
    id: "jingxian-report",
    title: "“小而美”如何撬动“大振兴”",
    category: "研究报告",
    context: "2026 / 安徽泾县",
    description: "价值共生与人地协调视域下皖南文旅康养产业的精耕化建构。团队社会实践报告，涵盖实地调研与城乡融合对策。",
    href: `${media}jingxian-report.docx`,
    format: "DOCX / 906 KB",
  },
  {
    id: "children-poetry",
    title: "《儿童诗集》",
    category: "研究报告",
    context: "2026 / 山东费县支教",
    description: "山东支教期间收集小朋友们的诗歌，完成内容整理、版式编排与 96 页电子成册。",
    image: "/media/children-poetry-preview.jpg",
    href: "/media/children-poetry.pdf",
    format: "PDF / 96 页",
  },
  ...teachingArticles,
  ...jingxianArticles,
];

export const recentExperiences = [
  {
    date: "2026.11",
    title: "银账智核 BankMind · 企业银行流水 AI 辅助对账平台",
    role: "课程项目 / 全栈开发与数据处理",
    detail:
      "搭建 React + TypeScript Web 工作台与原生微信小程序，双端共用 FastAPI 后端；落地多租户隔离、RBAC 职责分离与审计留痕，复核接口测试耗时从 3.7 秒降至 0.22 秒，核心后端语句覆盖率 94.02%。",
  },
  {
    date: "2026.11 — 至今",
    title: "政府采购公告匹配与金额核验",
    role: "课题协作 / 采购数据复核",
    detail:
      "复核 432 组政府采购公告配对，按项目编号、标包和轮次排查错配，统一口径并复算 23 组可比金额，完成 Excel 留痕。",
  },
  {
    date: "2026.08 — 2026.10",
    title: "金融街证券 · 天津芥园道证券营业部",
    role: "营业部实习生 / 财富管理与客户服务",
    detail:
      "整理证券与财富管理产品资料，协助用户画像整理、投教及客户维护；与南开大学商学院合作举办金融知识科普与反诈宣讲会。",
  },
  {
    date: "2026.08 — 至今",
    title: "南开大学国先院「公能少年」青少年研学项目",
    role: "研学内容策划与小程序需求设计",
    detail:
      "梳理约 25 项研学资源，参与小程序信息架构设计，规划课程展示、活动报名和行程查询，整理项目宣传材料。",
  },
  {
    date: "2026.07 — 2026.08",
    title: "中国保险机构治理指数（CIIGI）研究",
    role: "课题组成员 / 治理指标 2-16 负责人",
    detail:
      "交叉核验 239 家保险机构 2024—2025 年董事长变更及任职空缺，维护 Excel 底表和证据来源，制作分析汇报 PPT。",
  },
  {
    date: "2026.07",
    title: "“沂脉相书，南开育梦”山东费县支教",
    role: "学生负责人 / 课程设计与教学实践",
    detail:
      "协调约 10 人开展 5 天支教，开发 RedClass 分支互动教学网页并用于费县小学课堂，与新华网合作拍摄并制作支教纪录片。",
  },
  {
    date: "2026.03 — 至今",
    title: "国家级大学生创新创业训练计划 · 泾县数字文旅平台",
    role: "项目主要成员 / 前端交互开发",
    detail:
      "连续两年乡土调研，探寻文旅需求，开发景点导览、线路规划和预约原型，部署初版平台并制作宣传演示视频。",
  },
  {
    date: "2025.09 — 至今",
    title: "南开大学人工智能课程助教",
    role: "Python（2025.09—2026.01） / C++（2026.09 起）",
    detail:
      "讲授 AI 辅助编程与排查方法，指导学生用 Pandas、scikit-learn 完成数据清洗、缺失值插补、PCA 降维和建模；Python 助教任期获评南开大学优秀助教。",
  },
  {
    date: "2025.07 — 2025.09",
    title: "安徽泾县非遗文化与乡村振兴实践队",
    role: "核心成员 / 调研与宣传负责人",
    detail:
      "参与覆盖约 60 人的团队访谈并协撰报告，参与制作视频与系列推送，视频获第八届全国大学生网络文化节优秀奖。",
  },
  {
    date: "2025.03 — 2025.09",
    title: "北京新阳光慈善基金会「向光而行」青年领袖计划",
    role: "活动策划与全媒体协同",
    detail:
      "参与公益活动策划、全媒体传播与多方协同，使用飞书维护人员、物料及项目进度台账。",
  },
  {
    date: "2024.09 — 至今",
    title: "天津血液病病房志愿工作",
    role: "核心志愿者 / 志愿者培训与医患沟通",
    detail:
      "持续参与病房支教、节日慰问及公益活动，协助患者家庭与志愿者之间的沟通衔接，获评 2024 年新阳光优秀志愿者。",
  },
];
