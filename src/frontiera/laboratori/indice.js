/** L'indice dei laboratori di frontiera (3.2.0): il nome, la galassia, la stazione che lo
 * ospita, che cosa si impara e il modulo che lo apre. Un
 * laboratorio si carica quando serve. */
export const LABORATORI = {
    autovettori: { nome: 'Autovettori', galassia: 'matematica', stazione: 'autovalori', testo: 'Ruota un vettore e cerca le direzioni che una matrice lascia sulla loro retta.', apri: () => import('./autovettori.js') },
    ricorsione: { nome: 'Ricorsione', galassia: 'informatica', stazione: 'ricorsione', testo: 'Segui la pila e l’albero delle chiamate di sette funzioni, in Python e in C++.', apri: () => import('./ricorsione.js') },
    automi: { nome: 'Automi finiti', galassia: 'informatica', stazione: 'automi', testo: 'Costruisci un automa, dagli una parola e guarda quali stati si accendono.', apri: () => import('./automi.js') },
    turing: { nome: 'Macchina di Turing', galassia: 'informatica', stazione: 'macchine-di-turing', testo: 'Fai avanzare la testina sul nastro e leggi quale regola decide ogni mossa.', apri: () => import('./turing.js') },
    bloch: { nome: 'Sfera di Bloch', galassia: 'quantum', stazione: 'qubit', testo: 'Muovi un qubit sulla sfera, ruotalo con le porte e misuralo lungo tre assi.', apri: () => import('./bloch.js') },
    circuiti: { nome: 'Circuiti quantistici', galassia: 'quantum', stazione: 'porte-a-piu-qubit', testo: 'Posa le porte su otto qubit al massimo e osserva ampiezze, fasi, sfera di Bloch e misure.', apri: () => import('./circuiti.js') }
};
/** Apre il laboratorio nel contenitore; se il modulo manca o la configurazione è sbagliata lo dice al suo posto. */
export async function apriLaboratorio(radice, id, configurazione = {}) {
    const L = LABORATORI[id];
    try { if (!L) throw Error('Laboratorio sconosciuto: ' + id); return (await L.apri()).crea(radice, configurazione); }
    catch (e) { radice.textContent = 'Il laboratorio non si apre: ' + (e?.message || e); radice.classList.add('lab-guasto'); return { chiudi() { radice.textContent = ''; } }; }
}
