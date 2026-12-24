/** Controlla le missioni (content/missions/): schema, unità e fonti che esistono, caratteri presenti nell'atlante. */
import fs from 'node:fs';
import path from 'node:path';
import { validateMission, LEVELS } from '../../src/education/mission-engine.js';
import { DOMAIN, REFERENCE_SIGNAL } from '../../src/models/signal.js';
import { Esito } from './esito.mjs';

const PERCORSO = /^content\/missions\/[a-z0-9-]+\.json$/;

/** Ogni testo che la missione mostra. */
const testiMostrati = missione => [
    missione.title,
    missione.description,
    ...missione.steps.flatMap(s => [s.title, s.label, ...LEVELS.flatMap(l => s.text[l])]),
    ...missione.questions.flatMap(q => [q.prompt, ...q.options.flatMap(o => [o.text, o.feedback])])
];

export function controllaMissioni(radice) {
    const esito = new Esito(),
        verifica = (nome, condizione) => esito.verifica('missioni: ' + nome, condizione),
        json = file => JSON.parse(fs.readFileSync(path.join(radice, file), 'utf8')),
        uguali = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    try {
        const { schemaVersion, missions } = json('content/missions/index.json'),
            unita = new Set(json('content/catalogue.json').modules.map(m => m.id)),
            { glyphs } = json('assets/glyphs.json').styles.body;
        verifica('schema dell’indice', schemaVersion === 1 && Array.isArray(missions));
        verifica('nomi tutti diversi', new Set(missions.map(m => m.id)).size === missions.length);
        for (const voce of missions) {
            if (!verifica(`${voce.id}: percorso`, PERCORSO.test(voce.path))) continue;
            const missione = validateMission(json(voce.path)),
                { domain, reference } = missione.experiment;
            verifica(`${voce.id}: identità`, missione.id === voce.id && missione.unitId === voce.unitId);
            for (const id of [voce.unitId, ...missione.prerequisites])
                verifica(`${voce.id}: unità ${id}`, unita.has(id));
            for (const { path: fonte } of missione.references)
                verifica(
                    `${voce.id}: fonte ${fonte}`,
                    typeof fonte === 'string' && !fonte.includes('..') && fs.existsSync(path.join(radice, fonte))
                );
            verifica(`${voce.id}: dominio del modello`, uguali(domain, DOMAIN));
            verifica(`${voce.id}: legge di riferimento`, uguali(reference, REFERENCE_SIGNAL));
            const mancanti = new Set(
                testiMostrati(missione)
                    .join('')
                    .match(/[^]/g)
                    .filter(c => !Object.hasOwn(glyphs, c))
            );
            verifica(`${voce.id}: caratteri assenti dall’atlante ${[...mancanti].join(' ')}`, !mancanti.size);
            verifica(
                `${voce.id}: nessuna immagine`,
                !/<img|data:image|\.(?:png|webp|jpe?g)\b/i.test(JSON.stringify(missione))
            );
        }
    } catch (e) {
        verifica(e.message, false);
    }
    return esito;
}
