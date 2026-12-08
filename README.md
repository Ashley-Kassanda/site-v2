# Ashley — Marginalia Portfolio

A single-page portfolio built from the [Marginalia Portfolio Template](https://github.com/) —
a designer's CV laid out like a printed portfolio someone went over with a terracotta pen.
React + TypeScript + Vite + GSAP.

## Structure

- `app/` — the Vite source. The component lives at
  `app/src/components/ui/marginalia-portfolio-template.tsx`; all content
  (name, bio, projects, colors, ...) is passed as props from `app/src/App.tsx`.
- Root — the production build output, deployed to GitHub Pages (branch-based,
  built with `base: "/site/"`).

## Commands (from `app/`)

```bash
npm install
npm run dev      # http://localhost:5500/site/
npm run build    # outputs app/dist
```

## Deploy

Build in `app/`, then copy `app/dist/*` to the repo root and push `master`.
GitHub Pages serves the root of `master`.
