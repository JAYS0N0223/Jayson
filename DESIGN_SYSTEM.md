# Apple 风个人网页设计系统 · Jayson / CV

> 本文描述的是 `index.html` **线上实际运行**的实现。所有令牌值、类名、断点均与代码一致，
> 「2.1 可复制 CSS 变量块」可直接粘贴复用；改动代码时请同步更新本文。

## 1. 设计目标与原则

核心：高级、简洁、可信、专业。适用于个人简历 / 作品集 / 个人品牌页。

- 中性色为主（白 / 灰 / 黑），仅 1 个蓝色强调色 `#0071e3`
- 内容优先，视觉只辅助信息结构；先内容后装饰
- 圆角与留白优先，层级为 标题 > 副标题 > 说明文 > 标签
- 轻交互反馈，不喧宾夺主；移动端动画不能影响可读性
- 层级清晰、适度留白、hover 只做温和反馈

---

## 2. 设计令牌（Design Tokens）

### 2.1 可复制 CSS 变量块（与 `index.html` 的 `:root` 完全一致）

```css
:root {
  --bg: #f5f5f7;
  --bg-strong: #eff1f4;
  --panel: rgba(255,255,255,0.72);
  --panel-strong: #ffffff;
  --line: rgba(29,29,31,0.12);
  --text: #1d1d1f;
  --muted: #696a70;
  --soft: #8a8a8e;
  --accent: #0071e3;
  --accent-soft: rgba(0,113,227,0.09);
  --shadow: 0 24px 60px rgba(29,29,31,0.1);
  --display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif;
  --sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "PingFang SC", sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

### 2.2 色板与用途

| 令牌 | 值 | 用途 |
| --- | --- | --- |
| `--bg` | `#f5f5f7` | 页面底色（渐变起点） |
| `--bg-strong` | `#eff1f4` | 备用深底色 |
| `--panel` | `rgba(255,255,255,0.72)` | 半透明面板 |
| `--panel-strong` | `#ffffff` | 实白面板 |
| `--line` | `rgba(29,29,31,0.12)` | 分隔线、边框 |
| `--text` | `#1d1d1f` | 主文字 / 主按钮底 |
| `--muted` | `#696a70` | 副标题、说明文 |
| `--soft` | `#8a8a8e` | 时间、备注、占位 |
| `--accent` | `#0071e3` | 强调色、focus 环 |
| `--accent-soft` | `rgba(0,113,227,0.09)` | 强调色浅底 |
| `--shadow` | `0 24px 60px rgba(29,29,31,0.1)` | 大面积柔和阴影 |

页面背景不是纯色，而是两层径向渐变 + 一层线性渐变：

```css
body {
  background:
    radial-gradient(circle at top left, rgba(0,113,227,0.08), transparent 25%),
    radial-gradient(circle at right center, rgba(29,29,31,0.04), transparent 18%),
    linear-gradient(180deg, #f5f5f7 0%, #f1f1f4 100%);
  color: var(--text);
  font-family: var(--sans);
  line-height: 1.7;
}
```

### 2.3 字体、圆角、留白

- 字体：`--display`（大标题）、`--sans`（正文）、`--mono`（时间 / 编号 / 标签）
- 圆角：`16px` 常规卡片 → `18px` 留言条目 → `22px` 图片区 / 表单 → `28px` section 主卡片 → `30px` hero 名牌面板 → `999px` 导航 / 标签 pill
- 留白尺度：`8 / 12 / 16 / 20 / 24 / 28 / 32 / 40 / 52 / 72 / 96`
- 常用关系：章节 padding `28px`、卡片间距 `18px`、hero 上下 `84px / 56px`、侧栏与内容 gap `72px`

---

## 3. 版式系统

- 最大内容宽度 `1200px`，页面左右 padding `28px`（移动端 `18px`）
- 两栏：`240px` sidebar + `minmax(0, 1fr)` content，间距 `72px`
- hero 两栏：`minmax(0, 1.2fr)` + `minmax(260px, 0.78fr)`，间距 `56px`
- 最小模块单元为 `<section class="content-card">`

