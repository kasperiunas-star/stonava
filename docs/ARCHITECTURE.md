# Architecture

React 19 + Vite 8 + TypeScript, custom CSS, static prerender. No backend, CMS or database.

```
index.html               shell + MONOLITH intro gate (inline, runs before paint)
src/main.tsx             hydrate prerendered HTML (or render in dev)
src/App.tsx              page: Header · Hero · About · Services · Work · Process · Contact · Footer
src/entry-server.tsx     SSR entry used by scripts/prerender.mjs
src/seo.ts               <head>: title, description, robots, canonical, hreflang, OG, JSON-LD, preloads
src/config/site.ts       domain/indexing/form endpoint (env) + company facts (null until confirmed)
src/config/media.ts      which photograph goes where
src/config/sections.ts   anchor ids (about, services, work, process, contact)
src/i18n/{lt,en,ru}.ts   all copy; lt.ts defines the dictionary type
src/hero/monolithMotion.ts   approved v1.4 intro (see MONOLITH-ANIMATION.md)
src/hero/boot.ts         early entry: starts the intro before React (Vite input "boot", injected by prerender)
src/components/          Header, Logo (v1.4 lockup), Icon (+ iconPaths.ts), SocialLinks, MobileActions, ProcessIllustration
src/sections/            Hero, Content (About/Services/Work/Process), Contact, Footer
src/styles/              tokens → base → components → sections
scripts/                 prerender, optimize-images, build-brand, build-icons
tools/                   qa.mjs, audit.mjs, unused.mjs, sections.mjs, process-shots.mjs, shot.mjs (Playwright QA)
design/                  source artwork (not deployed)
```

## Languages
LT at `/`, EN at `/en/`, RU at `/ru/` — separate prerendered HTML files with `lang`, canonical and
hreflang. The language switcher is plain links (works without JS).

## Build
`npm run build` = `tsc -b` → client build → SSR build → `scripts/prerender.mjs` writes
`dist/index.html`, `dist/en/`, `dist/ru/`, `404.html`, `sitemap.xml`, `robots.txt`, `.htaccess`.

## Environment
| Variable | Default | Purpose |
|---|---|---|
| `VITE_SITE_URL` | https://www.example.com | canonical/hreflang/sitemap/OG origin |
| `VITE_ALLOW_INDEXING` | false | `true` only for the approved production build |
| `VITE_FORM_ENDPOINT` | empty | JSON POST endpoint for the form; empty → honest "not connected" |
