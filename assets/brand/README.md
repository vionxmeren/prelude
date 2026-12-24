# Prelude brand kit

Monochrome, editorial, calm. Tagline: **"Start every repository on the right note."**

All artwork here is hand-authored SVG except the logo mark, which is the Keyline Icons Notebook Pen glyph (MIT). No AI image generation and no raster stock art.

## Palette

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| Ink | `#0A0A0A` | `#FAFAFA` | Text, marks, accents |
| Paper | `#FAFAFA` | `#0A0A0A` | Backgrounds |
| Muted | `#737373` | `#A3A3A3` | Taglines, secondary text |
| Line | `#E5E5E5` | `#262626` | Rules, staff lines |

Use only these tokens. No extra colors, gradients, shadows, or filters. Text pairs pass 4.5:1 contrast in both themes.

## Mark

- Logo mark: the Keyline Icons Notebook Pen glyph on a 24 unit grid with a 2 unit stroke and round caps and joins (<https://keylineicons.com/icons/notebook-pen>).
- Drawn with `currentColor` so it can sit on light or dark surfaces.
- `logo.svg` uses Ink. `logo-light.svg` uses Paper for dark surfaces.
- Favicon uses the Paper mark on an Ink rounded square for contrast in any browser theme.
- The Notebook Pen glyph is MIT licensed by Keyline Icons (copyright Keyline Icons, <https://keylineicons.com>).

### Logo license

```text
MIT License

Copyright (c) Keyline Icons (https://keylineicons.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Files

| Source (`src/`) | Export (`export/`) | Size | Notes |
| --- | --- | --- | --- |
| `logo.svg` | `logo-512.png` | 512×512 | Ink mark on transparent |
| `logo-light.svg` | `logo-light-512.png` | 512×512 | Paper mark on transparent |
| `wordmark.svg` | none | 470×112 | Outlined lowercase `prelude` |
| `banner-light.svg` | `banner-light.png` | 1280×320 | Light README banner |
| `banner-dark.svg` | `banner-dark.png` | 1280×320 | Dark README banner |
| `social-preview.svg` | `social-preview.png` | 1280×640 | GitHub social preview, under 1 MB |
| `og-default.svg` | `og-default.png` | 1200×630 | Docs Open Graph image |
| `favicon.svg` | `favicon-64.png` | 64×64 | Docs favicon |

`npm run brand:export` also copies site assets to `docs/public/`:

- `docs/public/favicon.svg`
- `docs/public/brand/logo.svg`
- `docs/public/brand/banner-light.svg`
- `docs/public/brand/banner-dark.svg`
- `docs/public/brand/og-default.png`

## Typography

- Display and outlined text uses **JetBrains Mono Medium** under the SIL Open Font License 1.1.
- Font file: `fonts/JetBrainsMono-Medium.ttf`. License: `fonts/OFL.txt`.
- The wordmark and banner and Open Graph text are converted to SVG paths, so they render the same everywhere without loading a font.
- Live docs text falls back to `ui-monospace` for display and system sans for body prose.

## Production rules

- Edit the SVG files in `src/` by hand. They are the source of truth.
- Put `<title>` and `<desc>` on standalone SVGs. Alt text lives in Markdown and HTML and is translated in all three locales.
- Use the palette tokens only. The mark uses `currentColor`.
- Keep the banner layout: mark on the left, wordmark and tagline, three staff lines fading to the right in three opacity steps.
- Keep the social preview and Open Graph card dark, with 64 px safe margins, legible at 200 px wide.
- Export PNGs at native size and commit them so GitHub and social uploads need no build step.

## Export

Requires Node 24 or newer and installed dependencies.

```sh
npm install
npm run brand:export
```

The script uses `sharp` to render every SVG in `src/` to `export/` and refresh the docs copies. Output resolution comes from each SVG's width and height attributes.

## Where things are used

- README banner: `<picture>` pointing at `assets/brand/src/banner-light.svg` and `assets/brand/src/banner-dark.svg`.
- GitHub repository social preview: upload `assets/brand/export/social-preview.png` in repository settings. This step is manual.
- Docs site: `docs/public/favicon.svg`, `docs/public/brand/logo.svg`, and `docs/public/brand/og-default.png`.
