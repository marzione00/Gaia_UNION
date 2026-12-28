/** Che cosa serve a ogni laboratorio di reti neurali (3.15.0) perché il disegno abbia senso: una regola per strumento,
 * applicata da conti-neurali.test.mjs a ogni configurazione scritta nelle lezioni. Le lezioni nominano solo ciò che cambia:
 * il resto viene dai valori predefiniti dello strumento, e si prova l'insieme dei due. */
import assert from 'node:assert/strict';
import { ATTIVAZIONI, FILTRI, mondo, MOTI, STRATEGIE } from '../../src/frontiera/neurali.js';
import { NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import { MISURE } from '../../src/frontiera/apprendimento/vini.js';
import { PARTI, TESTE } from '../../src/frontiera/laboratori/attenzione/confronto.js';
import { ESEMPI } from '../../src/frontiera/laboratori/genera/diffusione.js';
import { IMMAGINI } from '../../src/frontiera/laboratori/filtri/foglio.js';
import { CONTI } from '../../src/frontiera/laboratori/neuroni/grafo.js';
import { RESTANO } from '../../src/frontiera/laboratori/lente/inganno.js';
import { RACCOLTE } from '../../src/frontiera/laboratori/zone.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    noto = (dove, nome) => assert.ok(nome in dove, `«${nome}» non esiste`),
    cifra = quale => intero(quale, 0, NUOVE.length - 1, 'campione'),
    seme = v => intero(v, 1, 99, 'seme');

const NEURONI = {
    confine(c) {
        noto(RACCOLTE, c.dati);
        noto(ATTIVAZIONI, c.attivazione);
        intero(c.neuroni, 1, 8, 'neuroni');
        intero(c.strati, 1, 3, 'strati');
        intero(c.momento, 0, 40, 'momento');
        fra(c.passo, 1e-3, 1, 'passo');
        seme(c.seme);
    },
    grafo: ({ conto }) => noto(CONTI, conto),
    discesa({ moto, passo, passi, rumore, memoria, da }) {
        noto(MOTI, moto);
        fra(passo, 1e-3, 1, 'passo');
        intero(passi, 20, 400, 'passi');
        fra(rumore, 0, 4, 'disturbo');
        fra(memoria, 0, 0.95, 'memoria');
        assert.equal(da.length, 2);
    },
    profonda({ attivazione, scala, strati }) {
        noto(ATTIVAZIONI, attivazione);
        fra(scala, 0.5, 2, 'larghezza dei pesi');
        intero(strati, 10, 50, 'strati');
    }
};
const FOGLI = {
    scorri({ immagine, filtro, bordo, passo, posto }) {
        noto(IMMAGINI, immagine);
        noto(FILTRI, filtro);
        intero(bordo, 0, 1, 'bordo');
        intero(passo, 1, 3, 'passo');
        if (posto !== null) intero(posto, 0, 200, 'posto');
    },
    strati({ lato, strati, k, quanti }) {
        intero(lato / 16, 1, 16, 'lato, a sedici per volta');
        intero(strati, 1, 6, 'strati');
        assert.ok([3, 5, 7].includes(k), `lato del filtro ${k}`);
        intero(quanti, 4, 64, 'filtri');
    },
    sposta({ quale, dx, dy }) {
        cifra(quale);
        for (const v of [dx, dy]) intero(v, -2, 2, 'spostamento');
    },
    mappe({ quale, strato, spente }) {
        cifra(quale);
        intero(strato, 1, 3, 'strato');
        for (const k of spente) intero(k, 0, 19, 'mappa spenta');
    }
};
const ATTENZIONE = {
    pezzi({ parola, fusioni }) {
        assert.match(parola, /^[a-zàèéìòù]{2,24}$/);
        intero(fusioni / 5, 0, 80, 'fusioni, a cinque per volta');
    },
    confronto({ testa, chi, forza }) {
        noto(TESTE, testa);
        assert.ok(PARTI.split(' ').includes(chi), chi);
        fra(forza, 0, 3, 'forza');
    },
    motivo({ lungo, posto, strato }) {
        intero(lungo, 5, 10, 'motivo');
        intero(posto, 0, 19, 'posto');
        intero(strato, 1, 2, 'strato');
    },
    scrivi({ contesto, temperatura, prime, massa, quante }) {
        intero(contesto, 1, 3, 'parole di contesto');
        fra(temperatura, 0.1, 2, 'temperatura');
        intero(prime, 1, 40, 'parole tenute');
        fra(massa, 0.1, 1, 'quota');
        intero(quante, 5, 40, 'parole scritte');
    }
};
const GENERA = {
    piano({ x, y, da, a }) {
        for (const v of [x, y]) fra(v, -3, 3, 'codice');
        for (const v of [da, a]) intero(v, 0, 9, 'cifra');
        assert.notEqual(da, a);
    },
    copre({ campane, media, larga }) {
        fra(
            campane.reduce((s, [peso]) => s + peso, 0),
            0.999,
            1.001,
            'somma dei pesi'
        );
        fra(media, -4, 4, 'centro');
        fra(larga, 0.2, 4, 'larghezza');
    },
    diffusione({ esempi, alone, passi, passo }) {
        noto(ESEMPI, esempi);
        fra(alone, 0, 0.5, 'alone');
        intero(passi, 10, 100, 'passi');
        intero(passo, 0, passi, 'passo');
    },
    guida({ classe, guida }) {
        intero(classe, 0, 2, 'classe');
        fra(guida, 0, 6, 'insistenza');
    }
};
const AGENTI = {
    leve({ leve, strategia, epsilon, giri, giro }) {
        intero(leve.length, 2, 5, 'leve');
        for (const p of leve) fra(p, 0.01, 0.99, 'probabilità di una leva');
        if (strategia !== 'mano') noto(STRATEGIE, strategia);
        fra(epsilon, 0, 1, 'mosse a caso');
        intero(giro, 0, giri, 'tiro mostrato');
    },
    valori({ mappa, scivola, costo, sconto }) {
        const M = mondo(mappa, { passo: -costo, scivola });
        assert.ok(M.partenza >= 0 && mappa.join('').includes('+'), 'servono una partenza e un arrivo');
        assert.equal(new Set(mappa.map(r => r.length)).size, 1, 'righe della stessa lunghezza');
        fra(sconto, 0.5, 1, 'peso del futuro');
    },
    tentativi({ regola, alfa, epsilon, partite }) {
        assert.ok(['migliore', 'fatta'].includes(regola), regola);
        fra(alfa, 0.05, 1, 'peso di ogni correzione');
        fra(epsilon, 0, 0.5, 'mosse a caso');
        intero(partite / 10, 0, 50, 'partite, a dieci per volta');
    },
    asta({ seme: s, gruppo }) {
        seme(s);
        intero(gruppo, 0, 80, 'gruppo');
    }
};
const LENTE = {
    importa({ misure }) {
        intero(misure.length, 1, 6, 'misure');
        for (const m of misure) assert.ok(MISURE[m], `misura ${m}`);
        assert.equal(new Set(misure).size, misure.length, 'misure ripetute');
    },
    merito({ chi, ordine }) {
        chi.forEach((v, j) => intero(v, 0, [3, 1, 1][j], 'persona'));
        intero(ordine, 0, 6, 'ordine');
    },
    inganno({ quale, forza, modo }) {
        cifra(quale);
        noto(RESTANO, modo);
        fra(forza, 0, 0.3, 'ritocco');
    },
    soglie({ a, b, sogliaA, sogliaB }) {
        for (const v of [...a, ...b]) intero(v, 1, 12, 'parametro della legge');
        for (const v of [sogliaA, sogliaB]) fra(v, 0.02, 0.98, 'soglia');
    }
};

const STRUMENTI = {
    neuroni: NEURONI,
    filtri: FOGLI,
    attenzione: ATTENZIONE,
    genera: GENERA,
    agenti: AGENTI,
    lente: LENTE
};
/** Il modulo di uno strumento porta il suo nome, tranne il piano delle cifre. */
const modulo = (id, vista) =>
    `../../src/frontiera/laboratori/${id}/${id === 'genera' && vista === 'piano' ? 'piano-cifre' : vista}.js`;
const PREDEFINITI = {};
for (const [id, regole] of Object.entries(STRUMENTI))
    for (const vista of Object.keys(regole))
        PREDEFINITI[`${id}/${vista}`] = (await import(modulo(id, vista))).predefiniti;

/** La configurazione completa di uno strumento: i suoi valori predefiniti, coperti da quelli della lezione. */
export const completa = (id, c) => ({ ...PREDEFINITI[`${id}/${c.vista}`], ...c });
export const REGOLE = Object.fromEntries(
    Object.entries(STRUMENTI).map(([id, regole]) => [id, c => regole[c.vista](completa(id, c))])
);
export const DI_NEURALI = Object.keys(REGOLE);