结构顺序：Portfolio / B3 标识 → 主导航 → Hero → Sidebar + Content（8 个 section）→ Footer。

八个 section 依次为：创作脉络 → Air 便携包装 → 3D 实时名片 → 共享留言板 → Apple 风设计系统 → 文化现场 → 关于与联系 → 留言板。

---

## 4. 组件系统（概念名 ↔ 实际 class）

| 概念 | 实际 class | 要点 |
| --- | --- | --- |
| TopBar | `.site-header` / `.brand` / `.date-label` | 底部分隔线，`date-label` 由 `document.lastModified` 自动更新 |
| Navigation | `.topnav a` | sticky + 毛玻璃，pill `999px`，hover / active 共用高亮 |
| HeroBlock | `.hero` / `.hero-panel` / `.panel-core` | 大标题 `clamp(52px, 7vw, 96px)`，黑色立体名牌 + 3D 模型 |
| SidePanel | `.sidebar` / `.sidebar-block` / `.note-box` / `.side-nav` | `position: sticky; top: 78px` |
| SectionCard | `.content-card` / `.card-header` | 半透明白 + `backdrop-filter: blur(10px)` + `28px` 圆角 |
| TimelineEntry | `.timeline-item` / `.time` / `.timeline-body` | 左 `170px` 日期 / 右详情，条目间 1px 分隔 |
| ProjectCard | `.project-grid` / `.project-card` / `.project-stat` | 两列网格，`--accent-soft` 徽标 |
| TagPill | `.tag` / `.skill-item` | `999px` / `16px` 圆角，`::before` 加 `+` 装饰 |
| Guestbook | `.guestbook-form` / `.guestbook-entry` / `.guestbook-refresh` | 表单 + 列表两栏，见第 7 节 |
| WorkCard | `.work-head` / `.work-artifact` / `.work-summary` | 作品说明页容器，成品区 + 过程四格 + 作品说明 |
| ProcessGrid | `.process-grid` / `.process-item` / `.param-grid` / `.param` | 用户洞察、草图与交互逻辑、关键参数、调试记录 |
| Thread | `.thread` / `.thread-node` / `.thread-note` | 技术 → 艺术 → 文化的作品叙事线 |
| TokenSwatch | `.token-row` / `.token-swatch` / `.code-block` | 色板与可复制 CSS 变量片段 |
| Footer | `footer` | 两端对齐，mono 小字大写 |

可直接复用的组件片段：

```css
.topnav a {
  border-radius: 999px;
  padding: 8px 14px;
  transition: all .2s ease;
}
.content-card {
  border: 1px solid rgba(29,29,31,0.08);
  border-radius: 28px;
  background: rgba(255,255,255,0.42);
  backdrop-filter: blur(10px);
}
.project-stat {
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
  font-size: 12px;
}
```

---

## 5. 交互系统

- hover：导航轻微上浮 + 白底、卡片阴影加深、图片 `scale(1.04)`、名牌 `pointermove` 视差
- 滚动动画（**fade-up 已真实启用**）：JS 确认支持 `IntersectionObserver` 后给 `<body>` 加 `.reveal-ready`，卡片初始 `opacity: 0; translateY(22px)`，进入视口加 `.is-visible` 变为 `opacity: 1; translateY(0)`，时长 `0.7s`，曲线 `cubic-bezier(0.2, 0.8, 0.2, 1)`
- 导航高亮：第二个 `IntersectionObserver`（`rootMargin: -20% 0px -55% 0px`）+ `setCurrentLink()` 同步 `.topnav` 与 `.side-nav`
- 降级保护：不支持 `IntersectionObserver`、用户开启 `prefers-reduced-motion: reduce`，或 URL 带 `?snapshot=1` 时，卡片直接显示、视差与动画全部关闭；`html { scroll-behavior: auto }`（`?snapshot=1` 用于生成网页快照存档）
- 统一时长 `200–700ms`，不使用高强度 / 闪烁式动画

