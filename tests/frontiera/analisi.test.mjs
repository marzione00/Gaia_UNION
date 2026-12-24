// Il motore dell'analisi (3.7.0) contro valori calcolati per altra via: serie note, differenze finite, aree conosciute,
// coefficienti di Fourier integrati direttamente.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    armoniche,
    delta,
    derivata,
    funzione,
    gradiente,
    hessiana,
    integrale,
    inTeX,
    leggi,
    ONDE,
    polinomio,
    quota,
    soglia,
    somma,
    strisce,
    taylor,
    termini
} from '../../src/frontiera/analisi.js';

const vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`),
    fattoriale = n => (n < 2 ? 1 : n * fattoriale(n - 1));

test('espressioni: precedenze, potenze, radici di numeri negativi, errori di scrittura', () => {
    vicino(funzione('x^2*sin(1/x)')(0.3), 0.09 * Math.sin(1 / 0.3));
    vicino(funzione('-x^2')(3), -9);
    vicino(funzione('2^-x')(3), 0.125);
    vicino(funzione('2^3^2')(0), 512);
    vicino(funzione('x^(1/3)')(-8), -2);
    vicino(funzione('2-3-4')(0), -5);
    vicino(funzione('8/4/2')(0), 1);
    vicino(funzione('fact(n)', 'n')(5), 120);
    vicino(funzione('e^x')(1), Math.E);
    vicino(funzione('x^2*y-y', 'x', 'y')(3, 2), 16);
    for (const storto of ['x+', 'sin x', '(x', 'x)', '2x', 'x$2', ''])
        assert.throws(() => leggi(storto), undefined, `manca l’errore per «${storto}»`);
});

test('espressioni: la formula composta mette parentesi solo dove servono', () => {
    const attese = {
        '(x^2-1)/(x-1)': '\\frac{x^{2}-1}{x-1}',
        '2*x^3-3*x': '2\\,x^{3}-3\\,x',
        'sqrt(1-x^2)': '\\sqrt{1-x^{2}}',
        'a-(b-c)': 'a-\\left(b-c\\right)'
    };
    for (const [testo, tex] of Object.entries(attese)) assert.equal(inTeX(testo), tex);
});

test('Taylor: i coefficienti noti, e il polinomio che torna alla funzione', () => {
    const segno = j => (j % 4 === 1 ? 1 : -1),
        note = {
            'exp(x)': j => 1 / fattoriale(j),
            'sin(x)': j => (j % 2 ? segno(j) / fattoriale(j) : 0),
            'ln(1+x)': j => (j ? (j % 2 ? 1 : -1) / j : 0),
            'arctan(x)': j => (j % 2 ? segno(j) / j : 0),
            '1/(1-x)': () => 1,
            'tan(x)': j => [0, 1, 0, 1 / 3, 0, 2 / 15, 0][j],
            'sqrt(1+x)': j => [1, 1 / 2, -1 / 8, 1 / 16, -5 / 128, 7 / 256, -21 / 1024][j]
        };
    for (const [testo, atteso] of Object.entries(note))
        taylor(testo, 0, 6).forEach((c, j) => vicino(c, atteso(j), `${testo} grado ${j}`));
    vicino(polinomio(taylor('cos(x)', 1, 12), 1)(1.5), Math.cos(1.5), 'cos attorno a 1');
});

test('derivate: valori esatti e confronto con le differenze finite', () => {
    vicino(derivata('x^x', 2), 4 * (Math.log(2) + 1));
    vicino(derivata('x^3-3*x', 2), 9);
    vicino(derivata('x^3-3*x', 2, 2), 12);
    vicino(derivata('abs(x)', -2), -1);
    vicino(derivata('x^(1/3)', -1), 1 / 3);
    assert.ok(!Number.isFinite(derivata('abs(x)', 0)), 'la derivata di |x| in 0 manca');
    for (const [testo, x] of Object.entries({
        'exp(-x^2)*cos(3*x)': 0.7,
        'ln(x)/x': 2.2,
        'sqrt(1+x^2)': -1.3,
        'arctan(x^2)': 0.8,
        'x^2.5': 1.7
    })) {
        const f = funzione(testo),
            h = 1e-4;
        vicino(derivata(testo, x), (f(x + h) - f(x - h)) / (2 * h), testo, 1e-6);
        vicino(derivata(testo, x, 2), (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2, testo, 1e-5);
    }
});

test('più variabili: gradiente e derivate seconde contro le differenze finite', () => {
    for (const [testo, x, y] of [
        ['x^2*y-y^3', 1.2, -0.7],
        ['exp(-x^2-y^2)', 0.4, 0.9],
        ['sin(x*y)+x', 0.8, 1.1],
        ['ln(1+x^2+2*y^2)', -0.5, 0.3]
    ]) {
        const f = funzione(testo, 'x', 'y'),
            h = 1e-4,
            { x: fx, y: fy } = gradiente(testo, { x, y }),
            { xx, xy, yy } = hessiana(testo, { x, y });
        vicino(fx, (f(x + h, y) - f(x - h, y)) / (2 * h), `${testo} fx`, 1e-6);
        vicino(fy, (f(x, y + h) - f(x, y - h)) / (2 * h), `${testo} fy`, 1e-6);
        vicino(xx, (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / h ** 2, `${testo} fxx`, 1e-5);
        vicino(yy, (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / h ** 2, `${testo} fyy`, 1e-5);
        const mista = f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h);
        vicino(xy, mista / (4 * h ** 2), `${testo} fxy`, 1e-5);
    }
});

test('limiti: la distanza δ, l’indice N e i casi in cui mancano', () => {
    vicino(
        delta(x => 2 * x + 1, 1, 3, 0.1, 1),
        0.05
    );
    vicino(
        delta(x => x * x, 2, 4, 0.1, 1),
        Math.sqrt(4.1) - 2,
        'x²',
        1e-8
    );
    vicino(delta(Math.sign, 0, 0, 0.5, 1), 0, 'salto');
    vicino(delta(funzione('sin(1/x)'), 0, 0, 0.5, 1), 0, 'oscillazione', 1e-8);
    vicino(delta(funzione('sin(x)/x'), 0, 1, 0.01, 1), 0.2453, 'sin x / x', 5e-4);
    vicino(delta(funzione('x*sin(1/x)'), 0, 0, 0.1, 1), 0.1, 'x sin 1/x', 0.02);
    assert.equal(soglia(termini('1/n', 2000), 0, 0.01), 101);
    assert.equal(soglia(termini('(-1)^n', 100), 0, 0.5), null);
    vicino(termini('1/2^n', 20, { somme: true }).at(-1), 1 - 2 ** -20);
    vicino(termini('1/n^2', 10000, { somme: true }).at(-1), Math.PI ** 2 / 6, 'somma dei 1/n²', 2e-4);
});

test('integrali: aree note e le quattro regole delle strisce', () => {
    vicino(integrale(Math.sin, 0, Math.PI), 2);
    vicino(integrale(funzione('exp(-x^2)'), -8, 8), Math.sqrt(Math.PI));
    const quadrato = regola => somma(strisce(x => x * x, 0, 1, 10, regola));
    for (const [regola, atteso] of Object.entries({
        sinistra: 0.285,
        destra: 0.385,
        centro: 0.3325,
        trapezi: 0.335
    }))
        vicino(quadrato(regola), atteso, regola);
});

test('Fourier: i coefficienti scritti in formula coincidono con gli integrali', () => {
    // Gli impulsi saltano in ±π/6 e l'onda quadra in 0: l'integrale si divide in quei punti.
    const tratti = [-Math.PI, -Math.PI / 6, 0, Math.PI / 6, Math.PI],
        intero = g => tratti.slice(1).reduce((s, b, k) => s + integrale(g, tratti[k], b, 300), 0);
    for (const [nome, { f, a, b, media2 }] of Object.entries(ONDE)) {
        for (let n = 0; n < 6; n++) vicino(intero(x => f(x) * Math.cos(n * x)) / Math.PI, a(n), `${nome} a${n}`, 1e-7);
        for (let n = 1; n < 6; n++) vicino(intero(x => f(x) * Math.sin(n * x)) / Math.PI, b(n), `${nome} b${n}`, 1e-7);
        vicino(intero(x => f(x) ** 2) / (2 * Math.PI), media2, `${nome} media dei quadrati`, 1e-7);
        vicino(quota(nome, 4000), 1, `${nome} energia raccolta`, 1e-3);
        vicino(armoniche(nome, 4001)(1), f(1), `${nome} valore in 1`, 2e-3);
    }
});
