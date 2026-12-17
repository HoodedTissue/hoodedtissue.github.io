# Portfolio site redesign spec: Zen + Bear Blog look

Repo: HoodedTissue/hoodedtissue.github.io. Work on the existing `redesign` branch (rebuild it in place). Never touch `main` or the live site; merging is Clark's.

## Goal
A plain, "retro old internet" personal site that looks like a mix of the Hugo Zen theme (https://zen-demo.xdeb.org/) and the Hugo Bear Blog theme (https://themes.gohugo.io/themes/hugo-bearblog/), built on a modern, clean codebase that a recruiter at a large software company would respect.

## Stack (decided)
- Keep Next.js (App Router) with strict TypeScript. Do not switch to Hugo. Reason: recruiters reading the repo recognize React/TypeScript; Hugo templates read as config.
- Keep what's already on the branch where it fits: Tailwind, MDX posts with checked frontmatter, static export to GitHub Pages, GitHub Actions build checks, RSS, sitemap, 404, bundled font approach.
- Code should read as professional: small typed components, no dead code, lint/typecheck/build all passing.

## Content
- Everything from the current site comes over: home text, code/projects list, all 49 photos (Cloudinary), the blog post(s). No content invented or dropped. Keep the "pursuing" typo fix.

## Layout and navigation
- Single narrow centered column, generous whitespace, Zen/Bear Blog style.
- Simple text menu in the header: home / blog / code / photos (plain links, no icons, no buttons).
- Home page: short bio plus recent posts (Bear Blog style: date + title list).
- Code list and photos each on their own page.
- Footer: link to GitHub profile and email. Also a small "source" link to the site's repo (see note below).

## Typography and color
- Plain serif fonts like Zen (classic old-web serif feel). Clark may change this after seeing it, so keep fonts in one place (CSS variables / Tailwind theme) for easy swapping.
- Links: classic blue, underlined, purple once visited. Provide dark-mode equivalents that keep the same feel and good contrast.
- Minimal color otherwise.

## Dark mode
- Keep a toggle (light/dark), defaulting to the system setting, remembered across visits, no flash of the wrong theme on load. The toggle should be plain text-style, in keeping with the retro look.

## Photos
- Masonry layout for now (Clark may revisit). Lazy-load images, reserve space to avoid layout shift, click to open full size.

## Motion (use the better-ui and animate skills)
- Very minimal but tasteful, so navigation doesn't feel choppy. Retro plain look, modern subtle motion.
- Soft crossfade between pages (View Transitions API where supported, graceful fallback).
- Gentle hover/focus states on links and photos.
- Smooth theme toggle transition.
- Respect prefers-reduced-motion (turn motion off).
- No bouncy or attention-grabbing effects.

## Notes
- "Source" link: most recruiters won't click it, but engineers who interview Clark sometimes do; it's cheap, so keep it small in the footer.
- Clark likes understanding the why: commit messages should explain each change.
- Report back with the branch link and fresh screenshots (home light/dark/phone, blog, a post, code, photos where they load).
