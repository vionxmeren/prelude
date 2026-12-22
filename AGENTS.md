# AGENTS.md: Prelude

This file tells AI agents how to work in the `prelude` repository (`https://github.com/vionxmeren/prelude`). It is tailored to Prelude. Nocturne has its own copy with its own paths and commands.

These rules come from Vion, the repository owner. When something here is unclear or marked pending, ask Vion instead of guessing.

## 1. Current state

- The public repo `vionxmeren/prelude` exists. Permanent branches: `production` (default) and `development`. Work on `feature/*` branches from `development`; open PRs into `development`.
- Phase 0 is done. Phases 1 to 8 merged. PR #9, #10, #12 and release PR #11 merged (PR #12 as `3da2496` on `development`; `production` head `6ab412f`). Phase 9 settings applied: repo settings/topics/template flag, security, Pages source GitHub Actions, rulesets, 23 clean labels (extras deleted), variables. Auto-delete head branches and auto-merge are now OFF. `development` was recreated at `6ab412f` after GitHub auto-deleted it on release PR #11 merge. Discussions categories exist and pass. Project v2 still needs `project` scope. Cloudflare blank; PAT not required for Prelude (release-please falls back to GITHUB_TOKEN; generated projects get PAT docs). PR #12 fixed release-please package-name/tag config, init rewrite, auto-delete docs/script, Lighthouse 404 exclusion. Current branch `feature/ci-trigger-fixes` from `development`: rewrites Welcome to `pull_request`, removes `dependabot-auto-merge.yml`, sets `allow_auto_merge` false, adds npm overrides for `css-what` and `katex`; local checks pass, PR pending Vion OK. After it merges, open a release PR `development` -> `production` with a `feat:` or `fix:` title so release-please creates the 0.1.0 release PR. Old failed runs deleted.
- `plan.md` and `references/` live in the planning workspace outside this repo and are never committed. Follow the current phase in the plan unless Vion says otherwise.
- Every GitHub write still needs Vion's explicit OK. Vion merges PRs; the agent never merges.
- Never create a `main` branch. When initializing any repo, verify the default branch is `production` before adding content. The account default branch setting did not apply to `gh repo create --add-readme`: that repo started with `main`, which was renamed to `production`, set as default, and removed on 2026-12-21.

## 2. Permission and safety

- Every GitHub write needs Vion's explicit OK first. This includes creating branches, pushing commits, opening or editing PRs, opening or editing issues, comments and replies, labels, repository settings, secrets, releases, and merges.
- Show Vion the exact actions you plan to take before asking. After the write, report the URL, number, or commit SHA.
- One approval covers one write, unless Vion explicitly approves a named batch.
- Vion merges PRs. Never merge, approve, close, or reopen a PR. Never enable auto-merge. Dependabot update PRs are reviewed and merged manually; there is no auto-merge workflow (confirmed 2026-12-22).
- Always get explicit OK, even inside an approved task, before:
  - changing repository settings or secrets
  - force-pushing, amending or rebasing pushed commits, or rewriting history
  - deleting branches, tags, releases, or repositories
  - creating or editing tags and releases
  - changing collaborators, repository visibility, or ownership
- Other people's repositories, threads, and @mentions: ask Vion before any interaction, including comments, issues, PRs, reviews, reactions, follows, and mentions. Reading public pages for research is fine (confirmed). No write or @mention without explicit OK.
- Never print, log, commit, or paste tokens or secrets. Redact auth output. Never put tokens in URLs or logs. `gh` uses the system keyring. Never ask Vion for a password or personal access token (PAT) in chat.

## 3. Branches and merges

Use only these four branch types. Never create `main`.

| Branch | Lifetime | Created from | Pull request target | Notes |
| --- | --- | --- | --- | --- |
| `production` | Permanent, default | Vion's first bootstrap commit | Receives release and hotfix PRs | Releases and docs deploy. Never delete. Never commit directly. |
| `development` | Permanent | Vion's bootstrap push | Receives `feature/*` PRs and hotfix back-merge PRs | Integration branch. Start work here with feature branches. |
| `feature/<short-kebab-slug>` | Short-lived | `development` | `development` | Features, docs, chores, dependency sync, cards updates. Delete after merge. |
| `hotfix/<short-kebab-slug>` | Short-lived | `production` | `production` | Urgent fixes. After merge, open a back-merge PR `production` to `development`. Delete after merge. |

