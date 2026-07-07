# Rajeev Hotlani — Portfolio

Personal portfolio site. Aerospace Engineering & Business (UC Berkeley MET).

**Live:** https://rajh995.github.io/rajeev-portfolio/

## Stack

React 18 · TypeScript · Vite · Tailwind CSS. Design system: warm-paper + ink
with a signal-orange accent, Fraunces (display) / JetBrains Mono (labels) /
Space Grotesk (body).

## Develop

```bash
pnpm install     # first time only
pnpm dev         # http://localhost:5173
```

All content lives in [`src/data/resume.ts`](src/data/resume.ts). Section
components are in [`src/components/sections/`](src/components/sections/). Edit
those; the layout picks up changes automatically.

## Build

```bash
pnpm build       # type-checks, then outputs static site to dist/
pnpm preview     # serve the production build locally
```

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds and publishes `dist/` to GitHub Pages automatically.

## Single-file artifact

`bundle.html` (git-ignored) is a self-contained, shareable build produced by
the web-artifacts-builder skill's `scripts/bundle-artifact.sh` — useful for
sharing the site as one file without hosting.
