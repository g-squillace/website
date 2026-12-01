# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Sito pubblico — due profili, stessa domanda.**

- *Aziende con un sito che non converte.* Hanno già un sito, spesso WordPress,
  spesso fermo da anni. Non arrivano chiedendo "un sito nuovo": arrivano perché
  il telefono non squilla, perché Google non li mostra più, o perché qualcuno
  ha detto loro che il sito è vecchio. Vogliono capire se il problema si può
  risolvere e quanto costa, prima di impegnarsi.
- *Piccole imprese e professionisti locali.* Artigiani, studi legali e
  commerciali, architetti, ristorazione, associazioni. Arrivano quasi sempre su
  passaparola, con un nome già fatto da qualcuno di cui si fidano. Non hanno un
  ufficio marketing e non parlano la lingua del mestiere: valutano la persona
  prima del portfolio.

Entrambi leggono il sito da soli, senza un intermediario tecnico, spesso da
telefono e spesso fuori orario di lavoro.

**Area riservata — un solo utente.** Guido, che usa il gestionale e il
cruscotto come strumenti di lavoro quotidiano. Nessun cliente ci entra: è
un'area privata dietro un unico login.

## Product Purpose

Il sito pubblico esiste per trasformare una curiosità in una conversazione.
Non vende un pacchetto: spiega cosa è possibile, mostra lavori reali e abbassa
la soglia del primo contatto, che può essere un'email, un modulo o un
appuntamento prenotato direttamente in calendario. Il successo è una
conversazione iniziata con qualcuno che ha già capito con chi sta parlando.

L'area riservata esiste perché il lavoro non finisca al go-live: il gestionale
tiene insieme clienti, progetti, periodi di assistenza, ore e scadenze; il
cruscotto settimanale racconta settimana per settimana come va il sito.

## Positioning

Un solo interlocutore, con la velocità di una struttura più grande. Il cliente
parla con la persona che scrive il codice — nessun account manager in mezzo,
nessuna catena da risalire quando qualcosa va chiarito — e l'uso sistematico
dell'AI comprime tempi che prima erano di settimane. È una combinazione che un
freelance da solo fatica a sostenere e che un'agenzia non può offrire per come
è fatta.

## Operating Context

- Il primo contatto è quasi sempre un'email o il modulo contatti; `/prenota`
  offre in alternativa uno slot da 30 minuti su Google Calendar, con finestre
  lun–ven 9–19, preavviso minimo 24 ore e massimo due appuntamenti al giorno.
- Il percorso dichiarato sul sito è "si parte da dove sei tu": da un budget, da
  un'idea ancora da mettere a fuoco, o da un brief già definito.
- I contenuti dei lavori vivono su DatoCMS (model `post`) e si aggiornano al
  build successivo: il sito è statico.
- Dopo il go-live il rapporto continua su due binari: assistenza a ore e
  cruscotto settimanale con i numeri reali del sito.
- Il lavoro interno si traccia nel gestionale su Supabase: ogni modifica è una
  form HTML server-rendered, niente SPA, niente stato client.

## Capabilities and Constraints

**Sito pubblico.** Home, Servizi, AI e automazioni, Lavori (listing + case
study), Chi sono, Contatti, Prenota, più due landing tematiche
(`/wordpress-statico`, `/cruscotto`).

**Area riservata** (`/area-riservata`, tutte le rotte `prerender = false`):
gestionale (progetti, clienti, prospect, periodi di assistenza, ore, scadenze,
bozze email ai prospect, report ore in PDF) e cruscotto `/report` (GA4 +
Search Console + opportunità SEO + Lighthouse). Un solo login condiviso,
cookie HMAC da 12 ore.

**Stack e vincoli tecnici.** Astro 5 statico con adapter Netlify per le rotte
server-side; TypeScript strict; Tailwind v4 con token nel `@theme`; DatoCMS
per i contenuti; Supabase (piano free, RLS attive) per il gestionale; Formspree
per i moduli; Google Calendar per le prenotazioni; deploy su Netlify.
Il sito è in italiano, lingua unica: nessuna versione inglese.

