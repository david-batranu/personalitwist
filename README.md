# VERITAS: test de personalitate, cu bune și cu rele

Majoritatea testelor îți spun că ești o persoană minunată și se opresc acolo. Ăsta merge mai departe. Din aceleași răspunsuri scoate trei priviri:

1. **Aspecte pozitive**: ce ar spune despre tine cine te iubește.
2. **Aspecte negative**: ce nu-ți spune nimeni în față.
3. **Privire moderată**: cum ești într-o marți obișnuită.

E un SPA în limba română (React, TypeScript, Vite, React Aria Components, Tailwind CSS v4). Nu are server și nu cere cont. Răspunsurile stau în `localStorage`.

## Cum se calculează rezultatul

- **6 trăsături**, fiecare cu două capete (de exemplu „Cu mănuși” ↔ „Pe șleau”). Niciun capăt nu e cel bun: fiecare are o calitate și un cusur.
- **48 de întrebări**, câte două pentru fiecare calitate și fiecare cusur. Varianta rapidă folosește primele 24.
- **Sliderele** sunt rezultatul principal. Poziția = media răspunsurilor pentru un capăt minus media pentru celălalt, deci cine zice „da” la orice ajunge la mijloc.
- **Calitățile și cusururile** se ordonează după răspunsurile la întrebările despre ele (70%) și după poziția pe slider (30%). Sub fiecare text scrie pe ce răspunsuri se bazează.
- **Numele** (Arhitectul sceptic, Mediatorul obosit și restul) vine de la trăsătura cea mai pronunțată. Sunt 12, câte unul pentru fiecare capăt, plus Cameleonul, când totul e la mijloc.

Testul e făcut ca să te pună pe gânduri. Nu e validat psihologic și nu e un diagnostic.

## Unde se schimbă textele

| Fișier | Ce conține |
| --- | --- |
| `src/data/questions.ts` | întrebările și variantele de răspuns |
| `src/data/traits.ts` | trăsăturile și textele pentru privirea moderată |
| `src/data/strengths.ts` | calitățile |
| `src/data/pitfalls.ts` | cusururile, exercițiile și întrebările de reflecție |
| `src/data/archetypes.ts` | cele 13 nume, cu descriere și citat |

Testele verifică diacriticele, ghilimelele și formulările care presupun genul cititorului.

## Rulare locală

```bash
npm install
npm run dev      # pornește serverul de dezvoltare
npm test         # rulează testele
npm run build    # verifică tipurile și construiește dist/
```

## Deploy pe Cloudflare (Workers / Pages)

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Versiune Node.js**: `22` (din `.nvmrc`)
- **Configurație SPA**: `wrangler.jsonc` (`not_found_handling: "single-page-application"`)
