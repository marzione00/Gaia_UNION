// La padronanza dei concetti (2.7.0): che cosa lo studente ha risposto su ogni concetto delle carte, quali modelli ha
// sbagliato e quale modulo spiega un concetto. Nessun disegno e nessuna pagina qui, quindi tutto si collauda a parte.

import { parola } from '../lingua.js';

/** 3.0.0: banche e diario nominano i concetti in italiano, in tutte e due le edizioni. L'indice dei moduli dell'edizione
 * inglese porta i nomi da mostrare accanto a quelli italiani (`chiavi`): da qui la tavola. In italiano resta vuota. */
const NOMI = new Map();
export function registraNomi(indice) {
    for (const p of Object.values(indice?.pianeti || {}))
        for (const m of p.moduli || [])
            (m.chiavi || []).forEach((k, i) => {
                if (m.concetti?.[i]) NOMI.set(k, m.concetti[i]);
            });
    return indice;
}
export const nomeConcetto = c => NOMI.get(c) ?? parola(c);

/** Gli ultimi esiti che contano per un concetto: la padronanza segue lo studio recente, invece della storia intera. */
export const MEMORIA = 6;
/** Sotto questa quota di risposte esatte un concetto è da riprendere; da quest'altra in su, con tre esiti, è acquisito. */
export const DEBOLE = 0.6;
export const SALDO = 0.8;
export const AMBITO_RIPASSO = 'ripasso';

/** Un registro vuoto: per ogni unità i suoi concetti, ciascuno con gli esiti recenti, e i modelli sbagliati. */
export const vuota = () => ({ concetti: {}, errori: {} });
const VIETATE = ['__proto__', 'constructor', 'prototype'];
const codice = x => typeof x === 'string' && /^[a-z]+-[\w-]{1,12}$/.test(x);
const giorno = x => (typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : '');

/** Il registro riletto dal diario, senza fidarsi di che cosa contiene. */
export function pulisci(v) {
    const out = vuota();
    if (!v || typeof v !== 'object' || Array.isArray(v)) return out;
    for (const [u, cs] of Object.entries(v.concetti || {}).slice(0, 200)) {
        if (!codice(u) || !cs || typeof cs !== 'object') continue;
        const dest = {};
        for (const [c, r] of Object.entries(cs).slice(0, 60)) {
            if (VIETATE.includes(c) || c.length > 160 || !r || typeof r.e !== 'string' || !/^[01]{1,6}$/.test(r.e))
                continue;
            dest[c] = {
                e: r.e,
                n: Number.isInteger(r.n) && r.n >= r.e.length && r.n < 1e6 ? r.n : r.e.length,
                d: giorno(r.d)
            };
        }
        if (Object.keys(dest).length) out.concetti[u] = dest;
    }
    for (const [id, r] of Object.entries(v.errori || {}).slice(-400))
        if (/^[a-z][\w-]{3,40}$/.test(id) && !VIETATE.includes(id) && codice(r?.u))
            out.errori[id] = { u: r.u, n: Number.isInteger(r.n) && r.n > 0 && r.n < 1000 ? r.n : 1, d: giorno(r.d) };
    return out;
}

/** Aggiunge al registro una prova consegnata. Un'omissione conta come un esito mancato, come nella valutazione. */
export function aggiorna(p, questions, answers = {}, quando = '') {
    for (const q of questions) {
        const data = answers[q.id] || null,
            bene = data === q.correctOptionId;
        for (const c of q.concetti || []) {
            const u = (p.concetti[q.unita] ||= {}),
                r = u[c] || { e: '', n: 0, d: '' };
            u[c] = { e: (r.e + (bene ? '1' : '0')).slice(-MEMORIA), n: r.n + 1, d: quando };
        }
        if (bene) delete p.errori[q.template];
        else p.errori[q.template] = { u: q.unita, n: (p.errori[q.template]?.n || 0) + 1, d: quando };
    }
    const ids = Object.keys(p.errori);
    for (const id of ids.slice(0, Math.max(0, ids.length - 400))) delete p.errori[id];
    return p;
}

