import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("app/portfolio-data.ts", root), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { archiveWorks, teachingArticles, jingxianArticles, recentExperiences } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`,
);

test("archive has unique works and all supplied articles", () => {
  assert.ok(archiveWorks.length >= 30);
  assert.equal(new Set(archiveWorks.map((work) => work.id)).size, archiveWorks.length);
  assert.equal(teachingArticles.length, 7);
  assert.equal(jingxianArticles.length, 6);
  for (const work of archiveWorks) {
    assert.ok(work.title && work.description && work.category);
    assert.ok(work.video || work.slides?.length || work.href || work.internalHref);
  }
  assert.equal(new Set(teachingArticles.map((work) => work.href)).size, 7);
  assert.ok(recentExperiences.some((item) => item.title.includes("金融街证券")));
  assert.ok(recentExperiences.some((item) => item.title.includes("BankMind")));
});

test("every referenced local asset exists, is nonempty and below GitHub's file limit", async () => {
  const paths = archiveWorks
    .flatMap((work) => [work.image, work.video, work.href, ...(work.slides ?? [])])
    .filter((path) => path?.startsWith("/media/"));
  for (const path of paths) {
    const info = await stat(new URL(`public${path}`, root));
    assert.ok(info.size > 100, path);
    assert.ok(info.size < 100 * 1024 * 1024, path);
  }
});

test("original works and external destinations remain available", async () => {
  const combined =
    (await readFile(new URL("app/page.tsx", root), "utf8")) +
    "\n" +
    source;
  for (const text of [
    "https://jingxian-life-platform.vercel.app/",
    "https://redclass.me/",
    "https://b23.tv/5cBCZnB",
    "/media/children-poetry.pdf",
    "nankai.feishu.cn",
    "weixin.qq.com/sph/AIp8jc5tUw",
  ]) {
    assert.ok(combined.includes(text), text);
  }
  const viewer = await readFile(new URL("app/work-collection.tsx", root), "utf8");
  assert.ok(viewer.includes("<dialog"));
  assert.ok(viewer.includes("showModal"));
  assert.ok(viewer.includes("aria-pressed"));
  assert.ok(viewer.includes('preload="metadata"'));
  assert.ok(viewer.includes("https://b23.tv/HBaMTcO"));
});

test("live page server-renders updated portfolio without starter content", { skip: !process.env.TEST_URL }, async () => {
  const response = await fetch(process.env.TEST_URL);
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const text of ["KEEP", "GOING", "金融街证券", "BankMind", "沂脉相书", "执灯而行", "新华网合作思政视频"]) {
    assert.ok(html.includes(text), text);
  }
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview/);
});
