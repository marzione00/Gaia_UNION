/** Laboratorio «Armoniche» (3.7.0): un'onda ricostruita sommando seni e coseni, con l'ampiezza di ciascuno e la parte di
 * energia raccolta. */
import { ONDE, armoniche, quota } from '../analisi.js';
import { numero, numeroTeX } from '../calcolo.js';
import { el, sv, formula, scelta, casella, cornice } from './comune.js';
import { piano, W } from './piano.js';

const NOMI = { quadra: 'Onda quadra', dente: 'Dente di sega', triangolo: 'Onda triangolare', impulso: 'Impulso ripetuto' }, FINESTRA = { quadra: [-1.45, 1.45], dente: [-4.2, 4.2], triangolo: [-.5, 3.7], impulso: [-.35, 1.35] }, PI = Math.PI;
export function crea(radice, { onda = 'quadra', n = 1, singole = false, scelte = Object.keys(NOMI) } = {}) {
    const L = cornice(radice, 'Armoniche: un’onda fatta di seni', 'lab-fourier'); let nome = onda, N = n, sole = singole;
    const disegno = sv('svg', { viewBox: `0 0 ${W} 400`, class: 'lab-piano lab-legge', role: 'img' }), tex = el('div', { class: 'lab-formula' }), esito = el('p', { class: 'lab-esito' }), conti = el('dl', { class: 'lab-somme' }), conto = el('output', { class: 'lab-conto' }), cursore = el('input', { type: 'range', min: 0, max: 60, step: 1, value: N, 'aria-label': 'numero di armoniche', oninput: () => { N = Number(cursore.value); mostra(); } });
    function mostra() {
        const O = ONDE[nome], s = armoniche(nome, N), P = piano([-PI * 1.5, PI * 1.5], FINESTRA[nome], { basso: 238 }), dentro = [], largo = Array.from({ length: 1201 }, (_, k) => -PI + 2 * PI * k / 1200), scarto = Math.sqrt(largo.reduce((t, x) => t + (O.f(x) - s(x)) ** 2, 0) / largo.length), picco = Math.max(...largo.map(s)), alto = Math.max(...largo.map(O.f));
        if (sole) for (let k = 1, visti = 0; k <= N && visti < 6; k++) { const a = O.a(k), b = O.b(k); if (Math.hypot(a, b) > 1e-9) { visti++; dentro.push(P.curva(x => a * Math.cos(k * x) + b * Math.sin(k * x), 'armonica', undefined, undefined, 700)); } }
        dentro.push(P.curva(O.f, 'curva pallida', undefined, undefined, 1500, .25), P.curva(s, 'secante spessa', undefined, undefined, 1500)); const quante = Math.max(12, Math.min(60, N + 4)), A = Array.from({ length: quante }, (_, k) => Math.hypot(O.a(k + 1), O.b(k + 1))), B = piano([0, quante + 1], [0, Math.max(...A) * 1.1], { alto: 278, basso: 374, chiave: 'b' }), l = Math.min(20, (B.X(1) - B.X(0)) * .7);
        const barre = [...B.assi({ nx: 8, ny: 3 }), ...A.map((v, k) => sv('rect', { x: B.X(k + 1) - l / 2, y: B.Y(v), width: l, height: Math.max(0, B.basso - B.Y(v)), class: 'colonna' + (k < N ? ' scelta' : '') })), sv('text', { x: W - 16, y: 292, class: 'tacca destra' }, 'ampiezza delle armoniche')]; disegno.replaceChildren(...P.assi(), ...P.dentro(...dentro), ...barre);
        const q = quota(nome, N); conto.textContent = String(N); conti.replaceChildren(...[['energia raccolta', `${numero(q * 100, 2)}%`], ['scarto quadratico medio', numero(scarto, 4)], ['valore più alto della somma', numero(picco, 3)], ['valore più alto dell’onda', numero(alto, 3)]].flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
        const t = N === 0 ? 'Senza armoniche resta la media dell’onda.' : `Con ${N === 1 ? 'una armonica' : `${N} armoniche`} la somma raccoglie il ${numero(q * 100, 1)}% dell’energia dell’onda.`; esito.textContent = t; disegno.setAttribute('aria-label', `${NOMI[nome]}. ${t}`); L.di(t);
        const pezzi = []; if (Math.abs(O.a(0)) > 1e-9) pezzi.push(numeroTeX(O.a(0) / 2, 3)); for (let k = 1; k <= N && pezzi.length < 4; k++) for (const [v, g] of [[O.a(k), 'cos'], [O.b(k), 'sin']]) if (Math.abs(v) > 1e-9) pezzi.push(`${v < 0 ? '-' : '+'}${numeroTeX(Math.abs(v), 3)}\\,\\${g} ${k === 1 ? '' : k}x`); formula(tex, `S_{${N}}(x)=${pezzi.join('').replace(/^\+/, '') || '0'}${N > 6 ? '+\\dots' : ''}`);
    }
    if (scelte.length > 1) L.comandi.append(scelta('Onda', scelte.map(k => [k, NOMI[k]]), nome, x => { nome = x; mostra(); })); L.comandi.append(casella('Mostra le prime armoniche una per una', sole, x => { sole = x; mostra(); }));
    L.corpo.append(el('div', { class: 'lab-figura' }, disegno, tex), el('div', { class: 'lab-lato' }, el('label', { class: 'lab-dose' }, el('span', {}, 'numero di armoniche'), cursore, conto), esito, conti)); mostra();
    return { chiudi: L.chiudi, stato: () => ({ onda: nome, n: N, quota: quota(nome, N) }) };
}
