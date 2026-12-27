/** Che cosa serve a ogni laboratorio di ingegneria del software (3.12.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-software.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import { eseguiPassi, leggiProgramma } from '../../src/frontiera/algoritmi.js';
import * as S from '../../src/frontiera/software.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    programma = codice => leggiProgramma(codice.join('\n')),
    /** Un'esecuzione vera, con i valori dati, che arriva in fondo. */
    arriva = (codice, valori) =>
        assert.equal(
            eseguiPassi([...Object.entries(valori).map(([n, v]) => `${n} = ${v}`), ...codice].join('\n')).guasto,
            null
        );

const OGGETTI = {
    promessa(c) {
        const O = S.leggiOggetto(c);
        intero(Object.keys(c.campi).length, 2, 2, 'campi');
        intero(O.metodi.length, 2, 4, 'metodi');
        assert.ok(O.mantiene(O.campi), 'la promessa è falsa alla partenza');
    },
    risposta({ classi, oggetto, metodo }) {
        intero(classi.length, 2, 4, 'classi');
        const nomi = classi.map(c => c.nome);
        assert.ok(nomi.includes(oggetto) && classi.every(c => c.padre === null || nomi.includes(c.padre)));
        assert.ok(S.chiamate(classi, oggetto, metodo).passi.length >= 2, 'una chiamata sola');
    },
    catena({ valori, stadi, pigra }) {
        intero(valori.length, 3, 10, 'valori');
        intero(stadi.length, 1, 4, 'stadi');
        assert.equal(typeof pigra, 'boolean');
        assert.ok(S.catena(valori, stadi, true).risultato.length, 'dalla catena non esce nulla');
    },
    cresce({ partenza: [tipi, operazioni], stile }) {
        intero(tipi, 1, 5, 'tipi');
        intero(operazioni, 1, 5, 'operazioni');
        assert.ok(['classi', 'funzioni'].includes(stile));
    }
};
const FILI = {
    intrecci({ comuni, fili, mai }) {
        const E = S.esplora(S.leggiFili({ comuni, fili, mai }));
        intero(fili.length, 2, 3, 'fili');
        intero(E.esiti.length, 1, 6, 'finali');
        if (mai) assert.ok(E.proibito, 'la condizione da evitare non capita mai');
    },
    stallo({ fili }) {
        const M = S.leggiFili({ fili });
        intero(fili.length, 2, 2, 'fili');
        for (const f of M.fili) {
            assert.ok(f.every(r => r.prende || r.lascia));
            assert.equal(f.filter(r => r.prende).length, f.filter(r => r.lascia).length);
        }
        assert.ok(S.griglia(M).at(-1).at(-1).raggiunta, 'la fine è irraggiungibile');
    },
    coda({ produce, consuma, posti }) {
        assert.equal(produce.length, consuma.length);
        intero(produce.length, 3, 10, 'pezzi');
        intero(posti, 0, 4, 'posti');
        assert.ok([...produce, ...consuma].every(d => Number.isInteger(d) && d >= 1 && d <= 9));
    },
    lavori({ lavori, mani }) {
        intero(mani, 1, 4, 'mani');
        for (const [n, l] of Object.entries(lavori)) {
            assert.ok(l.a?.length === 2 && l.dura >= 1, `${n} senza posto o durata`);
            assert.ok(
                (l.dopo ?? []).every(d => lavori[d]),
                `${n} aspetta un lavoro che manca`
            );
        }
        const R = S.pianifica(lavori, mani);
        assert.ok(R.cammino <= R.fine && R.fine <= R.lavoro);
    }
};
const COMPILATORE = {
    fasi({ codice, noti }) {
        assert.ok(codice.length <= 40 && noti.length);
        // un guasto è ammesso, ed è il soggetto di alcuni esempi; senza guasto l'albero esce intero
        const { pezzi, guasto, alberi } = S.compila(codice.replaceAll('; ', '\n'), noti);
        assert.ok(guasto ? guasto.motivo : pezzi.length >= 3 && alberi.length);
    },
    pila({ codice, valori }) {
        const C = S.perPila(programma(codice));
        intero(C.length, 4, 24, 'istruzioni');
        assert.ok(S.giraPila(C, valori).massima >= 2, 'la pila resta bassa');
        arriva(codice, valori);
    },
    passate({ codice, valori, escono }) {
        const T = S.treIndirizzi(programma(codice)),
            fine = S.finoInFondo(T, escono);
        assert.ok(S.operazioni(fine) < S.operazioni(T), 'nessuna operazione risparmiata');
        const [prima, dopo] = [T, fine].map(r => S.eseguiTratto(r, valori));
        for (const n of escono) assert.equal(prima[n], dopo[n], n);
        arriva(codice, valori);
    },
    registri({ codice, escono, registri }) {
        const I = S.interferenze(S.treIndirizzi(programma(codice)), escono);
        intero(I.nomi.length, 4, 10, 'nomi');
        intero(registri, 1, 4, 'registri');
        assert.ok(I.archi.length >= 3 || registri === 1, 'nessun nome si contende un registro');
    }
};
const CANTIERE = {
    copertura({ codice, prove, accese }) {
        intero(accese, 1, prove.length, 'prove accese');
        assert.ok(S.mutanti(codice).length >= 6, 'pochi mutanti');
        for (const p of prove) assert.doesNotMatch(S.esegui(codice, p).esito, /ferma|finisce/);
    },
    riduci({ codice, proprieta, seme }) {
        const { trovato } = S.cerca(codice, proprieta, { seme });
        assert.ok(trovato, 'nessun caso sbagliato');
        const { minimo } = S.riduci(v => S.fallisce(codice, proprieta, v), trovato);
        assert.ok(minimo.length < trovato.length || minimo.join() !== trovato.join());
    },
    unione({ base, a, b }) {
        for (const v of [base, a, b]) intero(v.length, 3, 9, 'righe');
        assert.ok(a.join() !== base.join() && b.join() !== base.join());
    },
    dipendenze({ moduli, usa }) {
        const nomi = Object.keys(moduli);
        intero(nomi.length, 3, 8, 'moduli');
        assert.deepEqual(Object.keys(usa).sort(), [...nomi].sort());
        assert.ok(
            Object.values(usa)
                .flat()
                .every(n => moduli[n])
        );
        for (const [x, y] of Object.values(moduli)) assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 100);
    }
};

export const REGOLE = {
    oggetti: c => OGGETTI[c.vista](c),
    fili: c => FILI[c.vista](c),
    compilatore: c => COMPILATORE[c.vista](c),
    cantiere: c => CANTIERE[c.vista](c)
};
export const DI_SOFTWARE = Object.keys(REGOLE);