const quota = r => [...r.e].filter(x => x === '1').length / r.e.length;
export const statoDi = r =>
    !r ? 'nuovo' : quota(r) < DEBOLE ? 'debole' : r.e.length >= 3 && quota(r) >= SALDO ? 'saldo' : 'avviato';

/** I concetti visti, con lo stato di ciascuno, dal più debole; a parità vengono prima quelli visti più di recente. */
export function elenco(p) {
    const out = [];
    for (const [unita, cs] of Object.entries(p.concetti))
        for (const [concetto, r] of Object.entries(cs))
            out.push({
                unita,
                concetto,
                quota: quota(r),
                esiti: r.e.length,
                volte: r.n,
                quando: r.d,
                stato: statoDi(r)
            });
    return out.sort(
        (a, b) =>
            a.quota - b.quota ||
            (a.quando < b.quando ? 1 : a.quando > b.quando ? -1 : 0) ||
            b.esiti - a.esiti ||
            a.concetto.localeCompare(b.concetto)
    );
}
export const deboli = p => elenco(p).filter(c => c.stato === 'debole');
/** Quanti concetti stanno in ciascuno stato. */
export function conta(p) {
    const n = { debole: 0, avviato: 0, saldo: 0 };
    for (const c of elenco(p)) n[c.stato]++;
    return n;
}

/** Le unità le cui banche servono alla prova di ripasso. */
export function unitaDaRipassare(p) {
    return [...new Set([...Object.values(p.errori).map(e => e.u), ...deboli(p).map(c => c.unita)])];
}

/**
 * I modelli della prova di ripasso: prima quelli sbagliati, dal più sbagliato, poi gli altri modelli dei concetti
 * deboli. I numeri cambiano a ogni estrazione, quindi si ripete il ragionamento e la risposta va ritrovata.
 */
export function modelliDaRipassare(p, banks, quanti = 20) {
    const casa = new Map();
    for (const b of banks) for (const t of b.templates) casa.set(t.id, { b, t });
    const scelti = Object.entries(p.errori)
        .filter(([id]) => casa.has(id))
        .sort((a, b) => b[1].n - a[1].n || (a[1].d < b[1].d ? 1 : a[1].d > b[1].d ? -1 : 0))
        .map(([id]) => id);
    const presi = new Set(scelti);
    for (const c of deboli(p)) {
        if (presi.size >= quanti) break;
        const b = banks.find(x => x.unit === c.unita);
        for (const t of b?.templates || [])
            if (!presi.has(t.id) && !t.avanzato && t.concepts.includes(c.concetto)) {
                presi.add(t.id);
                break;
            }
    }
    return [...presi].slice(0, quanti);
}

/**
 * Il modulo che spiega un concetto dell'unità: fra quelli che lo dichiarano vince un capitolo di base in cui il
 * concetto viene presto. Se nessuno lo dichiara, il primo modulo dell'unità.
 */
export function moduloPer(indice, unita, concetto) {
    const moduli = indice?.pianeti?.[unita]?.moduli;
    if (!moduli?.length) return null;
    // 3.0.0: nell'edizione inglese i concetti dei moduli sono tradotti e `chiavi` porta quelli italiani, che sono i nomi
    // dei concetti nelle banche e nel diario.
    const voci = m => m.chiavi || m.concetti;
    const peso = m =>
        (m.tipo === 'capitolo' ? 0 : 20) +
        ({ base: 0, applica: 4, approfondisci: 8 }[m.livello] ?? 8) +
        voci(m).indexOf(concetto);
    const m = moduli.filter(x => voci(x).includes(concetto)).sort((a, b) => peso(a) - peso(b))[0] || moduli[0];
    return { key: `${unita}/${m.id}`, titolo: m.titolo, minuti: m.minuti };
}
