"use client";

/* eslint-disable @next/next/no-img-element -- local optimized portfolio covers and slide images. */
import { useEffect, useRef, useState } from "react";
import { archiveWorks, type PortfolioWork, type WorkCategory } from "./portfolio-data";

const categories: ("全部" | WorkCategory)[] = ["全部", "影像", "研究报告", "演示设计", "专题推送"];

function WorkViewer({ work, onClose }: { work: PortfolioWork; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);
  const slides = work.slides;
  return (
    <dialog ref={dialog} className="work-dialog" aria-labelledby="viewer-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={(event) => {
        if (!slides) return;
        if (event.key === "ArrowRight") { event.preventDefault(); setSlide((s) => Math.min(s + 1, slides.length - 1)); }
        if (event.key === "ArrowLeft") { event.preventDefault(); setSlide((s) => Math.max(s - 1, 0)); }
      }}>
      <div className="viewer-shell">
        <header className="viewer-header">
          <div><span>{work.context}</span><h2 id="viewer-title">{work.title}</h2></div>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="关闭作品预览">关闭 ×</button>
        </header>
        {work.video && <video controls playsInline preload="metadata" poster={work.image} src={work.video} aria-label={work.title}>
          您的浏览器不支持内嵌视频。<a href={work.video}>打开视频文件</a>
        </video>}
        {slides && <>
          <img className="viewer-slide" src={slides[slide]} alt={`${work.title}，第 ${slide + 1} 页`} />
          <div className="viewer-controls">
            <button type="button" disabled={slide === 0} onClick={() => setSlide(slide - 1)}>← 上一页</button>
            <span aria-live="polite">{String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <button type="button" disabled={slide === slides.length - 1} onClick={() => setSlide(slide + 1)}>下一页 →</button>
          </div>
        </>}
        <p className="viewer-description">{work.description}</p>
        {work.video && <p className="viewer-fallback"><a href={work.video} target="_blank" rel="noreferrer">无法播放？在新窗口打开视频 ↗</a></p>}
      </div>
    </dialog>
  );
}

export function TeachingFeature() {
  return (
    <article className="teaching-feature" aria-labelledby="teaching-title">
      <a className="teaching-film" href="https://b23.tv/HBaMTcO" target="_blank" rel="noreferrer" aria-label="在哔哩哔哩观看《沂脉相书，南开育梦》">
        <img src="/media/archive/feixian-film.jpg" alt="《沂脉相书，南开育梦》实践纪录片原始封面" loading="lazy" />
        <span className="film-play" aria-hidden="true">↗</span>
        <span className="film-caption">DOCUMENTARY / 37:21 / BILIBILI</span>
      </a>
      <div className="teaching-copy">
        <span className="archive-eyebrow">FEATURED STORY · FEIXIAN, 2026</span>
        <h3 id="teaching-title">沂脉相书，<br />南开育梦。</h3>
        <p>在山东临沂费县，把一堂课、一本书和一次相遇，留在孩子们的夏天里。</p>
        <p className="teaching-role">学生负责人 · 红色主题班会与排球授课 · 纪录片剪辑<br />影像素材由实践团队与合作摄制人员共同采集。</p>
        <div className="teaching-facts"><span><b>37′21″</b>实践纪录片</span><span><b>7</b>系列推送</span><span><b>2.2万+</b>字专题报告</span></div>
        <a className="news-link" href="https://news.nankai.edu.cn/dcxy/system/2026/07/30/030073806.shtml" target="_blank" rel="noreferrer">
          <span>南开大学新闻网 · 团队报道</span>
          <strong>商学院实践队八载接续赴山东临沂开展暑期支教活动 <i aria-hidden="true">↗</i></strong>
        </a>
        <a className="teaching-archive-link" href="#work-collection">查看专题推送与相关作品 ↓</a>
      </div>
    </article>
  );
}

export default function WorkCollection() {
  const [category, setCategory] = useState<(typeof categories)[number]>("全部");
  const [expanded, setExpanded] = useState(false);
  const [activeWork, setActiveWork] = useState<PortfolioWork | null>(null);
  const filtered = archiveWorks.filter((work) => category === "全部" || work.category === category);
  const visible = expanded || category !== "全部" ? filtered : filtered.slice(0, 6);
  return (
    <div className="work-collection" id="work-collection">
      <div className="collection-heading">
        <div><span className="archive-eyebrow">WORK INDEX / 2026</span><h3>更多表达，<br /><em>同样认真。</em></h3></div>
        <p>影像、文字和演示文稿，是我观察与表达的不同方式。按类型浏览，或打开作品细看。</p>
      </div>
      <div className="collection-toolbar">
        <div className="work-filters" role="group" aria-label="按作品类型筛选">
          {categories.map((item) => <button key={item} type="button" aria-pressed={category === item}
            onClick={() => { setCategory(item); setExpanded(false); }}>
            {item}<sup>{item === "全部" ? archiveWorks.length : archiveWorks.filter((w) => w.category === item).length}</sup>
          </button>)}
        </div>
        <span className="collection-count" role="status">显示 {visible.length} / {filtered.length} 件</span>
      </div>
      <div className="collection-grid">
        {visible.map((work) => {
          const content = <>
            <div className={`collection-cover ${!work.image ? "type-cover" : ""} ${work.category === "研究报告" ? "report-cover" : ""}`}>
              {work.image ? <img src={work.image} alt={`${work.title}作品预览`} loading="lazy" decoding="async" width="1200" height="675" /> :
                <div aria-hidden="true"><span>FIELD RESEARCH</span><strong>{work.id === "feixian-report" ? <>教育<br />与乡村</> : <>文旅<br />与共生</>}</strong><small>{work.context}</small></div>}
              <span className="cover-action">{work.video ? "▶ 播放影片" : work.slides ? "展开幻灯片 ↗" : work.category === "专题推送" ? "阅读原文 ↗" : work.format.startsWith("DOCX") ? "下载报告 ↓" : "打开 PDF ↗"}</span>
            </div>
            <div className="collection-meta"><span>{work.category}</span><span>{work.context}</span></div>
            <h4>{work.title}</h4>
            <p>{work.description}</p>
            <span className="collection-format">{work.format}</span>
          </>;
          return <article className="collection-card" key={work.id}>
            {work.video || work.slides
              ? <button type="button" className="work-open" onClick={() => setActiveWork(work)} aria-label={`预览${work.title}`}>{content}</button>
              : <a href={work.href} target="_blank" rel="noreferrer" download={work.href?.endsWith(".docx") ? true : undefined}>{content}</a>}
          </article>;
        })}
      </div>
      {category === "全部" && !expanded && <button type="button" className="collection-more" onClick={() => setExpanded(true)}>展开全部 {filtered.length} 件作品 <span aria-hidden="true">＋</span></button>}
      {activeWork && <WorkViewer key={activeWork.id} work={activeWork} onClose={() => setActiveWork(null)} />}
    </div>
  );
}