- Branch names use `type/short-slug`, where `type` is `feature` or `hotfix`. Do not use `feat/`, `fix/`, `chore/`, `release/`, `docs/`, or other prefixes.
- Never commit directly to `production` or `development`.
- Never create `main`. Do not use `main` in URLs, badges, workflows, or docs. Use `production` or `development`.
- Normal flow for a feature: branch from `development`, commit, push with OK, open a PR into `development`.
- Release flow: open and merge a release PR `development` to `production` (squash merge). After it lands, release-please opens its release PR on `production`. Merging that release PR creates the tag and GitHub Release.
- Hotfix flow: branch from `production`, open a PR into `production`. After merge, open a back-merge PR `production` to `development`.
- Use squash merges only. Auto-delete head branches is off. Never delete `production` or `development`. Delete feature and hotfix branches manually after merge.
- Template sync uses branches named `feature/template-sync...`. Cards pull requests use `feature/cards-update`.
- Bot branch exception (confirmed): release-please (`release-please--...`) and Dependabot (`dependabot/...`) branches are allowed as short-lived, pull-request-only bot branches and deleted after merge. The protected-branch checks and Vion's merge still apply. Never create these names yourself.
- Bootstrap (done for `prelude` on 2026-12-21): the public repository exists with `production` as default and `development` created from it. GitHub generated the initial signed README commit; no agent commit was made on `production`. Start work from `development` with `feature/*` branches. Never commit directly to `production` or `development`, and never create `main`.

## 4. Commits

- Use strict Conventional Commits for every commit: `type(scope): summary`.
- Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, `i18n`, `a11y`.
- Scope is optional. Use one of the repo scopes when it fits: `docs`, `i18n`, `ci`, `templates`, `labels`, `scripts`, `deps`, `brand`, `release`.
- Write the summary in the imperative mood, lowercase after the colon, with no trailing period. Keep the whole header at 72 characters or fewer.
- Mark breaking changes with `!` after the type or scope (`feat(api)!: ...`), or add a `BREAKING CHANGE:` footer in the body.
- PR titles use the same strict format, because squash merge turns the PR title into the commit on the target branch.
- Never mention AI in a commit. Do not add a co-author trailer, a "generated by" line, or an AI note in the body.
- Never commit `plan.md`, `references/`, secrets, `.env` files, local captures, or untracked build output.
- Never force-push, amend or rebase pushed commits, or rewrite history without explicit step-up OK. The default answer is no.

## 5. Pull requests

- Keep each PR to one coherent change. Split unrelated work into separate PRs.
- Start feature branches from the latest `development`. Start hotfix branches from `production`.
- Keep the work local until relevant checks pass. Then ask Vion for OK and open a normal, ready-for-review PR. Do not open draft PRs unless Vion asks.
- Base branches:
  - feature: into `development`
  - hotfix: into `production`
  - release: `development` into `production`
  - hotfix back-merge: `production` into `development`
- Use the repository PR template. Include:
  - what changed and why
  - how it was tested, with exact commands and real results
  - screenshots for UI changes (light and dark)
  - translations updated for English, Japanese, and Simplified Chinese, or a note that none were needed
  - `Closes #n` only when the fix is in this PR and Vion approved the link
- Do not mention AI in the PR title, body, or comments. Prelude's template keeps an AI disclosure item for other contributors. Leave it out of Vion's PRs.
- Run the relevant checks before asking for review and before saying tests pass. For Prelude, that usually means `npm run check` and `npm run docs:build`. Report failures as failures.
- Never invent test results, links, screenshots, numbers, or SHAs. If something was not verified, say so.

## 6. Issues

- Only open or edit an issue when Vion asks, or after you flag a real bug or task to Vion and get OK.
- Use the issue forms in `.github/ISSUE_TEMPLATE/`. Write in English.
- Include clear steps to reproduce, expected behavior, and actual behavior for bugs.
- Use labels from `.github/labels.yml`. Do not add an assignee or milestone unless Vion asks.
- Do not open speculative issues, TODO issues, or issues for things already tracked in `plan.md`; report them to Vion instead.

## 7. Comments and replies

