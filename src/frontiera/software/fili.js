/** Più fili che lavorano insieme (3.12.0): tutti i modi in cui le loro righe si possono alternare, con i risultati e gli
 * stalli; una coda fra chi produce e chi consuma; lavori con precedenze distribuiti fra più mani. */
import { leggiEspressione } from '../algoritmi/leggi.js';
import { vero } from '../algoritmi/valori.js';
import { calcola } from '../teorica/prove.js';
import { interi, leggiMossa, mossa, normali } from './mossa.js';

const PRENDE = /^(?:prendi|take) (\w+)$/,
    LASCIA = /^(?:lascia|release) (\w+)$/,
    ASPETTA = /^(?:aspetta|await) (.+)$/;
function leggiRiga(testo) {
    let m;
    if ((m = PRENDE.exec(testo))) return { testo, prende: m[1] };
    if ((m = LASCIA.exec(testo))) return { testo, lascia: m[1] };
    if ((m = ASPETTA.exec(testo))) return { testo, aspetta: leggiEspressione(m[1]) };
    return { testo, fa: leggiMossa([testo]) };
}
/** `comuni` sono i nomi visti da tutti con il loro valore di partenza; ogni altro nome appartiene al filo che lo scrive. Una
 * riga è indivisibile. `mai` è una condizione che nessuno stato deve rendere vera. */
export function leggiFili({ comuni = {}, fili, mai = null }) {
    const F = fili.map(f => (Array.isArray(f) ? f : f.righe).map(leggiRiga));
    return { comuni, fili: F, mai: mai && leggiEspressione(mai) };
}
export const inizioDi = M => ({
    pc: M.fili.map(() => 0),
    comuni: { ...M.comuni },
    suoi: M.fili.map(() => ({})),
    chi: {}
});
const riga = (M, s, k) => M.fili[k][s.pc[k]];
export const finito = (M, s) => s.pc.every((p, k) => p === M.fili[k].length);
/** Il filo k può andare avanti: ha ancora righe, la serratura che vuole è libera, la condizione che aspetta è vera. */
export function pronto(M, s, k) {
    const r = riga(M, s, k);
    if (!r) return false;
    if (r.prende) return s.chi[r.prende] === undefined;
    if (r.aspetta) return vero(calcola(r.aspetta, interi({ ...s.suoi[k], ...s.comuni })));
    return true;
}
/** Lo stato dopo che il filo k ha eseguito la sua riga. */
export function avanza(M, s, k) {
    const r = riga(M, s, k),
        t = {
            pc: s.pc.map((p, j) => (j === k ? p + 1 : p)),
            comuni: { ...s.comuni },
            suoi: s.suoi.map(x => ({ ...x })),
            chi: { ...s.chi }
        };
    if (r.prende) t.chi[r.prende] = k;
    else if (r.lascia) {
        if (s.chi[r.lascia] !== k) throw new Error(`la serratura ${r.lascia} è di un altro`);
        delete t.chi[r.lascia];
    } else if (r.fa)
        for (const [n, v] of Object.entries(normali(mossa(r.fa, interi({ ...s.suoi[k], ...s.comuni })))))
            (n in s.comuni ? t.comuni : t.suoi[k])[n] = v;
    return t;
}
/** Chi tiene le serrature dipende soltanto dalle righe già eseguite, quindi `pc` basta a dirlo. */
const nome = s => JSON.stringify([s.pc, s.comuni, s.suoi]);
/** Tutti gli stati raggiungibili, con quante alternanze arrivano a ogni fine. Gli stati si visitano per numero di righe già
 * eseguite, quindi ogni conto è completo quando serve. */
export function esplora(M, massimo = 40000) {
    const inizio = inizioDi(M),
        visti = new Map([[nome(inizio), { s: inizio, quanti: 1n, strada: [] }]]),
        fila = [...visti.values()],
        esiti = new Map();
    let proibito = null;
    for (const n of fila) {
        const { s, quanti, strada } = n;
        if (M.mai && !proibito && vero(calcola(M.mai, interi(s.comuni)))) proibito = strada;
        const chi = s.pc.map((_, k) => k).filter(k => pronto(M, s, k));
        if (!chi.length) {
            const stallo = !finito(M, s),
                k = stallo ? 'stallo' : JSON.stringify(s.comuni),
                e = esiti.get(k) ?? { stallo, comuni: s.comuni, quanti: 0n, strada };
            e.quanti += quanti;
            esiti.set(k, e);
            continue;
        }
        for (const k of chi) {
            const t = avanza(M, s, k),
                chiave = nome(t),
                gia = visti.get(chiave);
            if (gia) gia.quanti += quanti;
            else {
                const nuovo = { s: t, quanti, strada: [...strada, k] };
                visti.set(chiave, nuovo);
                fila.push(nuovo);
                if (fila.length > massimo) throw new Error('troppi stati');
            }
        }
    }
    const v = [...esiti.values()];
    return { stati: visti.size, intrecci: v.reduce((a, e) => a + e.quanti, 0n), esiti: v, proibito };
}
/** Due fili con sole serrature, come una griglia: la casella (i, j) dice che il primo ha eseguito i righe e il secondo j.
 * `vietata`: la stessa serratura in due mani. `trappola`: da lì la fine è irraggiungibile. */
