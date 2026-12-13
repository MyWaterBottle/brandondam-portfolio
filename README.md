# brandondam.dev — portfolio

Static bilingual (FR default / EN) portfolio for **brandondam.dev**, built with SvelteKit 2,
Svelte 5 runes, TypeScript, Tailwind CSS v4 and `@sveltejs/adapter-static`. Deployed as flat
static output on **Cloudflare Pages** — no server, no runtime dependencies.

```
npm install
npm run dev      # http://localhost:5173
npm run check    # svelte-check (TypeScript + Svelte diagnostics)
npm run build    # static output in ./build
npm run preview  # serve ./build locally
```

## Deploy to Cloudflare Pages — 3 steps

1. **Build settings** (Workers & Pages → Create → Pages → Connect to Git, or Direct Upload):
   - Framework preset: `SvelteKit`
   - Build command: `npm run build`
   - Build output directory: `build`
   - Environment variable: `NODE_VERSION = 22`
2. **Deploy**, then attach the custom domain `brandondam.dev` (and `www`) to the Pages project.
   DNS stays in Cloudflare: add the `CNAME` the dashboard shows for the apex/`www`.
3. **Verify** the deploy: `https://brandondam.dev` returns 200, `FR / EN` toggles, and
   `/Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf` downloads.

Direct upload instead of Git: `npm run build`, then `npx wrangler pages deploy build --project-name brandondam-portfolio`.

## Before the first deploy — the CV PDF

`static/Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf` is **not** in this repo yet. The
top-bar and hero `CV (PDF)` buttons expect that exact filename at the site root. Render the CV
in `cv-builder`, copy the PDF into `static/`, then rebuild:

```
python build.py targets/thirdbridge-senior-fullstack.md
copy ..\cv-builder\out\<rendered>.pdf static\Thirdbridge-Developpeur-Fullstack-Brandon-Dam.pdf
npm run build
```

Until that file exists the two CV buttons 404 while the rest of the page is fine.

## Structure

```
src/
  app.html                 shell (lang=fr, theme colour, favicon)
  app.css                  Tailwind v4 @theme tokens (paper / ink / rule / accent)
  lib/
    content.ts             all FR + EN copy, typed; single source of truth
    ui.svelte.ts           $state language store (fr | en), no i18n package
  routes/
    +layout.ts             prerender = true, trailingSlash = 'never'
    +layout.svelte         imports app.css
    +page.svelte           the page: nav, hero, AI, projects, infra, stack, contact
static/
  _headers                 Cloudflare Pages security + cache headers
  robots.txt
  favicon.svg
```

Sections, in scan order: **hero → 01 IA & Agents → 02 Projets → 03 Infra & sysadmin →
04 Stack vérifiée → 05 Contact**.

## Content rules

Everything on the page is traceable to a repository, a document or a machine Brandon can
show. The homelab section deliberately has **no repository link** and no IP addresses,
hostnames or tailnet identifiers. If a claim cannot survive "show me", it does not go in
`content.ts`.
