"use client";

/* eslint-disable @next/next/no-img-element -- vinext serves local portfolio assets directly; its local image optimizer requires a production-only ASSETS binding. */

import { useEffect, useState } from "react";
import WorkCollection, { TeachingFeature } from "./work-collection";
import { recentExperiences } from "./portfolio-data";

const projects = [
  {
    index: "01",
    title: "桃花潭景区数字化平台",
    en: "TAOHUATAN DIGITAL EXPERIENCE",
    description:
      "围绕安徽泾县文旅资源打造的多页面数字化体验，将景点探索、路线规划、在线预约与社区内容组织为一套完整的用户旅程。",
    image: "/media/taohuatan.png",
    meta: ["产品设计", "React", "文旅数字化"],
    links: [
      { label: "访问平台", href: "https://jingxian-life-platform.vercel.app/" },
      { label: "GitHub", href: "https://github.com/sensen-2006/taohuatan_site" },
    ],
  },
  {
    index: "02",
    title: "红色时光列车",
    en: "AN INTERACTIVE CLASSROOM JOURNEY",
    description:
      "一套为小学课堂投影设计的互动式网页课件，以 23 个连续场景、互动游戏与教师控制台，把一堂主题班会变成可参与的旅程。",
    image: "/media/red-train.png",
    meta: ["教育产品", "交互设计", "Vite + TypeScript"],
    links: [{ label: "访问作品", href: "https://redclass.me/" }],
  },
  {
    index: "03",
    title: "《泾县之旅》纪录片",
    en: "JINGXIAN FIELD DOCUMENTARY",
    description:
      "从实地调研到长片剪辑，统筹选题、素材、叙事结构与多平台传播。相关实践内容全网观看量超过 20,000。",
    image: "/media/jingxian-poster.jpg",
    meta: ["内容策划", "拍摄剪辑", "品牌传播"],
    links: [{ label: "观看影片", href: "https://b23.tv/5cBCZnB" }],
  },
];

const fieldNotes = [
  {
    index: "01",
    title: "宣城山水间的乡村振兴新图谱",
    image: "/media/field-notes/01-overview.jpg",
    href: "https://mp.weixin.qq.com/s/vzrb9n-QuSsApk0hDjQu3Q",
  },
  {
    index: "02",
    title: "山腰的咖啡香，稻田的宇宙光",
    image: "/media/field-notes/02-village-cafe.jpg",
    href: "https://mp.weixin.qq.com/s/O4N83MBSB6hY3UqA2oWmGA",
  },
  {
    index: "03",
    title: "厚岸留赤志，星火映云岭",
    image: "/media/field-notes/03-red-memory.jpg",
    href: "https://mp.weixin.qq.com/s/F-Hp-Se7SJUW8fb1MQcmTQ",
  },
  {
    index: "04",
    title: "墨染涇上白雪，文秀筆舞龍蛇",
    image: "/media/field-notes/04-paper-culture.jpg",
    href: "https://mp.weixin.qq.com/s/STmpdnIXDCV7fi3fCdrICQ",
  },
  {
    index: "05",
    title: "诗画共舞，古村新生",
    image: "/media/field-notes/05-villages.jpg",
    href: "https://mp.weixin.qq.com/s/uTLjeEvq8pCgXxLnvWBGQw",
  },
  {
    index: "06",
    title: "宣纸故里行：探寻千年纸韵",
    image: "/media/field-notes/06-paper-company.jpg",
    href: "https://mp.weixin.qq.com/s/ADmmU85WERaf3ft8fxmBMA",
  },
];

