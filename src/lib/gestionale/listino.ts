import { formatEuroIntero } from './format.ts';

export const LISTINO = {
  siti: {
    landing: {
      label: 'Landing page',
      wireframe: 190,
      moodboard: 130,
      sviluppo: 310,
      cms: 190,
      ecommerce: null,
    },
    vetrina: {
      label: 'Sito vetrina',
      wireframe: 310,
      moodboard: 190,
      sviluppo: 500,
      cms: 250,
      ecommerce: 600,
    },
  },
  clienti: {
    sconosciuto: {
      label: 'Cliente sconosciuto',
      nota: 'Prezzo pieno di listino.',
      scontoMin: 0,
      scontoMax: 0,
      scontoIniziale: 0,
    },
    conoscente: {
      label: 'Amico o conoscente',
      nota: 'Sconto fra il 20% e il 30%.',
      scontoMin: 20,
      scontoMax: 30,
      scontoIniziale: 25,
    },
    agenzia: {
      label: 'Agenzia',
      nota: 'Sconto fra il 10% e il 15%.',
      scontoMin: 10,
      scontoMax: 15,
      scontoIniziale: 10,
    },
    segnalatore: {
      label: 'Cliente su segnalazione',
      nota: 'Prezzo pieno, con una commissione da riconoscere a chi ha segnalato.',
      scontoMin: 0,
      scontoMax: 0,
      scontoIniziale: 0,
    },
  },
  brand: 630,
  assistenzaOraria: 50,
  quotaNetta: 0.8,
  commissioneSegnalatore: 0.1,
  compresiNelPrezzo: 'pagine aggiuntive, multilingua, SEO di base',
  dicituraRegime:
    "Operazione senza applicazione dell'IVA ai sensi dell'art. 1, commi 54-89, L. 190/2014 – regime forfettario",
} as const;

export type TipoSito = keyof typeof LISTINO.siti;
export type TipoCliente = keyof typeof LISTINO.clienti;

export const TIPI_SITO: ReadonlyArray<TipoSito> = ['landing', 'vetrina'];
export const TIPI_CLIENTE: ReadonlyArray<TipoCliente> = [
  'sconosciuto',
  'conoscente',
  'agenzia',
  'segnalatore',
];

export function toTipoSito(value: unknown): TipoSito {
  return TIPI_SITO.find((tipo) => tipo === value) ?? 'vetrina';
}

export function toTipoCliente(value: unknown): TipoCliente {
  return TIPI_CLIENTE.find((tipo) => tipo === value) ?? 'sconosciuto';
}

export interface SceltaPreventivo {
  tipo: TipoSito;
  wireframe: boolean;
  moodboard: boolean;
  cms: boolean;
  ecommerce: boolean;
  brand: boolean;
  oreAssistenza: number;
  cliente: TipoCliente;
  sconto: number;
}

export interface VocePreventivo {
  label: string;
  nota: string | null;
  importo: number;
}

export interface Preventivo {
  voci: ReadonlyArray<VocePreventivo>;
  listino: number;
  sconto: number;
  scontoImporto: number;
  totale: number;
  nettoStimato: number;
  commissione: number;
}

export const SCELTA_INIZIALE: SceltaPreventivo = {
  tipo: 'vetrina',
  wireframe: true,
  moodboard: true,
  cms: false,
  ecommerce: false,
  brand: false,
  oreAssistenza: 0,
  cliente: 'sconosciuto',
  sconto: 0,
};

function arrotonda(value: number): number {
  return Math.round(value);
}

export function scontoAmmesso(cliente: TipoCliente, richiesto: number): number {
  const regola = LISTINO.clienti[cliente];
  if (!Number.isFinite(richiesto)) return regola.scontoIniziale;
  return Math.min(Math.max(Math.round(richiesto), regola.scontoMin), regola.scontoMax);
}

export function ecommerceDisponibile(tipo: TipoSito): boolean {
  return LISTINO.siti[tipo].ecommerce !== null;
}

export function calcolaPreventivo(scelta: SceltaPreventivo): Preventivo {
  const sito = LISTINO.siti[scelta.tipo];
  const ecommerce = scelta.ecommerce && sito.ecommerce !== null ? sito.ecommerce : 0;
  const ore = Number.isFinite(scelta.oreAssistenza) ? Math.max(scelta.oreAssistenza, 0) : 0;

  const voci: VocePreventivo[] = [];
  if (scelta.wireframe) {
    voci.push({ label: 'Wireframe', nota: null, importo: sito.wireframe });
  }
  if (scelta.moodboard) {
    voci.push({ label: 'Moodboard', nota: null, importo: sito.moodboard });
  }
  voci.push({
    label: 'Sviluppo',
    nota: ecommerce > 0 ? 'con e-commerce' : null,
    importo: sito.sviluppo + ecommerce,
  });
  if (scelta.cms) {
    voci.push({ label: 'CMS', nota: null, importo: sito.cms });
  }
  if (scelta.brand) {
    voci.push({ label: 'Brand o rebrand', nota: 'a corpo', importo: LISTINO.brand });
  }
  if (ore > 0) {
    voci.push({
      label: 'Assistenza',
      nota: `${ore} h a ${LISTINO.assistenzaOraria} €/h`,
      importo: arrotonda(ore * LISTINO.assistenzaOraria),
    });
  }

  const listino = arrotonda(voci.reduce((somma, voce) => somma + voce.importo, 0));
  const sconto = scontoAmmesso(scelta.cliente, scelta.sconto);
  const scontoImporto = arrotonda((listino * sconto) / 100);
  const totale = arrotonda(listino - scontoImporto);

  return {
    voci,
    listino,
    sconto,
    scontoImporto,
    totale,
    nettoStimato: arrotonda(totale * LISTINO.quotaNetta),
    commissione:
      scelta.cliente === 'segnalatore' ? arrotonda(totale * LISTINO.commissioneSegnalatore) : 0,
  };
}

export function testoPreventivo(scelta: SceltaPreventivo, preventivo: Preventivo): string {
  const righe: string[] = [`Preventivo — ${LISTINO.siti[scelta.tipo].label}`, ''];

  for (const voce of preventivo.voci) {
    const etichetta = voce.nota === null ? voce.label : `${voce.label} (${voce.nota})`;
    righe.push(`${etichetta}: ${formatEuroIntero(voce.importo)}`);
  }

  righe.push('');
  if (preventivo.sconto > 0) {
    righe.push(`Totale di listino: ${formatEuroIntero(preventivo.listino)}`);
    righe.push(`Sconto ${preventivo.sconto}%: -${formatEuroIntero(preventivo.scontoImporto)}`);
  }
  righe.push(`Totale: ${formatEuroIntero(preventivo.totale)}`);

  righe.push('');
  righe.push(`Compresi nel prezzo: ${LISTINO.compresiNelPrezzo}.`);
  righe.push('');
  righe.push(`Assistenza post-consegna a pacchetto, ${LISTINO.assistenzaOraria} €/ora.`);
  righe.push('');
  righe.push(`${LISTINO.dicituraRegime}.`);

  return righe.join('\n');
}
