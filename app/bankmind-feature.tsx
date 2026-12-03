"use client";

/* eslint-disable @next/next/no-img-element -- Locally compressed portfolio cover assets. */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { bankmind } from "./bankmind-content";
import styles from "./bankmind.module.css";

function BankMindVideoModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    dialog?.showModal();
    return () => {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="work-dialog"
      aria-labelledby="bankmind-video-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="viewer-shell">
        <header className="viewer-header">
          <div>
            <span>ACCOUNTING TECHNOLOGY · 产品演示</span>
            <h2 id="bankmind-video-title">BankMind 银账智核 · 操作演示</h2>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="关闭视频预览"
          >
            关闭 ×
          </button>
        </header>
        <video
          ref={videoRef}
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={bankmind.banner}
          src={bankmind.video}
          aria-label="BankMind 合成数据操作演示"
        >
          <track
            default
            kind="captions"
            srcLang="zh-CN"
            label="简体中文操作标注"
            src={bankmind.captions}
          />
          您的浏览器不支持内嵌视频。<a href={bankmind.video}>打开视频文件</a>
        </video>
        <p className="viewer-description">
          从双侧流水导入、分层匹配、独立复核到余额调节表导出的完整产品实录（合成数据，约 51 秒）。
        </p>
        <p className="viewer-fallback">
          <a href={bankmind.video} target="_blank" rel="noreferrer">
            无法播放？在新窗口打开视频 ↗
          </a>
        </p>
      </div>
    </dialog>
  );
}

export default function BankMindFeature() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <article id="bankmind" className={styles.feature} aria-labelledby="bankmind-feature-title">
        <div className={styles.featureCopy}>
          <p className={styles.kicker}>ACCOUNTING TECHNOLOGY <span> / </span> 2026</p>
          <h3 id="bankmind-feature-title"><span lang="en">BankMind</span>银账智核</h3>
          <p className={styles.featureLead}>{bankmind.description}</p>
          <p className={styles.role}>我的参与 <span>{bankmind.role}</span></p>
          <div className={styles.actions}>
            <Link href={bankmind.path} prefetch={false} className={styles.buttonPrimary}>
              <span>查看项目</span><b aria-hidden="true">↗</b>
            </Link>
            <button
              type="button"
              className={styles.buttonOutline}
              onClick={() => setVideoOpen(true)}
            >
              <span>播放演示</span><b aria-hidden="true">▶</b>
            </button>
            <Link href={bankmind.path + "#local-demo"} prefetch={false} className={styles.buttonOutline}>
              <span>本地体验</span><b aria-hidden="true">→</b>
            </Link>
          </div>
        </div>
        <figure className={styles.featureVisual}>
          <div className={styles.frameTop}><span>BANKMIND WORKSPACE</span><span>点击封面播放演示</span></div>
          <button
            type="button"
            className={styles.visualButton}
            onClick={() => setVideoOpen(true)}
            aria-label="播放 BankMind 银账智核演示视频"
          >
            <img
              src={bankmind.banner}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              alt="BankMind 银账智核封面视觉"
            />
            <span className={styles.playPill} aria-hidden="true">
              <i>▶</i>
              <em>播放 51s 演示</em>
            </span>
          </button>
          <figcaption>银行流水 × 企业账簿 <span>WEB / 微信小程序</span></figcaption>
        </figure>
      </article>
      {videoOpen && <BankMindVideoModal onClose={() => setVideoOpen(false)} />}
    </>
  );
}
