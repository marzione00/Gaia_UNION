/** I laboratori di Logimachina, la galassia dell’informatica. */
export const INFORMATICA = {
    bit: {
        nome: 'Bit',
        galassia: 'informatica',
        stazione: 'rappresentazione-dellinformazione',
        testo: 'La stessa fila di zeri e uno letta come intero, con il segno, con la virgola, come carattere.',
        banco: [
            ['Interi', 'rappresentazione-dellinformazione-1'],
            ['Somme', 'rappresentazione-dellinformazione-2'],
            ['Virgola mobile', 'rappresentazione-dellinformazione-3'],
            ['Testo', 'rappresentazione-dellinformazione-4']
        ],
        apri: () => import('../bit.js')
    },
    porte: {
        nome: 'Porte logiche',
        galassia: 'informatica',
        stazione: 'logica-digitale',
        testo: 'Accendi gli ingressi di un circuito, segui i fili, guarda una memoria cambiare al colpo di orologio.',
        banco: [
            ['Circuiti', 'logica-digitale-1'],
            ['Nel tempo', 'logica-digitale-3']
        ],
        apri: () => import('../porte.js')
    },
    processore: {
        nome: 'Processore',
        galassia: 'informatica',
        stazione: 'istruzioni-e-assembly',
        testo: 'Un programma in assembly un’istruzione alla volta, con registri, segnalatori e pila.',
        apri: () => import('../processore.js')
    },
    cache: {
        nome: 'Memoria cache',
        galassia: 'informatica',
        stazione: 'memoria-e-cache',
        testo: 'Indirizzi divisi in tre parti, blocchi che entrano ed escono, tabelle lette nel verso giusto e in quello sbagliato.',
        banco: [
            ['Una tabella letta in ordine', 'memoria-e-cache-1'],
            ['Accesso per accesso', 'memoria-e-cache-2']
        ],
        apri: () => import('../cache.js')
    },
    sistema: {
        nome: 'Processi e pagine',
        galassia: 'informatica',
        stazione: 'sistemi-operativi',
        testo: 'Chi usa il processore in ogni istante, quale pagina lascia la memoria, dove porta un indirizzo.',
        banco: [
            ['Turni', 'sistemi-operativi-1'],
            ['Indirizzi', 'sistemi-operativi-2'],
            ['Pagine', 'sistemi-operativi-3']
        ],
        apri: () => import('../sistema.js')
    },
    rete: {
        nome: 'Pacchetti',
        galassia: 'informatica',
        stazione: 'reti',
        testo: 'Buste dentro buste, la strada di un pacchetto, spedizioni che si perdono e canali da dividere.',
        banco: [
            ['Buste', 'reti-1'],
            ['La strada', 'reti-2'],
            ['Spedire senza perdere', 'reti-3'],
            ['Dividere il canale', 'reti-4']
        ],
        apri: () => import('../rete.js')
    },
    tabelle: {
        nome: 'Tabelle',
        galassia: 'informatica',
        stazione: 'basi-di-dati',
        testo: 'Un’interrogazione eseguita una clausola alla volta, chiavi da scoprire, indici ad albero, transazioni che si incrociano.',
        banco: [
            ['Interrogare', 'basi-di-dati-1'],
            ['Dipendenze e chiavi', 'basi-di-dati-2'],
            ['Indice ad albero', 'basi-di-dati-3'],
            ['Transazioni', 'basi-di-dati-4']
        ],
        apri: () => import('../tabelle.js')
    },
    programma: {
        nome: 'Programma',
        galassia: 'informatica',
        stazione: 'fondamenti-di-programmazione',
        testo: 'Un piccolo Python eseguito una riga alla volta: i nomi, gli oggetti a cui puntano, le funzioni aperte.',
        apri: () => import('../programma.js')
    },
    strutture: {
        nome: 'Strutture dati',
        galassia: 'informatica',
        stazione: 'strutture-dati',
        testo: 'Una tabella hash che si riempie, un albero che si tiene in pari, un mucchio, gruppi che si uniscono.',
        banco: [
            ['Tabella hash', 'strutture-dati-2'],
            ['Albero di ricerca', 'strutture-dati-3'],
            ['Mucchio', 'strutture-dati-4', 'mucchio'],
            ['Gruppi che si uniscono', 'strutture-dati-4', 'gruppi']
        ],
        apri: () => import('../strutture.js')
    },
    ordina: {
        nome: 'Ordinamenti',
        galassia: 'informatica',
        stazione: 'ordinamento-e-ricerca',
        testo: 'Sei algoritmi un confronto alla volta, una gara sulla stessa fila, le domande che servono per ordinare tre elementi.',
        banco: [
            ['Passo per passo', 'ordinamento-e-ricerca-1'],
            ['Quante domande servono', 'ordinamento-e-ricerca-2'],
            ['La gara', 'ordinamento-e-ricerca-3', 'gara']
        ],
        apri: () => import('../ordina.js')
    },
    crescita: {
        nome: 'Costi',
        galassia: 'informatica',
        stazione: 'costo-degli-algoritmi',
        testo: 'Curve che crescono, i livelli di una ricorrenza, una lista che si allunga e ogni tanto si ricopia.',
        banco: [
            ['Curve di crescita', 'costo-degli-algoritmi-1'],
            ['Una lista che si allunga', 'costo-degli-algoritmi-2'],
            ['I livelli di una ricorrenza', 'costo-degli-algoritmi-3']
        ],
        apri: () => import('../crescita.js')
    },
    progetto: {
        nome: 'Tecniche di progetto',
        galassia: 'informatica',
        stazione: 'progettazione-di-algoritmi',
        testo: 'Impegni scelti con una regola golosa, tabelle di sottoproblemi, cammini con pesi negativi, flussi, un giro fra le città.',
        banco: [
            ['Impegni', 'progettazione-di-algoritmi-1'],
            ['Tabella', 'progettazione-di-algoritmi-2'],
            ['Cammini', 'progettazione-di-algoritmi-3', 'cammini'],
            ['Flusso', 'progettazione-di-algoritmi-3', 'flusso'],
            ['Giro', 'progettazione-di-algoritmi-4']
        ],
        apri: () => import('../progetto.js')
    },
    ricorsione: {
        nome: 'Ricorsione',
        galassia: 'informatica',
        stazione: 'ricorsione',
        testo: 'Segui la pila e l’albero delle chiamate di sette funzioni, in Python e in C++.',
        apri: () => import('../ricorsione.js')
    },
    automi: {
        nome: 'Automi finiti',
        galassia: 'informatica',
        stazione: 'automi',
        testo: 'Costruisci un automa, dagli una parola e guarda quali stati si accendono.',
        apri: () => import('../automi.js')
    },
    grammatiche: {
        nome: 'Grammatiche',
        galassia: 'informatica',
        stazione: 'grammatiche-e-analizzatori',
        testo: 'Sviluppa una frase una regola alla volta, conta le sue letture, segui la pila di un analizzatore.',
        banco: [
            ['Sviluppare', 'grammatiche-e-analizzatori-1'],
            ['Le letture di una parola', 'grammatiche-e-analizzatori-2'],
            ['Un simbolo avanti', 'grammatiche-e-analizzatori-3'],
            ['Il triangolo', 'grammatiche-e-analizzatori-4']
        ],
        apri: () => import('../grammatiche.js')
    },
    turing: {
        nome: 'Macchina di Turing',
        galassia: 'informatica',
        stazione: 'macchine-di-turing',
        testo: 'Fai avanzare la testina sul nastro, leggi quale regola decide ogni mossa, scrivi una macchina tua.',
        apri: () => import('../turing.js')
    },
    limiti: {
        nome: 'Limiti del calcolo',
        galassia: 'informatica',
        stazione: 'indecidibilita-e-riduzioni',
        testo: 'Una tabella e la riga che le manca, tessere da accostare, programmi con il tempo contato, caselle che cambiano insieme.',
        banco: [
            ['La diagonale', 'indecidibilita-e-riduzioni-1'],
            ['Le tessere di Post', 'indecidibilita-e-riduzioni-3'],
            ['Il tempo contato', 'indecidibilita-e-riduzioni-4'],
            ['Caselle e vicine', 'macchine-di-turing-4', 'cellule']
        ],
        apri: () => import('../limiti.js')
    },
    certificati: {
        nome: 'Trovare e controllare',
        galassia: 'informatica',
        stazione: 'p-np-e-np-completezza',
        testo: 'Una somma da raggiungere, insiemi di nodi, una formula che diventa un grafo, la soglia delle formule a caso.',
        banco: [
            ['Una somma', 'p-np-e-np-completezza-1'],
            ['Tre domande su un grafo', 'p-np-e-np-completezza-2'],
            ['Dalla formula al grafo', 'p-np-e-np-completezza-3'],
            ['La soglia', 'p-np-e-np-completezza-4']
        ],
        apri: () => import('../certificati.js')
    },
    classi: {
        nome: 'Classi di complessità',
        galassia: 'informatica',
        stazione: 'spazio-casualita-e-bqp',
        testo: 'Un gioco esplorato con poca memoria, testimoni estratti a caso, la mappa delle classi, cammini che si annullano.',
        banco: [
            ['Un gioco con poca memoria', 'spazio-casualita-e-bqp-1'],
            ['Testimoni', 'spazio-casualita-e-bqp-2'],
            ['La mappa', 'spazio-casualita-e-bqp-3'],
            ['Cammini che si sommano', 'spazio-casualita-e-bqp-4']
        ],
        apri: () => import('../classi.js')
    },
    lambda: {
        nome: 'Funzioni, tipi, prove',
        galassia: 'informatica',
        stazione: 'lambda-calcolo-tipi-e-correttezza',
        testo: 'Riduci un termine fatto di sole funzioni, deduci il suo tipo, risali un programma dalla fine all’inizio.',
        banco: [
            ['Ridurre', 'lambda-calcolo-tipi-e-correttezza-1'],
            ['Dedurre un tipo', 'lambda-calcolo-tipi-e-correttezza-3'],
            ['Risalire un programma', 'lambda-calcolo-tipi-e-correttezza-4']
        ],
        apri: () => import('../lambda.js')
    },
    oggetti: {
        nome: 'Oggetti e funzioni',
        galassia: 'informatica',
        stazione: 'oggetti-e-funzioni',
        testo: 'Una promessa che i metodi mantengono, la classe che risponde a una chiamata, catene pigre, file che si riaprono.',
        banco: [
            ['Una promessa', 'oggetti-e-funzioni-1'],
            ['Chi risponde', 'oggetti-e-funzioni-2'],
            ['Una catena', 'oggetti-e-funzioni-3'],
            ['Due modi di crescere', 'oggetti-e-funzioni-4']
        ],
        apri: () => import('../oggetti.js')
    },
    fili: {
        nome: 'Più fili insieme',
        galassia: 'informatica',
        stazione: 'concorrenza',
        testo: 'Tutti i modi in cui due programmi si alternano, serrature che si bloccano, una coda, lavori divisi fra più mani.',
        banco: [
            ['Alternanze', 'concorrenza-1'],
            ['Serrature', 'concorrenza-2'],
            ['Una coda', 'concorrenza-3'],
            ['Lavori e precedenze', 'concorrenza-4']
        ],
        apri: () => import('../fili.js')
    },
    compilatore: {
        nome: 'Un piccolo compilatore',
        galassia: 'informatica',
        stazione: 'compilatori',
        testo: 'Le fasi di una traduzione, una macchina a pila, le passate che accorciano il codice, i nomi divisi fra i registri.',
        banco: [
            ['Le fasi', 'compilatori-1'],
            ['La macchina a pila', 'compilatori-2'],
            ['Le passate', 'compilatori-3'],
            ['I registri', 'compilatori-4']
        ],
        apri: () => import('../compilatore.js')
    },
    cantiere: {
        nome: 'Prove, versioni, parti',
        galassia: 'informatica',
        stazione: 'test-versioni-e-progettazione',
        testo: 'Scegli le prove e scopri gli errori messi apposta, riduci un caso che fallisce, unisci due versioni, sciogli un ciclo.',
        banco: [
            ['Copertura e mutanti', 'test-versioni-e-progettazione-1'],
            ['Il caso più piccolo', 'test-versioni-e-progettazione-2'],
            ['Unire due versioni', 'test-versioni-e-progettazione-3'],
            ['Chi dipende da chi', 'test-versioni-e-progettazione-4']
        ],
        apri: () => import('../cantiere.js')
    }
};
