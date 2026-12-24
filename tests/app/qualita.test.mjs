/** Le regole che tengono il codice leggibile e unito: collegamenti fra i moduli, nomi citati nei documenti, versione, i
 * due piccoli strumenti su cui poggiano le classi divise in parti e la marcatura. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { compose } from '../../src/compose.js';
import { html } from '../../src/ui/html.js';
import { VERSION } from '../../src/app/core/state.js';
import { giro, leggiModuli, problemi, INGRESSI } from '../../scripts/controlli/moduli.mjs';
import { mancanti, problemi as riferimenti } from '../../scripts/controlli/riferimenti.mjs';
import { leggi, radice } from '../aiuti/sorgenti.mjs';

test('i moduli sono collegati bene: niente giri, niente dimenticati, confini rispettati', () => {
    assert.deepEqual(problemi(), []);
    // Il controllo trova davvero ciò che cerca.
    const modulo = (...statiche) => ({ statiche, tutte: statiche });
    assert.deepEqual(
        giro(
            new Map([
                ['a', modulo('b')],
                ['b', modulo('c')],
                ['c', modulo('b')]
            ])
        ),
        ['b', 'c', 'b']
    );
    const finti = new Map([
        ['src/app.js', modulo('src/models/a.js')],
        ['src/models/a.js', modulo('src/ui/b.js')],
        ['src/ui/b.js', modulo()],
        ['src/ui/sola.js', modulo('src/manca.js')]
    ]);
    assert.deepEqual(problemi(finti, ['src/app.js']), [
        'src/ui/sola.js importa src/manca.js, che non esiste',
        'src/models/a.js importa src/ui/b.js: fuori dai confini di src/models/',
        'src/ui/sola.js non è usato da nessuna pagina'
    ]);
});

test('ogni modulo si apre in Node: chi lo legge può provarlo da solo', () => {
    const moduli = [...leggiModuli().keys()].filter(f => !INGRESSI.includes(f)),
        // La versione leggera scrive in una pagina: i suoi moduli arrivano per ultimi, con una pagina vuota.
        [leggera, altri] = [true, false].map(si => moduli.filter(f => f.startsWith('src/leggera/') === si)),
        programma = `
            const guasti = [],
                apri = async f =>
                    import(${JSON.stringify(radice)} + '/' + f).catch(e => guasti.push(f + ': ' + e.message));
            for (const f of ${JSON.stringify(altri)}) await apri(f);
            globalThis.document = { querySelector: () => null };
            globalThis.location = { href: 'http://localhost/leggera.html' };
            for (const f of ${JSON.stringify(leggera)}) await apri(f);
            process.stdout.write(JSON.stringify(guasti));`;
    assert.deepEqual(JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', programma])), []);
});

test('i documenti e i commenti nominano soltanto file che esistono', () => {
    assert.deepEqual(riferimenti(), []);
    const esiste = p => p === 'src/app.js';
    assert.deepEqual(mancanti('docs/a.md', 'Vedi `src/app.js` e `src/altro.js`, [qui](b.md).', esiste), [
        'src/altro.js',
        'docs/b.md'
    ]);
    // Nel codice contano i commenti; una stringa può essere il nome di un file da scrivere.
    const commento = '// come ' + 'src/altro.js';
    assert.deepEqual(mancanti('src/x.js', `const f = 'src/nuovo.js'; ${commento}`, esiste), ['src/altro.js']);
});

test('la versione è la stessa in package.json, nel sito e in cima alle novità', () => {
    const { version } = JSON.parse(leggi('package.json'));
    assert.equal(VERSION.split('-')[0], version);
    assert.equal(JSON.parse(leggi('package-lock.json')).version, version);
    assert.ok(leggi('CHANGELOG.md').startsWith(`# ${version}: `));
});

test('compose() riunisce le parti di una classe e rifiuta due metodi con lo stesso nome', () => {
    class Barca {
        constructor() {
            this.vele = 2;
        }
        ferma() {
            return 'ferma';
        }
    }
    const parte = {
        naviga() {
            return `${this.vele} vele`;
        },
        get grande() {
            return this.vele > 1;
        }
    };
    const b = new (compose(Barca, parte))();
    assert.equal(b.naviga(), '2 vele');
    assert.equal(b.grande, true);
    b.vele = 1;
    assert.equal(b.grande, false);
    assert.deepEqual(Object.keys(b), ['vele']);
    assert.throws(() => compose(Barca, { ferma() {} }), /Barca: «ferma» è definito due volte/);
});

test('la marcatura scritta su più righe vale come se fosse su una sola', () => {
    const nome = 'Bayes';
    assert.equal(
        html`
            <p class="a" id="b">
                Il teorema di
                <b>${nome}</b>
                e il suo uso
            </p>
        `,
        '<p class="a" id="b">Il teorema di <b>Bayes</b>e il suo uso</p>'
    );
    assert.equal(
        html`
            <i>${'due parole'}</i>
        `,
        '<i>due parole</i>'
    );
    // Il valore inserito resta com'è, anche con i suoi a capo.
    assert.equal(
        html`
            <pre>${'a\n  b'}</pre>
        `,
        '<pre>a\n  b</pre>'
    );
});

test('le lezioni pubblicate sono quelle scritte dai loro sorgenti bilingui', t => {
    const { status, stdout, error } = spawnSync(
        'python3',
        [path.join(radice, 'tools/lezioni/scrivi.py'), '--controlla'],
        { encoding: 'utf8' }
    );
    if (error) return t.skip('serve Python 3');
    assert.equal(status, 0, stdout);
});