```css
body.reveal-ready .content-card { opacity: 0; transform: translateY(22px); }
body.reveal-ready .content-card.is-visible { opacity: 1; transform: translateY(0); }
@media (prefers-reduced-motion: reduce) {
  body.reveal-ready .content-card { opacity: 1; transform: none; }
}
```

---

## 6. 响应式系统

| 断点 | 行为 |
| --- | --- |
| `> 900px` | 两栏布局，sidebar sticky；hero / feature / project / skill / guestbook 均保持多列 |
| `<= 900px` | `.main-grid` 单列，sidebar 静态；`feature-grid` / `project-grid` / `skill-grid` / `guestbook-layout` 改单列 |
| `<= 720px` | 页面 padding `18px`，hero 单列，`timeline-item` 单列，footer 纵向堆叠，标题适度缩小 |

导航始终 `flex-wrap`，保持点击区域足够大。

---

## 7. 作品集内容结构

每件作品统一包含三项，对应作业要求：

| 组成 | 页面实现 |
| --- | --- |
| 作品成品 | `.work-artifact`，可浏览 / 可交互 / 可播放；共享留言板的成品即页面底部 `#guestbook` |
| 设计过程 | `.process-grid` 四格：用户洞察、草图与交互逻辑、关键参数、调试记录；参数另用 `.param-grid` 量化 |
| 200 字总结 | `.work-summary`，每件一段作品说明 |

五件作品沿「技术 → 艺术 → 文化」串联：3D 名片 / 共享留言板 / 设计系统解决"能不能做出来"，Air 包装与视觉系统解决"怎样被看见"，文化现场回到"为谁而做"。

## 8. 留言板与 3D 资源

### 8.1 三种运行模式（按优先级自动判定）

| 模式 | 触发条件 | 共享范围 |
| --- | --- | --- |
| `local` | `file://` 或 `localhost` / `127.0.0.1` | 仅本机，用 `server.js` 的 `/api/guestbook`，数据存 `data/guestbook.json` |
| `supabase` | `guestbook-config.js` 填了有效 `.supabase.co` 地址 + anon key | 实时共享，访客无需账号 |
| `github`（默认） | 其余情况，即线上 GitHub Pages | **共享**，留言存在本仓库 GitHub Issues |

### 8.2 GitHub Issues 模式的数据约定

- 读取：`GET https://api.github.com/repos/JAYS0N0223/Jayson/issues?state=open&sort=created&direction=desc&per_page=100`
- 过滤：标题以 `[留言]` 开头、且不是 PR；取前 30 条
- 标题 = `[留言] {称呼}`，正文 = 留言内容；页面用 `textContent` 渲染，不执行 HTML
- 发布：`issues/new?title=...&body=...&labels=guestbook` 预填链接，访客在 GitHub 确认提交
- 同步：首次加载、页面重新可见（`visibilitychange`）、每 `120s` 轮询（仅页面可见）、手动「刷新留言」；`15s` 节流避免打满匿名额度 `60 次/小时`
- 管理：在仓库 Issues 中关闭对应 issue 即下架留言
- 草稿：`localStorage` 的 `jayson-guestbook-draft` 只用于恢复未发布内容，**不冒充共享数据**

### 8.3 资源加载

- `model-viewer@4.1.0` 从 unpkg 以 `type="module"` 加载，`loading="lazy"` 延迟拉取 2.1MB 的 `.glb`
- 两张 Unsplash 图片 `loading="lazy" decoding="async"`
- `<link rel="preconnect">` 预连 unpkg / images.unsplash.com / api.github.com
- 3D 或图片加载失败不影响名牌与正文排版

---

## 9. 不建议做的事

大面积强烈色块、过多层叠阴影、复杂多彩动画、过长行文区块；不要把 `service_role` 等长期密钥写进前端文件。

---

## 10. 一句话总结

让内容像产品一样被精心包装，但不失真实感与专业度；所有视觉规范都能在 `index.html` 里找到对应实现。
