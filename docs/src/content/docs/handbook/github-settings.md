---
title: GitHub settings
description: Repository settings, rulesets, Pages deployment, Cloudflare previews, analytics and security features.
---

This guide walks through the GitHub repository settings that `npm run setup:github` tries to apply and the manual dashboard steps that remain.

## Repository basics

- Set the description and the website URL to `https://{{OWNER}}.github.io/{{PROJECT_NAME}}/`.
- Add topics such as `github-template`, `repository-template`, `community-health`, `issue-forms`, `github-actions`, `release-please`, `astro-starlight`, `documentation`, `i18n`, `conventional-commits` and `prelude`.
- Turn on Issues, Discussions and Projects. Turn off the Wiki.
- Turn on **Template repository** only for Prelude itself. Generated projects leave it off.
- Upload `assets/brand/export/social-preview.png` (1280 by 640, under 1 MB) as the social preview.

## Merging and branches

- Make `production` the default branch and keep `development` as the permanent integration branch. Never create `main`.
- Allow squash merging only, turn off merge commits and rebase merging, turn on automatically delete head branches (the `protect-production` and `protect-development` rulesets restrict deletions), turn on auto-merge (maintainers can enable it on individual pull requests; the template ships no auto-merge workflow) and enable branch update suggestions.
- Set the default squash commit message to **Pull request title and commit details** (`squash_merge_commit_title: PR_TITLE` and `squash_merge_commit_message: COMMIT_MESSAGES`).
- Protect both permanent branches so changes arrive only through pull requests. Read the [contributing guide](../contributing/) for the branch flow.

## Pull request limits

Open public repositories can attract repeated low-quality pull requests. Under **Settings → Moderation options → Interaction limits → Pull request limits**, set:

| Setting | Value |
| --- | --- |
| Limit open pull requests from users without write access | On |
| Maximum open pull requests per user | 5 |
| Count draft pull requests toward the limit | On |
| Exempt users based on account age | Off (minimum 30 days) |
| Exempt users based on merged pull requests | On, minimum 10 merged pull requests in this repository |

The limit applies only to users without write access. Maintainers and collaborators are not affected. Keep the exemption list empty by default and add trusted external contributors there instead of granting write access; the list supports up to 100 users. For organization-owned repositories, repository-level pull request limit settings override the organization's settings.

This is separate from temporary interaction limits, which restrict comments, issues and pull requests for a limited time.

These limits are not part of `npm run setup:github` yet, so set them in the repository settings UI. The creation cap can also be changed through the REST API (`GET` and `PATCH /repos/{owner}/{repo}/interaction-limits/pulls/creation-cap`), while the account-age and merged pull request exemption rules are UI-only.

## Releases

Under **Settings → General → Releases**, turn on **Enable release immutability**.

Once a release is published, its Git tag and release assets cannot be modified or deleted. Release titles, release notes, pre-release status and the latest release flag can still be changed. Deleting an immutable release lets you delete its tag, but the tag name cannot be reused.

Immutable releases also generate a release attestation that records the tag, commit SHA and assets. Create a release as a draft first when you need to attach assets, then publish it.

Release immutability can also be enabled with `PUT /repos/{owner}/{repo}/immutable-releases`. `npm run setup:github` does not enable it yet.

## Commits, archives, pushes and issues

Under **Settings → General**, set these options in the Commits, Archives, Pushes and Issues sections:

| Setting | Value |
| --- | --- |
| Require contributors to sign off on web-based commits | On |
| Allow comments on individual commits | Off |
| Include Git LFS objects in archives | Off |
| Limit how many branches and tags can be updated in a single push | Off (public preview) |
| Auto-close issues with merged linked pull requests | On |

Web-based commit sign-off requires contributors to affirm the Developer Certificate of Origin (DCO) for commits made through the GitHub web interface; local commits still need their own sign-off. Turning off commit comments hides the comment form on commits without removing existing comments. Leave Git LFS objects out of generated archives unless the project uses Git LFS, because archive downloads count toward bandwidth. Leave the single-push branch and tag limit off by default: it is in public preview, blocks `git push --mirror`, and rejects pushes that update more branches or tags than the configured maximum. Auto-close keeps linked issues closing when their pull request merges.

`npm run setup:github` sets `web_commit_signoff_required` through the REST API. The other options in this table are set in the repository settings UI.

## Actions permissions

Under **Settings → Actions → General → Actions permissions**, choose which actions and reusable workflows can run:

| Setting | Value |
| --- | --- |
| Actions permissions | Allow `{{OWNER}}`, and select non-`{{OWNER}}`, actions and reusable workflows |
| Require actions to be pinned to a full-length commit SHA | On |

Enable **Allow actions created by GitHub**, optionally allow verified creators, and list the pinned third-party actions used by the workflows: `amannn/action-semantic-pull-request@*`, `AndreasAugustin/actions-template-sync@*`, `crate-ci/typos@*`, `crazy-max/ghaction-github-labeler@*`, `googleapis/release-please-action@*`, `ibiqlik/action-yamllint@*`, `lycheeverse/lychee-action@*`, `ossf/scorecard-action@*`, `pnpm/action-setup@*`, `raven-actions/actionlint@*`, `withastro/action@*` and `zizmorcore/zizmor-action@*`. `pnpm/action-setup` is used internally by `withastro/action`.

The owner-only option blocks all actions from other owners, including GitHub-authored actions such as `actions/checkout`. Prelude's workflows call pinned external actions, so adding them to the selected allowlist is required for checks to run.

Full-length SHA pinning applies to every action, including owner and GitHub-authored actions. Reusable workflows can still be referenced by tag.

