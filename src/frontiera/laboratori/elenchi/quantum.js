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
    },
    giri: {
        nome: 'Giri',
        galassia: 'quantum',
        stazione: 'porte-a-un-qubit',
        testo: 'Applica la stessa porta più volte, costruisci una matrice da un asse e un angolo, raggiungi una porta con tre manopole, correggi una spinta sbagliata.',
        banco: [
            ['La porta ripetuta', 'porte-a-un-qubit-1'],
            ['Asse e angolo', 'porte-a-un-qubit-2'],
            ['Tre manopole', 'porte-a-un-qubit-3'],
            ['La spinta sbagliata', 'porte-a-un-qubit-4']
        ],
        apri: () => import('../giri.js')
    },
    registro: {
        nome: 'Registro',
        galassia: 'quantum',
        stazione: 'porte-a-piu-qubit',
        testo: 'Segui otto configurazioni attraverso un circuito, guarda chi cambia sotto un CNOT, dimentica uno scarto, scrivi tutti i valori di una funzione.',
        banco: [
            ['Le configurazioni', 'porte-a-piu-qubit-1'],
            ['Chi cambia', 'porte-a-piu-qubit-2'],
            ['Lo scarto', 'porte-a-piu-qubit-3'],
            ['Tutti i valori', 'porte-a-piu-qubit-4']
        ],
        apri: () => import('../registro.js')
    },
    officina: {
        nome: 'Officina',
        galassia: 'quantum',
        stazione: 'universalita-e-compilazione',
        testo: 'Avvicinati a una porta con parole di H e T, smonta una porta controllata, accorcia un circuito, portalo su una macchina vera, segui i segni finché si può.',
        banco: [
            ['Le parole', 'universalita-e-compilazione-1'],
            ['I tre pezzi', 'universalita-e-compilazione-2'],
            ['Riscrivere', 'universalita-e-compilazione-3'],
            ['La mappa', 'universalita-e-compilazione-3', 'mappa'],
            ['I segni', 'universalita-e-compilazione-4']
        ],
        apri: () => import('../officina.js')
    },
    esecuzioni: {
        nome: 'Esecuzioni',
        galassia: 'quantum',
        stazione: 'programmazione-in-qiskit-e-q',
        testo: 'Scrivi un programma e guarda il circuito che costruisce, confronta tre linguaggi, conta quante esecuzioni servono, ripeti un esperimento con i suoi guasti.',
        banco: [
            ['Il programma', 'programmazione-in-qiskit-e-q-1'],
            ['Tre linguaggi', 'programmazione-in-qiskit-e-q-2'],
            ['Le frequenze', 'programmazione-in-qiskit-e-q-3'],
            ['L’esperimento', 'programmazione-in-qiskit-e-q-4']
        ],
        apri: () => import('../esecuzioni.js')
    },
    oracolo: {
        nome: 'Oracolo',
        galassia: 'quantum',
        stazione: 'deutsch-jozsa-e-bernstein-vazirani',
        testo: 'Interroga una scatola chiusa: scopri con una domanda se due risposte sono uguali, se una funzione è costante, qual è un numero segreto, e con poche letture un periodo nascosto.',
        banco: [
            ['Una domanda', 'deutsch-jozsa-e-bernstein-vazirani-1'],
            ['Otto segni', 'deutsch-jozsa-e-bernstein-vazirani-2'],
            ['Il numero segreto', 'deutsch-jozsa-e-bernstein-vazirani-3'],
            ['Il periodo nascosto', 'deutsch-jozsa-e-bernstein-vazirani-4']
        ],
        apri: () => import('../oracolo.js')
    },
    ricerca: {
        nome: 'Ricerca',
        galassia: 'quantum',
        stazione: 'algoritmo-di-grover',
        testo: 'Ribalta le ampiezze attorno alla media, gira una freccia fino alla verticale, trasforma una formula in una scatola, cerca il punto in cui conviene.',
        banco: [
            ['Le ampiezze', 'algoritmo-di-grover-1'],
            ['La freccia', 'algoritmo-di-grover-2'],
            ['La formula', 'algoritmo-di-grover-3'],
            ['Il pareggio', 'algoritmo-di-grover-4']
        ],
        apri: () => import('../ricerca.js')
    },
    trasformata: {
        nome: 'Trasformata',
        galassia: 'quantum',
        stazione: 'trasformata-di-fourier-quantistica',
        testo: 'Trasforma un ritmo in un pettine di picchi, leggi le lancette di sedici termini e di quattro qubit, percorri il circuito una porta alla volta, somma due numeri con le fasi.',
        banco: [
            ['Il ritmo', 'trasformata-di-fourier-quantistica-1'],
            ['Le lancette', 'trasformata-di-fourier-quantistica-2'],
            ['Il circuito', 'trasformata-di-fourier-quantistica-3'],
            ['La somma', 'trasformata-di-fourier-quantistica-4']
        ],
        apri: () => import('../trasformata.js')
    },
    fase: {
        nome: 'Fase',
        galassia: 'quantum',
        stazione: 'stima-di-fase',
        testo: 'Trasforma un angolo in una probabilità, leggine le cifre una alla volta, guarda le letture addensarsi attorno al valore vero, separa più livelli in uno stato.',
        banco: [
            ['La prova', 'stima-di-fase-1'],
            ['Le cifre', 'stima-di-fase-2'],
            ['Il picco', 'stima-di-fase-3'],
            ['I livelli', 'stima-di-fase-4']
        ],
        apri: () => import('../fase.js')
    },
    periodo: {
        nome: 'Periodo',
        galassia: 'quantum',
        stazione: 'algoritmo-di-shor',
        testo: 'Guarda le potenze di un numero ripetersi, leggi i picchi che il periodo lascia nella trasformata, ricavalo con le frazioni continue, misura quanto costa una chiave vera.',
        banco: [
            ['Le potenze', 'algoritmo-di-shor-1'],
            ['Il pettine', 'algoritmo-di-shor-2'],
            ['Le frazioni', 'algoritmo-di-shor-3'],
            ['La chiave', 'algoritmo-di-shor-4']
        ],
        apri: () => import('../periodo.js')
    },
    miscele: {
        nome: 'Miscele',
        galassia: 'quantum',
        stazione: 'matrici-densita-e-canali',
        testo: 'Mescola due stati in un punto solo, guarda la metà di una coppia mentre l’altro sceglie come misurare, schiaccia la sfera con un rumore, fai ritrovare le lancette con un’eco.',
        banco: [
            ['La ricetta', 'matrici-densita-e-canali-1'],
            ['La metà', 'matrici-densita-e-canali-2'],
            ['La palla', 'matrici-densita-e-canali-3'],
            ['I tempi', 'matrici-densita-e-canali-4']
        ],
        apri: () => import('../miscele.js')
    },
    macchine: {
        nome: 'Macchine',
        galassia: 'quantum',
        stazione: 'piattaforme-fisiche',
        testo: 'Confronta un salto di energia con il calore, costruisci un atomo artificiale, avvicina due atomi finché si bloccano, conta gli errori di un circuito intero.',
        banco: [
            ['Il freddo', 'piattaforme-fisiche-1'],
            ['Il transmon', 'piattaforme-fisiche-2'],
            ['Il blocco', 'piattaforme-fisiche-3'],
            ['Il conto', 'piattaforme-fisiche-4']
        ],
        apri: () => import('../macchine.js')
    },
    sindromi: {
        nome: 'Sindromi',
        galassia: 'quantum',
        stazione: 'correzione-degli-errori',
        testo: 'Colpisci i qubit di un codice e leggi le sue domande: tre copie, i nove di Shor, i sette di Steane, una superficie intera con il suo decodificatore.',
        banco: [
            ['Tre qubit', 'correzione-degli-errori-1'],
            ['Nove qubit', 'correzione-degli-errori-2'],
            ['Sette qubit', 'correzione-degli-errori-3'],
            ['La superficie', 'correzione-degli-errori-4']
        ],
        apri: () => import('../sindromi.js')
    }
};
