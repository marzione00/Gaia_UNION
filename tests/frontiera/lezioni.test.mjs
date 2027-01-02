// La frontiera (3.2.0): il registro delle cinque galassie, gli indirizzi, il formato delle lezioni e i conti che le
// lezioni scrivono, rifatti con i motori.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { creaAmmasso, indirizzo, leggiIndirizzo, luogo, PRIMA } from '../../src/frontiera/ammasso.js';
import { leggiLezione, BLOCCHI } from '../../src/frontiera/lezione.js';
import { LABORATORI } from '../../src/frontiera/laboratori/indice.js';
import { parseChapter } from '../../src/book/markdown.js';
import { resolveRoute } from '../../src/routing.js';
import { cleanLast, cleanState, fresh } from '../../src/store.js';
import { setSolved, cleanSolved } from '../../src/navigation/expeditions.js';
import { mat, autovalori2 } from '../../src/frontiera/calcolo.js';
import { inItaliano } from './aiuti-artes.mjs';
const leggi = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    json = p => JSON.parse(leggi(p));
const registro = json('content/frontiera/index.json'),
    catalogo = json('content/catalogue.json'),
    A = creaAmmasso(registro, catalogo.modules),
    EN = json('lingue/en/contenuti/frontiera/frontiera.json');
const NULLA = { lab: null, lezione: null, sezione: null, vista: null, galassia: null, stazione: null };
const inglese = f => 'lingue/en/contenuti/' + f.slice('content/'.length);

test('l’ammasso tiene la prima galassia com’è e ne aggiunge cinque, con 128 stazioni', () => {
    assert.deepEqual(
        A.galassie.map(g => [g.id, g.forma, g.settori.reduce((n, s) => n + s.stazioni.length, 0)]),
        [
            ['matematica', 'anello', 40],
            ['informatica', 'spirale-barrata', 24],
            ['dati', 'ellittica', 20],
            ['quantum', 'anello-polare', 24],
            ['cybersecurity', 'nucleo-attivo', 20]
        ]
    );
    // I nomi latini, inventati, sono gli stessi nelle due lingue.
    assert.deepEqual(
        A.galassie.map(g => g.nome),
        ['Numerantia', 'Logimachina', 'Cogitastra', 'Quantumbra', 'Vallarcana']
    );
    for (const g of A.galassie) assert.equal(g.nome in EN, false);
    assert.equal(A.stazioni.length, 128);
    assert.equal(A.tutte.length, 6);
    assert.deepEqual(A.tutte[0], { id: PRIMA, frontiera: false, unita: 125 });
    for (const m of catalogo.modules) assert.equal(A.galassiaDi(m.id), PRIMA);
    assert.equal(A.galassiaDi('autovalori'), 'matematica');
    assert.equal(A.galassiaDi('autovalori-1'), 'matematica');
    assert.equal(A.galassiaDi('ignota'), null);
    for (const s of A.stazioni) {
        assert.match(s.id, /^[a-z][a-z0-9-]{1,70}$/);
        assert.ok(s.lezioni.length <= 4);
        s.lezioni.forEach((l, i) => {
            assert.equal(l.id, `${s.id}-${l.passo}`);
            assert.equal(l.passo, i + 1);
        });
    }
    assert.throws(
        () => creaAmmasso({ version: 1, galassie: [registro.galassie[0], registro.galassie[0]] }),
        /ripetuta/
    );
});
test('ogni nome del registro ha il suo inglese', () => {
    for (const g of registro.galassie)
        for (const t of [
            g.materia,
            g.origine,
            g.figura,
            g.testo,
            ...g.settori.flatMap(s => [s.nome, ...s.stazioni.flatMap(u => [u.titolo, ...u.lezioni.map(l => l.titolo)])])
        ])
            assert.ok(EN[t], t);
    assert.equal(
        Object.keys(EN).length,
        new Set(
            registro.galassie.flatMap(g => [
                g.materia,
                g.origine,
                g.figura,
                g.testo,
                ...g.settori.flatMap(s => [
                    s.nome,
                    ...s.stazioni.flatMap(u => [u.titolo, ...u.lezioni.map(l => l.titolo)])
                ])
            ])
        ).size
    );
});
test('gli indirizzi si scrivono e si rileggono, e il sito li riconosce', () => {
    for (const d of [
        {},
        { lab: 'circuiti' },
        { lezione: 'autovalori-1' },
        { lezione: 'autovalori-1', sezione: 'esercizi' },
        { vista: 'elenco' },
        { galassia: 'quantum' },
        { galassia: 'quantum', stazione: 'qubit' }
    ]) {
        const h = indirizzo(d),
            r = resolveRoute(h, catalogo.modules, []);
        assert.equal(r.scene, 'frontiera');
        assert.deepEqual(r.frontiera, { ...NULLA, ...d }, h);
    }
    assert.deepEqual(leggiIndirizzo(new URLSearchParams('lab=<b>&lezione=a b&s=x"')), NULLA);
    // Una lezione vince sul resto, una stazione vuole la sua galassia, una vista sconosciuta cade.
    assert.deepEqual(luogo({ lezione: 'a-1', lab: 'bloch', galassia: 'dati' }), { lezione: 'a-1' });
    assert.deepEqual(luogo({ stazione: 'qubit' }), {});
    assert.deepEqual(luogo({ vista: 'altra', galassia: 'dati' }), { galassia: 'dati' });
    assert.equal(resolveRoute('#/lab?model=linear', catalogo.modules, []).frontiera, null);
});
test('il diario conserva l’ultima lezione, gli esercizi svolti e il livello di lettura', () => {
    assert.deepEqual(cleanLast({ k: 'frontiera', id: 'autovalori-1', t: 'La direzione che resta', s: 'esempi' }), {
        k: 'frontiera',
        id: 'autovalori-1',
        t: 'La direzione che resta',
        s: 'esempi'
    });
    assert.equal(cleanLast({ k: 'frontiera', id: '../../x', t: 'x' }), null);
    const d = fresh();
    assert.ok(setSolved(d, 'numeri-reali-e-complessi-2', 'esercizio-1', true));
    assert.ok(setSolved(d, 'autovalori-1', 'esercizio-5', true));
    assert.equal(cleanSolved(d.solved).length, 2);
    d.preferences.lettura = 'applica';
    assert.equal(cleanState(JSON.parse(JSON.stringify(d))).preferences.lettura, 'applica');
    d.preferences.lettura = 'altro';
    assert.equal('lettura' in cleanState(JSON.parse(JSON.stringify(d))).preferences, false);
});
const apice = t => t.replaceAll("'", '’');
/** Un programma, una tabella o un'interrogazione con un numero d'ordine al posto di ogni parola: due versioni con la stessa
 * struttura diventano uguali. */
