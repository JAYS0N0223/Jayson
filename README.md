# Jayson · 王子壕个人作品集（B3）

Apple 风格的单页在线作品集，整合「技术 + 艺术 + 文化」系列实践，纯静态、无需构建，部署在 GitHub Pages。

**线上地址**：https://jays0n0223.github.io/Jayson/

## 文件结构

| 文件 | 说明 |
| --- | --- |
| `index.html` | 作品集主页，包含全部 HTML / CSS / JS |
| `DESIGN_SYSTEM.md` | 设计系统规范（色板、字体、组件、响应式） |
| `guestbook-config.js` | 可选的 Supabase / 本地后端配置 |
| `server.js` | 本地开发用的静态服务 + 留言板 API |
| `data/guestbook.json` | 本地后端模式下的留言数据 |
| `lightning_mcqueen_xbox_360.glb` | Hero 区的 3D 模型 |
| `page.html` | 历史版本，仅保留跳转，不再维护 |

## 作品集内容

五件作品沿「技术 → 艺术 → 文化」展开，每件都含**可浏览成品、设计过程四格（用户洞察 / 草图与交互逻辑 / 关键参数 / 调试记录）、200 字总结**：

| # | 作品 | 成品 |
| --- | --- | --- |
| 01 | Air｜流浪猫粮便携包装 | 品牌与包装视觉（纯 CSS）+ 响应式展示说明 |
| 02 | 闪电麦昆｜WebGL 实时名片 | 可拖动缩放的 3D 模型 |
| 03 | 共享留言板｜把 Issues 当数据层 | 页面底部可直接使用的留言板 |
| 04 | Apple 风设计系统｜可复用令牌 | 色板与 CSS 变量片段 + `DESIGN_SYSTEM.md` |
| 05 | 文化现场｜从排练室到节庆舞台 | 现场影像与作品说明页 |

## 留言板如何工作

默认使用 **GitHub Issues**（`guestbook` 标签）作为共享存储，不需要数据库、不需要密钥、不需要服务器：

- 读取：`GET https://api.github.com/repos/JAYS0N0223/Jayson/issues?labels=guestbook`，匿名可读且允许跨域。
- 发布：页面生成预填的 `issues/new` 链接，访客在自己的 GitHub 账号下确认提交；提交后页面自动刷新即可看到。
- 管理：在仓库 Issues 里关闭或删除对应 issue 即可下架留言。
- 匿名读取限额 60 次 / 小时 / IP，页面仅在可见时每 60 秒刷新一次，并提供手动刷新按钮。

如需「无需 GitHub 账号」的无缝表单，可填写 `guestbook-config.js` 中的 Supabase 配置，页面会优先使用 Supabase；未配置时自动回退到 GitHub Issues。

### 可选：切换到 Supabase（访客无需 GitHub 账号）

1. 在 Supabase SQL Editor 执行：

```sql
create table guestbook (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 24),
  message text not null check (char_length(message) <= 240),
  created_at timestamptz not null default now()
);
alter table guestbook enable row level security;
create policy "public read" on guestbook for select using (true);
create policy "public insert" on guestbook for insert with check (true);
```

2. 把项目 URL 和 **anon public key** 填入 `guestbook-config.js`，提交后页面自动切换模式。
   安全提示：只填 anon public key，不要填 `service_role` key。

## 网页快照存档

提交作业需附完整页面截图。访问 `https://jays0n0223.github.io/Jayson/?snapshot=1` 可关闭进场动画，便于截取无过渡态的完整长图；仓库中不包含截图文件，快照请单独保存提交。

## 本地预览

```bash
node server.js
# 打开 http://localhost:3000
```

本地模式会用 `data/guestbook.json` 保存留言，适合调试界面，不与其他访客共享。
