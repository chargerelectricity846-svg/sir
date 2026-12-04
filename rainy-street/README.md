# Rainy Street

A browser-based, cinematic rainy-night street scene built with plain JavaScript modules, Three.js, and Vite. The project is being developed in checkpoints; this branch currently contains **Phase 1 — Scaffold** only.

## Requirements

- Node.js 20.19+ (or newer)
- npm
- A browser with WebGL 2 support

## Run locally

```bash
cd rainy-street
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

Three.js and its addon modules are resolved through the import map in `index.html` using jsDelivr `three@latest` URLs. A tiny Vite resolver preserves those bare imports in both the dev server and production build; the rest of the app is served locally by Vite.

## Phase 1 checkpoint

- One full-window `<canvas id="scene">` host
- Three.js WebGL renderer configured for ACES Filmic tone mapping, exposure 1.2, and sRGB output
- Near-black empty scene (no Phase 2 geometry yet)
- CSS film grain, radial vignette, 2px masked wet-glass blur, and letterbox bars
- Minimal HUD and loading/error state

**Next:** Phase 2 begins only after the Phase 1 appearance is reviewed and approved.