These settings are not part of `npm run setup:github` yet; set them in the repository settings UI or with `PUT /repos/{owner}/{repo}/actions/permissions`.

## GitHub Copilot

Under **Settings → Copilot**, configure Copilot code review, cloud agent, security checks and Dreaming.

### Code review

| Setting | Value |
| --- | --- |
| Review effort level | Adaptive |
| Maximum review effort | Balanced |
| Allow Copilot to use MCP tools when reviewing pull requests | On |
| Search public repositories (Preview) | On |
| Filter comments by severity | Show all comments |
| Use custom instructions | On |

### Security and approvals

| Setting | Value |
| --- | --- |
| Secret Protection AI Scan | On |
| License compliance | On |
| Dependency vulnerabilities | On |
| Allow Copilot to approve pull requests | On |
| Limit approvals to certain file paths | Blank (any file) |

Leave the approval path list blank to let Copilot approve pull requests that modify any file, or enter up to 15 file globs, one per line, to limit approvals to matching paths. Secret Protection AI Scan and license compliance scans consume AI credits.

### Sandbox, policies, automations and validation

| Setting | Value |
| --- | --- |
| Sandbox size | Small (S) |
| Require approval for workflow runs | On |
| Allow automations | On |
| Allow shared automations | Off |
| Require write access to trigger automations | On |
| Only allow automations to update the resource that triggered them | Off |
| Require approval for workflows on automation pull requests | On |
| CodeQL code scanning | On |
| Copilot code review | On |
| Secret scanning | On |
| Dependency vulnerability checks | On |

### Dreaming

Dreaming is recommended ON unless the repository is on a budget plan. It requires a Copilot Pro, Pro+ or Max plan, so on Copilot Free or a budget plan leave it Off.

Dreaming works in the background to improve the memories and guidance Copilot uses in future coding sessions and code reviews. Memories are fully managed: Dreaming applies memory changes automatically without a pull request or manual approval. Repository skills and custom instructions are managed through pull requests, where Dreaming proposes file changes for review. Dreaming runs only where repository Memory and other required policies and features are enabled; session-based Dreams also require session upload.

## Rulesets

| Ruleset | Target | Main rules |
| --- | --- | --- |
| `protect-production` | `production` | Restrict deletions, block force pushes, require linear history, signed commits, up-to-date branches, a pull request with conversation resolution, and required status checks |
| `protect-development` | `development` | Same rules as `protect-production`, targeting `development` |
| `protect-tags` | Tags matching `v*` | Restrict deletions and block force pushes |

Both branch rulesets start with **0 required approvals** while there is one maintainer. When a second maintainer joins, raise required approvals to 1, enable Code Owners review, and confirm the Dependabot approval bypass. Keep dismissal of stale approvals enabled. Admin bypass is an emergency escape hatch only.

Required check names may need a second setup run after the first CI run creates the checks.

## Security features

- Turn on private vulnerability reporting, Dependabot alerts, Dependabot security updates, the dependency graph, secret scanning and push protection.
- Set the default Actions token permissions to read-only and require approval for first-time contributors.
- Dependency review blocks high and critical vulnerabilities on pull requests. Moderate and low findings are reported without failing.
- OpenSSF Scorecard runs weekly and uploads results to code scanning. CodeQL stays in `.github/workflows-optional/` until the project adds real code.
- Run zizmor in CI to audit workflows, and fix or document every finding.

## Pages and docs deploy

GitHub Pages builds from the `deploy-docs` workflow and publishes `docs/dist` through the `github-pages` environment. Set **Pages → Source** to **GitHub Actions**. The site is served at:

- `https://{{OWNER}}.github.io/{{PROJECT_NAME}}/` for English.
- `https://{{OWNER}}.github.io/{{PROJECT_NAME}}/ja/` for Japanese.
- `https://{{OWNER}}.github.io/{{PROJECT_NAME}}/zh-cn/` for Simplified Chinese.

The site and base path come from `GITHUB_REPOSITORY` in Actions or from placeholders in local, uninitialized builds. A custom domain is optional: add `docs/public/CNAME`, set `site` to the domain and drop `base` in `docs/astro.config.mjs`.

## Cloudflare Pages previews

Connect the repository to Cloudflare Pages through its Git integration for a preview build on every pull request. Use root `/`, build command `npm run docs:build`, output directory `docs/dist` and Node 24. `astro.config.mjs` detects `CF_PAGES_URL` and serves previews from the root path. GitHub Pages stays canonical, and removing the integration has no effect on the repository files.

## Cloudflare Web Analytics

Cloudflare Web Analytics is optional, cookie-less and privacy-friendly. Create a Web Analytics site and set the public site token as the build variable `PUBLIC_CF_ANALYTICS_TOKEN`. The token is a public site token, not a secret.

When the variable is set, the docs build appends the beacon to Starlight's `head` using this exact script URL and shape:

```html
<script
  type="module"
  src="https://static.cloudflareinsights.com/beacon.min.js"
  data-cf-beacon='{"token": "YOUR_SITE_TOKEN"}'
></script>
```

When the variable is unset, no beacon script is emitted, so local development, forks and pull request builds without the variable send nothing. Set the same variable in GitHub Actions variables or Cloudflare Pages environment variables when you want analytics on those builds.

## Automated setup

`npm run setup:github` attempts the repository description, features, merge settings, security features, Pages source, rulesets, Discussions categories, labels, variables, secrets prompts and a best-effort Projects v2 board. Review its dry-run output and printed manual gaps. Read the [customize guide](customize/) and the [FAQ](faq/) for common follow-up questions.
