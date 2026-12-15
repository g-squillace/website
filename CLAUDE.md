# guidosquillace.it — istruzioni di progetto

Sito personale. Astro 5 statico (adapter Netlify per le rotte SSR dell'area riservata), TypeScript strict, Tailwind v4 con i token nel `@theme`, contenuti da DatoCMS, gestionale privato su Supabase, deploy su Netlify.

Valgono le regole globali in `~/.claude/CLAUDE.md` (niente commenti nel codice, Tailwind utility-first, accessibilità WCAG 2.2 AA, niente branch non richiesti, commit in inglese). Per il design vedi `DESIGN.md`, per il prodotto `PRODUCT.md`, per l'area riservata `docs/area-riservata.md`.

## Performance — checklist di progetto

Le regole generali stanno nella skill `web-performance`. Qui ci sono solo le voci che dipendono da questo repo, con i valori misurati. Vanno rispettate da ogni commit nuovo e ricontrollate prima di ogni go-live.

### Soglie da tenere

Tutte le pagine del sitemap devono restare **≥ 97 su Lighthouse mobile**, con LCP ≤ 2,5 s, CLS ≤ 0,1, TBT ≤ 200 ms. Baseline misurata in produzione il 15 dicembre 2026: 24 pagine, tutte fra **97 e 100**, nessun CLS sopra 0,002, nessun TBT sopra 200 ms.

Comando usato per misurare (sempre sul dominio di produzione, mai su `dev`):

```bash
npx -y lighthouse@12 https://www.guidosquillace.it/ \
  --form-factor=mobile --screenEmulation.mobile \
  --only-categories=performance --quiet --chrome-flags="--headless" \
  --output=json --output-path=/tmp/lh.json
```

Per capire se un calo viene dalle terze parti, rimisura con `--blocked-url-patterns=iubenda --blocked-url-patterns=googletagmanager`: se il punteggio risale, il problema è lì e non nel codice del sito.

### Script di terze parti — non anticiparli mai

Iubenda e GTM stanno in `src/layouts/BaseLayout.astro` dentro `loadThirdPartyScripts`, e partono **al primo gesto del visitatore** (`scroll`, `pointerdown`, `keydown`, `touchstart`), con fallback a 5 s e `requestIdleCallback`. Non sono nell'head, non sono `async` in cima, non partono al `load`.

Prima di questo gating la home mobile stava a **50** con TBT 2.240 ms e un long task "Unattributable" da 1.467 ms; dopo sta a **95+** con TBT 260 ms. Qualsiasi modifica che li faccia partire prima riporta il punteggio a 50: non farlo.

Conseguenze da mantenere:

- **Niente `preconnect`** verso `cdn.iubenda.com`, `cs.iubenda.com`, `www.googletagmanager.com`. Sono stati rimossi apposta: una preconnessione verso uno script rinviato è solo una connessione sprecata.
- GTM resta dietro il consenso (`gtag('consent', 'default', …)` tutto `denied`): il rinvio non cambia nulla per la privacy.
- Uno script terzo nuovo passa dallo stesso scheduler, non si incolla nell'head.

### Immagini

- Le immagini DatoCMS vanno sempre da `responsiveImage`, e il campo giusto è **`srcSet`**, non `webpSrcSet`: DatoCMS non popola più `webpSrcSet` (lunghezza 0, verificato con query diretta). Usarlo svuota il `srcset` e il browser scarica l'originale a piena risoluzione — succedeva su `/lavori`, 1,1 MB di copertine invece di 353 KB.
- `sizes` va scritto a mano e coerente col layout reale (`MarqueeCard` usa `(max-width: 48rem) 92vw, 40rem`, la scheda lavoro `(max-width: 75rem) 100vw, 75rem`). Non riusare `responsive.sizes`, che non conosce il contenitore.
- La prima copertina di `/lavori` è l'elemento LCP e riceve `priority` → `loading="eager"` + `fetchpriority="high"`. Tutto il resto resta `lazy`.
- `width`/`height` sempre presenti: è così che il CLS resta a zero.

### Spazio riservato ai widget

Il widget di prenotazione in `src/pages/prenota.astro` nasce `hidden` e viene acceso dal JS quando arrivano le disponibilità. Il contenitore riserva la sua altezza con `min-h-[70rem] md:min-h-[64rem] lg:min-h-[34rem]` (misurate in produzione: 1099 / 1001 / 520 px). Senza quella riga il CLS della pagina va a **0,210** e il punteggio a 88.

Attenzione: in locale su `serve dist` l'API delle disponibilità non risponde, il widget non compare mai e il CLS risulta 0 per finta. **Questa pagina si misura solo in produzione.**

### Font

Figtree variable e Dazzle Unicase Bold, self-hosted in `/public/fonts/` in `woff2`, `font-display: swap`, preload dei due soli file critici con `crossorigin`. Cache `max-age=31536000, immutable` su `/fonts/*` in `netlify.toml`: se cambia il font, cambia il nome del file.

Non aggiungere altri preload: ogni file in più in testa al `<head>` compete con l'LCP.

### Cose che il sito non fa, e che non deve iniziare a fare

- **Nessuna isola React**: `client:` non compare in tutto `src/`. Quello che non ha stato resta `.astro`, cioè zero JS.
- **Nessuna animazione d'entrata in JS**: niente contenuto a `opacity: 0` in attesa dell'idratazione. Le entrate, se servono, si fanno in CSS con `animation-timeline: view()` dentro `@supports` e `prefers-reduced-motion`.
- **Nessun `import.meta.glob` eager**.

### Prima di chiudere una modifica

```
☐ npx astro check → 0 errori
☐ npm test → tutti verdi
☐ npm run build → completo
☐ Lighthouse mobile in produzione sulla pagina toccata ≥ 97
☐ srcset non vuoto su ogni immagine DatoCMS toccata
☐ nessuno script terzo spostato prima del primo gesto
☐ numeri prima/dopo nel messaggio di commit (perf(mobile): … 50 → 95)
```

## Note operative

`docs/sql/prospect-semina.sql` ha una modifica locale che **non va committata**: il repo è pubblico e il diff sostituisce il placeholder con lo UID Supabase reale.
