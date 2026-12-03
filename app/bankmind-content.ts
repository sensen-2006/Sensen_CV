const media = "/media/bankmind";
const repository = "https://github.com/sensen-2006/bankmind";

export const bankmind = {
  title: "BankMind 银账智核",
  path: "/work/bankmind",
  description: "把银行流水与企业账簿逐笔对齐，让复杂匹配有证据、异常有解释、结果有人复核。",
  role: "核心技术架构、Agent 工程实践与独立核验",
  repository,
  guide: repository + "/blob/main/docs/local-web.md",
  notes: repository + "/tree/main/docs/showcase",
  localUrl: "http://127.0.0.1:8026/",
  banner: media + "/cover-16x9.jpg",
  cover: media + "/workspace.webp",
  video: media + "/bankmind-demo.mp4",
  captions: media + "/demo-zh.vtt",
  screenshots: [
    {
      src: media + "/intake.webp",
      title: "确认双侧导入",
      alt: "合成流水导入后，BankMind 工作台显示两侧共 16 行有效数据和后续流程。",
      detail: "核对银行流水和账簿的字段映射，再进入匹配。",
    },
    {
      src: media + "/reconciliation.webp",
      title: "检查调节与报告",
      alt: "BankMind 对账报告工作区，保留余额、报告版本与证据包入口。",
      detail: "余额修订后报告自动重新生成，历史版本完整留存备查。",
    },
  ],
  steps: [
    { title: "导入与校验", detail: "统一日期、币种和金额精度，保留原始文件与行号，把无法确认的行先隔离。" },
    { title: "分层匹配", detail: "强证据先匹配；模糊名称、同额冲突与一对多组合保留候选，不凭同额直接确认。" },
    { title: "调查与复核", detail: "AI 只辅助整理调查线索；由独立人员查看原行、核对依据并裁决候选。" },
    { title: "报告与归档", detail: "用余额调节表解释差额，保留报告版本、签署与可回查的审计证据。" },
  ],
  resources: [
    {
      label: "课程研究论文",
      detail: "业务流程、系统设计、算法与实验结果",
      format: "公开节选 · PDF",
      href: media + "/research-excerpt.pdf",
    },
    {
      label: "课堂汇报演示",
      detail: "市场问题、技术架构、数据评测与产品走查",
      format: "公开节选 · PDF",
      href: media + "/slides-excerpt.pdf",
    },
    {
      label: "代码与项目资料",
      detail: "Web、小程序、后端、样本和本地启动说明",
      format: "GitHub",
      href: repository,
    },
  ],
} as const;