**Fatti di prodotto esplicitamente non decisi.**

- Niente prezzi pubblicati. Il modello commerciale — setup e pacchetto ore
  prepagato — si discute in conversazione, non sulla pagina.
- `SOCIAL` è vuoto: nessun profilo social è un canale attivo. L'unico profilo
  pubblico dichiarato è GitHub.
- `SUPPORT` è `null`: la pagina del pacchetto assistenza pubblico non è attiva.

## Brand Commitments

- Nome e dominio: **Guido Squillace**, `www.guidosquillace.it`.
- Il titolo da usare ovunque — copy, SEO, JSON-LD — è **sviluppatore web
  frontend**. Mai "freelance".
- Voce: diretta, concreta, in italiano parlato. Si dà del tu. Si dice anche
  quello che non si fa: la pagina "Chi sono" esclude esplicitamente SEO
  avanzata e SEM e rimanda a chi se ne occupa. Niente gergo tecnico verso il
  cliente, niente superlativi, niente promesse di risultato.
- Il punto di partenza è del cliente, non del fornitore: "siti web che partono
  dove sei tu" è un impegno, non uno slogan.

## Evidence on Hand

- **15 case study reali**, già scritti, in `data/case-studies/` e pubblicati su
  DatoCMS: studi legali e commerciali, architetti, catering, ristorazione,
  associazioni, una contrada senese. Prevalenza netta di committenti locali
  dell'area senese. Uno dichiara di essere pro bono.
- **Asset grafici** in `public/`: `og-image.jpg`, `og-cruscotto.jpg`,
  `og-wordpress-statico.jpg`, set favicon completo, `logo-white.svg`, font
  locali in `public/fonts/`.
- **Documentazione interna** in `docs/area-riservata.md` e
  `docs/cruscotto-settimanale.md`.
- **Non esistono e non vanno inventati:** testimonianze, loghi clienti,
  numeri di risultato (conversioni, posizionamenti, fatturato), premi,
  certificazioni, dimensione del portafoglio clienti, anni di esperienza in
  cifra.

## Product Principles

1. **Si parte da dove è il cliente.** Budget, idea o brief: il sito non impone
   un percorso unico e non fa sentire impreparato chi arriva senza niente in
   mano.
2. **Una persona sola, e si vede.** Il tono è di qualcuno che risponde di
   persona. Niente "noi" aziendale, niente finta struttura.
3. **Si dice anche cosa non si fa.** L'onestà sui limiti è parte del
   posizionamento, non una debolezza da nascondere.
4. **Il go-live non è la consegna.** Assistenza e cruscotto sono parte del
   prodotto, non un upsell successivo.
5. **Gli strumenti interni sono strumenti, non vetrine.** Nel gestionale e nel
   cruscotto l'ambizione si misura in precisione e velocità di lettura, non in
   espressività.

## Accessibility & Inclusion

Requisito non negoziabile: **WCAG 2.2 livello AA come minimo**, AAA dove
ragionevole. L'autore del sito è un esperto di accessibilità e tratta una
segnalazione di accessibilità come un bug bloccante.

In pratica, su questo progetto: contrasto verificato prima di ogni
accoppiamento testo/sfondo — la palette ha colori saturi su cui il bianco
fallisce AA; `:focus-visible` sempre visibile; HTML semantico prima di ARIA;
`prefers-reduced-motion` su ogni animazione, e il sito ne ha molte; target
touch ≥ 44px; skip link.

Vincolo di resa aggiuntivo: il layout deve continuare a scalare sopra i 1920px
— `html { font-size: clamp(1rem, 100vw / 120, 2rem) }` — quindi niente misure
in `px` nel markup, tranne bordi da 1px, focus ring e breakpoint.
