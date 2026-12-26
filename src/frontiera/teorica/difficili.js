/** Problemi facili da controllare e difficili da risolvere (3.11.0): somme da raggiungere, insiemi di nodi in un grafo, la
 * riduzione da clausole a triangoli, la ricerca ad albero e la soglia oltre la quale le soluzioni spariscono. */
import { caso } from '../algoritmi/ordina.js';

/** Tutte le scelte di numeri che danno il totale, e quante scelte si sono guardate prima della prima buona. */
export function sommeGiuste(numeri, totale) {
    const giuste = [];
    let primaDi = null;
    for (let m = 0; m < 2 ** numeri.length; m++) {
        const scelti = numeri.map((_, k) => k).filter(k => (m >> k) & 1);
        if (scelti.length && scelti.reduce((s, k) => s + numeri[k], 0) === totale) {
            giuste.push(scelti);
            primaDi ??= m + 1;
        }
    }
    return { giuste, guardate: primaDi ?? 2 ** numeri.length };
}

/** Un letterale scritto `x` oppure `!x`. */
const leggiLetterale = s => (s.startsWith('!') ? { nome: s.slice(1), vero: false } : { nome: s, vero: true });
export const contrari = (a, b) => a !== b && a.replace('!', '') === b.replace('!', '');
export const valeLetterale = (s, valori) => {
    const { nome, vero } = leggiLetterale(s);
    return valori[nome] === vero;
};
export const nomiDi = clausole => [...new Set(clausole.flat().map(s => leggiLetterale(s).nome))].sort();
export const soddisfatte = (clausole, valori) => clausole.map(c => c.some(s => valeLetterale(s, valori)));

/** Dalle clausole al grafo: un nodo per letterale, un gruppo collegato per clausola, un arco fra ogni coppia di contrari. Un
 * insieme indipendente con un nodo per clausola è un'assegnazione che le soddisfa tutte. */
export function grafoDiClausole(clausole) {
    const nodi = clausole.flatMap((c, i) => c.map((s, j) => ({ s, i, j }))),
        archi = [];
    nodi.forEach((a, x) =>
        nodi.slice(x + 1).forEach((b, y) => {
            if (a.i === b.i) archi.push([x, x + 1 + y, 'gruppo']);
            else if (contrari(a.s, b.s)) archi.push([x, x + 1 + y, 'contrari']);
        })
    );
    return { nodi, archi };
}
/** Le coppie di nodi scelti che un arco collega. */
export const inConflitto = (archi, scelti) => archi.filter(([a, b]) => scelti.includes(a) && scelti.includes(b));
/** Gli archi senza nessun estremo fra i nodi scelti. */
export const scoperti = (archi, scelti) => archi.filter(([a, b]) => !scelti.includes(a) && !scelti.includes(b));
/** Il più grande insieme di nodi senza archi in comune, provandoli tutti: per grafi piccoli. */
export function indipendenteMassimo(quanti, archi) {
    let meglio = [];
    for (let m = 0; m < 2 ** quanti; m++) {
        const v = Array.from({ length: quanti }, (_, k) => k).filter(k => (m >> k) & 1);
        if (v.length > meglio.length && !inConflitto(archi, v).length) meglio = v;
    }
    return meglio;
}

/** Clausole di tre letterali su nomi diversi, scelte a caso con un seme: numeri interi, negativi se negati. */
export function clausoleACaso(variabili, quante, seme) {
    const r = caso(seme),
        a = n => Math.floor(r() * n);
    return Array.from({ length: quante }, () => {
        const v = new Set();
        while (v.size < 3) v.add(1 + a(variabili));
        return [...v].map(x => (a(2) ? x : -x));
    });
}
/** La ricerca di Davis, Putnam, Logemann e Loveland su clausole di interi, contando i vicoli ciechi: prima le mosse
 * obbligate, poi si prova la variabile che compare di più, e se il ramo fallisce si torna indietro. */
export function decidi(clausole) {
    let vicoli = 0;
    const metti = (C, x) => C.filter(c => !c.includes(x)).map(c => c.filter(y => y !== -x));
    function cerca(C) {
        for (;;) {
            if (C.some(c => !c.length)) {
                vicoli++;
                return false;
            }
            const sola = C.find(c => c.length === 1);
            if (!sola) break;
            C = metti(C, sola[0]);
        }
        if (!C.length) return true;
        const conta = new Map();
        for (const x of C.flat()) conta.set(x, (conta.get(x) ?? 0) + 1);
        const [x] = [...conta].reduce((a, b) => (b[1] > a[1] ? b : a));
        return cerca(metti(C, x)) || cerca(metti(C, -x));
    }
    return { vero: cerca(clausole), vicoli };
}
/** Per ogni rapporto fra clausole e variabili, la quota di problemi a caso con soluzione e i vicoli ciechi incontrati in media. */
export const soglia = ({ variabili, rapporti, prove, seme = 1 }) =>
    rapporti.map((r, k) => {
        const esiti = Array.from({ length: prove }, (_, p) =>
            decidi(clausoleACaso(variabili, Math.round(r * variabili), seme + 1000 * k + p))
        );
        return {
            r,
            quota: esiti.filter(e => e.vero).length / prove,
            vicoli: esiti.reduce((s, e) => s + e.vicoli, 0) / prove
        };
    });
