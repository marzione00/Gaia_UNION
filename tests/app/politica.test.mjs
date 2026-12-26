// La politica di sicurezza delle pagine (3.7.1): che cosa ammette e che cosa chiede alle pagine e ai sorgenti.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { politica, proteggi } from '../../scripts/pubblica/politica.mjs';

const PAGINE = ['index.html', 'leggera.html'],
    read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    regole = testo => Object.fromEntries(testo.split('; ').map(r => [r.split(' ')[0], r.split(' ').slice(1)]));

test('Politica: gli script della pagina entrano uno per uno, con la loro impronta', () => {
    const script = 'document.title="GAIA"',
        impronta = createHash('sha256').update(script).digest('base64'),
        r = regole(politica(`<script>${script}</script><script type="module" src="a.js"></script>`));
    assert.deepEqual(r['script-src'], ["'self'", `'sha256-${impronta}'`]);
    assert.deepEqual(regole(politica('<p>'))['script-src'], ["'self'"]);
});
test('Politica: nessuna regola apre a codice scritto nel testo o ad altri siti', () => {
    for (const pagina of PAGINE) {
        const r = regole(politica(read(pagina)));
        assert.deepEqual(r['default-src'], ["'none'"]);
        assert.deepEqual(r['script-src-attr'], ["'none'"]);
        assert.ok(!r['script-src'].some(v => /unsafe|data:|blob:|\*/.test(v)), pagina);
        for (const [nome, valori] of Object.entries(r))
            assert.ok(!valori.some(v => /https?:|\*/.test(v)), `${pagina}: ${nome} ${valori}`);
    }
});
test('Politica: precede tutto ciò che la pagina carica', () => {
    for (const pagina of PAGINE) {
        const testo = proteggi(read(pagina)),
            posto = testo.indexOf('Content-Security-Policy');
        assert.ok(posto > 0, pagina);
        for (const inizio of ['<script', '<link', '<style'])
            assert.ok(!testo.includes(inizio) || testo.indexOf(inizio) > posto, `${pagina}: ${inizio}`);
    }
    assert.throws(() => proteggi('<title>GAIA</title>'));
});
test('Politica: pagine e sorgenti non scrivono comandi negli attributi, che il browser rifiuterebbe', () => {
    const comando = /\son[a-z]+=["'\\]/i,
        moduli = fs
            .readdirSync(new URL('../../src/', import.meta.url), { recursive: true })
            .map(String)
            .filter(f => f.endsWith('.js'))
            .map(f => 'src/' + f);
    assert.match('<a class="x" onclick="f()">', comando);
    assert.ok(moduli.length > 400);
    for (const file of [...PAGINE, ...moduli]) {
        const testo = read(file);
        assert.ok(!comando.test(testo), file + ': un comando in un attributo');
        assert.ok(!/\beval\(|new Function\(/.test(testo), file + ': testo valutato come codice');
    }
});
