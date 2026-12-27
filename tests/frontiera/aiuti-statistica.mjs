/** Che cosa serve a ogni laboratorio di statistica (3.13.0) perché il disegno abbia senso: una regola per strumento, applicata
 * da conti-statistica.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import * as S from '../../src/frontiera/statistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    /** Una lista di numeri abbastanza lunga e con una dispersione da misurare. */
    lista = (v, min, max, nota) => {
        intero(v.length, min, max, `quanti in ${nota}`);
        assert.ok(v.every(Number.isFinite) && S.deviazione(v) > 0, `${nota} senza dispersione`);
    },
    liste = (g, nomi, min = 3) => {
        assert.equal(g.length, nomi.length, 'un nome per gruppo');
        g.forEach((v, i) => lista(v, min, 60, nomi[i]));
    },
    coppie = (c, min = 4) => {
        intero(c.length, min, 60, 'coppie');
        assert.ok(c.flat().every(Number.isFinite) && S.deviazione(c.map(p => p[0])) > 0);
    };

const DATI = {
    punti({ x: [a, b], valori }) {
        lista(valori, 5, 40, 'valori');
        assert.ok(valori.every(v => v >= a && v <= b) && Math.max(...valori) < b, 'un dato fuori dal disegno');
    },
    istogramma({ valori, larghezze, largo, spostate }) {
        lista(valori, 20, 200, 'valori');
        assert.ok(larghezze.includes(largo), `larghezza ${largo}`);
        fra(spostate, 0, 1, 'spostamento');
        intero(S.istogramma(valori, largo, 0).length, 2, 40, 'classi');
    },
    confronto({ gruppi, logaritmi }) {
        for (const { nome, valori } of gruppi) lista(valori, 5, 40, nome);
        if (logaritmi) assert.ok(gruppi.every(g => g.valori.every(v => v > 0)));
    },
    misure({ coppie: c, x, y }) {
        coppie(c, 8);
        for (const [u, v] of c) assert.ok(u >= x[0] && u <= x[1] && v >= y[0] && v <= y[1], `(${u}, ${v}) fuori`);
    }
};
const STIME = {
    gara({ problema, n, forma }) {
        assert.ok(S.PROBLEMI[problema], problema);
        if (problema === 'centro') assert.ok(S.FORME[forma], forma);
        intero(n, 2, 60, 'dati');
    },
    verosimiglianza({ modello, dati, valore }) {
        const M = S.MODELLI[modello],
            [a, b] = S.credibili(modello, dati),
            stima = M.stima(dati);
        intero(dati.length, 5, 20, 'dati');
        assert.ok(a < stima && stima < b, 'la stima sta fuori dai valori credibili');
        assert.ok(Math.abs(valore - stima) > (b - a) / 20, 'il valore di prova è già quello giusto');
    },
    aggiorna({ prima: [a, b], successi, prove }) {
        intero(a, 1, 60, 'successi immaginati');
        intero(b, 1, 60, 'insuccessi immaginati');
        intero(prove, 0, 100, 'prove');
        intero(successi, 0, prove, 'successi');
    }
};
const INTERVALLI = {
    reti({ n, moltiplicatore, forma, livello }) {
        intero(n, 2, 60, 'dati');
        assert.ok(['student', 'campana'].includes(moltiplicatore) && S.FORME[forma]);
        fra(livello, 0.5, 0.999, 'livello');
    },
    quote({ n, metodo, quota }) {
        intero(n, 5, 120, 'prove');
        assert.ok(S.QUOTE[metodo], metodo);
        fra(quota, 0.01, 0.99, 'quota');
    },
    ripesca({ valori, statistica }) {
        lista(valori, 5, 40, 'valori');
        assert.ok(['media', 'mediana', 'deviazione', 'quartile'].includes(statistica));
    },
    studi({ studi, neutro }) {
        intero(studi.length, 3, 10, 'studi');
        assert.ok(studi.every(s => s.errore > 0 && Number.isFinite(s.stima) && s.nome) && Number.isFinite(neutro));
    }
};
const VERIFICA = {
    rimescola({ gruppi, nomi }) {
        assert.equal(gruppi.length, 2);
        liste(gruppi, nomi);
    },
    potenza({ effetto, n, alfa, massimo }) {
        fra(effetto, 0, 1.5, 'effetto');
        intero(n, 2, massimo, 'osservazioni');
        assert.ok([0.001, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2].includes(alfa));
    },
    conteggi({ righe, colonne, T }) {
        assert.equal(T.length, righe.length);
        assert.ok(T.every(r => r.length === colonne.length));
        assert.ok(
            S.tabella(T)
                .attesi.flat()
                .every(e => e >= 5),
            'attesi troppo piccoli'
        );
    },
    molte({ quanti, veri, regola }) {
        assert.equal(quanti, 100);
        intero(veri, 0, quanti, 'ipotesi vere');
        assert.ok(['nessuna', 'bonferroni', 'holm', 'benjamini'].includes(regola));
    }
};
const REGRESSIONE = {
    fasce({ coppie: c, guarda, x = null, y = null }) {
        for (const f of [x, y]) assert.ok(f === null || f.every(Number.isFinite), 'un asse senza numeri');
        coppie(c, 5);
        fra(guarda, Math.min(...c.map(p => p[0])), Math.max(...c.map(p => p[0])), 'punto osservato');
    },
    ventaglio({ rumore, n, ampiezza }) {
        fra(rumore, 0.2, 4, 'rumore');
        intero(n, 4, 60, 'osservazioni');
        fra(ampiezza, 0.2, 1, 'ampiezza');
    },
    cause({ gruppi, nomi, modello }) {
        assert.deepEqual([gruppi.length, nomi.length], [2, 2]);
        gruppi.forEach(g => coppie(g.coppie));
        assert.ok(['sola', 'parallele', 'libere'].includes(modello));
    },
    peso({ coppie: c, scelto, guarda }) {
        coppie(c, 5);
        intero(scelto, 0, c.length - 1, 'punto scelto');
        assert.ok(['punti', 'residui', 'leve'].includes(guarda));
    }
};
const VARIANZA = {
    gruppi: ({ gruppi, nomi }) => liste(gruppi, nomi),
    rapporto({ gruppi, dati, F }) {
        intero(gruppi, 2, 10, 'gruppi');
        intero(dati, 2, 40, 'dati per gruppo');
        fra(F, 0, 10, 'rapporto');
    },
    fattori({ righe, colonne, fattori, C }) {
        assert.equal(fattori.length, 2);
        assert.equal(C.length, righe.length);
        assert.ok(C.every(r => r.length === colonne.length && r.every(v => v.length === C[0][0].length)));
        assert.ok(C[0][0].length >= 2, 'un dato solo per casella');
    },
    posti({ gruppi, nomi, massimo }) {
        liste(gruppi, nomi);
        assert.ok(Math.max(...gruppi.flat()) < massimo);
    }
};
const SERIE = {
    scomposta({ valori, periodo, massimo }) {
        intero(periodo, 2, massimo, 'periodo');
        lista(valori, 2 * massimo, 80, 'valori');
    },
    memoria({ memoria, n, ritardi }) {
        fra(memoria, -0.9, 1, 'memoria');
        intero(n, 40, 400, 'lunghezza');
        intero(ritardi, 5, 40, 'ritardi');
    },
    previsione({ valori, periodo, inizio, metodo, alfa }) {
        assert.ok(S.METODI[metodo], metodo);
        intero(inizio, 2 * periodo, valori.length - periodo, 'inizio');
        fra(alfa, 0.05, 1, 'peso dell’ultimo errore');
    },
    vaganti({ memoria, n }) {
        fra(memoria, 0, 1, 'memoria');
        intero(n, 20, 300, 'lunghezza');
    }
};

export const REGOLE = {
    dati: c => DATI[c.vista](c),
    stime: c => STIME[c.vista](c),
    intervalli: c => INTERVALLI[c.vista](c),
    verifica: c => VERIFICA[c.vista](c),
    regressione: c => REGRESSIONE[c.vista](c),
    varianza: c => VARIANZA[c.vista](c),
    serie: c => SERIE[c.vista](c)
};
export const DI_STATISTICA = Object.keys(REGOLE);
