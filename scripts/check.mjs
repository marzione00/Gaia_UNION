/** Controlli sui contenuti e sulle risorse (npm run check), senza rete e senza browser. */
import path from 'node:path';
import { controllaRisorse } from './controlli/risorse.mjs';
import { controllaCurriculum } from './controlli/percorsi-guidati.mjs';
import { controllaMissioni } from './controlli/missioni.mjs';
import { Esito } from './controlli/esito.mjs';

const radice = path.resolve(import.meta.dirname, '..'),
    { controlli, errori } = [controllaRisorse, controllaCurriculum, controllaMissioni].reduce(
        (totale, controlla) => totale.aggiungi(controlla(radice)),
        new Esito()
    );

errori.forEach(e => console.error('✖ ' + e));
console.log(`Controlli: ${controlli}, errori: ${errori.length}`);
process.exitCode = errori.length ? 1 : 0;
