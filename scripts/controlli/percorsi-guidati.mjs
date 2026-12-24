/** Controlla i corsi generati (content/curriculum/): schema, copie allineate, modelli che danno il valore atteso. */
import fs from 'node:fs';
import path from 'node:path';
import { validateBundle } from '../../src/education/course-engine.js';
import { descriptor, value, defaults } from '../../src/models/curriculum.js';
import { Esito } from './esito.mjs';

const CARTELLA = 'content/curriculum/',
    RISCONTRO_MINIMO = 25;

/** Il modello di un corso, nel punto di prova, dà il numero scritto accanto. */
function tornaIlConto(id) {
    const [x, atteso] = descriptor(id).fixture,
        ottenuto = value(id, x, defaults(id)),
        scarto = atteso === 0 ? 1e-12 : 1e-8 * Math.abs(atteso);
    return Number.isFinite(ottenuto) && Math.abs(ottenuto - atteso) <= scarto;
}

export function controllaCurriculum(radice) {
    const esito = new Esito(),
        json = file => JSON.parse(fs.readFileSync(path.join(radice, file), 'utf8')),
        uguali = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    try {
        const tutti = json(CARTELLA + 'bundle.json'),
            catalogo = new Map(json('content/catalogue.json').modules.map(m => [m.id, m])),
            indice = new Map(json(CARTELLA + 'index.json').courses.map(c => [c.id, c.path]));
        validateBundle(tutti);
        esito.verifica('schema dei corsi', true);
        for (const corso of tutti.courses) {
            const file = `${CARTELLA}${corso.id}.json`;
            esito.verifica(`${corso.id}: copia allineata`, uguali(json(file), corso));
            const unita = catalogo.get(corso.id);
            esito.verifica(`${corso.id}: catalogo`, unita?.curriculum?.path === file);
            esito.verifica(`${corso.id}: pagine della dispensa`, uguali(corso.originalSource, unita?.source || null));
            esito.verifica(`${corso.id}: indice`, indice.get(corso.id) === file);
            esito.verifica(`${corso.id}: valore di prova`, tornaIlConto(corso.id));
            for (const { id, options } of corso.questions)
                esito.verifica(
                    `${id}: riscontri`,
                    options.every(o => typeof o.feedback === 'string' && o.feedback.length > RISCONTRO_MINIMO)
                );
        }
        esito.verifica('sette percorsi', tutti.paths.length === 7);
        esito.verifica('percorsi allineati', uguali(tutti.paths, json(CARTELLA + 'paths.json').paths));
        esito.verifica('nessuna immagine', !/<img|data:image|\.(png|webp|jpe?g)\b/i.test(JSON.stringify(tutti)));
    } catch (e) {
        esito.verifica('corsi: ' + e.message, false);
    }
    return esito;
}
