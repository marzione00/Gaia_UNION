// L'avvio (2.8.0): la galassia del caricamento, l'avanzamento vero e l'uscita di scena.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { polvere, luci, cielo, avanza, concludi, annulla } from '../../src/avvio.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    app = sorgente('src/app'),
    html = read('index.html');

test('Avvio: i bracci della galassia del caricamento seguono la stessa spirale della mappa', () => {
    const d = polvere(),
        n = d.length / 8;
    assert.equal(d.length % 8, 0);
    assert.ok(d.every(Number.isFinite));
    const scarti = [[], [], [], []];
    for (let i = 0; i < n; i++) {
        const [x, y] = [d[i * 8], d[i * 8 + 1]],
            k = d[i * 8 + 7];
        assert.ok(Math.hypot(x, y) <= 1.02);
        if (k < 0) continue;
        const r = Math.hypot(x, y) * 39,
            a = Math.atan2(y, x) - (k * Math.PI) / 2 - 1.85 * Math.log(r + 1);
        scarti[k].push(Math.atan2(Math.sin(a), Math.cos(a)));
    }
    for (const s of scarti) {
        assert.ok(s.length > 5000);
        assert.ok(Math.abs(s.reduce((a, b) => a + b, 0) / s.length) < 0.02);
    }
    assert.ok(sorgente('src/scene/data.js').includes('1.85'), 'la legge della mappa');
    assert.deepEqual([...polvere(200)], [...polvere(200)]);
});
test('Avvio: ogni quarto dell’avanzamento accende un braccio', () => {
    assert.deepEqual(luci(1), [1, 1, 1, 1]);
    assert.ok(luci(0).every(v => v > 0 && v < 0.2));
    for (let i = 0; i < 4; i++) {
        const l = luci((i + 1) / 4);
        assert.equal(l[i], 1);
        if (i < 3) assert.ok(l[i + 1] < 0.2);
    }
    assert.equal(cielo(40, 7).split(',').length, 40);
});
test('Avvio: senza pagina non fa nulla, e il sito lo chiama a ogni fase', () => {
    avanza(0.5, 'prova');
    concludi();
    annulla();
    const quote = [...app.funzione('open').testo.matchAll(/avanza\((0\.\d+)/g)].map(m => Number(m[1]));
    assert.ok(quote.length >= 4);
    assert.deepEqual(
        quote,
        [...quote].sort((a, b) => a - b)
    );
    assert.ok(app.includes('function failure(msg) { annulla();'));
    assert.ok(app.includes('concludi();'));
    assert.ok(!app.includes('PREPARAZIONE DELLA SPEDIZIONE'));
});
test('Avvio: la pagina ha la barra accessibile, la via per la versione leggera e rispetta il movimento ridotto', () => {
    assert.ok(html.indexOf('src/avvio.js') < html.indexOf('src/app.js') && html.indexOf('src/avvio.js') > 0);
    for (const s of [
        'role="progressbar"',
        'aria-label="Caricamento di GAIA"',
        'prefers-reduced-motion:reduce',
        'href="leggera.html"',
        '<noscript><style>#avvio{display:none}</style>'
    ])
        assert.ok(html.includes(s), s);
    for (const n of ['Matematica', 'Fisica', 'Chimica', 'Biologia']) assert.ok(html.includes(`>${n}</li>`), n);
    // L'avvio pesa poco: si aggiunge a circa 37 MB di dati.
    assert.ok(Buffer.byteLength(read('src/avvio.js')) + Buffer.byteLength(html) < 20000);
});
