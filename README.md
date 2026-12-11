# Jayson · 王子壕个人作品集（B3）

以「技术 × 艺术 × 文化」为主线的单页在线作品集，部署在 GitHub Pages。项目为纯静态站点，不需要构建步骤、不需要后端服务、不需要数据库密钥；打开页面即可浏览五件作品、查看设计过程与 200 字总结，并使用底部共享留言板。

**线上地址**：https://jays0n0223.github.io/Jayson/

---

## 1. 作业要求对应

本仓库对应 ATB-507 期末个人作品集（网站）提交要求：

| 作业要求 | 在本项目中的落点 |
| --- | --- |
| 线上可浏览的作品成品 | 五件作品均含可浏览的页面内成品：Air 包装视觉、WebGL 3D 名片、共享留言板、可复用设计系统、文化现场说明页 |
| 设计过程：草图 / 交互逻辑 / 关键参数 / 调试记录 | 每件作品的「设计过程」四格，见 `index.html` 中的 `.process-grid` |
| 200 字总结 | 每件作品末尾的 `.work-summary`，分别对应 Work 01–05 |
| 技术 + 艺术 + 文化整合 | 页面以 `#thread` 创作脉络串起五件作品，从「能不能做出来」走到「为谁而做」 |
| GitHub Pages 部署 | `main` 分支根目录即站点根目录，已开启 Pages |
| 完整页面截图 | 见本文第 6 节的截图方法 |

最终提交只需提供本仓库链接与线上地址；截图用于 Moodle 提交。

---

## 2. 功能特点

- **五件作品的连续叙事**：技术（3D、留言数据层）→ 艺术（视觉系统、包装）→ 文化（现场实践），不是孤立的项目卡片堆砌。
- **每件作品都可核对**：成品、用户洞察、草图与交互逻辑、关键参数、调试记录、200 字总结按统一结构排列。
- **真实可交互的 3D 名片**：基于 `@google/model-viewer` 加载 `lightning_mcqueen_xbox_360.glb`，可拖动旋转、滚轮缩放、自动展示；模型加载失败时名牌与姓名仍完整可见。
- **无需后端的共享留言板**：线上默认用 GitHub Issues（`guestbook` 标签）作为数据层，匿名读取、访客在 GitHub 上确认发布；页面提供手动刷新、页面切回自动同步与低频轮询。
- **纯静态、零构建**：所有 HTML / CSS / JS 内联在 `index.html`，无需 npm、无需打包；外链资源失败不会导致白屏。
- **响应式与可访问性**：900px 以下侧栏堆叠、内容单列；720px 以下 Hero 单列、导航横向滑动；支持键盘导航、语义标签与 `prefers-reduced-motion`。
- **设计系统与页面同步**：`DESIGN_SYSTEM.md` 记录色值、CSS 变量、组件和断点，与页面实际令牌保持一致。

---

## 3. 目录结构

```
Jayson/
├── index.html                        # 站点首页：全部作品内容、样式与交互
├── DESIGN_SYSTEM.md                  # 设计系统规范：令牌、组件、响应式、作品映射
├── guestbook-config.js               # 可选留言模式配置（默认留空，使用 GitHub Issues）
├── server.js                         # 本地开发用静态服务 + 留言 API（仅本地预览需要）
├── lightning_mcqueen_xbox_360.glb    # Hero 与 Work 02 使用的 3D 模型
└── README.md                         # 本文件
```

`data/` 目录由 `server.js` 在本地运行时自动生成，用于保存本地模式留言，不需要提交到仓库。

---

## 4. 本地预览

直接双击 `index.html` 可以浏览全部内容；留言板在 `file://` 模式下仅作本地展示。若需要测试留言板的本地 API：

```bash
node server.js
# 打开 http://localhost:3000
```

本地模式留言保存在自动生成的 `data/guestbook.json`，不会同步给线上访客。

---

## 5. 部署方式

站点已部署在 GitHub Pages，source 为 `main` 分支根目录。更新方式：

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

推送后 GitHub Pages 通常会在 1–2 分钟内更新。若需重新配置：进入仓库 **Settings → Pages → Build and deployment**，将 Source 设为 **Deploy from a branch**，Branch 选 `main`、目录选 `/ (root)`，保存即可。

### 留言板模式说明

线上默认使用 GitHub Issues，无需数据库与密钥：

- 读取：`GET https://api.github.com/repos/JAYS0N0223/Jayson/issues?labels=guestbook`
- 发布：页面生成预填的 `issues/new` 链接，访客在 GitHub 确认提交；带 `guestbook` 标签的 issue 即为留言。
- 管理：在仓库 Issues 中关闭或删除对应 issue 即可下架留言。
- 频率：仅在页面可见时约每 120 秒同步一次，并提供手动刷新，低于 GitHub 匿名接口每小时 60 次的限制。
- 草稿：未发布的留言暂存于浏览器 localStorage，刷新页面可恢复；同步成功后自动清除。

可选切换为 Supabase（访客无需 GitHub 账号）：在 Supabase 创建 `guestbook` 表并允许匿名读取/插入，然后把项目 URL 与 **anon public key** 填入 `guestbook-config.js`。只填 anon public key，不要填 `service_role` key。未配置时页面自动保持 GitHub Issues 模式。

---

## 6. 生成提交用完整页面截图

推荐用 Chrome / Edge 打开线上地址，按 `Cmd + Option + I` 打开开发者工具，再按 `Cmd + Shift + P`，输入 `Capture full size screenshot` 并回车。截图会保存到默认下载目录。

无头浏览器方式：

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars --no-sandbox \
  --window-size=1440,1200 --virtual-time-budget=8000 \
  --screenshot=portfolio-full.png \
  https://jays0n0223.github.io/Jayson/
```

> `--screenshot` 生成的是当前视口截图；若需要整页长图，优先使用开发者工具的 `Capture full size screenshot`。

---

## 7. 设计与技术说明

- 视觉：Apple 风格中性底色、单一蓝色强调色、大圆角、半透明面板、轻交互反馈。
- 字体：系统字体栈，中文优先 PingFang SC，无需下载字体文件。
- 动效：滚动进场仅在支持 `IntersectionObserver` 且未开启「减少动态效果」时启用；脚本失效时内容仍完整可见。
- 外部资源：3D 模型与 Unsplash 现场照片使用懒加载与 `preconnect`；不可用时保留文字与版式说明，不影响提交展示。
- 个人信息与简历主题沿用原站点，未在优化中改动姓名、电话、邮箱、教育和工作经历。
