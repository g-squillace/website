---
name: Guido Squillace
description: Manifesto serigrafato — inchiostri piatti, ombre fuori registro, carattere unicase
colors:
  sign-red: "#ff5354"
  fluo-yellow: "#d6df4a"
  paper-pink: "#ffb5d2"
  register-cyan: "#adf5f5"
  ink-blue: "#0900ff"
  ink-black: "#111111"
  ink-muted: "#5a5a5a"
  paper-white: "#ffffff"
  paper-warm: "#faf6f3"
  rule-border: "#e6dcd5"
  alert-red: "#b51d23"
typography:
  display:
    fontFamily: "Dazzle Unicase, Figtree, system-ui, sans-serif"
    fontSize: "max(2.75rem, 2.124rem + 2.783vw)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0em"
  headline:
    fontFamily: "Dazzle Unicase, Figtree, system-ui, sans-serif"
    fontSize: "max(1.875rem, 1.607rem + 1.193vw)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "max(1.125rem, 1.036rem + 0.398vw)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "max(1rem, 0.955rem + 0.199vw)"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "max(0.75rem, 0.705rem + 0.199vw)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
rounded:
  sm: "0.375rem"
  md: "0.625rem"
  lg: "1rem"
  image: "1.25rem"
  pill: "9999px"
spacing:
  fluid-1: "max(0.25rem, 0.205rem + 0.199vw)"
  fluid-2: "max(0.5rem, 0.411rem + 0.398vw)"
  fluid-3: "max(0.875rem, 0.741rem + 0.596vw)"
  fluid-4: "max(1.25rem, 1.071rem + 0.795vw)"
  fluid-5: "max(1.75rem, 1.482rem + 1.193vw)"
  fluid-6: "max(2.5rem, 1.963rem + 2.386vw)"
  fluid-7: "max(3.5rem, 2.605rem + 3.976vw)"
components:
  button-poster:
    backgroundColor: "{colors.fluo-yellow}"
    textColor: "{colors.ink-blue}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "0.85em 1.6em"
  button-poster-hover:
    backgroundColor: "{colors.paper-pink}"
    textColor: "{colors.ink-blue}"
    rounded: "{rounded.pill}"
  button-primary:
    backgroundColor: "{colors.ink-blue}"
    textColor: "{colors.fluo-yellow}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  button-quiet:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  button-quiet-hover:
    backgroundColor: "{colors.ink-black}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.md}"
  button-danger:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  button-danger-hover:
    backgroundColor: "{colors.sign-red}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
  input-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-black}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  card-poster:
    backgroundColor: "{colors.sign-red}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.lg}"
    padding: "{spacing.fluid-5}"
  card-panel:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.lg}"
    padding: "{spacing.fluid-4}"
  button-icon:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
    padding: "0"
    height: "2.75rem"
    width: "2.75rem"
  button-icon-danger-hover:
    backgroundColor: "{colors.sign-red}"
    textColor: "{colors.ink-black}"
    rounded: "{rounded.md}"
  badge-status:
    backgroundColor: "{colors.paper-pink}"
    textColor: "{colors.ink-black}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.15rem {spacing.fluid-2}"
---

# Design System: Guido Squillace

## Overview

**Creative North Star: "Il manifesto serigrafato"**

Il sistema si comporta come una stampa serigrafica a pochi inchiostri. I colori
sono piatti e pieni, senza sfumature: una campitura è un passaggio di colore,
non una superficie illuminata. L'ombra dura colorata che sta sotto quasi ogni
elemento — `0.5rem 0.5rem 0` di un colore della palette, blur zero — è il
secondo inchiostro stampato fuori registro. Non simula la luce e non misura
una gerarchia: è una forma grafica che dà peso. Al passaggio del mouse
l'offset cresce perché l'elemento si stacca dal foglio, non perché una fonte
luminosa si sia spostata.