function anonimo(valore, nomi, aParole) {
    const numero = p => nomi.get(p) ?? nomi.set(p, `p${nomi.size}`).get(p),
        testo = s =>
            aParole
                ? s.replace(/\s*#.*$/, '').replace(/'[^']*'|"[^"]*"|[\p{L}_][\p{L}\p{N}_]*/gu, numero)
                : /\p{L}/u.test(s)
                  ? numero(s)
                  : s;
    if (typeof valore === 'string') return testo(valore);
    if (Array.isArray(valore)) return valore.map(v => anonimo(v, nomi, aParole));
    if (!valore || typeof valore !== 'object') return valore;
    return Object.fromEntries(Object.entries(valore).map(([k, v]) => [testo(k), anonimo(v, nomi, aParole)]));
}
const A_PAROLE = ['codice', 'sql', 'dipendenze'].concat(
        // i laboratori di ingegneria del software: classi e metodi, fili, prove, moduli hanno nomi da leggere
        ['classe', 'campi', 'promessa', 'metodi', 'classi', 'oggetto', 'metodo', 'comuni', 'fili', 'mai', 'noti'],
        ['valori', 'escono', 'prove', 'proprieta', 'moduli', 'usa', 'a', 'b']
    ),
    INTERE = ['base', 'colonne', 'oggetti', 'partenza', 'tabella'];
/** La configurazione di un laboratorio senza le parole da leggere: i nomi degli esempi, quelli di righe e colonne, i
 * commenti e le etichette dei programmi. */
function senzaParole(riga) {
    const nomi = new Map();
    return JSON.stringify(
        JSON.parse(
            riga.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&'),
            function (voce, v) {
                if (['nome', 'accesa', 'spenta'].includes(voce)) return undefined;
                // una grammatica o una macchina con parole vere ne ha altre in inglese: resta il numero delle regole
                if (voce === 'regole' && v.some(r => /\p{Ll}{2,}/u.test(r))) return v.length;
                if (voce === 'parola' && v.includes(' ')) return v.split(' ').length;
                if (voce === 'termine') return v.replace(/^E\b|\p{L}{2,}/gu, 'parola');
                if (['a', 'b'].includes(voce) && /^\p{L}+$/u.test(v)) return 'una parola';
                // la grandezza misurata e l'unità di un laboratorio di statistica
                if (['grandezza', 'unita'].includes(voce) && /\p{L}{3,}/u.test(v)) return 'una parola';
                if (A_PAROLE.includes(voce) || INTERE.includes(voce)) return anonimo(v, nomi, A_PAROLE.includes(voce));
                const parole =
                    ['x', 'y', 'nomi', 'fattori'].includes(voce) &&
                    Array.isArray(v) &&
                    v.some(s => typeof s === 'string');
                // i nomi delle righe di una tabella di conteggi; le righe di una relazione o di un programma restano intere
                const nomiDiRighe = voce === 'righe' && (this.T || this.C) && v.some(s => typeof s === 'string');
                return parole || nomiDiRighe ? v.length : v;
            }
        )
    );
}
const PERCORSO = [
    'problema',
    'idea',
    'esperimento',
    'formalismo',
    'esempi',
    'errori',
    'esercizi',
    'domande',
    'sintesi'
];
test('ogni lezione segue il percorso, nelle due lingue', () => {
    for (const l of A.lezioni) {
        const it = leggiLezione(leggi(l.file)),
            en = leggiLezione(leggi(inglese(l.file)));
        assert.equal(it.meta.unit, l.id);
        const { nome } = A.galassie.find(g => g.settori.some(s => s.stazioni.some(x => x.id === l.id.slice(0, -2))));
        for (const x of [it, en]) assert.ok(x.meta.volume.startsWith(nome + ', '), `${l.id}: ${x.meta.volume}`);
        assert.equal(apice(it.meta.titolo), l.titolo);
        assert.equal(apice(en.meta.titolo), EN[l.titolo]);
        assert.deepEqual(
            it.sezioni.filter(s => s !== 'dimostrazione'),
            PERCORSO,
            l.id
        );
        assert.deepEqual(
            en.toc.map(t => t.id),
            it.toc.map(t => t.id)
        );
        assert.deepEqual(en.livello, it.livello);
        for (const f of [l.file, inglese(l.file)])
            assert.equal(/^\|.*\n\n\|/m.test(leggi(f)), false, `${f}: una tabella spezzata da una riga vuota`);
        const formule = (leggi(l.file).match(/\$[^$\n]+\$/g) || []).length;
        assert.ok(
            Math.min(it.words, en.words) >= 1450 && it.words + formule >= 1800,
            `${l.id}: ${it.words} e ${en.words} parole, ${formule} formule`
        );
        for (const [x, dove] of [
            [it, 'it'],
            [en, 'en']
        ]) {
            const conta = r => (x.html.match(r) || []).length;
            assert.equal(x.exercises.length, 5);
            assert.equal(conta(/class="fr-svolgimento"/g), 5, 'svolgimenti a passi');
            assert.equal(conta(/ data-domanda>/g), 3);
            assert.ok(conta(/data-laboratorio=/g) >= 1);
            assert.ok(conta(/ data-previsione>/g) >= 1);
            assert.ok(conta(/ data-lettura>/g) >= 1);
            assert.equal(x.html.includes('undefined'), false);
            for (const [, c] of x.html.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/g))
                // un dollaro preceduto dalla barra è il segno $ dentro una formula
                assert.equal((c.match(/(?<!\\)\$/g) || []).length % 2, 0, `${l.id}: formula spezzata in tabella, ${c}`);
            assert.equal(/—/.test(x.html), false, dove + ': lineetta lunga');
            assert.equal(/[⟦¦⟧]/.test(x.html), false, `${l.id}, ${dove}: segno di traduzione rimasto`);
        }
        // I laboratori, le figure e le formule composte sono gli stessi nelle due lingue.
        const uguali = (f, nome) => assert.deepEqual(f(en.html), f(it.html), `${l.id}: ${nome}`);
        uguali(
            h => [...h.matchAll(/data-configurazione="([^"]*)"/g)].map(m => senzaParole(m[1]).replaceAll('{,}', '.')),
            'laboratori'
        );
        uguali(h => [...h.matchAll(/data-giusta="(\d)"/g)].map(m => m[1]).join(''), 'alternative');
        uguali(
            h =>
                [...h.matchAll(/<div class="libro-formula">([\s\S]*?)<\/div>/g)].map(m =>
                    m[1]
                        .replaceAll('{,}', '.')
                        .replace(/\\text(tt)?\{[^}]*\}/g, '')
                        // il rotore e il massimo comun divisore hanno un altro nome in inglese
                        .replaceAll('operatorname{curl}', 'operatorname{rot}')
                        .replaceAll('\\gcd', '\\operatorname{MCD}')
                ),
            'formule'
        );
        // I rimandi portano a lezioni e unità che esistono, con le sezioni giuste.
        for (const x of [it, en])
            for (const r of x.links.filter(r => r.startsWith('unit:'))) {
                const [u, sez] = r.slice(5).split('#'),
                    q = A.lezione(u);
                assert.ok(q || catalogo.modules.some(m => m.id === u), `${l.id}: rimando a ${u}`);
                if (q && sez)
                    assert.ok(
                        leggiLezione(leggi(q.file)).toc.some(t => t.id === sez),
                        `${l.id}: ${r}`
                    );
            }
        assert.deepEqual(en.links.map(inItaliano), it.links, `${l.id}: rimandi`);
        for (const m of it.html.matchAll(/data-laboratorio="(\w+)" data-configurazione="([^"]*)"/g)) {
            assert.ok(LABORATORI[m[1]]);
            JSON.parse(m[2].replaceAll('&quot;', '"'));
        }
    }
});
test('ogni voce di un laboratorio è letta dal suo strumento, anche dentro una scelta', async () => {
    const cartella = '../../src/frontiera/laboratori/',
        LABORATORIO = /^::: laboratorio (\w+)\n(\{.*\})$/gm;
    let quanti = 0;
    for (const f of fs.readdirSync(new URL('../../content/frontiera/lezioni/', import.meta.url)))
        for (const [, id, riga] of leggi(`content/frontiera/lezioni/${f}`).matchAll(LABORATORIO)) {
            const { vista, scelte = [], ...comune } = JSON.parse(riga),
                strumento = new URL(`${cartella}${id}/${vista}.js`, import.meta.url);
            if (!fs.existsSync(strumento)) continue;
            const { predefiniti } = await import(strumento),
                codice = [strumento, new URL(`${cartella}${id}.js`, import.meta.url)]
                    .map(u => fs.readFileSync(u, 'utf8'))
                    .join('\n');
            if (!predefiniti) continue;
            quanti++;
            // il grafo di partenza passa intero da leggiGrafo
            if (id === 'grafi') predefiniti.nodi = predefiniti.archi = null;
            const voci = new Set([comune, ...scelte.filter(s => typeof s === 'object')].flatMap(Object.keys));
            for (const voce of voci)
                assert.ok(
                    voce === 'nome' || voce in predefiniti || new RegExp(`conf\\.${voce}\\b`).test(codice),
                    `${f}: ${id}/${vista} non conosce «${voce}»`
                );
        }
    assert.ok(quanti > 270, String(quanti));
});

