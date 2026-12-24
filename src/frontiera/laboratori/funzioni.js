/** Laboratorio «Funzioni da vicino» (3.7.0): la stessa curva guardata con sei strumenti. Il limite con le due fasce, la
 * secante che diventa tangente, lo studio con la derivata, i polinomi di Taylor, le strisce di un'area, l'area senza fine. */
import { funzione, leggi, inTeX, delta, derivata, taylor, polinomio, strisce, somma, integrale } from '../analisi.js';
import { numero, numeroTeX } from '../calcolo.js';
import { el, sv, formula, scelta, casella, numerico, cornice } from './comune.js';
import { piano, altezza, W } from './piano.js';

const TITOLI = { limite: 'Limiti: le due fasce', tangente: 'Derivata: la secante che si avvicina', studio: 'Una curva e la sua derivata', taylor: 'Polinomi di Taylor', area: 'Area: le strisce che si assottigliano', improprio: 'Un’area senza fine' };
const REGOLE = [['sinistra', 'altezza a sinistra'], ['destra', 'altezza a destra'], ['centro', 'altezza al centro'], ['trapezi', 'strisce a trapezio']];
const n4 = x => numero(x, 4), segnato = x => x < 0 ? numeroTeX(x, 4) : '+' + numeroTeX(x, 4);

