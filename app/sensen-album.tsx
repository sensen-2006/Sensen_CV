"use client";

/* eslint-disable @next/next/no-img-element -- Locally optimized WebP album assets with explicit dimensions. */
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./sensen-album.module.css";

type AlbumMode = "polaroid" | "editorial" | "filmstrip";

type AlbumPhoto = {
  id: string;
  no: string;
  src: string;
  width: number;
  height: number;
  chapter: "field" | "crew" | "daily";
  label: string;
  alt: string;
  /** Desktop initial scatter position (% of stage) & natural tilt */
  x: number;
  y: number;
  rot: number;
  featured?: boolean;
};

export const sensenPhotos: AlbumPhoto[] = [
  {
    id: "photo-01",
    no: "01",
    src: "/media/photos/photo-01.webp",
    width: 1440,
    height: 1080,
    chapter: "field",
    label: "夏日草帽 · 山野调研",
    alt: "头戴草帽身着南开紫色实践服在石墙小路上的合影",
    x: 4,
    y: 5,
    rot: -4.5,
    featured: true,
  },
  {
    id: "photo-02",
    no: "02",
    src: "/media/photos/photo-02.webp",
    width: 1080,
    height: 1440,
    chapter: "daily",
    label: "地铁途中 · 西装候场",
    alt: "身着正装与队友在地铁上低头看手机的日常抓拍",
    x: 24,
    y: 4,
    rot: 3.2,
  },
  {
    id: "photo-03",
    no: "03",
    src: "/media/photos/photo-03.webp",
    width: 1440,
    height: 960,
    chapter: "crew",
    label: "支教队 · 严肃合照",
    alt: "支教实践团队在教室黑板前的趣味合影",
    x: 43,
    y: 6,
    rot: -2.4,
    featured: true,
  },
  {
    id: "photo-04",
    no: "04",
    src: "/media/photos/photo-04.webp",
    width: 1440,
    height: 1043,
    chapter: "crew",
    label: "费县课堂 · 昂扬向上",
    alt: "城北小学支教团队在教室里的欢乐创意合影",
    x: 64,
    y: 5,
    rot: 4.1,
  },
  {
    id: "photo-05",
    no: "05",
    src: "/media/photos/photo-05.webp",
    width: 1080,
    height: 1440,
    chapter: "daily",
    label: "海边风大 · 随手自拍",
    alt: "晴日海边穿着黑色外套的轻松自拍",
    x: 81,
    y: 7,
    rot: -3.6,
  },
  {
    id: "photo-06",
    no: "06",
    src: "/media/photos/photo-06.webp",
    width: 1080,
    height: 1440,
    chapter: "daily",
    label: "干饭时刻 · 围兜就位",
    alt: "餐厅里戴着围兜准备吃大餐的近景自拍",
    x: 7,
    y: 34,
    rot: 4.8,
  },
  {
    id: "photo-07",
    no: "07",
    src: "/media/photos/photo-07.webp",
    width: 1440,
    height: 1081,
    chapter: "crew",
    label: "楼梯间 · 伙伴留影",
    alt: "与伙伴们在教学楼楼梯间的暖光合照",
    x: 26,
    y: 33,
    rot: -3.1,
  },
  {
    id: "photo-08",
    no: "08",
    src: "/media/photos/photo-08.webp",
    width: 1440,
    height: 960,
    chapter: "crew",
    label: "城北小学老师团",
    alt: "费县城北小学支教老师团集体合影",
    x: 47,
    y: 35,
    rot: 2.6,
  },
  {
    id: "photo-09",
    no: "09",
    src: "/media/photos/photo-09.webp",
    width: 1440,
    height: 1080,
    chapter: "field",
    label: "盛夏馈赠 · 拎着大西瓜",
    alt: "支教期间在蓝天下提着大西瓜开心合影",
    x: 68,
    y: 32,
    rot: -4.2,
    featured: true,
  },
  {
    id: "photo-10",
    no: "10",
    src: "/media/photos/photo-10.webp",
    width: 664,
    height: 1440,
    chapter: "field",
    label: "泾县三格 · 文物与扇窗",
    alt: "泾县调研三格竖版拼图：古建室内、草帽合影与山间扇窗",
    x: 84,
    y: 34,
    rot: 3.4,
  },
  {
    id: "photo-11",
    no: "11",
    src: "/media/photos/photo-11.webp",
    width: 1440,
    height: 1001,
    chapter: "crew",
    label: "我努力 我坚持",
    alt: "支教队在教室标语下的微笑大合影",
    x: 5,
    y: 64,
    rot: -2.8,
  },
  {
    id: "photo-12",
    no: "12",
    src: "/media/photos/photo-12.webp",
    width: 1440,
    height: 957,
    chapter: "crew",
    label: "这个夏天 · 一起成长",
    alt: "费县支教队在手绘黑板报前的全体合影",
    x: 24,
    y: 63,
    rot: 3.7,
    featured: true,
  },
  {
    id: "photo-13",
    no: "13",
    src: "/media/photos/photo-13.webp",
    width: 1106,
    height: 1440,
    chapter: "daily",
    label: "冬夜羽绒 · 裹紧防寒",
    alt: "冬夜里裹着白色厚羽绒服帽子的可爱自拍",
    x: 42,
    y: 65,
    rot: -4.4,
  },
  {
    id: "photo-14",
    no: "14",
    src: "/media/photos/photo-14.webp",
    width: 1440,
    height: 1080,
    chapter: "field",
    label: "太平湖上 · 乘风而行",
    alt: "在太平湖游船上穿着救生衣迎风留影",
    x: 58,
    y: 63,
    rot: 2.9,
  },
  {
    id: "photo-15",
    no: "15",
    src: "/media/photos/photo-15.webp",
    width: 1440,
    height: 1080,
    chapter: "field",
    label: "山景弧窗 · 并肩比心",
    alt: "团队成员在面向青山的落地弧形窗前比心合影",
    x: 76,
    y: 62,
    rot: -3.2,
  },
  {
    id: "photo-16",
    no: "16",
    src: "/media/photos/photo-16.webp",
    width: 1440,
    height: 1080,
    chapter: "crew",
    label: "书架一角 · 课后小聚",
    alt: "实践团队在满墙书架前的轻松合照",
    x: 68,
    y: 18,
    rot: -1.8,
  },
];

