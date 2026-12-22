# Mohammed Ismail Hossen portfolio

Next.js App Router migration of the supplied HTML. The original is preserved in `reference/index.html`. All ten sections retain their original copy, colours, typography, spacing and breakpoints. React Server Components render the page; only the email form needs client JavaScript. A mobile menu and keyboard focus styles improve access.

## Setup

Use Node.js 22 LTS and pnpm 11.13.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Production and verification:

```sh
pnpm exec tsc --noEmit
pnpm lint
pnpm build
pnpm start
pnpm exec playwright install chromium
pnpm test:e2e
```

The build uses webpack because this environment blocks the local port used by Turbopack's CSS worker. Development retains the existing Turbopack Tailwind integration.

## Content and assets

Edit `data/portfolio.ts` for original page copy. Section layouts live in `components/sections/`; header, footer and email form live in `components/`. Link destinations are in those components. Original CSS tokens are at the top of `app/globals.css`. System sans and Georgia intentionally match the source; no remote font downloads are needed.

The eight original photographs are statically imported from `app/assest/` in `data/photos.ts`. Photo 8 is the hero portrait. Photos 1–7 appear once in the Photo Journal, with captions and full original aspect ratios. Change image captions in `data/photos.ts`. Original files are preserved and Next Image generates responsive optimized versions.

The CV is still missing: add `public/Mohammed_Ismail_Hossen_CV.pdf` to enable the existing download links.

The contact form validates input and opens a `mailto:` draft. It does not submit or deliver email; the visitor must send the message in their email client.

## Vercel

Import this repository, choose Next.js with the repository root as root directory, and retain the native output settings. Use the package scripts above. Configure `SITE_URL` with the real HTTPS origin to enable canonical URLs and sitemap entries. `.env.example` documents the setting. Without it no production origin is invented. No deployment has been performed.

## Verification and limitations

TypeScript, ESLint and a production build have passed. Playwright checks HTTP 200, section rendering, horizontal overflow at ten widths from 320 to 2560, mobile navigation and required form validation. Screenshots of both source and migrated pages are saved under `test-results/` at 375, 768, 1024, 1440 and 1920 pixels. The historical HTML references lack their original asset paths; the updated portfolio uses the eight supplied photos and an improved full-frame gallery. Screenshots are comparison artifacts, not approved visual baselines. Lighthouse scores have not been measured. Mail client delivery and external destinations have not been independently verified.

Installed stack: Next.js 16.5.3, React/React DOM 19.3.1, Tailwind CSS 4.3.3, Playwright 1.66.1, Prettier 3.10.3. See the lockfile for exact remaining dependencies. Motion and icon libraries are unnecessary for this source's CSS-only interactions and text arrows.

## Mobile and motion polish

The shared palette uses evergreen shades with subtle matching gradients. Mobile layouts include larger touch targets, a full-width primary action, readable form inputs and an expandable menu that closes after selection or Escape. The hero portrait floats gently using CSS transforms; the photo itself retains its full aspect ratio. Reduced-motion preferences disable all animations. Browser checks cover both motion modes, menu focus behavior and all eight loaded photos. The build remains compatible with Vercel's native Next.js output; deployment has not been performed.
