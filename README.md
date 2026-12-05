# João Pedro Matos — Portfolio

Bilingual (`EN` / `PT-BR`) portfolio for **João Pedro Matos** (ML/AI & Computer Vision Engineer), built with **React + TypeScript + Vite** and custom CSS tokens grounded in optical metrology and scientific instrumentation.

## Local development

```powershell
npm install
npm run dev
```

## Production build

```powershell
npm run build
npm run preview
```

## Content structure

- `src/data/portfolio.ts` — Single typed source of truth (`en` and `pt`) for hero thesis, case studies, ablation tables, KaTeX equations, technical notes, ecosystem domains, and experience.
- `src/components/diagrams/` — Static vector technical schematics per case study (`CaseDiagrams.tsx`).
- `src/pages/CvPage.tsx` — Print-calibrated A4/Letter curriculum vitae at `/cv` (`Ctrl+P` / Save as PDF).
- `public/_redirects` & `vercel.json` — SPA fallback rules ready for Cloudflare Pages, Netlify, or Vercel.