Il carattere display è unicase: tutte le lettere hanno la stessa altezza, come
in un carattere da manifesto intagliato più che composto. Le card stanno
leggermente storte, di uno o due gradi, e respirano con micro-animazioni
continue — la carta appena stampata non è mai perfettamente allineata. Questo
è il registro del sito pubblico, dove il design è parte dell'argomentazione.

L'area riservata parla lo stesso dialetto con la carta ferma: identica palette,
identico carattere, ma nessuna rotazione, nessuna animazione in loop, card
squadrate con bordo nero da 2px. È uno strumento di lavoro, e la precisione
vale più dell'espressione. La differenza è deliberata e va mantenuta.

**Key Characteristics:**

- Inchiostri piatti e saturi, mai gradient, mai texture
- Ombre dure a blur zero in colore di palette, mai `rgba` nera sfocata
- Display unicase (Dazzle Unicase) contro un corpo testo neutro (Figtree)
- Bordi neri da 2px come tratto di contorno, non come decorazione
- Rotazioni di 1–2° e micro-motion perpetuo sul pubblico; zero su entrambi
  nell'area riservata
- Scala interamente fluida in `vw`, senza tetto superiore

## Colors

Una palette da poche tinte piene, dove il blu puro fa da inchiostro di base e i
tre accesi si alternano come campiture di sfondo intere, mai come dettagli.

### Primary

- **Blu Inchiostro** (`--color-blue`, `--color-accent`, `--color-focus`): il
  colore che scrive. Testo sopra le campiture gialle, rosa e ciano; sfondo dei
  bottoni primari dell'area riservata; colore di quasi tutte le ombre dure; e
  l'anello di focus da 3px su tutto il sito. È l'unico colore che appare in
  tutti e tre i ruoli — tratto, fondo e segnale.

### Secondary

- **Rosso Insegna** (`--color-orange`): la campitura d'ingresso. Header e hero
  del sito pubblico, prima card dei percorsi, ombre dure sulle pagine dove il
  blu sarebbe troppo. Sopra ci va **solo testo nero**.
- **Giallo Fluorescente** (`--color-yellow`): il colore della chiamata
  all'azione. Fondo del CTA principale, testo sui bottoni blu, colore della
  selezione del testo (`::selection`).
- **Rosa Carta** (`--color-pink`): il secondo accento, per alternanza. Secondo
  CTA, badge di stato "in assistenza", avvisi informativi, stato hover del
  bottone giallo.

### Tertiary

- **Ciano Registro** (`--color-beige`): campitura fredda per le sezioni che
  devono staccare dal caldo. Il nome del token è ereditato da una palette
  precedente e non descrive più il valore.
