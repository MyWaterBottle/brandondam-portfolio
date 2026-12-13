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
   `/Brandon-Dam-CV-FR.pdf` + `/Brandon-Dam-CV-EN.pdf` download (the nav `CV (PDF)` button
   follows the active language).

Direct upload instead of Git: `npm run build`, then `npx wrangler pages deploy build --project-name brandondam-portfolio`.

## Before the first deploy — the CV PDFs

The CV buttons link to two neutral filenames at the site root, matched to the active language:

- `static/Brandon-Dam-CV-FR.pdf` (French CV)
- `static/Brandon-Dam-CV-EN.pdf` (English CV)

Render the CVs in `cv-builder` (RenderCV), copy both PDFs into `static/`, then rebuild:

```
copy ..\cv-builder\out\<cv-fr>.pdf static\Brandon-Dam-CV-FR.pdf
copy ..\cv-builder\out\<cv-en>.pdf static\Brandon-Dam-CV-EN.pdf
npm run build
```

Until those files exist the CV buttons 404 while the rest of the page is fine — the
prerender has a documented exception for exactly these two paths.

## Structure

```
src/
  app.html                 shell (lang=fr, light default, theme colour, favicon)
  app.css                  Tailwind v4 @theme tokens (paper / ink / teal accent)
  lib/
    content.ts             all FR + EN copy, typed; single source of truth
    ui.svelte.ts           $state language + theme store (fr | en, light | dark), cv()
  routes/
    +layout.ts             prerender = true, trailingSlash = 'never'
    +layout.svelte         imports app.css
    +page.svelte           the page: nav, hero, projects, infra, AI workflow, stack, contact
  lib/components/          Nav, Hero, CaseStudy (OwnCycle + other projects), Topology,
                           Pipeline (AI workflow), StackWall, Contact, OwnCycleMockup, …
static/
  _headers                 Cloudflare Pages security + cache headers
  robots.txt
  favicon.svg
```

Sections, in scan order: **hero → Projets (OwnCycle + Planificateur de capacité + Dwella) →
Infra → Workflow IA → Stack → Contact**. Software first; the AI workflow is a section, not
the headline.

## Design rules

- **Warm light by default** (`#fbfaf7` paper, `#14171a` ink, `#0C6B62` teal accent matching
  the CVs). Clean flat dark mode (`#0d0f12`, hairline borders, calm teal `#2ea89c`) behind
  the toggle; the saved `bd-theme` choice wins.
- **Inter everywhere**; JetBrains Mono only inside code receipts (`.ev-rule`, `.receipt-line`).
- No glow fields, no cursor spotlights, no numbered mono kickers, no vanity stat walls.

## Content rules

Everything on the page is traceable to a repository, a document or a machine Brandon can
show. The homelab section deliberately has **no repository link** and no IP addresses,
hostnames or tailnet identifiers. If a claim cannot survive "show me", it does not go in
`content.ts`.