test('i blocchi difettosi si fermano, e il dialetto del libro resta quello che era', () => {
    const b = (t, corpo) => () => leggiLezione(`## A {#a}\n\n::: ${t}\n${corpo}\n:::\n`);
    assert.throws(b('domanda', '( ) uno | perché\n( ) due | perché'), /una sola giusta/);
    assert.throws(b('domanda', '(x) uno\n( ) due | perché'), /perché/);
    assert.throws(b('previsione', '(x) uno\n( ) due'), /esito/);
    assert.throws(b('laboratorio ignoto', '{}\n---\nx'), /sconosciuto/);
    assert.throws(b('lettura', '$$\\parte{q}{x}$$\n[v] $v$ : il vettore'), /significato di q/);
    assert.throws(() => leggiLezione('---\napplica: z\n---\n## A {#a}\n'), /manca la sezione z/);
    for (const t of Object.keys(BLOCCHI)) assert.throws(() => parseChapter(`::: ${t}\nx\n:::\n`), /sconosciuto/);
    const testo = '::: esercizio Uno [base]\nx\n>>> soluzione\na\n---\nb\n:::\n';
    assert.ok(!parseChapter(testo).html.includes('fr-svolgimento'));
    assert.equal((leggiLezione(testo).html.match(/<li hidden>/g) || []).length, 1);
});
test('il segno \\braket ha sempre i suoi due argomenti', () => {
    // con un argomento solo la macro si prende il carattere che segue, e la formula cambia senza dare errore
    const gruppo = (s, i) => {
        if (s[i] !== '{') return i + (s.slice(i).match(/^\\[a-zA-Z]+|^./)?.[0].length ?? 0);
        let n = 0;
        do n += s[i] === '{' ? 1 : s[i] === '}' ? -1 : 0;
        while (++i < s.length && n);
        return i;
    };
    for (const c of ['content/frontiera/lezioni/', 'lingue/en/contenuti/frontiera/lezioni/'])
        for (const f of fs.readdirSync(new URL('../../' + c, import.meta.url)).filter(f => f.endsWith('.md'))) {
            const s = leggi(c + f);
            for (const { index } of s.matchAll(/\\braket/g)) {
                const fine = gruppo(s, index + 7),
                    primo = s
                        .slice(index + 7, fine)
                        .replace(/\\?\{[^{}]*\}/g, m => (m.includes('|') && !m.startsWith('\\') ? '|' : ''));
                assert.ok(
                    !primo.includes('|') && /^ ?[{\\\w]/.test(s.slice(fine)),
                    `${c}${f}: ${s.slice(index, index + 40)}`
                );
            }
        }
});

test('i conti della prima lezione tornano', () => {
    const M = [
            [2, 1],
            [1, 2]
        ],
        potenza = (X, v, n) => {
            for (let i = 0; i < n; i++) v = mat.vettore(X, v);
            return v;
        };
    assert.deepEqual(
        [1, 2, 3, 4, 10].map(n => potenza(M, [1, 0], n)),
        [
            [2, 1],
            [5, 4],
            [14, 13],
            [41, 40],
            [29525, 29524]
        ]
    );
    assert.deepEqual(
        autovalori2(M)
            .direzioni.map(d => Math.round(d.valore))
            .sort(),
        [1, 3]
    );
    assert.equal(
        autovalori2([
            [1, 1],
            [0, 1]
        ]).direzioni.length,
        1
    );
    assert.equal(
        autovalori2([
            [0, -1],
            [1, 0]
        ]).direzioni.length,
        0
    );
    assert.deepEqual(
        [
            mat.vettore(
                [
                    [4, 1],
                    [2, 3]
                ],
                [1, 1]
            ),
            mat.vettore(
                [
                    [4, 1],
                    [2, 3]
                ],
                [1, -2]
            )
        ],
        [
            [5, 5],
            [2, -4]
        ]
    );
    assert.deepEqual(
        [potenza(M, [5, 1], 1), potenza(M, [5, 1], 3)],
        [
            [11, 7],
            [83, 79]
        ]
    );
    assert.deepEqual(
        [
            mat.vettore(
                [
                    [0.5, 0.5],
                    [0.5, 0.5]
                ],
                [1, 1]
            ),
            mat.vettore(
                [
                    [0.5, 0.5],
                    [0.5, 0.5]
                ],
                [1, -1]
            )
        ],
        [
            [1, 1],
            [0, 0]
        ]
    );
    const Q = mat.per(M, M);
    assert.deepEqual(
        Q.map((r, i) => r.map((x, j) => x - 4 * M[i][j] + (i === j ? 5 : 0))),
        [
            [2, 0],
            [0, 2]
        ]
    );
});

test('riga per riga, l’inglese riporta gli stessi numeri con la virgola e le stesse formule nelle legende', () => {
    const cartelle = ['../../content/frontiera/lezioni/', '../../lingue/en/contenuti/frontiera/lezioni/'].map(
            c => new URL(c, import.meta.url)
        ),
        formule = r => r.match(/\$[^$]+\$/g) || [],
        decimali = (r, che) => formule(r).flatMap(f => f.match(che) || []),
        legenda = /^\[[a-z]\] .*? : (.*)$/i;
    let righe = 0;
    for (const f of fs.readdirSync(cartelle[0]).filter(f => f.endsWith('.md'))) {
        const [it, en] = cartelle.map(c => fs.readFileSync(new URL(f, c), 'utf8').split('\n'));
        assert.equal(it.length, en.length, `${f}: le righe sono in numero diverso`);
        let codice = false;
        it.forEach((r, i) => {
            if (r.startsWith('```')) codice = !codice;
            if (codice) return;
            const nota = `${f}, riga ${i + 1}: ${r.slice(0, 120)}`,
                ci = decimali(en[i], /\d+\.\d+/g);
            for (const n of decimali(r, /\d+\{,\}\d+/g).map(n => n.replace('{,}', '.'))) {
                assert.ok(ci.includes(n), `${nota}: manca ${n}`);
                ci.splice(ci.indexOf(n), 1);
                righe++;
            }
            const [, voce] = legenda.exec(r) || [];
            if (voce) assert.equal(formule(legenda.exec(en[i])?.[1] ?? '').length, formule(voce).length, nota);
        });
    }
    assert.ok(righe > 5000, `soltanto ${righe} numeri confrontati`);
});
