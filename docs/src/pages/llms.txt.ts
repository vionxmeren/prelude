import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const origin = site ?? new URL('http://localhost:4321');

  const pageUrl = (id: string) => {
    const path = id === 'index' ? base : `${base}${id.replace(/\/index$/, '')}/`;
    return new URL(path, origin).href;
  };

  const isEnglish = (id: string) =>
    id !== 'ja' && id !== 'zh-cn' && !id.startsWith('ja/') && !id.startsWith('zh-cn/');

  const entries = (await getCollection('docs'))
    .filter((entry) => isEnglish(entry.id))
    .sort((a, b) => a.id.localeCompare(b.id));

  const lines = [
    '# Prelude',
    '',
    '> Start every repository on the right note.',
    '',
    'English documentation index for the Prelude repository template.',
    '',
    '## Docs',
    '',
    ...entries.map((entry) => {
      const title = entry.data.title ?? entry.id;
      const description = entry.data.description ? `: ${entry.data.description}` : '';
      return `- [${title}](${pageUrl(entry.id)})${description}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