export function griglia(M) {
    const [A, B] = M.fili,
        tiene = (F, n) => {
            const mani = new Set();
            for (const r of F.slice(0, n)) {
                if (r.prende) mani.add(r.prende);
                if (r.lascia) mani.delete(r.lascia);
            }
            return mani;
        },
        G = Array.from({ length: A.length + 1 }, (_, i) =>
            Array.from({ length: B.length + 1 }, (_, j) => {
                const a = tiene(A, i),
                    b = tiene(B, j);
                return { vietata: [...a].some(x => b.has(x)), si: false, raggiunta: false };
            })
        );
    for (let i = A.length; i >= 0; i--)
        for (let j = B.length; j >= 0; j--)
            G[i][j].si =
                !G[i][j].vietata &&
                ((i === A.length && j === B.length) || Boolean(G[i + 1]?.[j].si) || Boolean(G[i][j + 1]?.si));
    G[0][0].raggiunta = true;
    for (let i = 0; i <= A.length; i++)
        for (let j = 0; j <= B.length; j++) {
            const c = G[i][j];
            if (c.vietata) c.raggiunta = false;
            else if (G[i - 1]?.[j].raggiunta || G[i][j - 1]?.raggiunta) c.raggiunta = true;
            c.trappola = c.raggiunta && !c.si;
            c.stallo = c.trappola && !libera(G[i + 1]?.[j]) && !libera(G[i][j + 1]);
        }
    return G;
}
const libera = c => Boolean(c) && !c.vietata;

/** Una coda con `posti` posti fra chi produce e chi consuma. `produce` e `consuma` sono le durate di ogni pezzo. Per ogni pezzo:
 * quando è pronto, quando entra in coda, quando ne esce, quando è finito. */
export function coda({ produce, consuma, posti }) {
    const pezzi = [];
    let libero = 0;
    for (const [i, p] of produce.entries()) {
        const da = libero,
            pronto = da + p,
            prima = pezzi[i - 1]?.fine ?? 0,
            // con zero posti chi produce consegna in mano: aspetta che l'altro sia libero
            entra = posti ? Math.max(pronto, pezzi[i - posti]?.esce ?? 0) : Math.max(pronto, prima),
            esce = Math.max(entra, prima);
        pezzi.push({ da, pronto, entra, esce, fine: esce + consuma[i] });
        libero = entra;
    }
    const fine = pezzi.at(-1).fine,
        fermo = pezzi.reduce((s, x) => s + x.entra - x.pronto, 0),
        ozio = pezzi.reduce((s, x, i) => s + x.esce - (pezzi[i - 1]?.fine ?? 0), 0),
        dentro = t => pezzi.filter(x => x.entra <= t && t < x.esce).length;
    return { pezzi, fine, fermo, ozio, massimo: Math.max(...pezzi.map(x => dentro(x.entra))), dentro };
}

/** Lavori con precedenze, `{ nome: { dura, dopo: [...] } }`, distribuiti fra `mani`: chi è libero prende il lavoro pronto con la
 * strada più lunga davanti. */
export function pianifica(lavori, mani) {
    const nomi = Object.keys(lavori),
        lunga = {},
        davanti = n =>
            (lunga[n] ??= lavori[n].dura + Math.max(0, ...nomi.filter(m => lavori[m].dopo?.includes(n)).map(davanti)));
    nomi.forEach(davanti);
    const fatto = {},
        libere = Array(mani).fill(0),
        piano = [];
    while (piano.length < nomi.length) {
        const pronti = nomi.filter(n => !(n in fatto) && (lavori[n].dopo ?? []).every(d => d in fatto)),
            presto = n => Math.max(0, ...(lavori[n].dopo ?? []).map(d => fatto[d])),
            mano = libere.indexOf(Math.min(...libere)),
            quando = Math.max(libere[mano], Math.min(...pronti.map(presto))),
            scelto = pronti.filter(n => presto(n) <= quando).sort((a, b) => lunga[b] - lunga[a] || (a < b ? -1 : 1))[0];
        fatto[scelto] = quando + lavori[scelto].dura;
        libere[mano] = fatto[scelto];
        piano.push({ nome: scelto, mano, da: quando, a: fatto[scelto] });
    }
    const critico = [];
    for (let n = nomi.reduce((a, b) => (lunga[b] > lunga[a] ? b : a)); n;) {
        critico.push(n);
        const dopo = nomi.filter(m => lavori[m].dopo?.includes(n));
        n = dopo.length ? dopo.reduce((a, b) => (lunga[b] > lunga[a] ? b : a)) : null;
    }
    return {
        piano,
        fine: Math.max(...Object.values(fatto)),
        lavoro: nomi.reduce((s, n) => s + lavori[n].dura, 0),
        cammino: Math.max(...Object.values(lunga)),
        critico
    };
}
/** Quante volte più veloce con p mani, se una quota s del lavoro resta in fila. */
export const amdahl = (s, p) => 1 / (s + (1 - s) / p);
/** La stessa domanda quando il lavoro cresce insieme alle mani. */
export const gustafson = (s, p) => s + (1 - s) * p;
