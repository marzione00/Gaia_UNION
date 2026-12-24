// Le lezioni di analisi (3.7.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano con il motore.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    delta,
    derivata,
    funzione,
    leggi,
    ONDE,
    polinomio,
    soglia,
    taylor,
    termini
} from '../../src/frontiera/analisi.js';
import { DI_ANALISI } from './aiuti-analisi.mjs';

const cartella = new URL('../../content/frontiera/lezioni/', import.meta.url),
    lezioni = fs.readdirSync(cartella).filter(f => f.endsWith('.md')),
    testo = f => fs.readFileSync(new URL(f, cartella), 'utf8'),
    vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`);

/** La configurazione di partenza e quella di ogni scelta, senza ciò che cambia da una scelta all'altra. */
function varianti(c) {
    const scelte = (c.scelte || []).filter(s => typeof s === 'object'),
        proprie = new Set(scelte.flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(c).filter(([voce]) => !proprie.has(voce)));
    return [c, ...scelte.map(s => ({ ...comune, ...s }))];
}

/** Che cosa serve a ogni laboratorio perché il disegno abbia senso. */
const REGOLE = {
    successioni(c) {
        leggi(c.termine);
        const valori = termini(c.termine, 20000, { da: c.da ?? 1, somme: c.vista === 'somme' });
        assert.ok(valori.every(Number.isFinite), 'un termine manca');
    },
    funzioni(c) {
        const f = funzione(c.f),
            [a, b] = c.x || [0, 1];
        assert.ok(a < b);
        const visti = Array.from({ length: 101 }, (_, k) => f(a + ((b - a) * k) / 100)).filter(Number.isFinite);
        assert.ok(visti.length > 40, 'la curva manca quasi ovunque');
        if (c.y)
            assert.ok(
                visti.some(v => v >= c.y[0] && v <= c.y[1]),
                'la curva sta fuori dalla finestra'
            );
        if (c.vista === 'taylor') assert.ok(taylor(c.f, c.c, 8).every(Number.isFinite), 'manca un coefficiente');
        if (c.vista === 'studio') assert.ok(c.c >= a && c.c <= b);
        if (c.vista === 'improprio') assert.ok(Number.isFinite(f(c.b)));
    },
    fourier(c) {
        assert.ok(ONDE[c.onda || 'quadra']);
    }
};

test('i laboratori di analisi si aprono con ogni loro configurazione', () => {
    let quanti = 0;
    for (const f of lezioni)
        for (const [, id, riga] of testo(f).matchAll(/^::: laboratorio (\w+)\n(\{.*\})$/gm)) {
            if (!DI_ANALISI.includes(id)) continue;
            for (const c of varianti(JSON.parse(riga)))
                try {
                    REGOLE[id](c);
                    quanti++;
                } catch (errore) {
                    assert.fail(`${f}, ${id} ${JSON.stringify(c).slice(0, 160)}: ${errore.message}`);
                }
        }
    assert.ok(quanti >= 40, `${quanti} configurazioni`);
});

test('successioni e serie: i numeri delle quattro lezioni', () => {
    vicino(termini('1/n^2', 40, { somme: true }).at(-1), 1.6202, 'quaranta termini di 1/n²', 5e-5);
    vicino(termini('(-1)^(n+1)/n', 20000, { somme: true }).at(-1), Math.LN2, 'serie armonica alternata', 3e-5);
    vicino(termini('0.9^n', 200, { da: 0, somme: true }).at(-1), 10, 'serie geometrica', 1e-7);
    assert.equal(soglia(termini('n/(n+1)', 2000), 1, 0.1), 10);
    assert.equal(soglia(termini('(-1)^n', 2000), 1, 0.2), null);
});

test('limiti: le distanze δ dette nella lezione sulla definizione', () => {
    vicino(delta(funzione('x^2'), 2, 4, 1, 2), Math.sqrt(5) - 2, 'x² in 2', 1e-8);
    vicino(delta(funzione('1/x'), 0.5, 2, 1, 0.4), 0.5 - 1 / 3, '1/x in 0,5', 1e-8);
    vicino(funzione('(1-cos(x))/x^2')(0.01), 0.5, '(1 − cos x)/x²', 1e-5);
});

test('derivate: estremi, flessi e valori detti nelle quattro lezioni', () => {
    for (const [f, c, ordine] of [
        ['x/(x^2+1)', 1, 1],
        ['x/(x^2+1)', Math.sqrt(3), 2],
        ['x*exp(-x)', 1, 1],
        ['exp(-x^2)', Math.SQRT1_2, 2],
        ['x^4-2*x^2', -1, 1],
        ['2*pi*x^2+660/x', (660 / (4 * Math.PI)) ** (1 / 3), 1]
    ])
        vicino(derivata(f, c, ordine), 0, `${f} in ${c}`, 1e-9);
    vicino(funzione('x/(x^2+1)')(Math.sqrt(3)), Math.sqrt(3) / 4);
    vicino(derivata('x^4-2*x^2', 2), 24);
});

test('Taylor: le stime delle lezioni', () => {
    const stima = (f, c, grado, x) => polinomio(taylor(f, c, grado), c)(x);
    vicino(stima('sin(x)', 0, 5, 1.5), 1.0008, 'seno', 5e-5);
    vicino(5 * stima('sqrt(1+x)', 0, 2, 0.04), 5.099, 'radice di 26');
    vicino(stima('sqrt(x)', 4, 2, 4.2), 2.049375, 'radice di 4,2');
});
