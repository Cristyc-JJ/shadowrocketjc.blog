# 上线前本地构建与验收审计报告

**站点**：`https://shadowrocketjc.blog/`（小火箭机场推荐）  
**审计日期**：2026-12-14  
**状态**：本地构建、静态审计与 10 视口真实浏览器检查均通过（未部署生产环境、未修改 DNS、未推送远程）。

## 一、构建与静态检查结果

| 检查项 | 执行命令 | 结果 |
| --- | --- | --- |
| 类型与 Astro 检查 | `npm.cmd run check`（`astro check && tsc --noEmit`） | 33 个文件，**0 errors, 0 warnings, 0 hints** |
| 生产构建与搜索索引 | `npm.cmd run build`（`astro build && pagefind --site dist`） | 生成 **64 个静态 HTML 页面**；Pagefind 索引 **64 个页面 / 7579 词（zh-cn）** |
| 自动化全站审计 | `npm.cmd run audit`（`node scripts/audit-site.mjs`） | **0 errors, 0 warnings**（校验了 Title、Meta Description、Canonical、H1、JSON-LD、`img alt`、站内链接、Sitemap、Robots、RSS 与 Pagefind 资源） |
| Sitemap & Robots | `dist/sitemap-index.xml`、`dist/sitemap-0.xml`、`dist/robots.txt` | `sitemap-0.xml` 收录 **63 个公开 URL**（已排除 404），`robots.txt` 允许抓取并声明 Sitemap |

## 二、真实浏览器与多视口验收

在本地 `astro preview --port 4321` 下完成真实浏览器实测：

- **Console & Network**：首页、`/brands/bianyuanjiedian/`、`/tutorials/shadowrocket-tutorial/`、`/search/?q=边缘节点` 均返回 `HTTP 200`，**0 ConsoleErrors、0 请求失败**。
- **Pagefind 全文搜索**：访问 `/search/?q=边缘节点` 成功返回 **55 条匹配结果**，首条为 `边缘节点（EdgeNova）`。
- **10 组视口响应式检查**：`320×800`、`360×800`、`375×812`、`390×844`、`414×896`、`430×932`、`768×1024`、`1024×768`、`1440×900`、`1920×1080` 全部实现 **0 横向溢出（`scrollWidth <= innerWidth`）**，Hero H1 清晰可读，12 家品牌卡片无溢出，移动端抽屉菜单可正常展开与收起。
