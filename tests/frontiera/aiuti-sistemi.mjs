/** Che cosa serve a ogni laboratorio sui sistemi di calcolo (3.9.0) perché il disegno abbia senso: una regola per laboratorio,
 * applicata da conti-sistemi.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import {
    chiusura,
    conflitti,
    esegui,
    FORMATI,
    interroga,
    leggiDipendenza,
    leggiStoria,
    numeroIp,
    ORDINI,
    POLITICHE,
    REGOLE_PAGINE,
    reteDi,
    RETI
} from '../../src/frontiera/sistemi.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    potenza = (v, nota) => assert.ok(Number.isInteger(Math.log2(v)), `${nota}: ${v}`);

const BIT = {
    interi: ({ bit }) => assert.match(bit, /^([01]{4}|[01]{8}|[01]{16})$/),
    somma: ({ a, b }) => assert.ok(/^[01]{8}$/.test(a) && /^[01]{8}$/.test(b)),
    virgola: ({ formato, numero, fino }) => assert.ok(FORMATI[formato] && Number.isFinite(numero) && fino > 0),
    testo: ({ testo, scelto }) => intero(scelto, 0, [...testo].length - 1, 'carattere scelto')
};
const GRADINI = {
    rete: ({ rete, valori }) => assert.equal(valori.length, RETI[rete].ingressi.length),
    onda: ({ rete, segnali }) => assert.deepEqual(Object.keys(segnali), RETI[rete].ingressi)
};
const MEMORIA = {
    griglia({ lato, byte, ordine, blocco, blocchi }) {
        intero(lato, 4, 16, 'lato');
        potenza(blocco / byte, 'valori per blocco');
        intero(blocchi, 1, 32, 'blocchi');
        assert.ok(ORDINI[ordine]);
    },
    accessi({ indirizzi, blocco, insiemi, vie, bit }) {
        potenza(blocco, 'blocco');
        potenza(insiemi, 'insiemi');
        intero(vie, 1, 8, 'vie');
        indirizzi.forEach(x => intero(x, 0, 2 ** bit - 1, 'indirizzo'));
    }
};
const SISTEMA = {
    turni({ processi, politica }) {
        assert.ok(POLITICHE.includes(politica));
        processi.forEach(([, arrivo, durata]) => assert.ok(arrivo >= 0 && durata >= 1));
        assert.ok(processi.reduce((s, p) => s + p[2], 0) <= 24, 'la linea del tempo è troppo lunga');
    },
    traduzione({ tabella, scarto, indirizzo, quadri }) {
        potenza(tabella.length, 'pagine');
        intero(indirizzo, 0, tabella.length * 2 ** scarto - 1, 'indirizzo');
        const pieni = tabella.filter(q => q !== null);
        assert.equal(new Set(pieni).size, pieni.length, 'due pagine nello stesso quadro');
        pieni.forEach(q => intero(q, 0, quadri - 1, 'quadro'));
    },
    pagine({ richieste, quadri, regola }) {
        assert.ok(REGOLE_PAGINE.includes(regola) && richieste.length <= 16);
        intero(quadri, 1, 6, 'quadri');
    }
};
const RETE = {
    buste: ({ byte, massimo }) => assert.ok(byte >= 1 && massimo > 40),
    strada({ ip, tabella }) {
        intero(numeroIp(ip), 0, 2 ** 32 - 1, 'indirizzo');
        for (const [rete, dove] of tabella) assert.ok(reteDi(rete).nome === rete && dove, `${rete} ha bit di troppo`);
    },
    finestra({ pacchetti, finestra, ritardo, perde, modo }) {
        intero(finestra, 1, pacchetti, 'finestra');
        intero(ritardo, 1, 6, 'ritardo');
        assert.ok(['indietro', 'singolo'].includes(modo) && perde.every(k => k >= 0));
    },
    canale: ({ partenze, capienza }) => assert.ok(partenze.length === 2 && partenze[0] + partenze[1] <= capienza)
};
const TABELLE = {
    interroga({ base, sql }) {
        for (const { colonne, righe } of Object.values(base)) assert.ok(righe.every(r => r.length === colonne.length));
        assert.ok(interroga(sql, base).passi.length >= 2);
    },
    dipendenze({ colonne, dipendenze, partenza }) {
        const D = dipendenze.map(leggiDipendenza);
        for (const x of [...D.flatMap(d => [...d.da, ...d.a]), ...partenza]) assert.ok(colonne.includes(x), x);
        assert.equal(chiusura(colonne, D).dentro.length, colonne.length);
    },
    albero({ chiavi, massimo, cerca }) {
        intero(massimo, 2, 6, 'chiavi per nodo');
        assert.equal(new Set(chiavi).size, chiavi.length);
        assert.ok(chiavi.includes(cerca));
    },
    storia({ storia, dati, quote }) {
        const S = leggiStoria(storia);
        assert.ok(S.length <= 10 && S.every(a => a.dato in dati && a.chi in quote));
        assert.ok(conflitti(S).tutte.length >= 2);
    }
};

export const REGOLE = {
    bit: c => BIT[c.vista](c),
    porte: c => GRADINI[c.vista](c),
    processore({ codice, registri = {} }) {
        const e = esegui(codice, { registri, massimo: 400 });
        assert.equal(e.guasto, null);
        assert.ok(!e.sospeso && e.passi.length >= 2, 'il programma si ferma da solo');
    },
    cache: c => MEMORIA[c.vista](c),
    sistema: c => SISTEMA[c.vista](c),
    rete: c => RETE[c.vista](c),
    tabelle: c => TABELLE[c.vista](c)
};
export const DI_SISTEMI = Object.keys(REGOLE);
