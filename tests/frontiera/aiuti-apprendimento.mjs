/** Che cosa serve a ogni laboratorio di apprendimento automatico (3.14.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-apprendimento.test.mjs a ogni configurazione scritta nelle lezioni. Le lezioni nominano solo
 * ciò che cambia: il resto viene dai valori predefiniti dello strumento, e si prova l'insieme dei due. */
import assert from 'node:assert/strict';
import * as A from '../../src/frontiera/apprendimento.js';
import { NUOVE } from '../../src/frontiera/apprendimento/cifre.js';
import { RETI } from '../../src/frontiera/laboratori/indizi/reti.js';
import { NUVOLE } from '../../src/frontiera/laboratori/raggruppa/nuvole.js';
import { RACCOLTE } from '../../src/frontiera/laboratori/zone.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    noto = (dove, nome) => assert.ok(dove[nome], `«${nome}» non esiste`),
    /** Due classi scritte come 0 e 1, tutte e due presenti. */
    classi = (y, n) => {
        assert.equal(y.length, n, 'una classe per punto');
        assert.deepEqual([...new Set(y)].sort(), [0, 1]);
    },
    dentro = (punti, finestra) => {
        for (const p of punti) p.forEach((v, j) => fra(v, ...finestra[j], 'punto nel disegno'));
    },
    curva = ({ curva: c, n, rumore }) => {
        noto(A.CURVE, c);
        intero(n, 6, 80, 'punti');
        fra(rumore, 0, 1, 'rumore');
    };