const strengths = [
  {
    no: "A",
    title: "商业与数据分析",
    copy: "以会计与财务为底层语言，处理经营、成本、ESG 与数据问题，把数字转化为可执行的判断。",
    tools: "FINANCE · PYTHON · ESG",
  },
  {
    no: "B",
    title: "内容策划与传播",
    copy: "覆盖选题、脚本、拍摄、剪辑、字幕包装到发布的内容全流程，在准确表达与传播体验间取得平衡。",
    tools: "STORY · VIDEO · MEDIA",
  },
  {
    no: "C",
    title: "数字产品落地",
    copy: "借助 Figma 与 AI 辅助开发，将复杂需求转译为结构清晰、可运行、可演示的网页产品。",
    tools: "FIGMA · REACT · VITE",
  },
  {
    no: "D",
    title: "项目运营与协同",
    copy: "善于梳理流程、管理台账并对接多方角色，在复杂现场中持续推进任务直至形成成果。",
    tools: "OPERATIONS · DELIVERY",
  },
];

function SectionTitle({
  index,
  en,
  zh,
  light = false,
}: {
  index: string;
  en: string;
  zh: string;
  light?: boolean;
}) {
  return (
    <div className={`section-kicker ${light ? "light" : ""}`} aria-label={`${index} ${en} ${zh}`}>
      <span className="section-index" aria-hidden="true">{index}</span>
      <span className="section-rule" aria-hidden="true" />
      <span className="section-labels" aria-hidden="true">
        <b>{en}</b>
        <em>{zh}</em>
      </span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    let observer: IntersectionObserver | undefined;

    if (!reducedMotion) {
      document.documentElement.classList.add("motion-ready");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8%", threshold: 0.08 },
      );
      revealItems.forEach((item) => observer?.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="返回首页" onClick={closeMenu}>
          <span className="brand-mark">SEN</span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">SENSEN</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label="切换导航菜单"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="主导航">
          <a href="#about" onClick={closeMenu}>关于</a>
          <a href="#experience" onClick={closeMenu}>经历</a>
          <a href="#projects" onClick={closeMenu}>作品</a>
          <a href="#strengths" onClick={closeMenu}>优势</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>联系我 <span>↗</span></a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="首页">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/jingxian-poster.jpg"
          aria-hidden="true"
        >
          <source src="/media/jingxian-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-grid" />
        <div className="hero-aura" aria-hidden="true" />

        <div className="hero-content container">
          <div className="eyebrow"><span /> PORTFOLIO · 2026</div>
          <div className="hero-title-wrap" data-reveal>
            <span className="hero-ghost" aria-hidden="true">ENFP</span>
            <h1 aria-label="SEN ZHANG">
              <span className="hero-title-primary">SEN</span>
              <span className="hero-title-secondary">ZHANG</span>
            </h1>
            <p className="hero-title-note">ENFP / WHERE THERE&apos;S A WILL, THERE&apos;S A WAY.</p>
          </div>
          <div className="hero-bottom">
            <p>南开大学会计学本科生<br />商业分析 × 内容传播 × 数字化产品</p>
            <a className="circle-link" href="#projects" aria-label="查看精选项目">
              <span>VIEW<br />WORK</span>
              <b>↓</b>
            </a>
          </div>
        </div>

        <div className="hero-side">TIANJIN · CHINA</div>
      </section>

      <section className="about section" id="about">
        <div className="container">
          <SectionTitle index="01" en="PROFILE" zh="关于我" />

          <div className="about-layout" data-reveal>
            <div className="portrait-wrap">
              <div className="portrait-frame">
                <img src="/media/sen-zhang.jpg" alt="张森个人彩色证件照" width="1240" height="1772" />
              </div>
              <div className="portrait-caption">
                <span>SEN ZHANG</span>
                <span>2006 — NOW</span>
              </div>
            </div>

            <div className="about-copy">
              <p className="lead">
                我是张森，一名试图在<span>数字与叙事</span>之间建立连接的南开大学会计学本科生。
              </p>
              <div className="about-columns">
                <p>
                  我的工作横跨财务与商业分析、内容策划、视频制作、项目运营和网页产品。比起掌握某一种孤立工具，我更关注如何理解真实需求、组织复杂信息，并把想法推进为能够被看见、使用和传播的成果。
                </p>
                <p>
                  在证券营业部实习与保险机构治理研究中打磨分析能力，在山东支教、安徽调研和公益项目中学习协作。也用纪录片、研究报告、演示设计与网页产品，记录自己的观察和实践。
                </p>
              </div>
              <div className="profile-meta">
                <a href="mailto:2412542@mail.nankai.edu.cn">2412542@mail.nankai.edu.cn</a>
                <a href="tel:+8615038798874">+86 150 3879 8874</a>
                <span>天津，中国</span>
              </div>
            </div>
          </div>

          <div className="stats" aria-label="个人数据">
            <div><strong>3.605</strong><span>GPA / 4.0</span></div>
            <div><strong>20K<sup>+</sup></strong><span>内容全网观看</span></div>
            <div><strong>192</strong><span>上一学年志愿服务 / 学时</span></div>
            <div><strong>60<sup>+</sup></strong><span>参与团队实地访谈 / 人</span></div>
          </div>
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="container">
          <SectionTitle index="02" en="EXPERIENCE" zh="经历" light />
          <div className="experience-head" data-reveal>
            <h2>从真实场景里<br />学习如何交付。</h2>
            <p>学习、研究、公益与内容实践构成了我的能力坐标，也让我习惯在陌生问题中快速建立方法。</p>
          </div>
          <div className="timeline">
            {recentExperiences.map((experience, index) => (
              <article key={experience.title}>
                <time>{experience.date}</time>
                <div><h3>{experience.title}</h3><p>{experience.role}</p><p className="timeline-detail">{experience.detail}</p></div>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="container">
          <SectionTitle index="03" en="SELECTED WORK" zh="精选项目" />
          <div className="projects-heading" data-reveal>
            <h2>让作品<br />自己说话。</h2>
            <p>数字产品、影像创作与实地研究。<br />持续更新，最近整理于 2026 年 10 月。</p>
          </div>

          <TeachingFeature />
          <div className="selected-label"><span>SELECTED PROJECTS</span><span>数字产品与纪录片 / 2025—2026</span></div>
          <div className="project-list">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.title}
              >
                <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                <div className="project-overlay" />
                <div className="project-top">
                  <span>{project.index}</span>
                  <span>{project.en}</span>
                </div>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">{project.meta.map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                  <div className="project-links" aria-label={`${project.title}相关链接`}>
                    {project.links.map((link, linkIndex) => (
                      <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                        <span>{link.label}</span>
                        <b aria-hidden="true">{linkIndex === 0 ? "↗" : "→"}</b>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <WorkCollection />
          <details className="work-archive earlier-archive">
            <summary><span>EARLIER WORK / 2025—2026</span><strong>泾县系列推送与支教延伸作品</strong><b aria-hidden="true">＋</b></summary>
            <div className="earlier-archive-content">
            <div className="archive-heading">
              <div>
                <span>FIELD NOTES · 2025</span>
                <h3>泾县社会实践<br />系列推送</h3>
              </div>
              <p>从村咖、宣纸与古村落，到红色文化现场：六篇公众号推送记录了一次完整的田野调研与内容传播实践。</p>
            </div>

            <div className="field-note-grid">
              {fieldNotes.map((note) => (
                <a className="field-note-card" href={note.href} target="_blank" rel="noreferrer" key={note.href}>
                  <div className="field-note-image">
                    <img src={note.image} alt={`${note.title}推送头图`} loading="lazy" decoding="async" />
                  </div>
                  <div className="field-note-meta">
                    <span>{note.index}</span>
                    <span>WECHAT ARTICLE</span>
                  </div>
                  <h4>{note.title}</h4>
                  <span className="field-note-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            <div className="archive-heading archive-heading-secondary">
              <div>
                <span>EDUCATION · MEDIA</span>
                <h3>支教与影像<br />延伸作品</h3>
              </div>
              <p>把教学资料、儿童表达与社会实践影像整理为可以持续使用和传播的公共成果。</p>
            </div>

            <div className="extended-work-grid">
              <a className="extended-work-card poetry-card" href="/media/children-poetry.pdf" target="_blank" rel="noreferrer">
                <div className="extended-work-visual">
                  <img src="/media/children-poetry-preview.jpg" alt="儿童诗集内页预览" loading="lazy" decoding="async" />
                </div>
                <div className="extended-work-copy">
                  <span>EDITORIAL · 96 PAGES</span>
                  <h4>《儿童诗集》</h4>
                  <p>山东支教期间收集小朋友们的诗歌，并完成内容整理与成册。</p>
                  <b>打开诗集 ↗</b>
                </div>
              </a>

              <a className="extended-work-card resource-card" href="https://nankai.feishu.cn/wiki/DNuVwoikAioB09k19cBc35fznXk?from=from_copylink" target="_blank" rel="noreferrer">
                <div className="resource-visual" aria-hidden="true">
                  <span>TEACHING</span>
                  <strong>RESOURCE<br />LIBRARY</strong>
                  <i>FEIXIAN · SHANDONG</i>
                </div>
                <div className="extended-work-copy">
                  <span>KNOWLEDGE BASE · FEISHU</span>
                  <h4>山东临沂费县城北小学支教资源库</h4>
                  <p>为支教团队搭建的课程与教学资源知识库，需要登录飞书后查看。</p>
                  <b>进入资源库 ↗</b>
                </div>
              </a>

              <a className="extended-work-card video-card" href="https://weixin.qq.com/sph/AIp8jc5tUw" target="_blank" rel="noreferrer">
                <div className="video-visual">
                  <img src="/media/jingxian-poster.jpg" alt="社会实践视频作品画面" loading="lazy" decoding="async" />
                  <span aria-hidden="true">▶</span>
                </div>
                <div className="extended-work-copy">
                  <span>VIDEO · WECHAT CHANNELS</span>
                  <h4>社会实践视频作品</h4>
                  <p>以影像记录调研现场、团队行动与地方文化，延展社会实践的传播边界。</p>
                  <b>观看视频 ↗</b>
                </div>
              </a>
            </div>
            </div>
          </details>
        </div>
      </section>

      <section className="strengths section" id="strengths">
        <div className="container">
          <SectionTitle index="04" en="CAPABILITIES" zh="个人优势" light />
          <div className="strengths-heading" data-reveal>
            <h2>身怀诸技，<br />日日常精进。</h2>
            <p>我把不同能力组织成同一条工作链：理解问题、形成判断、清晰表达、最终交付。</p>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => (
              <article key={item.no}>
                <div className="strength-no">{item.no}</div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span>{item.tools}</span>
              </article>
            ))}
          </div>
          <div className="honors-line">
            <span>SELECTED HONORS</span>
            <p>南开大学社会公益奖学金 · 全国大学生网络文化节优秀奖 · 南开大学优秀助教 · “向光而行”优秀青年领袖 · 南开大学 10 公里马拉松商学院男子第一名</p>
          </div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-orbit orbit-one" />
        <div className="contact-orbit orbit-two" />
        <div className="container contact-inner">
          <SectionTitle index="05" en="CONTACT" zh="联系" />
          <div className="contact-main" data-reveal>
            <p>有一个值得认真做的想法？</p>
            <h2>Let&apos;s make it<br /><em>visible.</em></h2>
            <a className="contact-button" href="mailto:2412542@mail.nankai.edu.cn">
              <span>发一封邮件</span><b>↗</b>
            </a>
          </div>
          <div className="footer-row">
            <p>© 2026 SEN ZHANG</p>
            <div>
              <a href="https://github.com/sensen-2006" target="_blank" rel="noreferrer">GITHUB</a>
              <a href="https://b23.tv/W3822pX" target="_blank" rel="noreferrer">BILIBILI</a>
              <a href="mailto:2412542@mail.nankai.edu.cn">EMAIL</a>
            </div>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
