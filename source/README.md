# Qahwa Roasters — brand site

A brand-introduction page for a specialty coffee roastery. Vite + React 18 + TypeScript
(strict), one stylesheet, the siphon brewer and every other visual drawn in SVG.
No photography, no images of any kind.

## Live build

https://abdullahsameh10.github.io/qahwa-roasters/ serves the production build from
`npm run build`, copied to the repository root as `index.html`.

## Source

```
source/
  index.html          Vite entry (mounts #root)
  package.json        scripts: dev / build / typecheck
  tsconfig.json       strict TypeScript, react-jsx
  vite.config.ts      react plugin + single-file output, relative base
  src/main.tsx        React entry
  src/App.tsx         the page: Rail, Head, Siphon (SVG), Hero, Ledger, Marquee,
                      Roast, Origins, Cafes, Close, Foot
  src/styles.css      the whole design system in one file
```

## Run it

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
