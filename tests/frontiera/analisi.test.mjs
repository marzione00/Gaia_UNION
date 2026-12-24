// Il motore dell'analisi (3.7.0) contro valori calcolati per altra via: serie note, differenze finite, aree conosciute,
// coefficienti di Fourier integrati direttamente.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    aRegime,
    area,
    armoniche,
    campo,
    colonne,
    contorno,
    delta,
    derivata,
    discesa,
    doppio,
    estensione,
    eulero,
    funzione,
    giro,
    gradiente,
    hessiana,
    integrale,
    inTeX,
    isolinea,
    jacobiano,
    lavoro,
    leggi,
    lunghezza,
    moto,
    natura,
    ONDE,
    oscillatore,
    pezzo,
    polinomio,
    quota,
    soglia,
    somma,
    strisce,
    taylor,
    termini,
    traiettoria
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

test('equazioni differenziali: soluzioni note, passi di Eulero, ampiezza a regime', () => {
    const [, y] = traiettoria((x, [v]) => [x - v], 0, [1], 3).at(-1);
    vicino(y, 2 + 2 * Math.exp(-3), 'y′ = x − y', 1e-9);
    const indietro = traiettoria((t, [v]) => [v], 1, [Math.E], 0).at(-1);
    vicino(indietro[1], 1, 'all’indietro', 1e-9);
    assert.ok(traiettoria((t, [v]) => [v * v], 0, [1], 2, { tetto: 1e3 }).at(-1)[0] < 1.01, 'esplode vicino a 1');
    const passi = eulero((x, v) => v, 0, 1, 0.3, 1);
    vicino(passi.at(-1)[0], 1, 'l’ultimo passo si accorcia');
    vicino(passi.at(-1)[1], 1.3 ** 3 * 1.1, 'Eulero su y′ = y', 1e-12);
    const dati = { omega: 2, gamma: 0.3, forza: 1.5, frequenza: 1.7 },
        coda = traiettoria(oscillatore(dati), 0, [0, 0], 80, { passi: 16000 }).slice(-4000);
    vicino(Math.max(...coda.map(p => Math.abs(p[1]))), aRegime(dati), 'ampiezza a regime', 1e-4);
});

test('curve di livello: un cerchio ha la lunghezza e il raggio giusti; discesa e natura dei punti', () => {
    const tratti = isolinea((x, y) => x * x + y * y, { x: [-1.5, 1.5], y: [-1.5, 1.5] }, 1),
        lungo = tratti.reduce((s, [p, q]) => s + Math.hypot(p[0] - q[0], p[1] - q[1]), 0);
    vicino(lungo, 2 * Math.PI, 'contorno del cerchio', 0.01);
    for (const [p] of tratti) vicino(Math.hypot(...p), 1, 'raggio', 1e-3);
    const pendenza = ({ x, y }) => ({ x: 2 * x, y: 8 * y }),
        arrivo = discesa(pendenza, [-2.5, 1.5], 0.1, 20).at(-1);
    vicino(arrivo[0], -2.5 * 0.8 ** 20, 'discesa in x');
    vicino(arrivo[1], 1.5 * 0.2 ** 20, 'discesa in y');
    assert.ok(discesa(pendenza, [-2.5, 1.5], 0.5, 200).length < 40, 'un passo troppo lungo scappa e si ferma');
    assert.equal(natura({ xx: 2, xy: 0, yy: 2 }), 'minimo');
    assert.equal(natura({ xx: -2, xy: 1, yy: -2 }), 'massimo');
    assert.equal(natura({ xx: 2, xy: 3, yy: 2 }), 'sella');
    assert.equal(natura({ xx: 2, xy: 0, yy: 0 }), null);
});

