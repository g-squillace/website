import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCELTA_INIZIALE,
  calcolaPreventivo,
  scontoAmmesso,
  testoPreventivo,
  toTipoCliente,
  toTipoSito,
  type SceltaPreventivo,
} from '../src/lib/gestionale/listino.ts';

const scelta = (patch: Partial<SceltaPreventivo> = {}): SceltaPreventivo => ({
  ...SCELTA_INIZIALE,
  ...patch,
});

test('il sito vetrina di base somma wireframe, moodboard e sviluppo', () => {
  const preventivo = calcolaPreventivo(scelta());
  assert.equal(preventivo.listino, 1000);
  assert.equal(preventivo.totale, 1000);
  assert.equal(preventivo.nettoStimato, 800);
});

test('senza wireframe restano moodboard e sviluppo', () => {
  const preventivo = calcolaPreventivo(scelta({ tipo: 'landing', wireframe: false }));
  assert.deepEqual(
    preventivo.voci.map((voce) => voce.label),
    ['Moodboard', 'Sviluppo'],
  );
  assert.equal(preventivo.listino, 440);
});

test('lo sviluppo resta anche togliendo wireframe e moodboard', () => {
  const preventivo = calcolaPreventivo(
    scelta({ tipo: 'landing', wireframe: false, moodboard: false }),
  );
  assert.deepEqual(
    preventivo.voci.map((voce) => voce.label),
    ['Sviluppo'],
  );
  assert.equal(preventivo.listino, 310);
});

test("l'e-commerce aumenta lo sviluppo solo sul sito vetrina", () => {
  const vetrina = calcolaPreventivo(scelta({ ecommerce: true }));
  const landing = calcolaPreventivo(scelta({ tipo: 'landing', ecommerce: true }));
  assert.equal(vetrina.listino, 1600);
  assert.equal(landing.listino, 630);
});

test('il conoscente sconta sul totale di listino', () => {
  const preventivo = calcolaPreventivo(scelta({ cms: true, cliente: 'conoscente', sconto: 25 }));
  assert.equal(preventivo.listino, 1250);
  assert.equal(preventivo.scontoImporto, 313);
  assert.equal(preventivo.totale, 937);
});

test('lo sconto resta dentro la forchetta del tipo di cliente', () => {
  assert.equal(scontoAmmesso('agenzia', 40), 15);
  assert.equal(scontoAmmesso('agenzia', 0), 10);
  assert.equal(scontoAmmesso('conoscente', 22), 22);
  assert.equal(scontoAmmesso('sconosciuto', 30), 0);
});

test('il segnalatore paga pieno e lascia una commissione del dieci per cento', () => {
  const preventivo = calcolaPreventivo(scelta({ cliente: 'segnalatore', sconto: 20 }));
  assert.equal(preventivo.sconto, 0);
  assert.equal(preventivo.totale, 1000);
  assert.equal(preventivo.commissione, 100);
});

test('senza segnalatore non c’è nessuna commissione', () => {
  assert.equal(calcolaPreventivo(scelta({ cliente: 'conoscente', sconto: 30 })).commissione, 0);
});

test("le ore di assistenza entrano in riga a cinquanta euro l'ora", () => {
  const preventivo = calcolaPreventivo(scelta({ oreAssistenza: 4 }));
  const assistenza = preventivo.voci.find((voce) => voce.label === 'Assistenza');
  assert.equal(assistenza?.importo, 200);
  assert.equal(preventivo.listino, 1200);
});

test('zero ore di assistenza non produce nessuna riga', () => {
  const labels = calcolaPreventivo(scelta()).voci.map((voce) => voce.label);
  assert.ok(!labels.includes('Assistenza'));
});

test('il preventivo più basso possibile è il solo sviluppo di una landing', () => {
  const minimo = calcolaPreventivo(
    scelta({
      tipo: 'landing',
      wireframe: false,
      moodboard: false,
      cliente: 'conoscente',
      sconto: 30,
    }),
  );
  assert.equal(minimo.listino, 310);
  assert.equal(minimo.totale, 217);
});

test('gli importi sono sempre euro interi', () => {
  const preventivo = calcolaPreventivo(
    scelta({ cms: true, oreAssistenza: 0.25, cliente: 'agenzia', sconto: 13 }),
  );
  for (const valore of [
    preventivo.listino,
    preventivo.scontoImporto,
    preventivo.totale,
    preventivo.nettoStimato,
    ...preventivo.voci.map((voce) => voce.importo),
  ]) {
    assert.equal(Number.isInteger(valore), true, `${valore} non è intero`);
  }
});

test('il testo porta le diciture obbligatorie', () => {
  const corrente = scelta({ cms: true, cliente: 'conoscente', sconto: 25 });
  const testo = testoPreventivo(corrente, calcolaPreventivo(corrente));
  assert.ok(testo.includes('Compresi nel prezzo: pagine aggiuntive, multilingua, SEO di base.'));
  assert.ok(testo.includes('Assistenza post-consegna a pacchetto, 50 €/ora.'));
  assert.ok(testo.includes('art. 1, commi 54-89, L. 190/2014 – regime forfettario'));
  assert.ok(testo.includes('Sconto 25%'));
});

test('i valori sconosciuti ricadono sui tipi di partenza', () => {
  assert.equal(toTipoSito('qualcosa'), 'vetrina');
  assert.equal(toTipoSito(null), 'vetrina');
  assert.equal(toTipoCliente('qualcosa'), 'sconosciuto');
  assert.equal(toTipoCliente('agenzia'), 'agenzia');
});
