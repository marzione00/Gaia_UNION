/** L'indice dei laboratori di frontiera (3.2.0): il nome, la galassia, la stazione che lo ospita, che cosa si impara e il
 * modulo che lo apre. `banco` elenca gli strumenti che la pagina del laboratorio offre, ciascuno con la lezione da cui
 * prende gli esempi (banco.js). Un laboratorio si carica quando serve.
 * Le voci stanno in un elenco per galassia. */
import { DATI } from './elenchi/dati.js';
import { INFORMATICA } from './elenchi/informatica.js';
import { MATEMATICA } from './elenchi/matematica.js';
import { QUANTUM } from './elenchi/quantum.js';

export const LABORATORI = { ...MATEMATICA, ...INFORMATICA, ...DATI, ...QUANTUM };
/** Apre il laboratorio nel contenitore; se il modulo manca o la configurazione è sbagliata lo dice al suo posto. */
export async function apriLaboratorio(radice, id, configurazione = {}) {
    const L = LABORATORI[id];
    try {
        if (!L) throw Error('Laboratorio sconosciuto: ' + id);
        return (await L.apri()).crea(radice, configurazione);
    } catch (e) {
        radice.textContent = 'Il laboratorio non si apre: ' + (e?.message || e);
        radice.classList.add('lab-guasto');
        return {
            chiudi() {
                radice.textContent = '';
            }
        };
    }
}
