export type WorkCategory = "影像" | "研究报告" | "演示设计" | "专题推送";
export type PortfolioWork = {
  id: string;
  title: string;
  category: WorkCategory;
  context: string;
  description: string;
  image?: string;
  href?: string;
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
  id, title, category: "专题推送", context: "2026 / 山东临沂费县",
  description: id === "summary" ? "“沂脉相书，南开育梦”社会实践总结报道。" : "南开大学商学院赴山东临沂支教实践系列报道，记录五育课堂与孩子们的成长。",
  image: `${media}article-${id}.jpg`,
  href: `https://mp.weixin.qq.com/s/${token}`,
  format: "公众号原文",
}));

export const archiveWorks: PortfolioWork[] = [
  {
    id: "public-service", title: "执灯而行，让生命在奉献中粲然绽放",
    category: "演示设计", context: "2026 / 社会公益奖学金答辩",
    description: "将志愿服务、乡村支教和公益行动组织成一份个人叙事。内容编排、视觉设计与答辩呈现。",
    image: `${media}public-service-1.jpg`,
    slides: Array.from({ length: 6 }, (_, i) => `${media}public-service-${i + 1}.jpg`),
    format: "6 页 / 幻灯片画廊",
  },
  {
    id: "xinhua", title: "新华网合作思政视频",
    category: "影像", context: "2026 / 合作剪辑",
    description: "参与新华网合作思政视频的剪辑制作，整理叙事结构、镜头节奏与字幕包装。素材由团队及合作摄制人员共同采集。",
    image: `${media}xinhua.jpg`, video: `${media}xinhua.mp4`, format: "08:05 / 网页播放版",
  },
  {
    id: "feixian-report", title: "乡村支教赋能基础教育发展研究",
    category: "研究报告", context: "2026 / 山东临沂费县",
    description: "《中国式现代化建设背景下乡村支教赋能基础教育发展的三重战略地位与优化路径研究》。2.2 万余字专题调研报告，团队共同成果。",
    href: `${media}feixian-report.docx`, format: "DOCX / 22.3 MB",
  },
  {
    id: "jinnan", title: "义暖津南，勇者之光",
    category: "影像", context: "2026 / 天津津南",
    description: "为天津市津南区公安局见义勇为表彰大会剪辑的宣传视频。以人物故事与现场素材组织叙事，完成后期剪辑。",
    image: `${media}jinnan.jpg`, video: `${media}jinnan.mp4`, format: "02:47 / 网页播放版",
  },
  {
    id: "innovation", title: "以新为笔，向实而行",
    category: "演示设计", context: "2026 / 创新奖学金答辩",
    description: "以文旅研究、数字产品与教育实践为线索，用版式、图像与信息层级呈现跨领域探索。",
    image: `${media}innovation-1.jpg`,
    slides: Array.from({ length: 8 }, (_, i) => `${media}innovation-${i + 1}.jpg`),
    format: "8 页 / 幻灯片画廊",
  },
  {
    id: "policy", title: "皖南文旅康养与城乡融合资政建议",
    category: "研究报告", context: "2026 / 安徽泾县",
    description: "基于“人地协调”视角的团队调研与思考，围绕产业融合、利益联结、统筹治理和人才引育提出建议。",
    image: `${media}policy.jpg`, href: `${media}policy.pdf`, format: "PDF / 9 页 / 357 KB",
  },
  {
    id: "double-hundred", title: "泾县实践 · 双百团队汇报",
    category: "演示设计", context: "2026 / 实践成果汇报",
    description: "用实地影像、调研发现与成果展示串起泾县故事。团队项目汇报，承担演示文稿视觉设计与编排。",
    image: `${media}double-hundred.jpg`, href: `${media}double-hundred.pdf`, format: "PDF / 17 页 / 23 MB",
  },
  {
    id: "jingxian-deck", title: "越万世泾年，兴方寸之美",
    category: "演示设计", context: "2026 / 文旅研究汇报",
    description: "“小而美”驱动泾县文旅资源价值活化与乡村“大振兴”的在地转化。以画册式演示呈现调研逻辑与实践成果。",
    image: `${media}jingxian-deck.jpg`, href: `${media}jingxian-deck.pdf`, format: "PDF / 12 页 / 13.8 MB",
  },
  {
    id: "jingxian-report", title: "“小而美”如何撬动“大振兴”",
    category: "研究报告", context: "2026 / 安徽泾县",
    description: "价值共生与人地协调视域下皖南文旅康养产业的精耕化建构。团队社会实践报告，涵盖实地调研与城乡融合对策。",
    href: `${media}jingxian-report.docx`, format: "DOCX / 906 KB",
  },
  ...teachingArticles,
];

export const recentExperiences = [
  { date: "2026.08 — 2026.10", title: "金融街证券 · 天津芥园道证券营业部", role: "营业部实习 / 财富管理与客户服务支持", detail: "协助产品资料整理、客户维护与业务信息收集；对接营业部与商学院排球队的赞助合作洽谈。" },
  { date: "2026.07 — 2026.08", title: "中国保险机构治理指数（CIIGI）研究", role: "课题组成员 / 治理指标数据核验", detail: "核验 239 家保险机构董事长变更与任职空缺信息，维护 Excel 底表、资料来源和异常样本记录。" },
  { date: "2026.07", title: "“沂脉相书，南开育梦”山东费县支教", role: "学生负责人 / 授课与影片制作", detail: "参与课程、物资和团队分工统筹，教授红色主题班会与排球课，完成纪录片剪辑及实践资料整理。" },
  { date: "2026.03 — 至今", title: "国家级大学生创新训练计划", role: "项目主要成员 / 泾县文旅研究", detail: "参与项目模型共创，承担线上展示模块设计与技术实现，以及演示文稿视觉编排。" },
  { date: "2025.09 — 至今", title: "南开大学人工智能课程助教", role: "Python（2025.09—2026.01） / C++（2026.09 起）", detail: "参与课程答疑、作业审核与实践项目指导；在 Python 助教任期获评南开大学优秀助教。" },
  { date: "2025.03 — 2025.09", title: "北京新阳光慈善基金会", role: "“向光而行”青年领袖计划", detail: "参与公益活动策划、全媒体传播与多方协同，使用飞书维护人员、物料及项目进度台账。" },
  { date: "2024.09 — 至今", title: "天津血液病病房志愿工作", role: "核心志愿者 / 志愿者培训与医患沟通", detail: "持续参与病房支教、节日慰问及公益活动，协助患者家庭与志愿者之间的沟通衔接。" },
];
