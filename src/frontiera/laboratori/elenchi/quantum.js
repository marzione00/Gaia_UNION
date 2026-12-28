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
    },
    fenditure: {
        nome: 'Strade',
        galassia: 'quantum',
        stazione: 'doppia-fenditura-e-ampiezze',
        testo: 'Manda elettroni verso due fenditure uno alla volta, somma le frecce di ogni strada, chiudi un braccio di un interferometro, trova un oggetto senza toccarlo.',
        banco: [
            ['Due fenditure', 'doppia-fenditura-e-ampiezze-1'],
            ['Le frecce', 'doppia-fenditura-e-ampiezze-2'],
            ['L’interferometro', 'doppia-fenditura-e-ampiezze-3'],
            ['L’oggetto nascosto', 'doppia-fenditura-e-ampiezze-4']
        ],
        apri: () => import('../fenditure.js')
    },
    misura: {
        nome: 'Misura',
        galassia: 'quantum',
        stazione: 'misura-e-regola-di-born',
        testo: 'Misura un qubit di un registro, metti filtri in fila, distingui due stati vicini, prova a copiare uno stato.',
        banco: [
            ['La porta di misura', 'misura-e-regola-di-born-1'],
            ['I filtri', 'misura-e-regola-di-born-2'],
            ['Due stati vicini', 'misura-e-regola-di-born-3'],
            ['La copia', 'misura-e-regola-di-born-4']
        ],
        apri: () => import('../misura.js')
    },
    grandezze: {
        nome: 'Grandezze',
        galassia: 'quantum',
        stazione: 'osservabili-e-autovalori',
        testo: 'Leggi i due valori di una grandezza, metti tre strumenti in fila, confronta due scarti con il loro limite, spingi un qubit con un’onda.',
        banco: [
            ['Le letture', 'osservabili-e-autovalori-1'],
            ['Strumenti in fila', 'osservabili-e-autovalori-3'],
            ['L’incertezza', 'osservabili-e-autovalori-3', 'incertezza'],
            ['La spinta', 'osservabili-e-autovalori-4']
        ],
        apri: () => import('../grandezze.js')
    },
    coppie: {
        nome: 'Coppie',
        galassia: 'quantum',
        stazione: 'sistemi-composti-ed-entanglement',
        testo: 'Riempi una tabella di quattro ampiezze, gira due strumenti lontani, gioca con una coppia intrecciata, cerca sei risposte decise in anticipo.',
        banco: [
            ['La tabella', 'sistemi-composti-ed-entanglement-1'],
            ['Strumenti lontani', 'sistemi-composti-ed-entanglement-3'],
            ['Il gioco', 'sistemi-composti-ed-entanglement-4'],
            ['Tre risposte', 'sistemi-composti-ed-entanglement-4', 'tre']
        ],
        apri: () => import('../coppie.js')
    }
};
