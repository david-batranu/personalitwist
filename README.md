# VERITAS — Test de personalitate fără filtru

Aplicație SPA în limba română (React + TypeScript + Vite + React Aria Components + Tailwind CSS v4), 100% client-side, fără cont și fără server.

Majoritatea testelor online îți arată doar partea luminoasă. **VERITAS** generează trei perspective distincte din același set de răspunsuri:

1. **Aspecte pozitive (Lumini)** — punctele forte reale, ce te ridică și te definește.
2. **Aspecte negative (Umbre)** — unghiuri moarte, mecanisme de apărare și tipare de auto-sabotaj.
3. **Privire moderată (Echilibru)** — realitatea cotidiană, nuanțată, între extreme.

## Caracteristici

- **36 de afirmații** (mod complet) sau **18 afirmații** (mod rapid) pe 6 axe, cu itemi inversați.
- **8 arhetipuri** cu analize detaliate, sub-metrici dinamice, hartă comparativă interactivă (`3 perspective` / `6 axe`), plan de integrare și jurnal de reflecție salvat exclusiv în `localStorage`.
- **Mod luminos și mod întunecat**, navigare cu tastatura (`1–5` și săgeți), distribuire prin hash URL (`#profil=...`) și export PDF optimizat A4 (`@media print`).

## Rulare locală

```bash
npm install
npm run dev      # pornește serverul de dezvoltare
npm test         # rulează testele unitare și auditul diacriticelor
npm run build    # verificare TypeScript + build de producție în dist/
```

## Deploy pe Cloudflare Pages

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Versiune Node.js**: `22` (detectată automat din `.nvmrc`)
- **Fallback SPA**: inclus în `public/_redirects` (`/* /index.html 200`)

> *Notă: VERITAS este un instrument de reflecție și auto-cunoaștere, nu un diagnostic clinic.*
