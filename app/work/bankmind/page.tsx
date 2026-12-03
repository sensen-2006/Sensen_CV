/* eslint-disable @next/next/no-img-element -- Locally compressed, pre-sized product captures. */
import Link from "next/link";
import type { Metadata } from "next";
import { bankmind } from "../../bankmind-content";
import s from "../../bankmind.module.css";

export const metadata: Metadata = {
  title: "BankMind 银账智核｜张森作品集",
  description: bankmind.description + " 南开大学课程团队项目，张森负责核心技术架构、Agent 工程实践与独立核验。",
  alternates: { canonical: bankmind.path },
  openGraph: {
    title: "BankMind 银账智核｜张森作品集",
    description: bankmind.description,
    images: [{ url: bankmind.cover, width: 1560, height: 676, alt: "BankMind 银企对账工作台" }],
  },
};

export default function BankMindCasePage() {
  return (
    <main id="main-content" className={s.casePage}>
      <div className={s.opening}>
        <div className={s.wrap}>
          <nav className={s.caseNav} aria-label="项目导航">
            <Link href="/#projects" className={s.wordmark}><strong>SEN</strong><span>SENSEN</span></Link>
            <Link href="/#projects" className={s.textLink}>返回精选项目</Link>
          </nav>
          <div className={s.intro}>
            <p className={s.kicker}>ACCOUNTING TECHNOLOGY <span> / </span> 2026</p>
            <h1><span lang="en">BankMind</span><span>银账智核</span></h1>
            <p className={s.caseLead}>{bankmind.description}</p>
            <div className={s.actions}>
              <a href="#demo" className={s.buttonPrimary}>观看操作演示</a>
              <a href="#local-demo" className={s.buttonOutline}>本地体验</a>
            </div>
          </div>
          <dl className={s.facts}>
            <div><dt>项目背景</dt><dd>南开大学《大数据与会计分析》团队项目</dd></div>
            <div><dt>我的职责</dt><dd>{bankmind.role}</dd></div>
            <div><dt>交付形式</dt><dd>Web 工作台、微信小程序、合成数据实验</dd></div>
          </dl>
          <figure className={s.heroVisual}>
            <div className={s.frameTop}><span>BANKMIND WORKSPACE</span><span>合成数据</span></div>
            <img src={bankmind.cover} width={1560} height={676} fetchPriority="high" alt="BankMind 的分层匹配界面，把程序确定项、待独立复核候选和未匹配行分别展示。" />
          </figure>
        </div>
      </div>

      <section className={s.wrap + " " + s.band} aria-labelledby="bankmind-workflow">
        <div className={s.sectionHead}>
          <div><p className={s.kicker}>WORKFLOW</p><h2 id="bankmind-workflow">匹配有依据，确认有边界</h2></div>
          <p>银行流水和企业账簿的表头、日期、摘要往往不同。同一金额也可能对应不同交易。我们先让规则给出可追溯的依据，再把有歧义的部分交给独立复核。</p>
        </div>
        <ol className={s.steps}>
          {bankmind.steps.map((step, i) => (
            <li key={step.title}><span className={s.stepNo} aria-hidden="true">0{i + 1}</span><h3>{step.title}</h3><p>{step.detail}</p></li>
          ))}
        </ol>
        <div className={s.proof}>
          <div>
            <p className={s.kicker}>SYNTHETIC TEST CASE</p>
            <h3>分清机器匹配与人工复核</h3>
            <p>在银行侧 8 行合成样本中，规则先确认 5 行。独立复核通过两个候选后，已确认行数变为 7，规则确认仍是 5。剩下一笔手续费继续调查。</p>
          </div>
          <dl className={s.metrics}>
            <div><dt>规则自动确认</dt><dd>5<span> / 8</span></dd></div>
            <div><dt>复核后累计确认</dt><dd>7<span> / 8</span></dd></div>
          </dl>
        </div>
      </section>

      <section id="demo" className={s.demoBand} aria-labelledby="bankmind-demo">
        <div className={s.wrap + " " + s.band}>
          <div className={s.sectionHead}>
            <div><p className={s.kicker}>PRODUCT WALKTHROUGH</p><h2 id="bankmind-demo">从导入到调节表</h2></div>
            <p>团队实录节选，约 51 秒。无需安装软件，能看到一对多候选如何保留原行，以及复核后的报告操作。</p>
          </div>
          <video className={s.video} controls playsInline preload="none" poster={bankmind.cover} aria-label="BankMind 合成数据操作演示">
            <source src={bankmind.video} type="video/mp4" />
            <track default kind="captions" srcLang="zh-CN" label="简体中文操作标注" src={bankmind.captions} />
            您的浏览器不支持内嵌视频，<a href={bankmind.video}>打开演示视频</a>。
          </video>
          <div className={s.videoMeta}><span>团队产品演示 · 合成数据 · 静音</span><a href={bankmind.video} target="_blank" rel="noreferrer">在新窗口播放</a></div>
          <div className={s.gallery}>
            {bankmind.screenshots.map((screen) => (
              <figure key={screen.src}>
                <a href={screen.src} target="_blank" rel="noreferrer" aria-label={"查看大图：" + screen.title}>
                  <img src={screen.src} alt={screen.alt} width={1560} height={676} loading="lazy" decoding="async" />
                </a>
                <figcaption><strong>{screen.title}</strong><span>{screen.detail}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="local-demo" className={s.wrap + " " + s.band} aria-labelledby="bankmind-local-demo">
        <div className={s.launch}>
          <div>
            <p className={s.kicker}>RUN LOCALLY</p>
            <h2 id="bankmind-local-demo">在自己的电脑上试一次</h2>
            <p>本地 Web 版使用独立的合成数据和本地调查规则，不需要 API 密钥。请勿上传真实财务资料。</p>
            <div className={s.actions}>
              <a className={s.buttonPrimary} href={bankmind.localUrl} target="_blank" rel="noreferrer" aria-describedby="bankmind-local-note">打开本地工作台</a>
              <a className={s.buttonOutline} href={bankmind.guide} target="_blank" rel="noreferrer">首次启动说明</a>
            </div>
          </div>
          <div className={s.launchSteps} id="bankmind-local-note">
            <h3>Windows 快速启动</h3>
            <ol>
              <li>准备 Node.js 22.12+ 和 Python 3.12，下载并解压 GitHub 仓库。</li>
              <li>双击 <code>start-local-web.cmd</code>。首次运行会安装依赖并构建，完成后自动打开工作台。</li>
              <li>服务运行时，也可从本页一键打开 <code>127.0.0.1:8026</code>。</li>
            </ol>
            <p>受限于浏览器安全机制，本地服务需在本机手动启动；如暂未运行，可直接观看上方实录演示。</p>
          </div>
        </div>
      </section>

      <section className={s.wrap + " " + s.resources} aria-labelledby="bankmind-materials">
        <div className={s.sectionHead}>
          <div><p className={s.kicker}>PROJECT MATERIALS</p><h2 id="bankmind-materials">项目资料</h2></div>
          <p>公开节选保留团队研究与演示内容，移除了学号、签字页和内部部署资料。基准结果只对应团队记录的实验环境，不代表企业真实月结验收。</p>
        </div>
        <ul>
          {bankmind.resources.map((resource) => (
            <li key={resource.href}>
              <a href={resource.href} target="_blank" rel="noreferrer"><strong>{resource.label}</strong><span>{resource.detail}</span><small>{resource.format}</small></a>
            </li>
          ))}
        </ul>
      </section>
      <footer className={s.caseFoot}><div className={s.wrap}><Link href="/#projects">返回精选项目</Link><span>SEN ZHANG / PORTFOLIO</span></div></footer>
    </main>
  );
}