const chapters = [
  {
    key: "field" as const,
    no: "01",
    en: "FIELD & SUMMER",
    zh: "山野与支教",
    note: "从安徽泾县的山水古村到山东费县的盛夏课堂，把脚步留在真实的土地上。",
  },
  {
    key: "crew" as const,
    no: "02",
    en: "CREW & CLASSROOM",
    zh: "队友与伙伴",
    note: "一群认真又好玩的同行者，把紧张的筹备、授课和调研都过成了闪闪发光的日子。",
  },
  {
    key: "daily" as const,
    no: "03",
    en: "OFF-DUTY FRAMES",
    zh: "日常碎片",
    note: "脱下正式感之后的 ENFP 日常——赶地铁、干饭、吹海风、裹羽绒服。",
  },
];

type CardTransform = { dx: number; dy: number; rot: number; z: number };

function createInitialMap(): Record<string, CardTransform> {
  const map: Record<string, CardTransform> = {};
  sensenPhotos.forEach((p, idx) => {
    map[p.id] = { dx: 0, dy: 0, rot: p.rot, z: idx + 1 };
  });
  return map;
}

function AlbumModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filmTrackRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<AlbumMode>("polaroid");
  const [tidyGrid, setTidyGrid] = useState(false);
  const [transforms, setTransforms] = useState<Record<string, CardTransform>>(createInitialMap);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilmIndex, setActiveFilmIndex] = useState(0);
  const topZRef = useRef(sensenPhotos.length + 5);
  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origDx: number;
    origDy: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const el = dialogRef.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  // Preload adjacent lightbox images
  useEffect(() => {
    if (lightboxIndex === null) return;
    [lightboxIndex + 1, lightboxIndex - 1].forEach((idx) => {
      const target = sensenPhotos[idx];
      if (!target) return;
      const img = new window.Image();
      img.src = target.src;
    });
  }, [lightboxIndex]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setLightboxIndex((i) => (i === null ? null : Math.min(i + 1, sensenPhotos.length - 1)));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setLightboxIndex((i) => (i === null ? null : Math.max(i - 1, 0)));
      } else if (e.key === "Escape") {
        e.preventDefault();
        setLightboxIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const handleShuffle = useCallback(() => {
    setTidyGrid(false);
    setTransforms(() => {
      const next: Record<string, CardTransform> = {};
      sensenPhotos.forEach((p, idx) => {
        const jitterX = Math.round((Math.random() - 0.5) * 44);
        const jitterY = Math.round((Math.random() - 0.5) * 32);
        const jitterRot = Number(((Math.random() - 0.5) * 11).toFixed(1));
        next[p.id] = { dx: jitterX, dy: jitterY, rot: jitterRot, z: idx + 1 };
      });
      return next;
    });
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    if (tidyGrid) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    topZRef.current += 1;
    const current = transforms[id] ?? { dx: 0, dy: 0, rot: 0, z: 1 };
    const nextZ = topZRef.current;
    setTransforms((prev) => ({
      ...prev,
      [id]: { ...current, z: nextZ },
    }));
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origDx: current.dx,
      origDy: current.dy,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>, id: string) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== id) return;
    const deltaX = e.clientX - drag.startX;
    const deltaY = e.clientY - drag.startY;
    if (Math.hypot(deltaX, deltaY) > 6) {
      drag.moved = true;
    }
    if (!drag.moved) return;
    setTransforms((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        dx: drag.origDx + deltaX,
        dy: drag.origDy + deltaY,
      },
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>, id: string, index: number) => {
    const drag = dragRef.current;
    if (drag && drag.id === id) {
      const wasClick = !drag.moved;
      dragRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (wasClick) {
        setLightboxIndex(index);
      }
    } else if (tidyGrid) {
      setLightboxIndex(index);
    }
  };

  const scrollToFilmFrame = (index: number) => {
    setActiveFilmIndex(index);
    const track = filmTrackRef.current;
    const target = track?.querySelector<HTMLElement>(`[data-film-index="${index}"]`);
    target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const handleFilmWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const track = filmTrackRef.current;
    if (!track) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      track.scrollLeft += e.deltaY * 1.15;
    }
  };

  const handleFilmScroll = () => {
    const track = filmTrackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let minDiff = Infinity;
    track.querySelectorAll<HTMLElement>("[data-film-index]").forEach((el) => {
      const rect = el.getBoundingClientRect();
      const elCenter = rect.left + rect.width / 2;
      const diff = Math.abs(elCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        closest = Number(el.dataset.filmIndex);
      }
    });
    setActiveFilmIndex(closest);
  };

  const activePhoto = lightboxIndex !== null ? sensenPhotos[lightboxIndex] : null;

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${mode === "editorial" ? styles.editorialTheme : ""}`}
      aria-labelledby="sensen-album-title"
      onCancel={(e) => {
        if (lightboxIndex !== null) {
          e.preventDefault();
          setLightboxIndex(null);
        }
      }}
      onClose={onClose}
    >
      <div className={styles.shell}>
        <header className={styles.topbar}>
          <div className={styles.brandGroup}>
            <span className={styles.eyebrow}>OFF-DUTY · ENFP SIDE</span>
            <h2 id="sensen-album-title">
              Sensen 的照片集 <em>16 FRAMES</em>
            </h2>
          </div>

          <div className={styles.modeTabs} role="tablist" aria-label="切换相册视图模式">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "polaroid"}
              className={mode === "polaroid" ? styles.modeActive : ""}
              onClick={() => setMode("polaroid")}
            >
              拍立得桌面
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "editorial"}
              className={mode === "editorial" ? styles.modeActive : ""}
              onClick={() => setMode("editorial")}
            >
              反差画册
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "filmstrip"}
              className={mode === "filmstrip" ? styles.modeActive : ""}
              onClick={() => setMode("filmstrip")}
            >
              35mm 胶片
            </button>
          </div>

          <div className={styles.topActions}>
            {mode === "polaroid" && (
              <>
                <button
                  type="button"
                  className={styles.utilBtn}
                  onClick={() => setTidyGrid((v) => !v)}
                >
                  {tidyGrid ? "自由摊开" : "整齐排布"}
                </button>
                {!tidyGrid && (
                  <button type="button" className={styles.utilBtn} onClick={handleShuffle}>
                    重新摊开
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              autoFocus
              className={styles.closeBtn}
              onClick={() => dialogRef.current?.close()}
              aria-label="关闭照片集"
            >
              关闭 ×
            </button>
          </div>
        </header>

        {mode === "polaroid" && (
          <div className={styles.polaroidViewport}>
            <p className={styles.deskHint}>
              {tidyGrid
                ? "点击任意相纸查看大图 · 切换「自由摊开」可在桌面拖拽摆位"
                : "拖拽任意相纸自由摆位 · 点击相纸放大查看原图"}
            </p>
            <div className={`${styles.polaroidStage} ${tidyGrid ? styles.polaroidTidy : ""}`}>
              {sensenPhotos.map((photo, idx) => {
                const t = transforms[photo.id] ?? { dx: 0, dy: 0, rot: photo.rot, z: idx + 1 };
                const isTall = photo.height > photo.width * 1.4;
                return (
                  <div
                    key={photo.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`查看照片 ${photo.no}：${photo.label}`}
                    className={`${styles.polaroidCard} ${isTall ? styles.polaroidTall : ""}`}
                    style={
                      tidyGrid
                        ? { animationDelay: `${idx * 24}ms` }
                        : {
                            left: `${photo.x}%`,
                            top: `${photo.y}%`,
                            zIndex: t.z,
                            animationDelay: `${idx * 28}ms`,
                            transform: `translate3d(${t.dx}px, ${t.dy}px, 0) rotate(${t.rot}deg)`,
                          }
                    }
                    onPointerDown={(e) => handlePointerDown(e, photo.id)}
                    onPointerMove={(e) => handlePointerMove(e, photo.id)}
                    onPointerUp={(e) => handlePointerUp(e, photo.id, idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                  >
                    <div className={styles.polaroidImgWrap}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        draggable={false}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className={styles.polaroidMeta}>
                      <span>{photo.label}</span>
                      <b>#{photo.no}</b>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mode === "editorial" && (
          <div className={styles.editorialViewport}>
            <div className={styles.editorialIntro}>
              <div>
                <span className={styles.editorialTag}>ISSUE 01 · BEHIND THE SUIT</span>
                <h3>正装之外，<br />真实生活的 16 个切面。</h3>
              </div>
              <p>
                从南开园的日常碎片，到安徽泾县的山野与山东费县的盛夏教室——每一张照片背后，都是一次认真投入的相遇。点击任意画面可放大细看。
              </p>
            </div>

            {chapters.map((chapter) => {
              const items = sensenPhotos
                .map((p, index) => ({ photo: p, index }))
                .filter((x) => x.photo.chapter === chapter.key);
              return (
                <section key={chapter.key} className={styles.chapterSection}>
                  <div className={styles.chapterHead}>
                    <div>
                      <span className={styles.chapterNo}>{chapter.no}</span>
                      <span className={styles.chapterEn}>{chapter.en}</span>
                      <h4>{chapter.zh}</h4>
                    </div>
                    <p>{chapter.note}</p>
                  </div>
                  <div className={styles.editorialGrid}>
                    {items.map(({ photo, index }) => (
                      <button
                        key={photo.id}
                        type="button"
                        className={`${styles.editorialCard} ${photo.featured ? styles.editorialWide : ""}`}
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`放大查看 ${photo.label}`}
                      >
                        <div className={styles.editorialFrame}>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width={photo.width}
                            height={photo.height}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className={styles.editorialCaption}>
                          <span>FRAME {photo.no}</span>
                          <strong>{photo.label}</strong>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {mode === "filmstrip" && (
          <div className={styles.filmViewport}>
            <div className={styles.filmHintBar}>
              <span>35MM CONTACT REEL · 滚轮或左右滑动浏览 · 点击画面放大</span>
              <span>
                FRAME <b>{sensenPhotos[activeFilmIndex]?.no}</b> / 16 ·{" "}
                {sensenPhotos[activeFilmIndex]?.label}
              </span>
            </div>

            <div className={styles.filmRailWrap}>
              <div className={styles.sprockets} aria-hidden="true" />
              <div
                ref={filmTrackRef}
                className={styles.filmTrack}
                onWheel={handleFilmWheel}
                onScroll={handleFilmScroll}
              >
                {sensenPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    data-film-index={idx}
                    className={`${styles.filmFrame} ${activeFilmIndex === idx ? styles.filmFrameActive : ""}`}
                    onClick={() => {
                      if (activeFilmIndex === idx) {
                        setLightboxIndex(idx);
                      } else {
                        scrollToFilmFrame(idx);
                      }
                    }}
                    aria-label={`胶片第 ${photo.no} 帧：${photo.label}`}
                  >
                    <div className={styles.filmCode}>
                      <span>SENSEN 400</span>
                      <span>{photo.no}A</span>
                    </div>
                    <div className={styles.filmPicture}>
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className={styles.filmLabel}>
                      <span>{photo.label}</span>
                      <em>↗ 大图</em>
                    </div>
                  </button>
                ))}
              </div>
              <div className={styles.sprockets} aria-hidden="true" />
            </div>

            <div className={styles.filmMiniBar} aria-label="胶片快速索引">
              {sensenPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className={`${styles.miniThumb} ${activeFilmIndex === idx ? styles.miniThumbActive : ""}`}
                  onClick={() => scrollToFilmFrame(idx)}
                  aria-label={`跳到第 ${photo.no} 张`}
                >
                  <img src={photo.src} alt="" loading="lazy" decoding="async" />
                  <span>{photo.no}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activePhoto && lightboxIndex !== null && (
          <div
            className={styles.lightbox}
            role="region"
            aria-label="照片大图预览"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <div className={styles.lightboxBar}>
              <span>
                FRAME {activePhoto.no} / 16 · <strong>{activePhoto.label}</strong>
              </span>
              <button type="button" onClick={() => setLightboxIndex(null)}>
                返回相册 ×
              </button>
            </div>
            <div className={styles.lightboxStage}>
              <img src={activePhoto.src} alt={activePhoto.alt} />
            </div>
            <div className={styles.lightboxNav}>
              <button
                type="button"
                disabled={lightboxIndex === 0}
                onClick={() => setLightboxIndex(Math.max(0, lightboxIndex - 1))}
              >
                ← 上一张
              </button>
              <span>
                {activePhoto.no} / {String(sensenPhotos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                disabled={lightboxIndex === sensenPhotos.length - 1}
                onClick={() => setLightboxIndex(Math.min(sensenPhotos.length - 1, lightboxIndex + 1))}
              >
                下一张 →
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function PortraitAlbumTrigger() {
  const [open, setOpen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + 16;
    const y = e.clientY - rect.top + 16;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <>
      <div className={`portrait-wrap ${styles.portraitHost} ${hovering ? styles.isHovering : ""}`}>
        {/* 3 tilted peek polaroids tucked behind the formal portrait */}
        <div className={styles.peekLayer} aria-hidden="true">
          <div className={`${styles.peekCard} ${styles.peekOne}`}>
            <img src="/media/photos/photo-01.webp" alt="" loading="lazy" decoding="async" />
          </div>
          <div className={`${styles.peekCard} ${styles.peekTwo}`}>
            <img src="/media/photos/photo-09.webp" alt="" loading="lazy" decoding="async" />
          </div>
          <div className={`${styles.peekCard} ${styles.peekThree}`}>
            <img src="/media/photos/photo-14.webp" alt="" loading="lazy" decoding="async" />
          </div>
        </div>

        <button
          type="button"
          className={styles.portraitButton}
          onClick={() => setOpen(true)}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onMouseMove={handleMouseMove}
          aria-label="点击查看 Sensen 的照片集（共 16 张）"
        >
          <div className="portrait-frame">
            <img src="/media/sen-zhang.jpg" alt="张森个人彩色证件照" width="1240" height="1772" />
          </div>
          <div ref={cursorRef} className={styles.cursorPill} aria-hidden="true">
            <i>✦</i>
            <span>点击查看 Sensen 的照片集</span>
            <b>16</b>
          </div>
          <span className={styles.mobileBadge} aria-hidden="true">
            照片集 · 16 ↗
          </span>
        </button>

        <div className="portrait-caption">
          <span>SEN ZHANG · CLICK FOR ALBUM</span>
          <span>2006 — NOW</span>
        </div>
      </div>

      {open && <AlbumModal onClose={() => setOpen(false)} />}
    </>
  );
}
