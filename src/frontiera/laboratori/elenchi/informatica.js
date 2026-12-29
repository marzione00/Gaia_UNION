/** I laboratori di Logimachina, la galassia dell’informatica. */
export const INFORMATICA = {
    bit: {
        nome: 'Rappresentazione dei dati',
        galassia: 'informatica',
        stazione: 'rappresentazione-dellinformazione',
        testo: 'La stessa fila di zeri e uno letta come intero, con il segno, con la virgola, come carattere.',
        banco: [
            ['Interi in base due', 'rappresentazione-dellinformazione-1'],
            ['Addizione binaria', 'rappresentazione-dellinformazione-2'],
            ['Virgola mobile', 'rappresentazione-dellinformazione-3'],
            ['Codifica UTF-8', 'rappresentazione-dellinformazione-4']
        ],
        apri: () => import('../bit.js')
    },
    porte: {
        nome: 'Porte logiche',
        galassia: 'informatica',
        stazione: 'logica-digitale',
        testo: 'Accendi gli ingressi di un circuito, segui i fili, guarda una memoria cambiare al colpo di orologio.',
        banco: [
            ['Reti combinatorie', 'logica-digitale-1'],
            ['Reti sequenziali', 'logica-digitale-3']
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
            ['Ordine di lettura di una tabella', 'memoria-e-cache-1'],
            ['Sequenza di accessi', 'memoria-e-cache-2']
        ],
        apri: () => import('../cache.js')
    },
    sistema: {
        nome: 'Processi e memoria virtuale',
        galassia: 'informatica',
        stazione: 'sistemi-operativi',
        testo: 'Chi usa il processore in ogni istante, quale pagina lascia la memoria, dove porta un indirizzo.',
        banco: [
            ['Pianificazione dei processi', 'sistemi-operativi-1'],
            ['Traduzione degli indirizzi', 'sistemi-operativi-2'],
            ['Sostituzione delle pagine', 'sistemi-operativi-3']
        ],
        apri: () => import('../sistema.js')
    },
    rete: {
        nome: 'Reti di calcolatori',
        galassia: 'informatica',
        stazione: 'reti',
        testo: 'Buste dentro buste, la strada di un pacchetto, spedizioni che si perdono e canali da dividere.',
        banco: [
            ['Incapsulamento', 'reti-1'],
            ['Instradamento', 'reti-2'],
            ['Trasmissione affidabile', 'reti-3'],
            ['Controllo della congestione', 'reti-4']
        ],
        apri: () => import('../rete.js')
    },
    tabelle: {
        nome: 'Basi di dati',
        galassia: 'informatica',
        stazione: 'basi-di-dati',
        testo: 'Un’interrogazione eseguita una clausola alla volta, chiavi da scoprire, indici ad albero, transazioni che si incrociano.',
        banco: [
            ['Interrogazioni in SQL', 'basi-di-dati-1'],
            ['Dipendenze e chiavi', 'basi-di-dati-2'],
            ['Indice ad albero', 'basi-di-dati-3'],
            ['Transazioni', 'basi-di-dati-4']
        ],
        apri: () => import('../tabelle.js')
    },
    programma: {
        nome: 'Esecuzione di un programma',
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
            ['Struttura unisci e trova', 'strutture-dati-4', 'gruppi']
        ],
        apri: () => import('../strutture.js')
    },
    ordina: {
        nome: 'Algoritmi di ordinamento',
        galassia: 'informatica',
        stazione: 'ordinamento-e-ricerca',
        testo: 'Sei algoritmi un confronto alla volta, una gara sulla stessa fila, le domande che servono per ordinare tre elementi.',
        banco: [
            ['Esecuzione di un ordinamento', 'ordinamento-e-ricerca-1'],
            ['Albero di decisione', 'ordinamento-e-ricerca-2'],
            ['Confronto fra algoritmi', 'ordinamento-e-ricerca-3', 'gara']
        ],
        apri: () => import('../ordina.js')
    },
    crescita: {
        nome: 'Costo degli algoritmi',
        galassia: 'informatica',
        stazione: 'costo-degli-algoritmi',
        testo: 'Curve che crescono, i livelli di una ricorrenza, una lista che si allunga e ogni tanto si ricopia.',
        banco: [
            ['Ordini di crescita', 'costo-degli-algoritmi-1'],
            ['Costo ammortizzato', 'costo-degli-algoritmi-2'],
            ['Albero di una ricorrenza', 'costo-degli-algoritmi-3']
        ],
        apri: () => import('../crescita.js')
    },
    progetto: {
        nome: 'Progettazione di algoritmi',
        galassia: 'informatica',
        stazione: 'progettazione-di-algoritmi',
        testo: 'Impegni scelti con una regola golosa, tabelle di sottoproblemi, cammini con pesi negativi, flussi, un giro fra le città.',
        banco: [
            ['Selezione di intervalli', 'progettazione-di-algoritmi-1'],
            ['Programmazione dinamica', 'progettazione-di-algoritmi-2'],
            ['Algoritmo di Bellman e Ford', 'progettazione-di-algoritmi-3', 'cammini'],
            ['Flusso massimo', 'progettazione-di-algoritmi-3', 'flusso'],
            ['Commesso viaggiatore', 'progettazione-di-algoritmi-4']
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
        nome: 'Grammatiche e analizzatori',
        galassia: 'informatica',
        stazione: 'grammatiche-e-analizzatori',
        testo: 'Sviluppa una frase una regola alla volta, conta le sue letture, segui la pila di un analizzatore.',
        banco: [
            ['Derivazione', 'grammatiche-e-analizzatori-1'],
            ['Ambiguità', 'grammatiche-e-analizzatori-2'],
            ['Analisi LL(1)', 'grammatiche-e-analizzatori-3'],
            ['Algoritmo di Cocke, Younger e Kasami', 'grammatiche-e-analizzatori-4']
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
            ['Argomento diagonale', 'indecidibilita-e-riduzioni-1'],
            ['Corrispondenza di Post', 'indecidibilita-e-riduzioni-3'],
            ['Congettura di Collatz', 'indecidibilita-e-riduzioni-4'],
            ['Automi cellulari', 'macchine-di-turing-4', 'cellule']
        ],
        apri: () => import('../limiti.js')
    },
    certificati: {
        nome: 'Problemi in NP',
        galassia: 'informatica',
        stazione: 'p-np-e-np-completezza',
        testo: 'Una somma da raggiungere, insiemi di nodi, una formula che diventa un grafo, la soglia delle formule a caso.',
        banco: [
            ['Somma di sottoinsieme', 'p-np-e-np-completezza-1'],
            ['Insieme indipendente, copertura, cricca', 'p-np-e-np-completezza-2'],
            ['Riduzione da 3-SAT', 'p-np-e-np-completezza-3'],
            ['Soglia di 3-SAT', 'p-np-e-np-completezza-4']
        ],
        apri: () => import('../certificati.js')
    },
    classi: {
        nome: 'Classi di complessità',
        galassia: 'informatica',
        stazione: 'spazio-casualita-e-bqp',
        testo: 'Un gioco esplorato con poca memoria, testimoni estratti a caso, la mappa delle classi, cammini che si annullano.',
        banco: [
            ['Formule con quantificatori', 'spazio-casualita-e-bqp-1'],
            ['Test di primalità', 'spazio-casualita-e-bqp-2'],
            ['Mappa delle classi', 'spazio-casualita-e-bqp-3'],
            ['Somma sui cammini', 'spazio-casualita-e-bqp-4']
        ],
        apri: () => import('../classi.js')
    },
    lambda: {
        nome: 'Lambda calcolo e correttezza',
        galassia: 'informatica',
        stazione: 'lambda-calcolo-tipi-e-correttezza',
        testo: 'Riduci un termine fatto di sole funzioni, deduci il suo tipo, risali un programma dalla fine all’inizio.',
        banco: [
            ['Riduzione di un termine', 'lambda-calcolo-tipi-e-correttezza-1'],
            ['Inferenza dei tipi', 'lambda-calcolo-tipi-e-correttezza-3'],
            ['Condizione più debole', 'lambda-calcolo-tipi-e-correttezza-4']
        ],
        apri: () => import('../lambda.js')
    },
    oggetti: {
        nome: 'Oggetti e funzioni',
        galassia: 'informatica',
        stazione: 'oggetti-e-funzioni',
        testo: 'Una promessa che i metodi mantengono, la classe che risponde a una chiamata, catene pigre, file che si riaprono.',
        banco: [
            ['Invariante di un oggetto', 'oggetti-e-funzioni-1'],
            ['Selezione del metodo', 'oggetti-e-funzioni-2'],
            ['Composizione di trasformazioni', 'oggetti-e-funzioni-3'],
            ['Costo di un’estensione', 'oggetti-e-funzioni-4']
        ],
        apri: () => import('../oggetti.js')
    },
    fili: {
        nome: 'Concorrenza',
        galassia: 'informatica',
        stazione: 'concorrenza',
        testo: 'Tutti i modi in cui due programmi si alternano, serrature che si bloccano, una coda, lavori divisi fra più mani.',
        banco: [
            ['Alternanze di fili', 'concorrenza-1'],
            ['Stallo', 'concorrenza-2'],
            ['Produttore e consumatore', 'concorrenza-3'],
            ['Lavori con precedenze', 'concorrenza-4']
        ],
        apri: () => import('../fili.js')
    },
    compilatore: {
        nome: 'Compilatore',
        galassia: 'informatica',
        stazione: 'compilatori',
        testo: 'Le fasi di una traduzione, una macchina a pila, le passate che accorciano il codice, i nomi divisi fra i registri.',
        banco: [
            ['Fasi della compilazione', 'compilatori-1'],
            ['Macchina a pila', 'compilatori-2'],
            ['Ottimizzazione del codice', 'compilatori-3'],
            ['Assegnazione dei registri', 'compilatori-4']
        ],
        apri: () => import('../compilatore.js')
    },
    cantiere: {
        nome: 'Test, versioni, dipendenze',
        galassia: 'informatica',
        stazione: 'test-versioni-e-progettazione',
        testo: 'Scegli le prove e scopri gli errori messi apposta, riduci un caso che fallisce, unisci due versioni, sciogli un ciclo.',
        banco: [
            ['Copertura e mutanti', 'test-versioni-e-progettazione-1'],
            ['Riduzione di un controesempio', 'test-versioni-e-progettazione-2'],
            ['Unione a tre', 'test-versioni-e-progettazione-3'],
            ['Grafo delle dipendenze', 'test-versioni-e-progettazione-4']
        ],
        apri: () => import('../cantiere.js')
    }
};
