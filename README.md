# SEN ZHANG Portfolio

张森的个人作品集网站，展示商业分析、内容传播、数字产品、社会实践与教育项目。

## Local development

```bash
npm install
npm run dev
```

访问 `http://localhost:3000` 查看本地预览。

## Production build

```bash
npm run build
npm run start
```

主构建使用 Next.js，可直接导入 Vercel。

项目同时保留 Vinext 构建作为备用：

```bash
npm run dev:vinext
npm run build:vinext
```

## 作品内容维护

- `app/portfolio-data.ts`：新增作品、分类、资源链接及精选经历。加入一条记录即可进入作品库，分类数量自动更新。
- `app/work-collection.tsx`：费县支教专题、作品筛选、视频与幻灯片弹窗。
- `app/page.tsx`：主页及原有项目；泾县旧推送与延伸作品保留在可展开的归档中。
- `public/media/archive/`：用于发布的压缩视频、原始文章封面、幻灯片图片及公开报告。

视频只在打开预览时加载，不自动播放。PPT 使用逐页图片预览，支持方向键、翻页按钮和 Escape 关闭；PDF 新窗口阅读，DOCX 下载阅读。保留源文件，不覆盖原稿。

`新增资源/` 为本地资料库，已从 Git 排除。证件、实习证明、含其他成员联系方式的立项书不直接公开。新增材料请先核查个人信息与公开授权，再复制到 public。未找到独立的“书信传爱”视频，暂未创建占位作品。

## 验证

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

启动服务后设置 `TEST_URL=http://localhost:3000` 再运行 `npm test`，可额外检查服务端页面。生产构建使用 Next.js 内置 webpack，避免当前 Turbopack 字体解析问题；字体仍由 next/font 统一托管。