- Every comment or issue reply needs its own OK. Draft the exact text, show it to Vion, and wait. Post only the approved text.
- Reply on GitHub as Vion, in first person. Use Vion's voice and follow the writing rules in section 8.
- Answer review comments point by point. Resolve a conversation thread only after the fix is in place. Do not use spin or excuses.
- Keep comments short and useful. If a table or a short list makes the answer easier to read, use one.

## 8. Writing on GitHub (Vion voice)

These rules apply to all GitHub text: PR titles and descriptions, issues, comments, replies, review responses, release notes, and commit bodies. Commit subjects still follow strict Conventional Commits (section 4).

- Write in first person as Vion.
- Voice profile (confirmed 2026-12-21): direct and blunt, calm and measured, professional but human. Be direct without being rude. Use light contractions where they sound natural. Keep wording clear, not stiff.
- Tone to avoid: corporate or salesy, overly enthusiastic, robotic or bureaucratic, rude, too casual or slangy, verbose or academic. No filler, no hype, no fake enthusiasm, no "As an AI".
- Humour: none. Stay neutral. Do not use emojis or exclamation marks unless Vion asks.
- Length: short but complete, usually a few short paragraphs. Anything longer than a few lines uses headings and lists. Use tables when they make a comparison easier.
- Openers and closings: no greeting. If the reader needs background, open with one line of context, then the point. End longer items with the next step or question. Sign off as Vion. This combines "straight to the point" and "sign off as Vion"; the sign-off wins over the no-sign-off part of the first choice.
- Technical terms: use exact names. Expand every acronym on first use. For example, write "pull request (PR)" the first time, then "PR". No catchphrases.
- Do not use em dashes anywhere you write. This applies to GitHub text, commits, chat replies, plans, and documentation. Use commas, colons, parentheses, or short sentences instead.
- Make the text easy to read for people with dyslexia, autism, or little domain knowledge:
  - Use Markdown with short headings, short paragraphs, lists, and tables where they help.
  - Explain domain terms in plain words.
  - Keep sentences short. Put one idea in each paragraph.
  - Avoid idioms, jargon walls, and giant paragraphs.
- Be truthful. Never invent facts, links, results, or screenshots. Cite the exact commands you ran and what they returned.
- Release notes and changelog entries stay in English, concise and user-facing, with the same voice rules.

## 9. Commit identity and signing

Use repo-local Git settings only. Never change global Git config. Never generate a new GPG key; use Vion's existing key.

| Setting | Value |
| --- | --- |
| `user.name` | `X-San` |
| `user.email` | `334258332+vionxmeren@users.noreply.github.com` |
| `user.signingkey` | `8131E473AF27DE8D` |
| `commit.gpgsign` | `true` |
| `gpg.format` | `openpgp` |

- GPG key (imported and verified 2026-12-21): primary key ID `8131E473AF27DE8D`, fingerprint `22B954639CA223FC2097F08F8131E473AF27DE8D`, created 2026-09-16, capabilities `[SC]` (ed25519, signs); subkey `6EE5FDAF30B24104` is `[E]` (cv25519, encryption only), created 2026-09-16. UIDs: `xeivia@proton.me <xeivia@proton.me>` and `X-San <334258332+vionxmeren@users.noreply.github.com>`. Commits must use the noreply UID email so GitHub verifies them without exposing the Proton address as the commit author. The updated public key with both UIDs was uploaded to GitHub on 2026-12-21; commit `90cc273` is Verified. Sign with the primary key only. Do not append `!` or use the encryption subkey for signing.
- The secret key was imported into this Windows profile's GnuPG keyring on 2026-12-21 with Vion's explicit OK. Vault copies live at `C:\Users\xeivi\Vault\Secure\gpg\privatekey.asc` and `C:\Users\xeivi\Vault\Secure\gpg\publickey.asc` (both UIDs; never commit either file). Do not copy the private key into the repo, read it into output, or commit it. Never generate a replacement key. If direct gpg calls fail with the keyboxd error, run gpg through Git Bash (`C:\Users\xeivi\AppData\Local\Programs\Git\bin\bash.exe -lc 'gpg ...'`) to start keyboxd, then retry.
- Repo-local config is set in the `prelude` clone. Do not change global Git config.
- Run these commands inside the repository after cloning:

