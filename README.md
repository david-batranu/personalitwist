# VERITAS: test de personalitate, cu bune și cu rele

Majoritatea testelor îți spun că ești o persoană minunată și se opresc acolo. Ăsta merge mai departe. Din aceleași răspunsuri scoate trei priviri:

1. **Aspecte pozitive**: ce ar spune despre tine cine te iubește.
2. **Aspecte negative**: ce nu-ți spune nimeni în față.
3. **Privire moderată**: cum ești într-o marți obișnuită.

E un SPA în limba română (React, TypeScript, Vite, React Aria Components, Tailwind CSS v4). Nu are server și nu cere cont. Răspunsurile stau în `localStorage`.

## Cum se calculează rezultatul

- **5 trăsături mari** (modelul Big Five), fiecare cu **3 detalii**. Niciun capăt nu e cel bun: fiecare are o calitate și un cusur.
- **60 de întrebări**, patru pentru fiecare detaliu: două într-un sens, două în celălalt. Cine zice „da” din obișnuință nu mișcă rezultatul. Varianta rapidă folosește primele 30.
- **Întrebările** sunt adaptate după [International Personality Item Pool](https://ipip.ori.org/) (domeniu public).
- **Poziția pe slider** vine din comparația cu 117.294 de adulți din [datele IPIP-NEO ale lui J. A. Johnson](https://osf.io/tbmh5/), nu cu mijlocul scalei. Scorul e tras spre mijloc cu atât mai mult cu cât se bazează pe mai puține răspunsuri.
- **Banda colorată** arată cât de sigur e locul: la vreo 8 oameni din 10, locul adevărat e în ea.
- **Comparația** e cu toată lumea, femeile și bărbații cântărind la fel. Cine vrea se poate compara doar cu femei sau doar cu bărbați. Asta mută punctele de pe slidere, în medie cu 2–3 locuri din 100. Numele, textele și ordinea lor nu se schimbă.
- **Calitățile și cusururile** arată ce te deosebește de ceilalți, dar numai dacă o spun și răspunsurile tale. Sub fiecare text scrie pe ce răspunsuri se bazează.
- **Numele** (Omul cu lista, Seismograful și restul) e o poreclă pentru trăsătura cea mai pronunțată. Sunt 10, câte unul pentru fiecare capăt, plus Cameleonul, când nimic nu iese în evidență.

### Cât de precis e

Verificat pe 23.301 de oameni din aceleași date, în mod egal pe sexe și vârste. „Locul adevărat” e cel dat de celelalte întrebări IPIP-NEO despre aceleași lucruri, pe care testul nu le folosește.

| | Rapid (30) | Complet (60) |
| --- | --- | --- |
| Locul adevărat e în bandă, la trăsături | 79% | 78% |
| Locul adevărat e în bandă, la detalii | 78% | 76% |
| „Clar” e de partea corectă a mijlocului | 97% | 98% |
| Numele se potrivește cu trăsătura cea mai pronunțată | 52% | 57% |
| Numele se potrivește cu una dintre primele două | 84% | 88% |

Limite:

- Oamenii din date au răspuns în engleză, de bunăvoie, pe internet, iar 68% sunt din SUA. Un [studiu pe 135 de români](https://webbut.unitbv.ro/index.php/Series_VII/article/view/3854) a găsit medii foarte apropiate, dar pe alt set de întrebări.
- Traducerea a fost verificată prin retroversiune, dar varianta în română nu e validată pe oameni.
- Cifrele de mai sus compară răspunsuri date în aceeași zi. În timp, trăsăturile sunt ceva mai puțin stabile, iar lățimea benzilor ține cont de asta ([Soto și John, 2017](https://escholarship.org/uc/item/16x6n05t)).
- Textele sunt scrise pentru test, nu de un psiholog. Nu e un diagnostic.

### De unde vin exercițiile

Fiecare exercițiu are forma „dacă se întâmplă asta, fă asta” și pornește de la o metodă studiată, cu link la sursă (`src/data/methods.ts`). Metodele sunt studiate, exercițiile noastre nu, așa că aplicația nu promite efecte. Unde dovezile sunt slabe sau amestecate, cum e la amânarea grijilor, textul o spune.

### Unde lumea judecă diferit

La patru detalii, privirea moderată adaugă o frază despre cum e văzut același lucru la o femeie și la un bărbat. Descrie ce fac ceilalți, nu cum ești tu, și apare la fel pentru oricine.

| Detaliu | Sursa |
| --- | --- |
| Stă la volan | [Williams și Tiedens, 2016](https://pubmed.ncbi.nlm.nih.gov/26689089/): efect mic la simpatie, mai mare la angajare |
| Se enervează ușor | [Brescoll și Uhlmann, 2008](https://pubmed.ncbi.nlm.nih.gov/18315800/) |
| Vorbește cu mănuși | [Judge, Livingston și Hurst, 2012](https://pubmed.ncbi.nlm.nih.gov/22121889/); [Moss-Racusin, Phelan și Rudman, 2010](https://www.eurekalert.org/news-releases/613590) |
| Lasă lucrurile pe unde apucă | [Thébaud, Kornrich și Ruppanner, 2021](https://ideas.repec.org/a/sae/somere/v50y2021i3p1186-1214.html) |

Nu știm dacă diferențele sunt la fel de mari în România.

### Cum se refac mediile

`src/data/norms.ts` e generat. Dacă schimbi ce întrebări se folosesc, descarcă `IPIP300.dat` și cheia întrebărilor din depozitul de mai sus și rulează:

```bash
node scripts/build-norms.mjs IPIP300.dat cheie.tsv
```

## Unde se schimbă textele

| Fișier | Ce conține |
| --- | --- |
| `src/data/questions.ts` | întrebările și variantele de răspuns |
| `src/data/domains.ts` | cele 5 trăsături și textele pentru privirea moderată |
| `src/data/facets.ts` | cele 15 detalii, capetele lor și frazele despre cum judecă lumea |
| `src/data/strengths.ts` | calitățile |
| `src/data/pitfalls.ts` | cusururile și exercițiile |
| `src/data/methods.ts` | metodele de la care pornesc exercițiile, cu surse |
| `src/data/archetypes.ts` | cele 11 nume, cu descriere și citat |

Poți schimba liber cum sună un text. La întrebări păstrează sensul, altfel mediile nu li se mai potrivesc.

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
