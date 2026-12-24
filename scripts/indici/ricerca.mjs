/** Builds the index of the search of the whole site (1.92.0), content/ricerca/indice.json: the titles of the
 * sections of the chapters of the book and, for each of the 125 planets, the species and the main places of its
 * landing zone (built sites, rare places, colony and village). The search (src/navigation/ricerca.js) reads it
 * together with what the app has already loaded: units, areas, modules, paths and laboratories. The places and the
 * species keep their position in the lists of the zone, so that a result can open the exploration on them.
 * Usage:
 *   node scripts/indici/ricerca.mjs           writes the file
 *   node scripts/indici/ricerca.mjs --check   exits with an error if the file differs
 * tests/navigazione/ricerca.test.mjs checks the sections of every chapter and the zones of some planets against the code. */
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseChapter } from '../../src/book/markdown.js';
import { plainTitle } from '../../src/book/reader.js';
import { planetSurface } from '../../src/worlds/surface.js';
import { prepareZone } from '../../src/worlds/lander.js';
import { SITE_KINDS } from '../../src/worlds/sites/names.js';
import { RARE_KINDS } from '../../src/worlds/wonders/kinds.js';

const root = new URL('../../', import.meta.url),
    read = p => fs.readFileSync(new URL(p, root), 'utf8');
export const FILE = 'content/ricerca/indice.json';

/** The headings of the chapters of the book, by unit: [id, title, level] for the levels 2 and 3. */
export function chapterSections() {
    const out = {};
    for (const c of JSON.parse(read('content/libro/index.json')).capitoli)
        out[c.unit] = parseChapter(read(c.file))
            .toc.filter(t => t.level <= 3)
            .map(t => [t.id, plainTitle(t.title), t.level]);
    return out;
}
/** The species and the places of the zone of planet `index`: species as [position, name, kind, label] (the
 * position counts the species of the planet first and then the endemic ones, as the exploration lists them),
 * places as [type, position, name, label]. */
export function zoneEntries(index, s = prepareZone(planetSurface(index))) {
    const species = [...(s.species || []), ...(s.endemics || [])].map((x, k) => [k, x.name, x.kind, x.label]);
    const places = [
        ...(s.settlements || []).map((t, k) => ['settlement', k, t.name, t.kind]),
        ...(s.sites || []).map((t, k) => ['site', k, t.name, SITE_KINDS[t.kind]?.label || t.kind]),
        ...(s.rares || []).map((t, k) => ['rare', k, t.name, RARE_KINDS[t.kind]?.label || t.kind])
    ];
    return { s: species, l: places };
}
/** The whole file, as text. */
export function searchIndex(planets = 125, log = () => {}) {
    const pianeti = [];
    for (let i = 0; i < planets; i++) {
        pianeti.push(zoneEntries(i));
        log(i);
    }
    return (
        JSON.stringify({
            schemaVersion: 1,
            nota: 'Generato da node scripts/indici/ricerca.mjs: sezioni dei capitoli e luoghi e specie delle zone per la ricerca del sito.',
            capitoli: chapterSections(),
            pianeti
        }) + '\n'
    );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const text = searchIndex(125, i => {
        if (i % 25 === 24) process.stderr.write(`zone ${i + 1}/125\n`);
    });
    if (process.argv.includes('--check')) {
        const old = fs.existsSync(new URL(FILE, root)) ? read(FILE) : '';
        if (old !== text) {
            console.error(FILE + ' non corrisponde: eseguire node scripts/indici/ricerca.mjs');
            process.exit(1);
        }
        console.log('Indice della ricerca aggiornato.');
    } else {
        fs.mkdirSync(new URL('content/ricerca/', root), { recursive: true });
        fs.writeFileSync(new URL(FILE, root), text);
        console.log('Scritto ' + FILE + ', ' + text.length + ' byte.');
    }
}
