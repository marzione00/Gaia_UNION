/** Gli attrezzi comuni dei laboratori (3.2.0): elementi della pagina e del disegno, formule composte, comandi per
 * andare avanti e indietro. Ogni laboratorio riceve un contenitore e una configurazione, e restituisce `{ chiudi }`. */
import { loadMathJax } from '../../book/reader.js';

const NS = 'http://www.w3.org/2000/svg';
function riempi(e, attributi, figli) {
    for (const [k, v] of Object.entries(attributi || {})) {
        if (v === null || v === undefined || (v === false && !k.startsWith('aria-'))) continue;
        if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else if (k === 'testo') e.textContent = v;
        else if (k in e && ['value', 'checked', 'disabled', 'hidden'].includes(k)) e[k] = v;
        else e.setAttribute(k, v === true && !k.startsWith('aria-') ? '' : v);
    }
    e.append(...figli.flat().filter(x => x !== null && x !== undefined && x !== false));
    return e;
}
export const el = (nome, attributi, ...figli) => riempi(document.createElement(nome), attributi, figli);
export const sv = (nome, attributi, ...figli) => riempi(document.createElementNS(NS, nome), attributi, figli);
export const movimentoRidotto = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

let coda = Promise.resolve();
const ultime = new WeakMap();
/** Scrive una formula in un elemento. Le richieste si accodano, e di quelle superate sullo stesso elemento vale l'ultima. */
export function formula(e, tex) {
    if (ultime.get(e) === tex) return;
    ultime.set(e, tex);
    coda = coda
        .then(async () => {
            if (ultime.get(e) !== tex || !e.isConnected) return;
            const MJ = await loadMathJax(),
                prova = el('span', { class: 'lab-prova' }, '$' + tex + '$');
            e.closest('.lab')?.append(prova);
            try {
                await MJ.typesetPromise([prova]);
                if (ultime.get(e) === tex) {
                    MJ.typesetClear([e]);
                    e.replaceChildren(...prova.childNodes);
                }
            } finally {
                prova.remove();
            }
        })
        .catch(err => {
            if (ultime.get(e) === tex) e.textContent = tex;
            console.warn('GAIA laboratorio:', err?.message || err);
        });
}
export const pulsante = (testo, al, attributi = {}) =>
    el('button', { type: 'button', onclick: al, ...attributi }, testo);
export function scelta(nome, voci, valore, al) {
    const s = el(
        'select',
        { onchange: () => al(s.value) },
        voci.map(([v, t]) => el('option', { value: v, selected: v === valore }, t))
    );
    return el('label', { class: 'lab-campo' }, el('span', {}, nome), s);
}
export function casella(nome, valore, al) {
    const i = el('input', { type: 'checkbox', checked: valore, onchange: () => al(i.checked) });
    return el('label', { class: 'lab-spunta' }, i, ' ', nome);
}
/** Un campo numerico con i suoi due pulsanti, comodo anche con il dito. */
export function numerico(nome, valore, { min = -9, max = 9, passo = 1, al }) {
    const i = el('input', {
        type: 'number',
        min,
        max,
        step: passo,
        value: valore,
        'aria-label': nome,
        inputmode: 'decimal',
        onchange: () => metti(Number(i.value))
    });
    const metti = v => {
        v = Math.min(max, Math.max(min, Number.isFinite(v) ? v : 0));
        i.value = v;
        al(v);
    };
    return {
        nodo: el(
            'span',
            { class: 'lab-numero' },
            pulsante('−', () => metti(+(Number(i.value) - passo).toFixed(6)), { 'aria-label': `Diminuisci ${nome}` }),
            i,
            pulsante('+', () => metti(+(Number(i.value) + passo).toFixed(6)), { 'aria-label': `Aumenta ${nome}` })
        ),
        scrivi: v => {
            i.value = v;
        }
    };
}
/** Un cursore con il suo nome e il valore scritto accanto. `da` e `a` traducono fra la posizione e la grandezza, per le scale
 * a potenze; `al(valore)` risponde al movimento. */
export function corsa(nome, valore, { min, max, passo = 1, da = x => x, a = x => x, scritto = String, al }) {
    const conto = el('output', { class: 'lab-conto' }, scritto(valore)),
        cursore = el('input', {
            type: 'range',
            min,
            max,
            step: passo,
            value: a(valore),
            'aria-label': nome,
            oninput: () => {
                const v = da(Number(cursore.value));
                conto.textContent = scritto(v);
                al(v);
            }
        });
    return {
        nodo: el('label', { class: 'lab-dose' }, el('span', {}, nome), cursore, conto),
        scrivi: v => {
            cursore.value = a(v);
            conto.textContent = scritto(v);
        }
    };
}
/** La scala di un cursore che si muove per potenze di dieci. */
export const PER_POTENZE = { da: x => 10 ** x, a: x => Math.log10(x) };
/** La scala di un cursore che va da un estremo all'altro di un intervallo che può cambiare: `estremi()` lo dice ogni volta. */
export const fraEstremi = (estremi, passo = 0.01) => ({
    min: 0,
    max: 1,
    passo,
    da: k => estremi()[0] + k * (estremi()[1] - estremi()[0]),
    a: v => (v - estremi()[0]) / (estremi()[1] - estremi()[0])
});
/** Un elenco di grandezze con il loro valore: si riscrive con coppie [nome, valore]. */
export function elenco() {
    const nodo = el('dl', { class: 'lab-somme' });
    return {
        nodo,
        scrivi: voci => nodo.replaceChildren(...voci.flatMap(([nome, v]) => [el('dt', {}, nome), el('dd', {}, v)]))
    };
}
/**
 * I comandi di un'esecuzione a passi: inizio, indietro, avvio, avanti, fine e il cursore. `mostra(i)` disegna il passo i.
 * Le frecce della tastiera valgono quando il fuoco è sui comandi.
 */
