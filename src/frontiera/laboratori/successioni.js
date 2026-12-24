/** Laboratorio «Successioni e somme» (3.7.0): i termini uno per uno, la fascia larga ε attorno al limite proposto e il primo
 * indice da cui nessun termine ne esce più. La stessa vista mostra le somme parziali di una serie. */
import { leggi, inTeX, termini, soglia } from '../analisi.js';
import { numero, numeroTeX } from '../calcolo.js';
import { el, sv, formula, scelta, casella, numerico, cornice } from './comune.js';
import { piano, W } from './piano.js';

const QUANTI = [10, 20, 40, 80, 200, 500, 1000, 5000], TUTTI = 20000;
export function crea(radice, conf = {}) {
    const C = { termine: '1/n', vista: 'termini', limite: 0, eps: .2, da: 1, quanti: 40, ...conf }, L = cornice(radice, C.vista === 'somme' ? 'Serie: le somme parziali' : 'Successioni: la fascia e l’indice N', 'lab-successioni'); let albero = leggi(C.termine), lim, eps, passo, fascia, T, S;
    const disegno = sv('svg', { viewBox: `0 0 ${W} 316`, class: 'lab-piano lab-legge', role: 'img' }), nome = el('div', { class: 'lab-formula' }), esito = el('p', { class: 'lab-esito' }), conti = el('dl', { class: 'lab-somme' });
    const corsa = (t, min, max, step, al) => { const o = el('output', { class: 'lab-conto' }), i = el('input', { type: 'range', min, max, step, 'aria-label': t, oninput: () => { al(Number(i.value)); mostra(); } }); return { nodo: el('label', { class: 'lab-dose' }, el('span', {}, t), i, o), i, o }; };
    const cE = corsa('tolleranza ε', -4, .5, .02, v => { eps = 10 ** v; }), cN = corsa('termini disegnati', 0, QUANTI.length - 1, 1, v => { passo = v; }), campo = numerico('limite proposto L', 0, { min: -1000, max: 1000, passo: .1, al: v => { lim = v; mostra(); } }), somme = casella('Somme parziali', C.vista === 'somme', x => { C.vista = x ? 'somme' : 'termini'; calcola(); mostra(); });
    function calcola() { T = termini(C.termine, TUTTI, { da: C.da }); S = termini(C.termine, TUTTI, { da: C.da, somme: true }); }
    function parti() { albero = leggi(C.termine); lim = C.limite ?? 0; fascia = C.limite !== null; eps = C.eps; passo = Math.max(0, QUANTI.indexOf(C.quanti)); cE.i.value = Math.log10(eps); cN.i.value = passo; campo.scrivi(+lim.toFixed(4)); calcola(); }
    function mostra() {
        const n = QUANTI[passo], V = C.vista === 'somme' ? S : T, Q = V.slice(0, n), fine = C.da + n - 1, N = fascia ? soglia(V, lim, eps, C.da) : null, finiti = Q.filter(y => Number.isFinite(y) && Math.abs(y) < 1e12); let y0 = Math.min(...finiti, 0), y1 = Math.max(...finiti, 0); if (fascia) { y0 = Math.min(y0, lim - Math.min(eps, 1.5)); y1 = Math.max(y1, lim + Math.min(eps, 1.5)); } if (y1 - y0 < 1e-9) y1 = y0 + 1;
        const m = (y1 - y0) * .07, P = piano([C.da - n * .02 - .4, fine + n * .02 + .4], [y0 - m, y1 + m]), r = Math.max(1.3, Math.min(5, 150 / n)), dentro = []; if (fascia) dentro.push(sv('rect', { x: 0, y: P.Y(lim + eps), width: W, height: Math.max(1, P.Y(lim - eps) - P.Y(lim + eps)), class: 'fascia-y' }), P.linea([P.x0, lim], [P.x1, lim], 'livella')); if (N !== null && N <= fine) dentro.push(P.linea([N, P.y0], [N, P.y1], 'guida'));
        if (C.vista === 'somme' && n <= 80) dentro.push(...T.slice(0, n).map((a, i) => P.linea([C.da + i, 0], [C.da + i, a], 'fuscello'))); dentro.push(...Q.map((y, i) => Number.isFinite(y) ? P.punto(C.da + i, y, 'granello' + (!fascia || Math.abs(y - lim) < eps ? '' : ' lontano'), r) : null).filter(Boolean)); disegno.replaceChildren(...P.assi({ nx: 6 }), ...P.dentro(...dentro));
        cE.o.textContent = numero(eps, 4); cN.o.textContent = String(n); const ultimo = V[n - 1];
        conti.replaceChildren(...[['ultimo valore disegnato', numero(ultimo, 6)], ...(fascia ? [['distanza dal limite proposto', numero(Math.abs(ultimo - lim), 6)], ['indice N trovato', N === null ? 'nessuno' : String(N)]] : [])].flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
        const E = numero(eps, 4), limite = numero(lim, 4), t = !fascia ? (C.vista === 'somme' ? `Dopo ${n} termini la somma vale ${numero(ultimo, 4)}. Aumenta il numero dei termini e guarda se si ferma.` : `Il termine di posto ${fine} vale ${numero(ultimo, 4)}. Aumenta il numero dei termini e guarda se si ferma.`) : C.vista === 'somme' ? (N === null ? `Con ε = ${E} le somme escono dalla fascia anche dopo ${TUTTI} termini.` : `Con ε = ${E}, da N = ${N} in poi tutte le somme calcolate restano nella fascia attorno a ${limite}.`) : N === null ? `Con ε = ${E} i termini escono dalla fascia anche dopo ${TUTTI} passi.` : `Con ε = ${E}, da N = ${N} in poi tutti i termini calcolati restano nella fascia attorno a ${limite}.`;
        esito.textContent = t; esito.className = 'lab-esito' + (N !== null ? ' si' : ''); disegno.setAttribute('aria-label', t); L.di(t); const a = inTeX(albero); formula(nome, C.vista === 'somme' ? `S_n=\\sum_{k=${C.da}}^{n}${inTeX(rinomina(albero))},\\qquad S_{${fine}}=${numeroTeX(ultimo, 5)}` : `a_n=${a},\\qquad a_{${fine}}=${numeroTeX(ultimo, 5)}`);
    }
    if (C.scelte?.length > 1) L.comandi.append(scelta('Successione', C.scelte.map((s, i) => [i, s.nome || s.termine]), 0, i => { Object.assign(C, C.scelte[i]); parti(); mostra(); }));
    L.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'limite proposto L'), campo.nodo), somme); parti(); L.corpo.append(el('div', { class: 'lab-figura' }, disegno, nome), el('div', { class: 'lab-lato' }, el('div', { class: 'lab-corse' }, cE.nodo, cN.nodo), esito, conti)); mostra();
    return { chiudi: L.chiudi, stato: () => ({ termine: C.termine, vista: C.vista, L: lim, eps, N: soglia(C.vista === 'somme' ? S : T, lim, eps, C.da) }) };
}
/** Nelle somme l'indice che corre si chiama k, perché n è quello dell'ultimo termine. */
const rinomina = A => A.v === 'n' ? { v: 'k' } : A.a ? { ...A, a: rinomina(A.a), ...(A.b ? { b: rinomina(A.b) } : {}) } : A;