const VALIDAZIONE = {
    gradi(c) {
        curva(c);
        intero(c.grado, 0, c.n - 1, 'grado');
    },
    scomposta(c) {
        curva(c);
        intero(c.grado, 0, 7, 'grado');
    },
    pieghe(c) {
        curva(c);
        intero(c.k, 2, c.n, 'parti');
        assert.ok(['grado', 'freno'].includes(c.manopola), c.manopola);
        if (c.manopola === 'grado') intero(c.valore, 0, 8, 'grado');
        intero(c.giro, 0, c.k - 1, 'giro');
    },
    fuga({ n, colonne, tenute, k, volte }) {
        intero(n, 20, 100, 'casi');
        intero(colonne, 10, 2000, 'colonne');
        intero(tenute, 1, colonne, 'colonne tenute');
        intero(k, 2, 10, 'parti');
        intero(volte, 1, 20, 'prove');
    }
};
const CLASSIFICA = {
    vicini({ dati, k }) {
        noto(RACCOLTE, dati);
        intero(k, 1, RACCOLTE[dati]().X.length, 'vicini');
        assert.ok(k % 2, 'un numero pari di voti può finire in parità');
    },
    logistica({ x, y, mezzo, ripida }) {
        classi(y, x.length);
        fra(mezzo, Math.min(...x), Math.max(...x), 'metà della curva');
        fra(ripida, 0.1, 20, 'pendenza');
    },
    soglia({ positivi, negativi, distanza, soglia, mancato, nomi }) {
        intero(positivi, 5, 1000, 'positivi');
        intero(negativi, 5, 1000, 'negativi');
        fra(distanza, 0, 5, 'distanza');
        fra(soglia, -3, distanza + 3, 'soglia');
        fra(mancato, 1, 50, 'costo di un mancato');
        assert.equal(nomi.length, 2);
    },
    cifre({ quale, temperatura }) {
        intero(quale, 0, NUOVE.length - 1, 'cifra');
        fra(temperatura, 0.2, 5, 'temperatura');
    }
};
const ALBERI = {
    taglio({ dati, variabile, soglia, misura }) {
        noto(RACCOLTE, dati);
        noto(A.DISORDINE, misura);
        const v = RACCOLTE[dati]().X.map(p => p[variabile]);
        fra(soglia, Math.min(...v), Math.max(...v), 'soglia');
    },
    albero({ dati, profondita, minimo }) {
        noto(RACCOLTE, dati);
        intero(profondita, 0, 12, 'domande in fila');
        intero(minimo, 1, 20, 'dati per foglia');
    },
    foresta({ dati, alberi, quante, massimo }) {
        noto(RACCOLTE, dati);
        intero(massimo, 10, 200, 'alberi');
        intero(alberi, 1, massimo, 'alberi che votano');
        intero(quante, 1, 2, 'misure per domanda');
    },
    spinta(c) {
        curva(c);
        intero(c.passi, 0, c.massimo, 'passi');
        fra(c.quota, 0.01, 1, 'quota');
        intero(c.profondita, 1, 4, 'domande in fila');
    }
};
const MARGINE = {
    strada({ punti, finestra, angolo }) {
        assert.equal(punti.length, 2);
        dentro(punti.flat(), finestra);
        fra(angolo, 0, 360, 'angolo');
        const X = punti.flat(),
            y = punti.flatMap((g, k) => g.map(() => (k ? 1 : -1))),
            M = A.vettoriDiSupporto(X, y, { C: 1e4 });
        assert.ok(
            X.every((p, i) => y[i] * M.f(p) > 0),
            'nessuna retta separa i due gruppi'
        );
    },
    salita({ x, y, quanto, kernel, coppia }) {
        classi(y, x.length);
        fra(quanto, 0, 1, 'quanto si solleva');
        noto(A.KERNEL, kernel);
        coppia.forEach(i => intero(i, 0, x.length - 1, 'punto della coppia'));
    },
    morbido({ dati, kernel, C, gamma }) {
        noto(RACCOLTE, dati);
        noto(A.KERNEL, kernel);
        fra(C, 0.01, 1000, 'prezzo');
        fra(gamma, 0.01, 100, 'larghezza della campana');
    },
    gauss({ punti, finestra, lunga, alta, rumore, guarda }) {
        dentro(punti, finestra);
        fra(guarda, ...finestra[0], 'punto guardato');
        for (const v of [lunga, alta, rumore]) fra(v, 0.01, 10, 'grandezza positiva');
    }
};
const RAGGRUPPA = {
    medie({ dati, k }) {
        noto(NUVOLE, dati);
        intero(k, 1, 8, 'centri');
    },
    miscuglio({ valori, largo, inizio, guarda }) {
        intero(valori.length, 8, 200, 'valori');
        const [a, b] = [Math.min(...valori), Math.max(...valori)];
        for (const v of [...inizio, guarda]) fra(v, a, b, 'media di partenza o valore guardato');
        fra((b - a) / largo, 4, 40, 'classi');
    },
    dendro({ legame }) {
        assert.ok(['singolo', 'completo', 'medio'].includes(legame), legame);
    },
    densita({ dati, raggio, minimo }) {
        noto(NUVOLE, dati);
        fra(raggio, 0.05, 3, 'raggio');
        intero(minimo, 2, 20, 'vicini');
    },
    quanti({ dati, k, massimo }) {
        noto(NUVOLE, dati);
        intero(k, 1, massimo, 'centri');
    }
};
const COMPONENTI = {
    ombra({ dati, gradi }) {
        assert.ok(['petali', 'tonda', 'intruso'].includes(dati), dati);
        fra(gradi, 0, 360, 'angolo');
    },
    cifre({ quale, tenute, massimo }) {
        intero(quale, 0, NUOVE.length - 1, 'cifra');
        intero(massimo, 5, 64, 'componenti');
        intero(tenute, 0, massimo, 'componenti tenute');
    },
    vini({ tenute, asse }) {
        intero(tenute, 1, 13, 'componenti tenute');
        intero(asse, 1, 13, 'asse');
    },
    striscia({ vicini, massimo, quanti }) {
        intero(quanti, 30, 200, 'punti');
        intero(vicini, 1, massimo, 'vicini');
    }
};
/** I nodi nominati da una configurazione esistono nella sua rete. */
const nodi = (rete, ...nomi) => {
    noto(RETI, rete);
    const ci = RETI[rete]().map(n => n.nome);
    for (const n of nomi) assert.ok(ci.includes(n), `la rete «${rete}» è senza il nodo ${n}`);
};
const INDIZI = {
    rete: ({ rete, noti, aMano, guarda }) => nodi(rete, ...Object.keys(noti), ...aMano, ...(guarda ? [guarda] : [])),
    cammini({ rete, da, a, noti }) {
        nodi(rete, da, a, ...noti);
        assert.notEqual(da, a);
    },
    campiona({ rete, chiede, noti, estrazioni, massimo }) {
        nodi(rete, chiede, ...Object.keys(noti));
        intero(estrazioni, 10, massimo, 'estrazioni');
    },
    nascosti({ sei, cambio, lanci, visti }) {
        fra(sei, 1 / 6, 1, 'probabilità del sei truccato');
        fra(cambio, 0, 0.5, 'probabilità dello scambio');
        intero(visti, 1, lanci, 'lanci visti');
    }
};

const STRUMENTI = {
    validazione: VALIDAZIONE,
    classifica: CLASSIFICA,
    alberi: ALBERI,
    margine: MARGINE,
    raggruppa: RAGGRUPPA,
    componenti: COMPONENTI,
    indizi: INDIZI
};
const PREDEFINITI = {};
for (const [id, regole] of Object.entries(STRUMENTI))
    for (const vista of Object.keys(regole))
        PREDEFINITI[`${id}/${vista}`] = (await import(`../../src/frontiera/laboratori/${id}/${vista}.js`)).predefiniti;

/** La configurazione completa di uno strumento: i suoi valori predefiniti, coperti da quelli della lezione. */
export const completa = (id, c) => ({ ...PREDEFINITI[`${id}/${c.vista}`], ...c });
export const REGOLE = Object.fromEntries(
    Object.entries(STRUMENTI).map(([id, regole]) => [id, c => regole[c.vista](completa(id, c))])
);
export const DI_APPRENDIMENTO = Object.keys(REGOLE);
