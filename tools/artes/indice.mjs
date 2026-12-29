/** L'indice delle pagine delle Artes, le altre opere dell'autore: per ciascuna le lezioni che si possono aprire, con titolo
 * e indirizzo in italiano e in inglese. Si legge dalle copie locali dei repository, così ogni rimando di GAIA porta a una
 * pagina esistente. Uso: node tools/artes/indice.mjs <cartella con le copie>, che scrive sources/artes/indice.json; la
 * procedura intera è in tools/artes/LEGGIMI.md. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const [, , copie] = process.argv;
if (!copie) throw Error('Serve la cartella con le copie dei repository');
const uscita = path.resolve(import.meta.dirname, '../../sources/artes/indice.json');
const leggi = p => fs.readFileSync(path.join(copie, p), 'utf8'),
    json = p => JSON.parse(leggi(p)),
    pulito = t =>
        t
            .replace(/<br\s*\/?>/g, ' ')
            .replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/\s+/g, ' ')
            .trim(),
    h1 = p => pulito(leggi(p).match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]),
    cartelle = p => fs.readdirSync(path.join(copie, p)),
    esiste = p => fs.existsSync(path.join(copie, p));
/** I dati di un sito scritti come programma: si leggono in un contesto vuoto, che riceve soltanto `dentro`. */
function dati(p, dentro) {
    vm.runInNewContext(leggi(p), dentro);
    return dentro;
}

/** Le lezioni di un sito nato dal laboratorio di Ars Programmandi: una cartella per parte, con il suo indice.json. */
function lezioni(repo, cartella, indirizzo) {
    const base = lingua => `${repo}/site/content/${lingua}/lessons/${cartella}/indice.json`,
        en = new Map(json(base('en')).map(l => [l.file, l.titolo]));
    return json(base('it')).map(l => {
        if (!en.has(l.file)) throw Error(`${repo}: manca in inglese ${cartella}/${l.file}`);
        const nome = l.file.replace('.md', '');
        return [
            `${cartella}/${nome}`,
            [l.titolo, indirizzo.it(cartella, nome), en.get(l.file), indirizzo.en(cartella, nome)]
        ];
    });
}
const parti = repo =>
    cartelle(repo + '/site/content/it/lessons').filter(d => esiste(`${repo}/site/content/it/lessons/${d}/indice.json`));
const perModulo = {
        it: (m, l) => `lab.html?modulo=${m}&lezione=${l}`,
        en: (m, l) => `en/lab.html?module=${m}&lesson=${l}`
    },
    /** Le lezioni sul calcolatore e sulla sicurezza valgono per tutti i linguaggi: si aprono accanto a Python. */
    perLinguaggio = {
        it: (m, l) =>
            /^(calcolatore|sicurezza)$/.test(m)
                ? `lab.html?linguaggio=python&lezione=${m}/${l}.md`
                : `lab.html?linguaggio=${m}&lezione=${l}.md`,
        en: (m, l) => 'en/' + perLinguaggio.it(m, l).replace('linguaggio=', 'language=').replace('lezione=', 'lesson=')
    };

const OPERE = {
    programmandi: ['Ars_Programmandi', r => parti(r).flatMap(p => lezioni(r, p, perLinguaggio))],
    quantica: ['Ars_Computandi_Quantica', r => parti(r).flatMap(p => lezioni(r, p, perModulo))],
    custodiendi: ['Ars_Cyberspatii_Custodiendi', r => parti(r).flatMap(p => lezioni(r, p, perModulo))],
    inferendi: [
        'Ars_Inferendi',
        r =>
            ['chapters', 'notebooks'].flatMap(d =>
                cartelle(`${r}/content/${d}`).map(c => {
                    const titolo = lingua => h1(`${r}/content/${d}/${c}/${lingua}.html`);
                    return [c, [titolo('it'), c + '/', titolo('en'), `en/${c}/`]];
                })
            )
    ],
    cybernetica: [
        'Ars_Cybernetica',
        r => {
            const capitoli = cartelle(r + '/site')
                    .filter(c => c !== 'en' && esiste(`${r}/site/${c}/index.html`))
                    .map(c => [
                        c,
                        [h1(`${r}/site/${c}/index.html`), c + '/', h1(`${r}/site/en/${c}/index.html`), `en/${c}/`]
                    ]),
                laboratori = [
                    ['pianeta', 'planet'],
                    ['gioco-della-vita', 'game-of-life'],
                    ['lampade', 'lamps'],
                    ['atlante-delle-regole', 'atlas-of-rules'],
                    ['gioco', 'game'],
                    ['isola', 'island']
                ].map(([it, en]) => [
                    it,
                    [h1(`${r}/site/${it}.html`), it + '.html', h1(`${r}/site/en/${en}.html`), `en/${en}.html`]
                ]);
            return [...capitoli, ...laboratori];
        }
    ],
    modellandi: [
        'Ars_Modellandi_Mathematica_Lectiones',
        r =>
            dati(`${r}/Corso/catalogo.js`, { window: {} }).window.AMM_EDITION.map(m => {
                const n = String(m.id).padStart(2, '0'),
                    p = `Corso/${n}/`;
                if (!esiste(`${r}/${p}index.html`)) throw Error(`${r}: manca ${p}index.html`);
                return ['m' + n, [m.title, p]];
            })
    ],
    /** La pagina di studio è in italiano; in inglese il rimando apre le slide tradotte. */
    lectiones: [
        'Ars_Computandi_Quantica_Lectiones',
        r =>
            dati(`${r}/sito/catalogo.js`, { window: {} }).window.CORSO.moduli.map(m => {
                if (!esiste(`${r}/${m.inglese.pdf}`)) throw Error(`${r}: manca ${m.inglese.pdf}`);
                return ['m' + m.numero, [m.titolo, `#modulo/${m.numero}`, m.inglese.titolo, m.inglese.pdf]];
            })
    ],
    fabulandi: [
        'Ars_Fabulandi_et_Philosophandi',
        r => {
            const t = leggi(`${r}/js/contenuti/dialoghi.mjs`),
                en = json(`${r}/lingue/en/sito.json`);
            return [...t.matchAll(/\n {4}id: '(\w+)',[\s\S]*?\n {4}titolo: '([^']+)'/g)].map(([, id, titolo]) => {
                if (!en[titolo]) throw Error(`${r}: manca in inglese «${titolo}»`);
                return [id, [titolo, '#dialogo-' + id, en[titolo], 'en/#dialogo-' + id]];
            });
        }
    ],
    sistemi: [
        'Archittetura_PUB_',
        r =>
            dati(`${r}/sl/dati/corso.js`, { SL: {} }).SL.corso.flatMap(m =>
                m.capitoli.map(c => [c.id, [c.titolo, `#/${c.diretta ? 'u' : 'c'}/${c.id}`]])
            )
    ],
    geostat: [
        'Lab_Geo',
        r =>
            cartelle(r + '/content/lezioni')
                .filter(f => f.endsWith('.json'))
                .map(f => json(`${r}/content/lezioni/${f}`))
                .map(l => [l.id, [l.title, '#lezione-' + l.id]])
    ]
};

const opere = {};
for (const [id, [repo, pagine]] of Object.entries(OPERE)) {
    const p = pagine(repo),
        letto = execFileSync('git', ['-C', path.join(copie, repo), 'log', '-1', '--format=%h %cs'], {
            encoding: 'utf8'
        });
    opere[id] = { repo, letto: letto.trim(), pagine: Object.fromEntries(p) };
    console.log(`${id}: ${p.length} pagine`);
}
fs.writeFileSync(uscita, JSON.stringify(opere, null, 1) + '\n');