test('integrali doppi: colonne, sezioni, determinante e aree delle celle trasformate', () => {
    const f = funzione('4-x^2-y^2', 'x', 'y'),
        base = { x: [0, 1], y: [0, 1] },
        volume = n => colonne(f, base, n).reduce((s, c) => s + c.volume, 0);
    vicino(volume(1), 3.5);
    vicino(volume(2), 3.375);
    vicino((volume(8) - 10 / 3) / (volume(16) - 10 / 3), 4, 'l’errore si divide per quattro', 1e-6);
    assert.equal(colonne(f, base, 4, (x, y) => y <= x).length, 10, 'le celle fuori dalla regione restano vuote');
    vicino(
        doppio(
            funzione('x*y', 'x', 'y'),
            [0, 1],
            x => x * x,
            x => x
        ),
        1 / 24,
        'fra parabola e retta',
        1e-12
    );
    const polari = ['u*cos(v)', 'u*sin(v)'];
    vicino(jacobiano(polari, { u: 1.7, v: 0.6 }), 1.7, 'determinante delle polari', 1e-12);
    const mappa = ([u, v]) => polari.map(c => funzione(c, 'u', 'v')(u, v)),
        cella = contorno([1.2, 1.6], [0.5, 1], 200);
    vicino(area(cella), 0.2, 'la cella dei parametri', 1e-12);
    vicino(area(cella.map(mappa)), 1.4 * 0.2, 'la sua immagine', 1e-5);
});

test('curve, campi e superfici: moto, lavoro, circolazione, aree note', () => {
    const p = moto(['t', 't^2'], 0.5);
    vicino(p.rapidita, Math.SQRT2);
    vicino(p.curvatura, 2 / 2 ** 1.5, 'curvatura della parabola');
    vicino(moto(['2*cos(t)', 'sin(t)'], 0).curvatura, 2, 'ellisse, punta');
    vicino(moto(['2*cos(t)', 'sin(t)'], Math.PI / 2).curvatura, 0.25, 'ellisse, in alto');
    vicino(lunghezza(['t-sin(t)', '1-cos(t)'], 0, 2 * Math.PI), 8, 'arco di cicloide', 1e-9);
    const gorgo = campo(['-y', 'x']),
        collina = campo(['2*x*y', 'x^2']);
    vicino(lavoro(gorgo, ['t', 't^2'], 0, 1), 1 / 3, 'gorgo lungo la parabola');
    vicino(lavoro(gorgo, ['t', 't'], 0, 1), 0, 'gorgo lungo la retta');
    for (const strada of [
        ['t', 't'],
        ['t', 't^2'],
        ['sin(t*pi/2)', 't^3']
    ])
        vicino(lavoro(collina, strada, 0, 1), 1, 'collina', 1e-9);
    assert.deepEqual([gorgo.rotore(1, 2), gorgo.divergenza(1, 2)], [2, 0]);
    const misto = campo(['x^2*y', 'x*y^2']),
        stretto = giro(misto, [0.7, -0.4], 1e-3),
        cerchio = Math.PI * 1e-6;
    vicino(stretto.circolazione / cerchio, misto.rotore(0.7, -0.4), 'circolazione per unità di area', 1e-5);
    vicino(stretto.flusso / cerchio, misto.divergenza(0.7, -0.4), 'flusso per unità di area', 1e-5);
    const ideale = campo(['-y/(x^2+y^2)', 'x/(x^2+y^2)']);
    vicino(giro(ideale, [0.2, 0.1], 0.8).circolazione, 2 * Math.PI, 'il foro è dentro', 1e-9);
    vicino(giro(ideale, [1.6, 0], 0.8).circolazione, 0, 'il foro è fuori', 1e-9);
    const sfera = ['sin(u)*cos(v)', 'sin(u)*sin(v)', 'cos(u)'];
    vicino(estensione(sfera, [0, Math.PI], [0, 2 * Math.PI]), 4 * Math.PI, 'area della sfera', 1e-9);
    vicino(estensione(sfera, [0, Math.acos(0.8)], [0, 2 * Math.PI]), 0.4 * Math.PI, 'calotta alta 0,2', 1e-9);
    const { normale, fattore } = pezzo(sfera, 1.1, 0.4);
    vicino(fattore, Math.sin(1.1));
    vicino(normale[2] / fattore, Math.cos(1.1), 'la normale è il raggio');
});
