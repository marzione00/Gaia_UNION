/** Registra le forme e i dati che i modelli del sito producono: maglie di mondi, navi e stazioni, superfici, dispense e
 * lezioni lette dal Markdown, schemi degli esperimenti, esercizi generati.
 *   node tools/confronto/modelli.mjs <cartella dei sorgenti> <file del registro> [parti, separate da virgole] */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Registro } from './impronta.mjs';

const [, , sorgenti, uscita, scelta] = process.argv,
    contenuti = path.resolve(import.meta.dirname, '../../content'),
    importa = file => import(path.join(sorgenti, 'src', file)),
    registro = new Registro(uscita);

/** Qui contano tutti i byte: una maglia che cambia di un vertice deve dare un'impronta diversa. */
function impronta(valore) {
    const somma = crypto.createHash('md5');
    const entra = v => {
        if (ArrayBuffer.isView(v)) somma.update(Buffer.from(v.buffer, v.byteOffset, v.byteLength));
        else if (v instanceof Map || v instanceof Set) entra([...v]);
        else if (Array.isArray(v)) v.forEach(entra);
        else if (typeof v === 'function') somma.update('ƒ');
        else if (v && typeof v === 'object')
            for (const k of Object.keys(v).sort()) {
                somma.update(k);
                entra(v[k]);
            }
        else somma.update(String(v) + ';');
    };
    entra(valore);
    return somma.digest('base64').slice(0, 12);
}

function scrivi(nome, f) {
    let esito;
    try {
        esito = impronta(f());
    } catch (e) {
        esito = 'errore ' + e.message;
    }
    registro.scrivi(nome, esito);
}

async function mondi() {
    const { worldModels, worldMesh, worldCard } = await importa('worlds/catalogo.js'),
        { planetSurface } = await importa('worlds/surface.js'),
        elenco = worldModels(JSON.parse(fs.readFileSync(path.join(contenuti, 'worlds/modelli.json'), 'utf8')));
    for (const [n, voce] of elenco.entries()) {
        scrivi(`mondo ${voce.id}`, () => worldMesh(voce, 0));
        if (n % 3 === 0) scrivi(`mondo ${voce.id} da lontano`, () => worldMesh(voce, 1));
        scrivi(`scheda ${voce.id}`, () => worldCard(voce));
    }
    for (let i = 0; i < 125; i += 4) scrivi(`superficie ${i}`, () => planetSurface(i));
}

async function navi() {
    const { CRAFT } = await importa('craft/registry.js'),
        { make } = await importa('craft/factory.js'),
        { LOW_DETAIL } = await importa('craft/catalog.js');
    for (const { id } of CRAFT)
        for (const detail of [1, LOW_DETAIL]) scrivi(`nave ${id} ${detail}`, () => make({ id, detail }));
}

/** Lo spazio prima della chiusura di un tag vuoto («<br />») è una questione di stile, non di contenuto. */
const senzaSpaziNeiTag = capitolo => ({ ...capitolo, html: capitolo.html.replaceAll(' />', '/>') });

async function testi() {
    const { parseChapter } = await importa('book/markdown.js'),
        { leggiLezione } = await importa('frontiera/lezione.js');
    for (const [cartella, leggi] of [
        ['libro', parseChapter],
        ['moduli', parseChapter],
        ['frontiera/lezioni', leggiLezione]
    ])
        for (const file of fs.readdirSync(path.join(contenuti, cartella), { recursive: true }).sort())
            if (file.endsWith('.md'))
                scrivi(`${cartella}/${file}`, () =>
                    senzaSpaziNeiTag(leggi(fs.readFileSync(path.join(contenuti, cartella, file), 'utf8')))
                );
}

async function schemi() {
    const { MODEL_IDS, descriptor, defaults, value } = await importa('models/curriculum.js'),
        { schematicGeometry } = await importa('education/course-scene.js');
    for (const id of MODEL_IDS) {
        const [a, b] = descriptor(id).domain;
        for (let k = 0; k <= 8; k++) {
            const x = a + ((b - a) * k) / 8;
            scrivi(`modello ${id} ${k}`, () => value(id, x));
            scrivi(`schema ${id} ${k}`, () => schematicGeometry(id, defaults(id), x));
        }
    }
}

async function esercizi() {
    const { CHAIN_STATIONS, chainStation, chainExercises } = await importa('craft/esercizi-catene.js'),
        { growthExercises } = await importa('craft/esercizi-crescita.js'),
        { energyExercises } = await importa('craft/esercizi-energia.js'),
        { exercises } = await importa('craft/esercizi.js'),
        { Frontier } = await importa('craft/swarm.js');
    for (const stazione of CHAIN_STATIONS)
        for (const seme of [1, 2, 3])
            scrivi(`catena ${stazione.id} ${seme}`, () => chainExercises(chainStation(stazione, null, seme), seme));
    for (let k = 1; k < 9; k++) {
        const fronte = new Frontier(k * 77, 0);
        for (let q = 1; q < 40 * k; q++) fronte.update(q * 30);
        for (const seme of [1, 2, 3]) {
            scrivi(`crescita ${k} ${seme}`, () => growthExercises(fronte, seme));
            scrivi(`statistica ${k} ${seme}`, () => exercises(fronte, seme));
            scrivi(`energia ${k} ${seme}`, () => energyExercises(fronte, seme));
        }
    }
}

const PARTI = { mondi, navi, testi, schemi, esercizi };

for (const parte of scelta ? scelta.split(',') : Object.keys(PARTI)) await PARTI[parte]();
console.log(registro.righe, 'righe');
process.exit(0);
