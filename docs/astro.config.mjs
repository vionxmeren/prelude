// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';

const cfPagesUrl = process.env.CF_PAGES_URL;
const repository = process.env.GITHUB_REPOSITORY || '';
const [repoOwner, repoName] = repository.split('/');

const owner = repoOwner || '{{OWNER}}';
const projectName = repoName || '{{PROJECT_NAME}}';
const hasPlaceholders = owner.includes('{{') || projectName.includes('{{');

// Cloudflare Pages previews serve from the root. GitHub Pages (and production)
// use the repository base path. Uninitialized local builds use localhost so the
// site builds before npm run init replaces the placeholders.
const site = cfPagesUrl || (hasPlaceholders ? 'http://localhost:4321' : `https://${owner}.github.io`);
const base = cfPagesUrl || hasPlaceholders ? '/' : `/${projectName}`;
const projectTitle = process.env.PROJECT_TITLE || '{{PROJECT_TITLE}}';
const projectDescription = process.env.PROJECT_DESCRIPTION || '{{DESCRIPTION}}';
const baseForUrl = base.endsWith('/') ? base : `${base}/`;
const ogImage = new URL(`${baseForUrl}brand/og-default.png`, site).href;

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: projectTitle,
      description: projectDescription,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' },
        'zh-cn': { label: '简体中文', lang: 'zh-CN' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: `https://github.com/${owner}/${projectName}`,
        },
      ],
      editLink: {
        baseUrl: `https://github.com/${owner}/${projectName}/edit/production/docs/`,
      },
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Prelude: Start every repository on the right note.' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: ogImage } },
      ],
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
    }),
    sitemap(),
  ],
});