export function crea(radice, conf = {}) {
    const vista = conf.vista || 'tangente', C = { f: 'x^2', x: [-3, 3], ...PREDEFINITI[vista], ...conf }, L = cornice(radice, TITOLI[vista], 'lab-funzioni'); let testo = C.f, albero = leggi(testo), f = funzione(albero);
    const disegno = sv('svg', { viewBox: `0 0 ${W} ${vista === 'studio' ? 420 : 316}`, class: 'lab-piano lab-legge', role: 'img' }), nome = el('div', { class: 'lab-formula' }), esito = el('p', { class: 'lab-esito' }), conti = el('dl', { class: 'lab-somme' }), corse = el('div', { class: 'lab-corse' });
    const voci = l => conti.replaceChildren(...l.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
    /** Un cursore con il suo valore scritto; `da` e `a` traducono fra la posizione e la grandezza, per le scale a potenze. */
    const corsa = (titolo, v, { min, max, step, da = x => x, a = x => x, scrivi = x => numero(x, 3) }, al) => { const o = el('output', { class: 'lab-conto' }), i = el('input', { type: 'range', min, max, step, value: a(v), 'aria-label': titolo, oninput: () => { const x = da(Number(i.value)); o.textContent = scrivi(x); al(x); mostra(); } }); o.textContent = scrivi(v); corse.append(el('label', { class: 'lab-dose' }, el('span', {}, titolo), i, o)); return { scrivi: x => { i.value = a(x); o.textContent = scrivi(x); } }; };
    const S = STRUMENTI[vista]({ C, corsa, voci, get f() { return f; }, get albero() { return albero; }, comandi: L.comandi, mostra: () => mostra() });
    function mostra() { const { figura, frase, bene } = S.disegna(); disegno.replaceChildren(...figura.flat().filter(Boolean)); esito.textContent = frase; esito.className = 'lab-esito' + (bene ? ' si' : ''); disegno.setAttribute('aria-label', frase); L.di(frase); formula(nome, S.scritta?.() ?? `f(x)=${inTeX(albero)}`); }
    if (C.scelte?.length > 1) L.comandi.prepend(scelta('Funzione', C.scelte.map((s, i) => [i, s.nome || s.f]), 0, i => { Object.assign(C, C.scelte[i]); testo = C.f; albero = leggi(testo); f = funzione(albero); S.nuova?.(); mostra(); }));
    L.corpo.append(el('div', { class: 'lab-figura' }, disegno, nome), el('div', { class: 'lab-lato' }, corse, esito, conti)); mostra();
    return { chiudi: L.chiudi, stato: () => ({ vista, f: testo, ...S.stato() }) };
}
const PREDEFINITI = {
    limite: { f: 'sin(x)/x', x: [-6, 6], y: [-.5, 1.5], c: 0, L: 1, eps: .3 }, tangente: { f: 'x^2', x: [-3, 3], c: 1, h: 1.5 }, studio: { f: 'x^3-3*x', x: [-2.5, 2.5], c: -1.5 },
    taylor: { f: 'sin(x)', x: [-7, 7], y: [-2.5, 2.5], c: 0, grado: 1, punto: 1.5 }, area: { f: 'x^2', x: [0, 1], n: 4, regola: 'sinistra' }, improprio: { f: '1/x^2', a: 1, b: 4, fino: 1000, limite: 1 }
};
const potenze = { da: x => 10 ** x, a: x => Math.log10(x) };
const STRUMENTI = {
    limite(Q) {
        const { C } = Q; let eps = C.eps, lim = C.L; const raggio = () => Math.min(C.c - C.x[0], C.x[1] - C.c), quanto = () => delta(Q.f, C.c, lim, eps, raggio(), C.lato || 0), soglia = Q.corsa('tolleranza ε', eps, { min: -3, max: .3, step: .02, ...potenze }, v => { eps = v; }), campo = numerico('limite proposto L', lim, { min: -50, max: 50, passo: .1, al: v => { lim = v; Q.mostra(); } }); Q.comandi.append(el('label', { class: 'lab-campo' }, el('span', {}, 'limite proposto L'), campo.nodo));
        return {
            nuova() { lim = C.L; campo.scrivi(lim); eps = C.eps; soglia.scrivi(eps); }, stato: () => ({ eps, L: lim, delta: quanto() }),
            disegna() {
                const P = piano(C.x, C.y || altezza(Q.f, ...C.x)), d = quanto(), g = [...P.assi()], X = P.X, Y = P.Y, r = (x, y, w, h, c) => sv('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), class: c });
                const dentro = [r(X(C.x[0]), Y(lim + eps), X(C.x[1]) - X(C.x[0]), Y(lim - eps) - Y(lim + eps), 'fascia-y')]; if (d > 0) { const a = C.lato > 0 ? C.c : C.c - d, b = C.lato < 0 ? C.c : C.c + d; dentro.push(r(X(a), P.alto, X(b) - X(a), P.basso - P.alto, 'fascia-x')); }
                dentro.push(P.linea([C.x[0], lim], [C.x[1], lim], 'livella'), P.curva(Q.f, 'curva', C.x[0], C.x[1], 1200)); const v = Q.f(C.c); dentro.push(P.punto(C.c, lim, 'buco')); if (Number.isFinite(v)) dentro.push(P.punto(C.c, v, 'punto'));
                Q.voci([['tolleranza ε', n4(eps)], ['distanza δ trovata', d > 0 ? n4(d) : 'nessuna'], ['valore della funzione nel punto', Number.isFinite(v) ? n4(v) : 'assente']]); const vicino = numero(C.c, 3);
                return { figura: [g, P.dentro(...dentro)], bene: d > 0, frase: d > 0 ? `Con ε = ${n4(eps)} basta δ = ${n4(d)}: per ogni x più vicino di così a ${vicino}, e diverso da ${vicino}, la curva resta nella fascia attorno a ${numero(lim, 3)}.` : `Con ε = ${n4(eps)} ogni δ fallisce: vicino quanto si vuole a ${vicino} la curva esce dalla fascia attorno a ${numero(lim, 3)}.` };
            }
        };
    },
    tangente(Q) {
        const { C } = Q; let c = C.c, h = C.h, retta = !!C.tangente; const largo = C.x[1] - C.x[0], corsaC = Q.corsa('punto x', c, { min: C.x[0], max: C.x[1], step: largo / 120 }, v => { c = v; }), corsaH = Q.corsa('distanza h', h, { min: -3, max: Math.log10(largo / 2), step: .02, da: x => 10 ** x, a: x => Math.log10(Math.abs(x)) }, v => { h = v; }); Q.comandi.append(casella('Retta tangente', retta, x => { retta = x; Q.mostra(); }));
        return {
            nuova() { c = C.c; h = C.h; corsaC.scrivi(c); corsaH.scrivi(h); }, stato: () => ({ c, h, secante: (Q.f(c + h) - Q.f(c)) / h, derivata: derivata(Q.albero, c) }),
            disegna() {
                const P = piano(C.x, C.y || altezza(Q.f, ...C.x)), y = Q.f(c), z = Q.f(c + h), m = (z - y) / h, d = derivata(Q.albero, c), [a, b] = C.x, r = (p, k) => P.linea([a, y + p * (a - c)], [b, y + p * (b - c)], k), dentro = [P.curva(Q.f, 'curva'), Number.isFinite(m) && r(m, 'secante'), retta && Number.isFinite(d) && r(d, 'migliore'), P.linea([c, y], [c + h, y], 'cateto'), P.linea([c + h, y], [c + h, z], 'cateto'), P.punto(c + h, z, 'punto'), P.punto(c, y, 'punto forte')];
                Q.voci([['pendenza della secante', n4(m)], ['derivata nel punto', Number.isFinite(d) ? n4(d) : 'assente'], ['differenza fra le due', Number.isFinite(d) ? n4(m - d) : 'assente']]);
                return { figura: [P.assi(), P.dentro(...dentro.filter(Boolean))], bene: Number.isFinite(d) && Math.abs(m - d) < .005 * Math.max(1, Math.abs(d)), frase: `Fra x = ${numero(c, 3)} e x = ${numero(c + h, 3)} la funzione cambia di ${n4(z - y)}: la secante ha pendenza ${n4(m)}.` + (Number.isFinite(d) ? ` La derivata vale ${n4(d)}.` : ' In questo punto la derivata manca.') };
            }
        };
    },
    studio(Q) {
        const { C } = Q; let c = C.c; const corsaC = Q.corsa('punto x', c, { min: C.x[0], max: C.x[1], step: (C.x[1] - C.x[0]) / 200 }, v => { c = v; });
        return {
            nuova() { c = C.c; corsaC.scrivi(c); }, stato: () => ({ c, derivata: derivata(Q.albero, c), seconda: derivata(Q.albero, c, 2) }), scritta: () => `f(x)=${inTeX(Q.albero)}`,
            disegna() {
                const D = x => derivata(Q.albero, x), P = piano(C.x, C.y || altezza(Q.f, ...C.x), { alto: 12, basso: 228, chiave: 'a' }), R = piano(C.x, C.dy || altezza(D, ...C.x), { alto: 262, basso: 396, chiave: 'b' }), y = Q.f(c), d = D(c), s = derivata(Q.albero, c, 2), l = (C.x[1] - C.x[0]) * .13, su = x => D(x) >= 0 ? Q.f(x) : NaN, giu = x => D(x) < 0 ? Q.f(x) : NaN;
                const fermo = Math.abs(d) < .02 * Math.max(1, Math.abs(R.y1 - R.y0) / 4); Q.voci([['valore f(x)', n4(y)], ['derivata prima', n4(d)], ['derivata seconda', n4(s)]]);
                const quadro = [P.assi({ ny: 5 }), P.dentro(P.curva(su, 'curva sale', C.x[0], C.x[1], 700), P.curva(giu, 'curva scende', C.x[0], C.x[1], 700), P.linea([c - l, y - d * l], [c + l, y + d * l], 'migliore'), P.linea([c, P.y0], [c, P.y1], 'guida'), P.punto(c, y, 'punto forte')), R.assi({ ny: 3 }), R.dentro(R.curva(D, 'curva seconda', C.x[0], C.x[1], 700), R.linea([c, R.y0], [c, R.y1], 'guida'), R.punto(c, d, 'punto')), sv('text', { x: 48, y: 26, class: 'tacca sinistra' }, 'f'), sv('text', { x: 48, y: 276, class: 'tacca sinistra' }, 'f′')];
                const moto = !Number.isFinite(d) ? 'la derivata manca' : fermo ? 'la tangente è quasi orizzontale' : d > 0 ? 'la funzione cresce' : 'la funzione decresce', piega = !Number.isFinite(s) ? '' : Math.abs(s) < 1e-6 ? ' e la curvatura è zero' : s > 0 ? ' e la curva piega verso l’alto' : ' e la curva piega verso il basso';
                return { figura: quadro, bene: fermo, frase: `In x = ${numero(c, 3)} ${moto}${piega}.` };
            }
        };
    },
    taylor(Q) {
        const { C } = Q; let k = C.grado, x = C.punto; const corsaK = Q.corsa('grado del polinomio', k, { min: 0, max: C.massimo || 12, step: 1, scrivi: v => String(v) }, v => { k = v; }), corsaX = Q.corsa('punto x', x, { min: C.x[0], max: C.x[1], step: (C.x[1] - C.x[0]) / 200 }, v => { x = v; }), serie = () => taylor(Q.albero, C.c, k);
        return {
            nuova() { x = C.punto; k = C.grado; corsaX.scrivi(x); corsaK.scrivi(k); }, stato: () => ({ grado: k, x, scarto: Q.f(x) - polinomio(serie(), C.c)(x) }),
            scritta() { const T = serie(), u = C.c === 0 ? 'x' : `(x${segnato(-C.c)})`, t = T.map((a, j) => Math.abs(a) < 1e-12 ? '' : `${j && Math.abs(Math.abs(a) - 1) < 1e-12 ? (a < 0 ? '-' : '+') : segnato(a) + (j ? '\\,' : '')}${j ? u + (j > 1 ? `^{${j}}` : '') : ''}`).filter(Boolean), corto = t.length > 5 ? [...t.slice(0, 4), '+\\dots', t.at(-1)] : t; return `f(x)=${inTeX(Q.albero)},\\quad P_{${k}}(x)=${corto.join('').replace(/^\+/, '') || '0'}`; },
            disegna() {
                const P = piano(C.x, C.y || altezza(Q.f, ...C.x)), p = polinomio(serie(), C.c), y = Q.f(x), z = p(x), e = y - z, vicini = [.05, .05]; for (const s of [-1, 1]) { let d = 0; const m = s < 0 ? C.c - C.x[0] : C.x[1] - C.c; while (d < m && Math.abs(Q.f(C.c + s * d) - p(C.c + s * d)) < .05) d += m / 400; vicini[s < 0 ? 0 : 1] = Math.min(d, m); }
                Q.voci([['valore della funzione', n4(y)], ['valore del polinomio', n4(z)], ['scarto in x', Math.abs(e) < 5e-5 && e !== 0 ? (Math.abs(e) < 1e-15 ? '0' : e.toExponential(1).replace('.', numero(.5, 1)[1]).replace('e', ' · 10^').replace('-', '−')) : n4(e)], ['zona con scarto sotto 0,05', `${numero(C.c - vicini[0])} … ${numero(C.c + vicini[1])}`]]);
                return { figura: [P.assi(), P.dentro(sv('rect', { x: P.X(C.c - vicini[0]), y: P.alto, width: Math.max(0, P.X(C.c + vicini[1]) - P.X(C.c - vicini[0])), height: P.basso - P.alto, class: 'fascia-x' }), P.curva(Q.f, 'curva', ...C.x, 700), P.curva(p, 'secante spessa', ...C.x, 700), P.linea([x, y], [x, z], 'scarto'), P.punto(x, z, 'punto'), P.punto(x, y, 'punto forte'), P.punto(C.c, Q.f(C.c), 'buco'))], bene: Math.abs(e) < .001, frase: `In x = ${numero(x, 3)} il polinomio di grado ${k} dà ${n4(z)}, la funzione ${n4(y)}: lo scarto è ${Math.abs(e) < 5e-5 ? 'minore di un decimillesimo' : n4(Math.abs(e))}.` };
            }
        };
    },
    area(Q) {
        const { C } = Q; let quante = C.n, regola = C.regola; const corsaN = Q.corsa('numero di strisce', quante, { min: 0, max: 9, step: 1, da: x => [1, 2, 4, 6, 8, 12, 16, 32, 64, 128][x], a: v => Math.max(0, [1, 2, 4, 6, 8, 12, 16, 32, 64, 128].indexOf(v)), scrivi: v => String(v) }, v => { quante = v; }); Q.comandi.append(scelta('Regola', REGOLE, regola, v => { regola = v; Q.mostra(); }));
        const esatta = () => C.esatta ?? integrale(Q.f, ...C.x), stima = n => somma(strisce(Q.f, ...C.x, n, regola));
        return {
            nuova() { quante = C.n; corsaN.scrivi(quante); }, stato: () => ({ n: quante, regola, stima: stima(quante), esatta: esatta() }),
            disegna() {
                const m = (C.x[1] - C.x[0]) * .06, x = [C.x[0] - m, C.x[1] + m], y = C.y || (([a, b]) => [Math.min(0, a), Math.max(0, b)])(altezza(Q.f, ...C.x)), P = piano(x, y), S = strisce(Q.f, ...C.x, quante, regola), A = somma(S), E = esatta(), e = A - E, doppia = stima(quante * 2) - E;
                Q.voci([['somma delle strisce', numero(A, 5)], ['area esatta', numero(E, 5)], ['errore della somma', numero(e, 5)], ['errore con il doppio delle strisce', numero(doppia, 5)]]); const zero = P.Y(0);
                return { figura: [P.assi(), P.dentro(...S.map(r => sv('path', { d: `M${P.X(r.x).toFixed(1)} ${zero.toFixed(1)}L${P.X(r.x).toFixed(1)} ${P.Y(r.y[0]).toFixed(1)}L${P.X(r.x + r.h).toFixed(1)} ${P.Y(r.y[1]).toFixed(1)}L${P.X(r.x + r.h).toFixed(1)} ${zero.toFixed(1)}Z`, class: 'striscia' + (r.area < 0 ? ' sotto-zero' : '') })), P.curva(Q.f, 'curva', C.x[0], C.x[1], 600))], bene: Math.abs(e) < 1e-3 * Math.max(1, Math.abs(E)), frase: `Con ${quante === 1 ? 'una striscia' : `${quante} strisce`} la somma è ${numero(A, 4)} e l’area ${numero(E, 4)}. ` + (Math.abs(doppia) < 1e-9 ? 'Raddoppiando le strisce l’errore sparisce.' : Math.abs(e) < 1e-9 ? 'L’errore è zero.' : `Raddoppiando le strisce l’errore si divide per ${numero(e / doppia, 1)}.`) };
            }
        };
    },
    improprio(Q) {
        const { C } = Q; let b = C.b; const corsaB = Q.corsa('fine b', b, { min: Math.log10(C.a + .1), max: Math.log10(C.fino), step: .01, ...potenze, scrivi: x => numero(x, 1) }, v => { b = v; }), area = () => { let s = 0, u = C.a; while (u < b - 1e-12) { const w = Math.min(b, u * 1.5 + .5); s += integrale(Q.f, u, w, 24); u = w; } return s; };
        return {
            nuova() { b = C.b; corsaB.scrivi(b); }, stato: () => ({ b, area: area() }), scritta: () => `\\int_{${numeroTeX(C.a, 3)}}^{${numeroTeX(b, 1)}}${inTeX(Q.albero)}\\,dx=${numeroTeX(area(), 4)}`,
            disegna() {
                const x = [0, Math.max(6, b * 1.08)], P = piano(x, C.y || [0, Q.f(C.a) * 1.1]), A = area(), f = Q.f; Q.voci([['area fra a e b', n4(A)], ['altezza in b', numero(f(b), 6)], ...(C.limite === null ? [] : [['valore limite', n4(C.limite)], ['quanto manca', numero(C.limite - A, 5)]])]);
                return { figura: [P.assi(), P.dentro(sv('path', { d: P.via(f, C.a, b).replace(/^M/, `M${P.X(C.a).toFixed(1)} ${P.Y(0).toFixed(1)}L`) + `L${P.X(b).toFixed(1)} ${P.Y(0).toFixed(1)}Z`, class: 'sotto' }), P.curva(f, 'curva', C.a * .5, x[1], 900), P.linea([b, 0], [b, P.y1], 'guida'))], bene: C.limite !== null && Math.abs(C.limite - A) < .01, frase: C.limite === null ? `Fino a b = ${numero(b, 1)} l’area vale ${n4(A)}, e continua a crescere: spostando b cresce oltre ogni valore.` : `Fino a b = ${numero(b, 1)} l’area vale ${n4(A)}: mancano ${numero(C.limite - A, 4)} al valore ${n4(C.limite)}.` };
            }
        };
    }
};
