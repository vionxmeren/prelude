---
title: GitHub 设置
description: 仓库设置、规则集、Pages 部署、Cloudflare 预览、分析和安全功能。
---

本指南介绍 `npm run setup:github` 尝试应用的 GitHub 仓库设置，以及在仪表板中仍需手动完成的步骤。

## 仓库基本设置

- 把描述和网站 URL 设置为 `https://{{OWNER}}.github.io/{{PROJECT_NAME}}/`。
- 添加 `github-template`、`repository-template`、`community-health`、`issue-forms`、`github-actions`、`release-please`、`astro-starlight`、`documentation`、`i18n`、`conventional-commits` 和 `prelude` 等主题标签。
- 开启 Issues、Discussions 和 Projects，关闭 Wiki。
- **Template repository** 只在 Prelude 自身上开启。生成的仓库保持关闭。
- 把 `assets/brand/export/social-preview.png`（1280 x 640，小于 1 MB）上传为社交预览图片。

## 合并与分支

- 把 `production` 设为默认分支，并把 `development` 保留为长期集成分支。不要创建 `main`。
- 只允许压缩合并，关闭合并提交和变基合并，开启自动删除头分支（`protect-production` 和 `protect-development` 规则集限制删除），开启自动合并（维护者可以在单个拉取请求上启用；模板不附带自动合并工作流），并启用分支更新建议。
- 把默认压缩提交信息设置为 **Pull request title and commit details**（`squash_merge_commit_title: PR_TITLE` 和 `squash_merge_commit_message: COMMIT_MESSAGES`）。
- 保护两个长期分支，让修改只能通过拉取请求进入。分支流程请阅读[贡献指南](../contributing/)。

## 拉取请求限制

公开仓库可能会收到反复出现的低质量拉取请求。请在 **Settings → Moderation options → Interaction limits → Pull request limits** 中设置：

| 设置 | 值 |
| --- | --- |
| 限制没有写权限的用户创建开放中的拉取请求 | 开启 |
| 每位用户的开放拉取请求上限 | 5 |
| 将草稿拉取请求计入上限 | 开启 |
| 根据账户年龄豁免用户 | 关闭（最少 30 天） |
| 根据已合并的拉取请求豁免用户 | 开启，此仓库中至少 10 个已合并拉取请求 |

此限制仅适用于没有写权限的用户。维护者和协作者不受影响。默认保持豁免列表为空，将值得信赖的外部贡献者加入豁免列表，而不是授予写权限；该列表最多支持 100 位用户。对于组织拥有的仓库，仓库级别的拉取请求限制设置会覆盖组织设置。

这与临时交互限制不同，后者会在一段时间内限制评论、Issue 和拉取请求。

`npm run setup:github` 目前还不会设置此限制，请在仓库设置界面中配置。创建上限也可以通过 REST API（`GET` 和 `PATCH /repos/{owner}/{repo}/interaction-limits/pulls/creation-cap`）修改，但基于账户年龄和已合并拉取请求的豁免规则只能在界面中配置。

## 发布

在 **Settings → General → Releases** 中开启 **Enable release immutability**。

发布发布记录后，其 Git 标签和发布资源无法修改或删除。发布标题、说明、预发布状态和最新发布标记仍可更改。删除不可变发布后可以删除其标签，但该标签名称无法再次使用。

不可变发布还会生成发布证明，记录标签、提交 SHA 和资源。需要附加资源时，请先把发布保存为草稿，然后再发布。

也可以通过 `PUT /repos/{owner}/{repo}/immutable-releases` 开启发布不可变性。`npm run setup:github` 目前不会开启它。

## 提交、归档、推送和 Issue

在 **Settings → General** 的 Commits、Archives、Pushes 和 Issues 部分设置以下选项：

| 设置 | 值 |
| --- | --- |
| 要求贡献者在基于网页的提交上签署 | 开启 |
| 允许对单个提交发表评论 | 关闭 |
| 在归档中包含 Git LFS 对象 | 关闭 |
| 限制单次推送中可以更新的分支和标签数量 | 关闭（公开预览） |
| 合并已链接的拉取请求时自动关闭 Issue | 开启 |

基于网页的提交签署要求贡献者对通过 GitHub 网页界面创建的提交确认 Developer Certificate of Origin（DCO）；本地提交仍需要单独签署。关闭提交评论会隐藏提交上的评论表单，但不会删除已有评论。除非项目使用 Git LFS，否则保持归档不包含 Git LFS 对象，因为下载归档会计入带宽用量。默认关闭单次推送的分支和标签限制：该功能处于公开预览，会阻止 `git push --mirror`，并拒绝更新超过所设上限的分支或标签的推送。开启自动关闭后，合并链接的拉取请求会让对应 Issue 自动关闭。

