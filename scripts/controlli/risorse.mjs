/** Controlla che i cataloghi nominino soltanto file che esistono e che il codice rispetti i divieti del progetto:
 * niente `eval`, niente Canvas 2D, nessun file di carattere. */
import fs from 'node:fs';
import path from 'node:path';
import { DOCUMENTS, docOf } from '../../src/documents.js';
import { Esito } from './esito.mjs';

const PIANETI = 125,
    PIANETI_CON_VILLAGGI = 40,
    CARATTERI = /\.(ttf|otf|woff2?|eot)$/i,
    /** Cartelle che non fanno parte del progetto. */
    ESTRANEE = new Set(['.git', 'dist', 'node_modules']);

function* tuttiIFile(cartella) {
    for (const voce of fs.readdirSync(cartella, { withFileTypes: true })) {
        const file = path.join(cartella, voce.name);
        if (!voce.isDirectory()) yield file;
        else if (!ESTRANEE.has(voce.name)) yield* tuttiIFile(file);
    }
}

/** Le pagine del PDF citate da un'unità stanno dentro il documento. */
function fonteValida({ file, pdfPages }, documento, esiste) {
    const [prima, ultima] = [pdfPages[0], pdfPages.at(-1)];
    return file === documento.file && esiste(file) && prima >= 1 && prima <= ultima && ultima <= documento.pages;
}

export function controllaRisorse(radice) {
    const esito = new Esito(),
        esiste = file => fs.existsSync(path.join(radice, file)),
        pieno = file => esiste(file) && fs.statSync(path.join(radice, file)).size > 0,
        json = file => JSON.parse(fs.readFileSync(path.join(radice, file), 'utf8')),
        presente = file => esito.verifica('manca ' + file, esiste(file));

    const { modules } = json('content/catalogue.json');
    for (const unita of modules) {
        for (const file of [unita.lesson, unita.quiz]) if (file) presente(file);
        if (unita.source)
            esito.verifica(
                `${unita.id}: pagine della dispensa`,
                fonteValida(unita.source, DOCUMENTS[docOf(unita.source)], esiste)
            );
    }

    for (const indice of ['assets/reader/index.json', 'assets/reader/en/index.json'])
        for (const { key, variants } of Object.values(json(indice)))
            for (const [variante, { width, height, tiles }] of Object.entries(variants)) {
                esito.verifica(`${key} ${variante}: misure`, width > 0 && height > 0);
                for (const { file } of tiles) esito.verifica(`${key} ${variante}: ${file}`, pieno(file));
            }

    for (const documento of Object.values(DOCUMENTS)) {
        const pagine = json(documento.index);
        esito.verifica(`${documento.index}: numero di pagine`, pagine.length === documento.pages);
        for (const { file } of pagine) presente(file);
    }

    const { planets } = json('content/worlds/genomes.json');
    esito.verifica(
        'carte d’identità dei pianeti',
        planets.length === PIANETI && planets.every((p, i) => p.index === i)
    );
    const modelli = json('content/worlds/modelli.json');
    esito.verifica(
        'indice dei modelli dei mondi',
        modelli.version === 1 &&
            modelli.planets.length === PIANETI &&
            modelli.planets.every(p => typeof p.c === 'string' && p.t?.length > 0) &&
            modelli.planets.filter(p => p.v).length === PIANETI_CON_VILLAGGI
    );
    const { worlds, kits } = json('content/worlds/catalogue.json');
    esito.verifica(
        'un fenomeno per pianeta',
        worlds.length === PIANETI && worlds.every((mondo, i) => mondo.unit === modules[i].id)
    );
    for (const mondo of worlds)
        esito.verifica(
            `${mondo.unit}: corredi del mondo`,
            mondo.kits.every(k => k in kits)
        );
    for (const { path: file } of json('assets/planets/manifest.json')) presente(file);

    for (const file of tuttiIFile(path.join(radice, 'src'))) {
        if (!file.endsWith('.js')) continue;
        const testo = fs.readFileSync(file, 'utf8'),
            nome = path.relative(radice, file);
        esito.verifica(`${nome}: eval`, !testo.includes('eval('));
        esito.verifica(`${nome}: Canvas 2D`, !/getContext\(['"]2d/.test(testo));
    }
    esito.verifica('nessun file di carattere', ![...tuttiIFile(radice)].some(file => CARATTERI.test(file)));
    return esito;
}