export function passi(mostra, { ritmo = 900, nome = 'Passi' } = {}) {
    let n = 1,
        i = 0,
        orologio = null;
    const conto = el('output', { class: 'lab-conto' }),
        cursore = el('input', {
            type: 'range',
            min: 0,
            max: 0,
            value: 0,
            'aria-label': 'Passo',
            oninput: () => {
                ferma();
                vai(Number(cursore.value));
            }
        });
    const ferma = () => {
        if (orologio) {
            clearInterval(orologio);
            orologio = null;
        }
        avvio.textContent = '▶';
        avvio.setAttribute('aria-label', 'Avvia');
    };
    const vai = k => {
        i = Math.min(n - 1, Math.max(0, k));
        cursore.value = i;
        conto.textContent = `${i} di ${n - 1}`;
        primo.disabled = prima.disabled = i === 0;
        dopo.disabled = ultimo.disabled = i === n - 1;
        mostra(i);
    };
    const parti = () => {
        if (orologio) {
            ferma();
            return;
        }
        if (i === n - 1) vai(0);
        avvio.textContent = '❚❚';
        avvio.setAttribute('aria-label', 'Ferma');
        orologio = setInterval(() => {
            if (i >= n - 1) ferma();
            else vai(i + 1);
        }, ritmo);
    };
    const b = (t, a, f) => pulsante(t, f, { 'aria-label': a, class: 'lab-freccia' });
    const primo = b('⏮', 'Primo passo', () => {
            ferma();
            vai(0);
        }),
        prima = b('◂', 'Passo precedente', () => {
            ferma();
            vai(i - 1);
        }),
        avvio = b('▶', 'Avvia', parti),
        dopo = b('▸', 'Passo successivo', () => {
            ferma();
            vai(i + 1);
        }),
        ultimo = b('⏭', 'Ultimo passo', () => {
            ferma();
            vai(n - 1);
        });
    const nodo = el(
        'div',
        {
            class: 'lab-passi',
            role: 'group',
            'aria-label': nome,
            onkeydown: e => {
                if (e.target === cursore) return;
                const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
                if (k !== undefined) {
                    e.preventDefault();
                    ferma();
                    vai(k);
                }
            }
        },
        primo,
        prima,
        avvio,
        dopo,
        ultimo,
        cursore,
        conto
    );
    return {
        nodo,
        nuovi(quanti, da = 0) {
            ferma();
            n = Math.max(1, quanti);
            cursore.max = n - 1;
            vai(da);
        },
        vai,
        ferma,
        get i() {
            return i;
        }
    };
}
/** La cornice comune: titolo, comandi in alto, corpo, guida in fondo con la frase del passo e i suoi comandi, che resta
 * in vista mentre si scorre il laboratorio; una riga nascosta la legge a chi usa un lettore di schermo. */
export function cornice(radice, titolo, classe) {
    const comandi = el('div', { class: 'lab-comandi' }),
        corpo = el('div', { class: 'lab-corpo' }),
        guida = el('div', { class: 'lab-guida' }),
        detto = el('p', { class: 'lab-detto', role: 'status', 'aria-live': 'polite' });
    const nodo = el(
        'section',
        { class: 'lab ' + classe, 'aria-label': titolo },
        el(
            'div',
            { class: 'lab-testa' },
            el('span', { class: 'lab-marchio' }, 'Laboratorio'),
            el('strong', {}, titolo)
        ),
        comandi,
        corpo,
        guida,
        detto
    );
    radice.replaceChildren(nodo);
    let attesa = null;
    return {
        nodo,
        comandi,
        corpo,
        guida,
        di(t) {
            clearTimeout(attesa);
            attesa = setTimeout(() => {
                if (detto.textContent !== t) detto.textContent = t;
            }, 40);
        },
        chiudi() {
            clearTimeout(attesa);
            nodo.remove();
        }
    };
}
/** Un elenco detto a parole: «a», «a e b», «a, b e c». */
export const aParole = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : l.join(''));
/** Una freccia nel disegno, dalla coda alla punta, con la testa proporzionata. */
export function freccia(x1, y1, x2, y2, { classe = '', testa = 9 } = {}) {
    const d = Math.hypot(x2 - x1, y2 - y1);
    if (d < 1e-6) return sv('g', { class: classe });
    const ux = (x2 - x1) / d,
        uy = (y2 - y1) / d,
        t = Math.min(testa, d * 0.6),
        bx = x2 - ux * t,
        by = y2 - uy * t;
    return sv(
        'g',
        { class: classe },
        sv('line', { x1, y1, x2: bx, y2: by }),
        sv('path', {
            d: `M${x2} ${y2}L${bx - uy * t * 0.45} ${by + ux * t * 0.45}L${bx + uy * t * 0.45} ${by - ux * t * 0.45}Z`
        })
    );
}