```sh
git config --local user.name "X-San"
git config --local user.email "334258332+vionxmeren@users.noreply.github.com"
git config --local user.signingkey 8131E473AF27DE8D
git config --local commit.gpgsign true
git config --local gpg.format openpgp
```

- Verify signing with `git log --show-signature -1` and check that GitHub shows the commit as Verified.
- The public key is already on GitHub with both UIDs (`https://github.com/vionxmeren.gpg`). If it ever needs updating, upload `gpg\publickey.asc` in GitHub Settings with Vion's explicit OK; checking keys via `gh` needs the `read:gpg_key` scope or a look in GitHub Settings.
- GitHub signed squash merges are used as well. Both protected branches require signed commits.

## 10. Prelude-specific rules

- Normal template files use pure placeholders: `{{OWNER}}`, `{{PROJECT_NAME}}`, `{{PROJECT_TITLE}}`, `{{DESCRIPTION}}`, `{{EMAIL}}`, `{{YEAR}}`, `{{TEMPLATE_REPO}}`.
- `vionxmeren` appears only inside `prelude:template-only` blocks or real repository links in Prelude's own README and badges. Do not put the personal handle into normal template files.
- `prelude:generated-only` HTML comment blocks wrap the placeholder badge row in Prelude's README. `npm run init` strips template-only blocks and unwraps generated-only blocks. Keep both marker pairs valid and covered by tests.
- Translations: English is the source of truth. Every prose change must update Japanese (`ja`) and Simplified Chinese (`zh-CN`) in the same PR. CI parity is strict.
- English-only artifacts are never translated: issue and Discussion forms, labels, `CHANGELOG.md`, commit messages and branch names, `LICENSE` and legal text, code and config, `llms.txt`, `assets/brand/README.md`, and `AGENTS.md`.
- In generated projects, `npm run init` deletes this `AGENTS.md` and `.templatesyncignore` excludes it. Generated projects must not inherit Vion's personal handle, GPG details, or voice rules.
- Prelude's template AI policy stays as-is for contributors. That does not change the rule for Vion's own PRs: omit AI disclosure and never mention AI in commits or GitHub text.
- Do not add programming language scaffolds to Prelude. Everything stays language-agnostic.
- Do not reuse palette, fonts, copy, or code from the Sayyedzaidi reference cards. They are technique references for Nocturne only.
- Keep the brand monochrome and original. Prelude has no external brand reference image.

## 11. Remaining open items: stop and ask Vion

1. Open PR review and merge: Vion reviews and merges each feature PR into `development`. The agent never merges. Current PR pending Vion OK: `feature/ci-trigger-fixes` (Welcome trigger rewrite, remove `dependabot-auto-merge.yml`, auto-merge off, npm overrides for `css-what` and `katex`, docs and checklist updates).
2. Release flow with squash merges: after the CI fix PR merges, open a release PR `development` -> `production` with a user-facing Conventional title such as `feat:` or `fix:`. Vion merges it, then release-please should open the `0.1.0` release PR on `production`; Vion merges that to create tag `v0.1.0` and the GitHub Release.
3. Project v2 still needs a fresh `gh auth refresh -h github.com -s project` device approval, then create the project and manual views/workflows. Social preview upload is still manual.
4. After `v0.1.0`: run the Phase 10 throwaway template test, verify docs deploy and post-deploy, verify Dependabot Updates no longer fails, then start Nocturne B0.

Resolved on 2026-12-21: the `prelude` repo exists with `production` as default and `development` created; release-please and Dependabot branches are allowed as short-lived bot exceptions; the GPG secret key was imported and verified (primary key signs, subkey encrypts only); the noreply UID was added to the key and the updated public key uploaded to GitHub; commit `90cc273` is Verified; repo-local Git identity and signing config are set in the clone; the Vault `Secure` folder was reorganised; reading public pages is fine; em dashes were swept from `plan.md`; and the Vion voice profile was confirmed (section 8).

Resolved on 2026-12-22: auto-delete head branches is off so release pull requests cannot delete `development`; Dependabot update PRs are merged manually and there is no auto-merge workflow; `pull_request_target` is not used because GitHub blocks it by default in public repositories; npm overrides update `css-what` and `katex` in the lockfile.

## 12. When rules change

If Vion changes a rule, update this file first, then update `plan.md` section 19 to match. Do not commit the change without explicit OK.
