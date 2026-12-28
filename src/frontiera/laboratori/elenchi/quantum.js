/** I laboratori di Quantumbra, la galassia quantistica. */
export const QUANTUM = {
    bloch: {
        nome: 'Sfera di Bloch',
        galassia: 'quantum',
        stazione: 'qubit',
        testo: 'Muovi un qubit sulla sfera, ruotalo con le porte e misuralo lungo tre assi.',
        apri: () => import('../bloch.js')
    },
    circuiti: {
        nome: 'Circuiti quantistici',
        galassia: 'quantum',
        stazione: 'porte-a-piu-qubit',
        testo: 'Posa le porte su otto qubit al massimo e osserva ampiezze, fasi, sfera di Bloch e misure.',
        apri: () => import('../circuiti.js')
    }
};