`npm run setup:github` 会通过 REST API 设置 `web_commit_signoff_required`。此表中的其他选项在仓库设置界面中配置。

## 规则集

| 规则集 | 目标 | 主要规则 |
| --- | --- | --- |
| `protect-production` | `production` | 限制删除、阻止强制推送、要求线性历史、签名提交、最新分支、带讨论解决的拉取请求以及必需状态检查 |
| `protect-development` | `development` | 与 `protect-production` 相同的规则，应用于 `development` |
| `protect-tags` | 匹配 `v*` 的标签 | 限制删除并阻止强制推送 |

在只有一位维护者时，两个分支规则集都从 **必需批准数 0** 开始。第二位维护者加入后，把必需批准数提高到 1，启用 Code Owners 评审，并确认 Dependabot 批准绕过。保持过期批准失效开启。管理员绕过只作为紧急情况下的备用手段。

第一次 CI 运行创建检查后，可能还需要再运行一次设置来补全必需检查名称。

## 安全功能

- 开启非公开漏洞报告、Dependabot 警报、Dependabot 安全更新、依赖关系图、密钥扫描和推送保护。
- 把 Actions 默认令牌权限设置为只读，并要求首次贡献者获得批准。
- 依赖审查在拉取请求上阻止高严重度和严重漏洞，中低严重度的发现只报告不失败。
- OpenSSF Scorecard 每周运行并把结果上传到代码扫描。CodeQL 保留在 `.github/workflows-optional/` 中，直到项目加入真正的代码。
- 在 CI 中运行 zizmor 审计工作流，并修复或说明每个发现。

## Pages 与文档部署

GitHub Pages 通过 `deploy-docs` 工作流构建，并通过 `github-pages` 环境发布 `docs/dist`。把 **Pages → Source** 设置为 **GitHub Actions**。站点通过以下 URL 提供：

- 英语：`https://{{OWNER}}.github.io/{{PROJECT_NAME}}/`
- 日语：`https://{{OWNER}}.github.io/{{PROJECT_NAME}}/ja/`
- 简体中文：`https://{{OWNER}}.github.io/{{PROJECT_NAME}}/zh-cn/`

在 Actions 中，站点和基础路径来自 `GITHUB_REPOSITORY`；在本地未初始化的构建中来自占位符。自定义域名是可选的：添加 `docs/public/CNAME`，在 `docs/astro.config.mjs` 中把 `site` 设置为域名，并移除 `base`。

## Cloudflare Pages 预览

通过 Git 集成把仓库连接到 Cloudflare Pages，为每个拉取请求构建预览。使用根目录 `/`、构建命令 `npm run docs:build`、输出目录 `docs/dist` 和 Node 24。`astro.config.mjs` 会检测 `CF_PAGES_URL`，并从根路径提供预览。GitHub Pages 仍然是正式站点，移除该集成不会影响仓库文件。

## Cloudflare Web Analytics

Cloudflare Web Analytics 是可选的、无 Cookie 且注重隐私的分析服务。创建一个 Web Analytics 站点，并把公开站点令牌设置为构建变量 `PUBLIC_CF_ANALYTICS_TOKEN`。该令牌是公开站点令牌，不是密钥。

设置该变量后，文档构建会使用以下确切的脚本 URL 和结构，把信标添加到 Starlight 的 `head` 中：

```html
<script
  type="module"
  src="https://static.cloudflareinsights.com/beacon.min.js"
  data-cf-beacon='{"token": "YOUR_SITE_TOKEN"}'
></script>
```

未设置该变量时，不会输出信标脚本，因此本地开发、分支仓库以及没有该变量的拉取请求构建不会发送任何数据。如果希望这些构建也启用分析，请在 GitHub Actions 变量或 Cloudflare Pages 环境变量中设置同一个变量。

## 自动设置

`npm run setup:github` 会尝试设置仓库描述、功能、合并设置、安全功能、Pages 来源、规则集、Discussions 分类、标签、变量、密钥提示，并尽力创建 Projects v2 看板。请查看其 dry-run 输出和打印出的手动缺口。常见问题请阅读[自定义指南](customize/)和 [FAQ](faq/)。
