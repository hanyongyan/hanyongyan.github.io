# YongYan Personal Blog

[访问主页](https://hanyongyan.github.io/) · [上传文章](https://github.com/hanyongyan/hanyongyan.github.io/upload/main/src/content/blog) · [在线写文章](https://github.com/hanyongyan/hanyongyan.github.io/new/main/src/content/blog?filename=my-post.md&value=---%0Atitle%3A%20%22%E6%88%91%E7%9A%84%E6%96%87%E7%AB%A0%22%0ApublishDate%3A%202027-01-01%0Atags%3A%20%5B%5D%0A---%0A%0A) · [查看构建结果](https://github.com/hanyongyan/hanyongyan.github.io/actions/workflows/pages.yml)

## 发布 Markdown 文章

1. 给文件起一个未使用过的名字，例如 `my-first-post.md`，放入 [src/content/blog](src/content/blog)。文件名决定网址，建议用小写英文和连字符。支持中文文件名。
2. 复制下面的内容，修改标题和日期，正文从第二条横线后开始。日期也可写作 `date`。摘要、标签可以删掉。
3. 上传文件并选择 **Commit changes**，提交到 `main`。GitHub Actions 会构建并发布，首页、博客、搜索、年份归档、标签页和 RSS 会一起更新。

```markdown
---
title: "我的第一篇博客"
publishDate: 2027-01-01
description: "这里写文章摘要"
tags: [Agent, AI Infra]
---

## 小标题

在这里写正文。
```

需要配图时，可把文章和图片放在同一子目录，例如 `src/content/blog/hello/post.md` 和 `src/content/blog/hello/demo.png`。正文中写 `![图片说明](./demo.png)`。文章里的二级、三级标题会自动生成目录。

加上 `draft: true` 可让文章不出现在生成的网站中。**仓库公开，草稿源码也公开。** 日期只用于显示和排序，未来日期不会延迟发布。若构建失败，打开上方的构建记录检查文件名和头部格式。

## 项目和个人资料

- 复制 [项目模板](src/content/projects/example.md) 到 `src/content/projects/项目名称.md`，更新标题、日期、摘要和正文，把 `draft` 改成 `false`。发布后首页自动显示最近三个项目，项目列表和全文搜索会收录全部公开项目。
- [首页](src/pages/index.astro)、[关于](src/pages/about/index.astro)、[站点配置](src/site.config.ts)、[头像](public/avatar.jpg) 可单独修改。

## 交互终端

点击首页命令栏即可展开。右上角 `$_` 按钮或键盘上的反引号可打开全屏模式。输入 `help` 查看命令，使用 Tab 补全路径、上下键浏览历史，按 Esc 或输入 `exit` 退出。

- `whoami` 显示个人简介。可在 [content.ts](src/components/terminal/fs/content.ts) 修改简介和主机名。
- `ls /blog` 和 `ls /projects` 列出已发布内容。目录为空时显示 `(empty)`。
- `open /blog` 打开博客列表。发布文章后，可在全屏模式输入 `cat /blog/my-first-post.md` 阅读文章，或用 `search 关键词` 搜索。

## 本地开发

使用 Node.js 22 和 Bun 1.3.14，依次运行 `bun install --frozen-lockfile`、`bun run dev`。发布前可运行 `bun run check`、`bun test src/`、`bun run build` 和 `bun run preview`。

## 模板来源

基于 [joyehuang/blog](https://github.com/joyehuang/blog/tree/9ad3333cb9f43e5f0784931671eca7339a403224) 和 Astro Pure 1.3.0，保留 [Apache 2.0 许可](LICENSE)。首页布局亦参考 [Zaixi Personal Blog](https://lizaixi01.github.io/)。改动包括个人信息、Markdown 内容集合、静态搜索、终端、页面布局和 GitHub Pages 部署。未接入上游的评论、统计、私有角色包及服务器接口。文章和头像另属其作者。