- **Beige Carta** `[da aggiungere]`: il beige caldo che il token `--color-beige` portava in una palette precedente (#E0C8BB) non esiste più nel codice ed è ancora citato dal README. Resta un ruolo scoperto: una campitura calda e desaturata per le sezioni lunghe, dove gli accesi stancano. Va introdotto come token nuovo, non recuperando il nome occupato dal ciano.

### Neutral

- **Nero Inchiostro** (`--color-fg`): tutto il testo di lettura e ogni bordo da
  2px. Mai `#000` puro nei token.
- **Grigio Secondario** (`--color-muted`): testo di supporto, didascalie,
  etichette secondarie. Solo su bianco o su carta calda.
- **Bianco Carta** (`--color-bg`): il foglio.
- **Carta Calda** (`--color-surface`): superfici leggermente rialzate nelle
  pagine lunghe e nell'area riservata.
- **Filo** (`--color-border`): divisori sottili dove un 2px nero sarebbe
  troppo.
- **Rosso Segnale** (`--color-highlight`): etichette di allarme ed errori.
  Scuro a sufficienza per il corpo testo, a differenza del Rosso Insegna.

### Named Rules

**La Regola delle Coppie Verificate.** Ogni accoppiamento testo/fondo è già
stato misurato: nero su Rosso Insegna 5.95:1, nero su Giallo 13.05:1, nero su
Rosa 11.50:1, nero su Ciano 15.43:1, Blu su Giallo 5.91:1, Blu su Rosa 5.21:1,
Blu su Ciano 6.99:1, Giallo su Blu 5.91:1, bianco su Blu 8.55:1. Queste
passano AA su qualsiasi corpo. Fuori da questa lista si misura prima di
scrivere la classe, perché gli accesi sono tutti chiari e quasi niente di
chiaro ci sta sopra.

**La Regola del Fondo Pieno.** Un accento è una campitura intera — una sezione,
una card, un bottone — oppure non c'è. Non esiste testo colorato su bianco in
Rosso Insegna, Giallo o Rosa: nessuno dei tre raggiunge 4.5:1 sul foglio.

**La Regola del Rosso Doppio.** Due rossi, due mestieri. Il Rosso Insegna è
sfondo e non diventa mai testo; il Rosso Segnale è testo e non diventa mai
sfondo.

## Typography

**Display Font:** Dazzle Unicase Bold (fallback Figtree, system-ui)
**Body Font:** Figtree Variable 100–900, con corsivo variabile dedicato
(fallback `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, system-ui)
**Mono Font:** `ui-monospace`, SF Mono, Menlo — solo dove serve un dato
tabellare

**Character:** un carattere da manifesto contro un neutro da lettura. Dazzle
Unicase è unicase: maiuscole e minuscole condividono l'altezza, e questo
compatta i titoli in blocchi densi che reggono le righe corte e i `max-w-[16ch]`
dell'hero. Figtree sotto non ha personalità da difendere: tiene il corpo
leggibile e lascia tutto il carico espressivo al titolo.

### Hierarchy

- **Display** (Dazzle Unicase 700, `text-5xl`, line-height 0.95): un solo H1
  per pagina, nell'hero. Quasi sempre con `max-w-[16ch]` per forzare il ritorno
  a capo e tenere il blocco compatto.
- **Headline** (Dazzle Unicase 700, `text-3xl`, tracking -0.02em): titolo di
  sezione sul sito pubblico, in Blu Inchiostro su fondo chiaro.
- **Title** (Figtree 600, `text-lg`/`text-2xl`): titoli di card, intestazioni di
  dialog, H3 e oltre. Da H3 in giù si passa a Figtree: il display non scende
  sotto l'H2.
- **Body** (Figtree 400, `text-base`, line-height 1.55): testo di lettura,
  misura `--container-prose` a 65ch.
- **Label** (Figtree 600, `text-xs`, tracking 0.12em, maiuscolo): occhielli
  sopra i titoli di sezione, etichette delle statistiche, badge.

### Named Rules

**La Regola dell'Occhiello.** Ogni sezione del sito pubblico si apre con una
Label in maiuscolo spaziato sopra la Headline. È il sommario del manifesto e
precede sempre il titolo, mai il contrario.

**La Regola dei Due Caratteri.** Dazzle Unicase su H1 e H2, Figtree su tutto il
resto. Un terzo carattere non entra, e il display non si usa per il corpo
nemmeno su una card.

## Layout

Il contenitore è `--container-page`, cioè `max(75rem, 85vw)`: fino a circa
1412px la pagina è larga 75rem e centrata; oltre, cresce con il viewport
restando all'85%. Il padding laterale è `--container-pad`, `max(1rem, 0.553rem +
1.988vw)`. L'utility `page` mette insieme le tre cose ed è l'unico wrapper di
pagina del progetto.

Il testo di lettura è limitato a `--container-prose` (65ch).

La scala è interamente fluida e formulata come `max(minimo, base + Xvw)`: sette
passi di spazio (`fluid-1`…`fluid-7`) e nove di corpo (`text-xs`…`text-5xl`).
Nessuno dei due ha un tetto superiore, quindi **il sistema continua a crescere
oltre i 1920px** per costruzione: a 2560px il corpo testo e tutte le
spaziature sono già più grandi. Questa è la ragione per cui il progetto non ha
bisogno della clamp sulla radice.

Le griglie sono dirette: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` con
`gap-fluid-5` per i blocchi a tre, colonna singola con `gap-fluid-6` per le
pagine lunghe. I breakpoint restano quelli di Tailwind, in px: sono soglie di
layout, non misure.

### Named Rules

**La Regola dell'Unità Coerente.** Dentro lo stesso elemento, larghezze e
padding devono crescere insieme. Una larghezza in `rem` accanto a un padding in
`vw` diverge sopra i 1920px e il contenuto si tronca — è già successo su un
campo data largo `w-40` con `px-fluid-3`. O entrambi fluidi, o entrambi fissi.

**La Regola del Niente px.** Nel markup non si scrivono misure in `px`. Restano
in px solo i bordi da 1–2px, l'anello di focus da 3px e i breakpoint.

## Elevation & Depth

Non c'è profondità simulata. Il sistema è piatto e usa un solo dispositivo: una
seconda forma colorata spostata in basso a destra, senza sfocatura e senza
trasparenza, che vale come elemento grafico e non come luce. Gli strati non
rappresentano una gerarchia: una card e un bottone possono avere la stessa
ombra.

L'offset è l'unico parametro che cambia, e cambia con lo stato. A riposo
0.45–0.5rem; al passaggio del mouse l'elemento si solleva di `-0.4rem` e
l'ombra si allunga a 0.85–1.1rem; alla pressione l'elemento torna giù e
l'ombra si schiaccia a 0.15rem. È una sola idea — la distanza dal foglio —
dichiarata tre volte.

### Shadow Vocabulary

- **Riposo** (`box-shadow: 0.5rem 0.5rem 0 var(--color-blue)`): stato di
  partenza di CTA e card del sito pubblico. La variante card usa 0.45rem.
- **Sollevato** (`box-shadow: 0.95rem 1.1rem 0 var(--color-blue)`): hover,
  insieme a `-translate-x-[0.2rem] -translate-y-[0.4rem]` e `scale-105`.
- **Premuto** (`box-shadow: 0.15rem 0.15rem 0 var(--color-blue)`): `:active`,
  con la traslazione invertita.
- **Immagine** (`box-shadow: 0.6rem 0.7rem 0 var(--color-beige)`): le cover dei
  lavori, in ciano invece che in blu perché l'immagine porta già il suo colore.

Il colore dell'ombra cambia con il fondo — blu di default, arancio sulle
sezioni blu o gialle, giallo sui CTA rosa — ma la forma no.

### Named Rules

**La Regola del Blur Zero.** Il terzo valore di ogni `box-shadow` è `0`. Non
esistono ombre sfocate, non esistono ombre in `rgba` nero. Le poche rimaste nel
codice (`MarqueeCard`, `SkillsBox`, una sezione della home) sono residui, non
precedenti da seguire.

**La Regola dell'Ombra in Palette.** Il colore di un'ombra viene da una
variabile `--color-*`. Un'ombra non introduce mai un colore che non sia già
nel sistema.

## Shapes

Tre raggi e un contorno. `--radius-sm` (0.375rem) per i dettagli minuti,
`--radius-md` (0.625rem) per i controlli dell'area riservata — campi, select,
bottoni, icone quadrate — e `--radius-lg` (1rem) per le card e i dialog. Le
immagini dei lavori usano 1.25rem, leggermente più morbido, e i CTA del sito
pubblico sono pillole (`rounded-full`).

Il bordo è un tratto: `border-2` in Nero Inchiostro su ogni superficie
dell'area riservata, su ogni campo e su ogni badge. Non c'è bordo sottile da
1px nell'interfaccia; `--color-border` serve solo ai divisori orizzontali.

La rotazione è parte della forma, non un effetto: le card dei percorsi stanno a
`-1°`, `+1°` e `-0.5°`, i due CTA dell'hero a `-1.5°` e `+1.5°`. Il valore
torna a zero al passaggio del mouse — l'elemento si raddrizza quando lo
guardi.

### Named Rules

**La Regola del Foglio Fermo.** Nell'area riservata la rotazione è zero.
Niente card storte dove si inseriscono dati.

## Components

### Buttons

Due famiglie, una per registro.

- **Poster CTA** (sito pubblico) — **Forma:** pillola (`rounded-full`).
  **Primario:** fondo Giallo Fluorescente, testo Blu Inchiostro, display
  `text-xl` bold, padding `0.85em 1.6em`, ruotato di 1.5°, ombra di riposo
  0.5rem. **Hover:** rotazione a zero, salita di 0.4rem, `scale-105`, fondo
  che passa a Rosa Carta, ombra a 0.95rem/1.1rem. **Active:** schiacciato a
  0.15rem. Contiene sempre una freccia SVG che trasla di 0.4rem in hover.
  La transizione è `transition-cta`: 0.4s su trasformazione e ombra con
  `--ease-spring`, 0.15s sui colori con `--ease-soft`.
- **Primary** (area riservata) — `rounded-md`, bordo 2px nero, fondo Blu
  Inchiostro, testo Giallo Fluorescente, hover `-translate-y-0.5`.
- **Quiet** — stesso scheletro, fondo bianco e testo nero; in hover inverte in
  nero su bianco.
- **Danger** — stesso scheletro, bordo Rosso Insegna invece che nero; in hover
  il fondo diventa Rosso Insegna e il testo nero.
- **Icona** — quadrato 2.75rem con la sola glifo in 1.25rem, tono quiet o
  danger. Porta sempre un `aria-label` che identifica la riga su cui agisce
  («Elimina le 2 h del 01/12/2026», non «Elimina») e un `title` corto per il
  tooltip. Serve per Modifica ed Elimina nelle righe di elenchi e tabelle; le
  azioni con un nome proprio — «Diventa lavoro», «Scarica report PDF»,
  «Accetta» — restano testuali.

I tre toni testuali e il `controlBase` che li genera vivono in
`src/lib/gestionale/buttonStyles.ts`; il quadrato icona in
`src/components/gestionale/IconButton.astro`. Non si riscrivono a mano nelle
pagine.

### Inputs / Fields

Fondo bianco, bordo 2px nero, `rounded-md`, padding `py-fluid-2 px-fluid-3`,
altezza minima 2.75rem (44px, il target touch). L'etichetta sta sopra, `text-sm`
semibold, con `(obbligatorio)` in Grigio Secondario quando serve. L'hint va
sotto in `text-xs`, legato con `aria-describedby`. I campi data portano
`min-w-52` per non troncare l'anno alle larghezze alte.

**Focus:** nessuno stile proprio. Vale l'anello globale, `outline: 3px solid
var(--color-blue)` con `outline-offset: 3px`, dichiarato una volta su
`:focus-visible` in `global.css`.

### Cards / Containers

- **Poster card** (pubblico): campitura piena di un accento, `rounded-lg`,
  padding `fluid-5`, ombra dura 0.45rem, rotazione di 1°, animazione di idle
  continua. In hover si raddrizza, sale e l'ombra si allunga.
- **Panel card** (area riservata e cruscotto): fondo bianco o Carta Calda,
  bordo 2px nero, `rounded-lg`, padding `fluid-4`, nessuna ombra, nessuna
  rotazione. La variante statistica accetta una campitura colorata al posto
  del bianco, e allora il testo passa a nero o blu secondo la coppia.

### Badges

Pillola con bordo 2px, `text-xs` semibold, padding `0.15rem` verticale e
`fluid-2` orizzontale, `whitespace-nowrap` sempre — un badge non va mai a capo.
Il colore codifica lo stato: Carta Calda per lead, beige per in corso, Giallo
per completato, Rosa per in assistenza, bianco con bordo tenue per archiviato.

### Navigation

Header su campitura Rosso Insegna, logo in Giallo Fluorescente che ruota di
-14°, scala e prende un `drop-shadow` duro blu in hover e in focus. A destra:
icona cassetta degli attrezzi verso l'area riservata, CTA "Scrivimi" nascosto
sotto `sm`, e un bottone Menu con hamburger che si trasforma in croce via
`group-aria-expanded`. Tutti i controlli dell'header sono quadrati `h-11 w-11`
o pill `rounded-md` con bordo 2px, e invertono in nero su arancio al passaggio.

La navigazione dell'area riservata è una riga di link semplici, senza
campitura: l'identità sta nel colore delle pagine, non nel menu.

### Dialog

`<dialog>` nativo, `m-auto`, `max-h-[90dvh]`, larghezza `min(34rem, 92vw)` o
`min(64rem, 94vw)` nella variante larga. Bordo 2px nero, `rounded-lg`, backdrop
`bg-fg/50`. L'intestazione è una barra con titolo a sinistra e bottone di
chiusura 44×44 a destra, separata da un bordo inferiore da 2px.

### Marquee

Il nastro di progetti che scorre in home e in footer: la lista è duplicata e la
copia porta `aria-hidden` e `tabindex="-1"`, con una traslazione lineare da 0 a
-50%. È la firma del sito pubblico e l'unica animazione che non si ferma mai.

### Named Rules

**La Regola dei 44.** Ogni controllo dell'area riservata è alto esattamente
2.75rem (44px), e il quadrato icona è anche largo 2.75rem. L'altezza e il
padding orizzontale sono fissi in `rem`, non fluidi: un `py-fluid-*` su un
bottone lo fa crescere fino a 57px a 2560 mentre il quadrato icona resta a 44,
e la riga di comandi si disallinea. I campi e i link della navigazione seguono
la stessa misura.

## Do's and Don'ts

### Do:

- **Do** usare le classi utility di Tailwind direttamente nel markup. I token
  vivono nel blocco `@theme` di `src/styles/global.css` e non si duplicano in
  classi CSS custom.
- **Do** dare a ogni animazione un `motion-reduce:animate-none` o
  `motion-reduce:transform-none` esplicito, anche se `global.css` già azzera le
  durate: la classe dichiara l'intenzione sul singolo elemento.
- **Do** aprire ogni sezione del sito pubblico con l'occhiello in maiuscolo
  spaziato prima del titolo.
- **Do** costruire la profondità con l'offset dell'ombra dura e la traslazione,
  mai con l'opacità o la sfocatura.
- **Do** verificare il contrasto prima di accoppiare un testo a un accento, e
  partire dalla lista delle coppie già misurate.
- **Do** tenere la rotazione e il micro-motion sul sito pubblico e fuori
  dall'area riservata.

### Don't:

- **Don't** usare ombre sfocate o in `rgba` nero. Il blur è sempre `0` e il
  colore viene da una `--color-*`.
- **Don't** mettere testo in Rosso Insegna, Giallo Fluorescente o Rosa Carta su
  fondo bianco: nessuno dei tre arriva a 4.5:1.
- **Don't** mettere testo bianco, giallo o rosa sul Rosso Insegna. Su quella
  campitura va il nero.
- **Don't** introdurre gradient, texture, glassmorphism o ombre morbide: è il
  sito-agenzia blu e grigio, l'anti-riferimento dichiarato.
- **Don't** smorzare il sistema verso il template SaaS — grigio chiaro, un solo
  accento timido, bordi da 1px. La saturazione è il punto.
- **Don't** scambiare la saturazione per licenza di caos: ogni colore acceso
  sta dentro una gerarchia, e un testo illeggibile non è uno stile.
- **Don't** aggiungere un terzo carattere tipografico, né usare Dazzle Unicase
  sotto l'H2.
- **Don't** scrivere misure in `px` nel markup, tranne bordi, anello di focus e
  breakpoint.
- **Don't** mescolare larghezze in `rem` e padding in `vw` sullo stesso
  elemento.
- **Don't** scrivere commenti nel codice, nemmeno per separare le sezioni di
  una pagina.
