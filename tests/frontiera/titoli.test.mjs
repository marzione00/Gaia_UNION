// I titoli della frontiera portano il nome dell'argomento, nelle due lingue: lezioni, riquadri, laboratori e strumenti
// (3.21.0 e 3.25.0). Le domande e le immagini restano nel testo e nelle «idee in parole».
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { LABORATORI } from '../../src/frontiera/laboratori/indice.js';

const RADICE = new URL('../../', import.meta.url),
    leggi = f => fs.readFileSync(new URL(f, RADICE), 'utf8'),
    json = f => JSON.parse(leggi(f)),
    LEZIONI = json('content/frontiera/index.json')
        .galassie.flatMap(g => g.settori.flatMap(s => s.stazioni))
        .flatMap(s => s.lezioni),
    DOMANDA = {
        it: /^(quant[oiae]|chi|che cosa|come|dove|quando|quale|perché)(?![\p{L}])|[?!]/iu,
        en: /^(how|who|what|where|when|which|why)\b|[?!]/i
    },
    ARTICOLO = { it: /^((il|lo|la|i|gli|le|un|uno|una) |(l|un)[’'])/i, en: /^(the|an?) /i },
    // ogni riquadro tranne «idea» e «sintesi», che parlano con parole comuni; il livello di un esercizio resta fuori
    RIQUADRI = new RegExp(
        '^::: (?:definizione|legge|metodo|problema|previsione|approfondimento|esempio|errore|esercizio|domanda)' +
            ' (.*?)(?: \\[[a-z]+\\])?$',
        'gm'
    );

/** Un titolo da manuale: presente, breve, senza domande e, dove si chiede, senza articolo iniziale. */
function controlla(titolo, lingua, dove, { massimo, articolo = false }) {
    assert.ok(titolo, `${dove}: titolo assente (${lingua})`);
    assert.ok(titolo.length <= massimo, `${dove}: titolo di ${titolo.length} caratteri, «${titolo}»`);
    assert.ok(!DOMANDA[lingua].test(titolo), `${dove}: il titolo è una domanda, «${titolo}»`);
    assert.ok(articolo || !ARTICOLO[lingua].test(titolo), `${dove}: articolo da togliere, «${titolo}»`);
}

test('i titoli delle lezioni nominano l’argomento, sono brevi e tutti diversi', () => {
    const inglesi = json('lingue/en/contenuti/frontiera/frontiera.json'),
        titoli = LEZIONI.map(l => l.titolo);
    for (const [lingua, elenco] of [
        ['it', titoli],
        ['en', titoli.map(t => inglesi[t])]
    ]) {
        assert.equal(new Set(elenco).size, titoli.length, 'due lezioni con lo stesso titolo');
        for (const t of elenco) controlla(t, lingua, 'lezione', { massimo: 55, articolo: true });
    }
});

test('i riquadri portano il nome dell’argomento, uno diverso dall’altro nella stessa lezione', () => {
    let quanti = 0;
    for (const [lingua, cartella] of [
        ['it', 'content/frontiera/lezioni/'],
        ['en', 'lingue/en/contenuti/frontiera/lezioni/']
    ])
        for (const { id } of LEZIONI) {
            const titoli = [...leggi(`${cartella}${id}.md`).matchAll(RIQUADRI)].map(m => m[1]);
            assert.equal(
                new Set(titoli.map(t => t.toLowerCase())).size,
                titoli.length,
                `${id}: due riquadri con lo stesso titolo (${lingua})`
            );
            for (const t of titoli) controlla(t, lingua, id, { massimo: 65 });
            quanti += titoli.length;
        }
    assert.ok(quanti > 15000, `soltanto ${quanti} titoli controllati`);
});

test('laboratori e strumenti portano il nome dell’argomento, e nessun laboratorio ripete il nome di un altro', () => {
    const cartella = 'src/frontiera/laboratori/',
        inglese = modulo => json(`lingue/en/codice/${modulo.replace(/^src\//, '').replace(/js$/, 'json')}`),
        elenchi = ['matematica', 'informatica', 'dati', 'quantum'].map(e => inglese(`${cartella}elenchi/${e}.js`)),
        tradotto = Object.assign({}, ...elenchi),
        nomi = Object.values(LABORATORI).map(l => l.nome);
    assert.equal(new Set(nomi).size, nomi.length, 'due laboratori con lo stesso nome');
    for (const [id, { nome, banco = [] }] of Object.entries(LABORATORI)) {
        const strumenti = banco.map(([strumento]) => strumento);
        assert.equal(new Set(strumenti).size, strumenti.length, `${id}: due strumenti con lo stesso nome`);
        for (const t of [nome, ...strumenti]) {
            controlla(t, 'it', id, { massimo: 36 });
            controlla(tradotto[t], 'en', id, { massimo: 45 });
        }
        if (!fs.existsSync(new URL(`${cartella}${id}`, RADICE))) continue;
        for (const file of fs.readdirSync(new URL(`${cartella}${id}`, RADICE))) {
            const modulo = `${cartella}${id}/${file}`,
                titolo = leggi(modulo).match(/^export const titolo = '([^']*)'/m)?.[1];
            if (!titolo) continue;
            controlla(titolo, 'it', modulo, { massimo: 60 });
            controlla(inglese(modulo)[titolo], 'en', modulo, { massimo: 65 });
        }
    }
});
