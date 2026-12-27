/** L'indice dei laboratori di frontiera (3.2.0): il nome, la galassia, la stazione che lo ospita, che cosa si impara e il
 * modulo che lo apre. `banco` elenca gli strumenti che la pagina del laboratorio offre, ciascuno con la lezione da cui
 * prende gli esempi (banco.js). Un laboratorio si carica quando serve. */
export const LABORATORI = {
    successioni: {
        nome: 'Successioni e somme',
        galassia: 'matematica',
        stazione: 'successioni-e-serie-numeriche',
        testo: 'Stringi una fascia attorno a un limite e trova l’indice da cui nessun termine ne esce più.',
        banco: [
            ['Termini di una successione', 'successioni-e-serie-numeriche-2'],
            ['Somme di una serie', 'successioni-e-serie-numeriche-1']
        ],
        apri: () => import('./successioni.js')
    },
    funzioni: {
        nome: 'Funzioni da vicino',
        galassia: 'matematica',
        stazione: 'limiti-e-continuita',
        testo: 'La stessa curva con sei strumenti: limiti, secanti, derivata, polinomi di Taylor, aree e aree senza fine.',
        banco: [
            ['Limite', 'limiti-e-continuita-1'],
            ['Secante e tangente', 'derivate-e-studio-di-funzione-1'],
            ['Studio con la derivata', 'derivate-e-studio-di-funzione-3'],
            ['Polinomi di Taylor', 'formula-di-taylor-1'],
            ['Area a strisce', 'integrali-propri-e-impropri-1'],
            ['Area senza fine', 'integrali-propri-e-impropri-4']
        ],
        apri: () => import('./funzioni.js')
    },
    fourier: {
        nome: 'Armoniche',
        galassia: 'matematica',
        stazione: 'serie-di-potenze-e-di-fourier',
        testo: 'Ricostruisci un’onda sommando seni e coseni e guarda quanta energia raccoglie ogni armonica.',
        apri: () => import('./fourier.js')
    },
    pendenze: {
        nome: 'Campi di pendenze',
        galassia: 'matematica',
        stazione: 'equazioni-differenziali',
        testo: 'Scegli un punto di partenza e segui la soluzione fra le pendenze, poi smorza o spingi un oscillatore.',
        banco: [
            ['Campo di pendenze', 'equazioni-differenziali-1'],
            ['Oscillatore smorzato', 'equazioni-differenziali-3'],
            ['Oscillatore spinto', 'equazioni-differenziali-4']
        ],
        apri: () => import('./pendenze.js')
    },
    livelli: {
        nome: 'Mappe di livello',
        galassia: 'matematica',
        stazione: 'funzioni-di-piu-variabili',
        testo: 'Un terreno visto dall’alto: segui il gradiente, scendi in una valle, cerca il punto più alto lungo una strada.',
        banco: [
            ['Gradiente e profilo', 'funzioni-di-piu-variabili-1'],
            ['Discesa a passi', 'ottimizzazione-libera-e-vincolata-1'],
            ['Massimi su un vincolo', 'ottimizzazione-libera-e-vincolata-3']
        ],
        apri: () => import('./livelli.js')
    },
    doppi: {
        nome: 'Volumi e regioni',
        galassia: 'matematica',
        stazione: 'integrali-multipli',
        testo: 'Riempi un volume di colonne, affettalo in due direzioni e guarda come un cambio di coordinate allarga le celle.',
        banco: [
            ['Colonne', 'integrali-multipli-1'],
            ['Fette', 'integrali-multipli-2'],
            ['Cambio di coordinate', 'integrali-multipli-3']
        ],
        apri: () => import('./doppi.js')
    },
    campi: {
        nome: 'Curve e campi',
        galassia: 'matematica',
        stazione: 'curve-superfici-e-campi',
        testo: 'Percorri una curva, misura il lavoro di un campo, cerca vortici e sorgenti, piega un foglio nello spazio.',
        banco: [
            ['Moto su una curva', 'curve-superfici-e-campi-1'],
            ['Superfici', 'curve-superfici-e-campi-2'],
            ['Lavoro', 'curve-superfici-e-campi-3'],
            ['Vortici e sorgenti', 'curve-superfici-e-campi-4']
        ],
        apri: () => import('./campi.js')
    },
    gauss: {
        nome: 'Eliminazione di Gauss',
        galassia: 'matematica',
        stazione: 'sistemi-lineari',
        testo: 'Risolvi un sistema una mossa alla volta e guarda le rette che cambiano mentre il punto comune resta.',
        apri: () => import('./gauss.js')
    },
    trasformazioni: {
        nome: 'Trasformazioni del piano',
        galassia: 'matematica',
        stazione: 'applicazioni-lineari',
        testo: 'Scegli una matrice e guarda che cosa fa alla griglia, alle aree e al verso di una figura.',
        apri: () => import('./trasformazioni.js')
    },
    minimi: {
        nome: 'Minimi quadrati',
        galassia: 'matematica',
        stazione: 'ortogonalita-e-minimi-quadrati',
        testo: 'Sposta una retta fra i punti e rendi più piccola possibile la somma dei quadrati degli scarti.',
        apri: () => import('./minimi.js')
    },
    autovettori: {
        nome: 'Autovettori',
        galassia: 'matematica',
        stazione: 'autovalori',
        testo: 'Ruota un vettore e cerca le direzioni che una matrice lascia sulla loro retta.',
        apri: () => import('./autovettori.js')
    },
    bayes: {
        nome: 'Un segnale e la sua causa',
        galassia: 'matematica',
        stazione: 'probabilita-e-teorema-di-bayes',
        testo: 'Mille casi, un segnale imperfetto: guarda quanti di quelli segnalati hanno davvero la causa cercata.',
        apri: () => import('./bayes.js')
    },
    leggi: {
        nome: 'Leggi di probabilità',
        galassia: 'matematica',
        stazione: 'variabili-discrete',
        testo: 'Regola sei leggi, colora un intervallo e leggi la sua probabilità, la media e la dispersione.',
        apri: () => import('./leggi.js')
    },
    congiunte: {
        nome: 'Due variabili insieme',
        galassia: 'matematica',
        stazione: 'variabili-congiunte',
        testo: 'Condiziona una tabella di probabilità toccando una riga o una colonna e osserva se qualcosa cambia.',
        apri: () => import('./congiunte.js')
    },
    campioni: {
        nome: 'Medie di molti',
        galassia: 'matematica',
        stazione: 'teoremi-limite',
        testo: 'Segui la media di molte estrazioni mentre si assesta e scopri la forma che prendono mille medie.',
        apri: () => import('./campioni.js')
    },
    entropia: {
        nome: 'Entropia',
        galassia: 'matematica',
        stazione: 'entropia-e-informazione',
        testo: 'Sposta i pesi dei simboli, misura la sorpresa media in bit e guarda nascere il codice più corto.',
        apri: () => import('./entropia.js')
    },
    verita: {
        nome: 'Tavole di verità',
        galassia: 'matematica',
        stazione: 'logica',
        testo: 'Accendi e spegni le lettere di una formula, confronta due frasi, controlla se una conclusione segue dalle premesse.',
        banco: [
            ['Una formula', 'logica-4'],
            ['Due formule a confronto', 'logica-3'],
            ['Premesse e conclusione', 'logica-1']
        ],
        apri: () => import('./verita.js')
    },
    relazioni: {
        nome: 'Relazioni',
        galassia: 'matematica',
        stazione: 'insiemi-e-relazioni',
        testo: 'Caselle da accendere e frecce da seguire: quantificatori, proprietà, classi, funzioni.',
        banco: [
            ['Per ogni, esiste', 'logica-2'],
            ['Proprietà', 'insiemi-e-relazioni-2'],
            ['Funzioni', 'insiemi-e-relazioni-3']
        ],
        apri: () => import('./relazioni.js')
    },
    ricorrenze: {
        nome: 'Un passo dopo l’altro',
        galassia: 'matematica',
        stazione: 'induzione-e-ricorrenze',
        testo: 'Somme che crescono a strati e successioni in cui ogni termine nasce dai due che lo precedono.',
        banco: [
            ['Somme a strati', 'induzione-e-ricorrenze-1'],
            ['Ricorrenze', 'induzione-e-ricorrenze-3']
        ],
        apri: () => import('./ricorrenze.js')
    },
    contare: {
        nome: 'Contare senza elencare',
        galassia: 'matematica',
        stazione: 'combinatoria',
        testo: 'Il triangolo di Tartaglia come mappa di percorsi, e tre insiemi che si sovrappongono.',
        banco: [
            ['Percorsi', 'combinatoria-1'],
            ['Insiemi che si sovrappongono', 'combinatoria-3']
        ],
        apri: () => import('./contare.js')
    },
    orologio: {
        nome: 'Orologi',
        galassia: 'matematica',
        stazione: 'aritmetica-modulare',
        testo: 'Somma e moltiplica su un quadrante, segui le potenze di un numero, riempi un rettangolo di quadrati.',
        banco: [
            ['Una mossa ripetuta', 'aritmetica-modulare-1'],
            ['Euclide con i quadrati', 'aritmetica-modulare-2'],
            ['Potenze', 'aritmetica-modulare-3']
        ],
        apri: () => import('./orologio.js')
    },
    gruppi: {
        nome: 'Gruppi',
        galassia: 'matematica',
        stazione: 'gruppi-anelli-e-campi-finiti',
        testo: 'Gira e ribalta un poligono, leggi la tabella di una struttura, raccogli gli elementi in classi.',
        banco: [
            ['Simmetrie', 'gruppi-anelli-e-campi-finiti-1'],
            ['Tabella', 'gruppi-anelli-e-campi-finiti-2']
        ],
        apri: () => import('./gruppi.js')
    },
    grafi: {
        nome: 'Grafi',
        galassia: 'matematica',
        stazione: 'grafi-e-alberi',
        testo: 'Cinque algoritmi sullo stesso disegno, un passo alla volta: visite, cammini, alberi, colori, percorsi.',
        banco: [
            ['Senza staccare la matita', 'grafi-e-alberi-1'],
            ['Albero di costo minimo', 'grafi-e-alberi-2'],
            ['Visite', 'grafi-e-alberi-3', 'visita'],
            ['Colori', 'grafi-e-alberi-3', 'colori'],
            ['Cammino più breve', 'grafi-e-alberi-4']
        ],
        apri: () => import('./grafi.js')
    },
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
        apri: () => import('./bit.js')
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
        apri: () => import('./porte.js')
    },
    processore: {
        nome: 'Processore',
        galassia: 'informatica',
        stazione: 'istruzioni-e-assembly',
        testo: 'Un programma in assembly un’istruzione alla volta, con registri, segnalatori e pila.',
        apri: () => import('./processore.js')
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
        apri: () => import('./cache.js')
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
        apri: () => import('./sistema.js')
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
        apri: () => import('./rete.js')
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
        apri: () => import('./tabelle.js')
    },
    programma: {
        nome: 'Programma',
        galassia: 'informatica',
        stazione: 'fondamenti-di-programmazione',
        testo: 'Un piccolo Python eseguito una riga alla volta: i nomi, gli oggetti a cui puntano, le funzioni aperte.',
        apri: () => import('./programma.js')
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
        apri: () => import('./strutture.js')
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
        apri: () => import('./ordina.js')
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
        apri: () => import('./crescita.js')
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
        apri: () => import('./progetto.js')
    },
    ricorsione: {
        nome: 'Ricorsione',
        galassia: 'informatica',
        stazione: 'ricorsione',
        testo: 'Segui la pila e l’albero delle chiamate di sette funzioni, in Python e in C++.',
        apri: () => import('./ricorsione.js')
    },
    automi: {
        nome: 'Automi finiti',
        galassia: 'informatica',
        stazione: 'automi',
        testo: 'Costruisci un automa, dagli una parola e guarda quali stati si accendono.',
        apri: () => import('./automi.js')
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
        apri: () => import('./grammatiche.js')
    },
    turing: {
        nome: 'Macchina di Turing',
        galassia: 'informatica',
        stazione: 'macchine-di-turing',
        testo: 'Fai avanzare la testina sul nastro, leggi quale regola decide ogni mossa, scrivi una macchina tua.',
        apri: () => import('./turing.js')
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
        apri: () => import('./limiti.js')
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
        apri: () => import('./certificati.js')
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
        apri: () => import('./classi.js')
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
        apri: () => import('./lambda.js')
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
        apri: () => import('./oggetti.js')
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
        apri: () => import('./fili.js')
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
        apri: () => import('./compilatore.js')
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
        apri: () => import('./cantiere.js')
    },
    dati: {
        nome: 'Dati',
        galassia: 'dati',
        stazione: 'statistica-descrittiva',
        testo: 'Sposta un valore e guarda media e mediana, cambia le classi di un istogramma, confronta gruppi e coppie di misure.',
        banco: [
            ['Centro e dispersione', 'statistica-descrittiva-1'],
            ['Più gruppi', 'statistica-descrittiva-2'],
            ['Classi e densità', 'statistica-descrittiva-3'],
            ['Coppie di misure', 'statistica-descrittiva-4']
        ],
        apri: () => import('./dati.js')
    },
    stime: {
        nome: 'Stime',
        galassia: 'dati',
        stazione: 'stima',
        testo: 'Fai gareggiare più stimatori, cerca il parametro che rende i dati più probabili, aggiorna un’opinione.',
        banco: [
            ['Una gara fra stimatori', 'stima-1'],
            ['La verosimiglianza', 'stima-3'],
            ['Un’opinione che impara', 'stima-4']
        ],
        apri: () => import('./stime.js')
    },
    intervalli: {
        nome: 'Intervalli',
        galassia: 'dati',
        stazione: 'intervalli-di-confidenza',
        testo: 'Lancia cento reti sullo stesso numero, controlla una promessa, ripesca da un campione, unisci più studi.',
        banco: [
            ['Cento reti', 'intervalli-di-confidenza-1'],
            ['Una quota', 'intervalli-di-confidenza-3', 'quote'],
            ['Ripescare', 'intervalli-di-confidenza-3', 'ripesca'],
            ['Più studi', 'intervalli-di-confidenza-4']
        ],
        apri: () => import('./intervalli.js')
    },
    verifica: {
        nome: 'Verifica di ipotesi',
        galassia: 'dati',
        stazione: 'test-di-ipotesi',
        testo: 'Rimescola le etichette, scegli una soglia fra due campane, leggi una tabella di conteggi, prova cento ipotesi.',
        banco: [
            ['Rimescolare', 'test-di-ipotesi-1'],
            ['Errori e potenza', 'test-di-ipotesi-2'],
            ['Tabelle', 'test-di-ipotesi-3'],
            ['Cento prove', 'test-di-ipotesi-4']
        ],
        apri: () => import('./verifica.js')
    },
    regressione: {
        nome: 'Regressione',
        galassia: 'dati',
        stazione: 'regressione',
        testo: 'Una retta con le sue fasce, il ventaglio di molti campioni, due cause insieme, il peso di ogni punto.',
        banco: [
            ['La retta e le fasce', 'regressione-1'],
            ['Un ventaglio di rette', 'regressione-2'],
            ['Due cause', 'regressione-3'],
            ['Il peso dei punti', 'regressione-4']
        ],
        apri: () => import('./regressione.js')
    },
    varianza: {
        nome: 'Varianza e ranghi',
        galassia: 'dati',
        stazione: 'anova-e-test-non-parametrici',
        testo: 'Allontana i gruppi, leggi il rapporto F, combina due fattori, conserva soltanto l’ordine dei dati.',
        banco: [
            ['Fra e dentro', 'anova-e-test-non-parametrici-1'],
            ['Il rapporto F', 'anova-e-test-non-parametrici-2'],
            ['Due fattori', 'anova-e-test-non-parametrici-3'],
            ['Soltanto l’ordine', 'anova-e-test-non-parametrici-4']
        ],
        apri: () => import('./varianza.js')
    },
    serie: {
        nome: 'Serie temporali',
        galassia: 'dati',
        stazione: 'serie-temporali',
        testo: 'Dividi una serie in tendenza, stagione e resto, misurane la memoria, prevedila, scopri correlazioni nate dal nulla.',
        banco: [
            ['Tre parti', 'serie-temporali-1'],
            ['La memoria', 'serie-temporali-2'],
            ['Prevedere', 'serie-temporali-3'],
            ['Dal nulla', 'serie-temporali-4']
        ],
        apri: () => import('./serie.js')
    },
    validazione: {
        nome: 'Validazione',
        galassia: 'dati',
        stazione: 'impostazione-e-validazione',
        testo: 'Piega una curva finché impara a memoria, dividi l’errore in tre pezzi, fai ruotare le parti, scopri una risposta che trapela.',
        banco: [
            ['Quanto si piega', 'impostazione-e-validazione-1'],
            ['Tre pezzi di errore', 'impostazione-e-validazione-2'],
            ['Parti a rotazione', 'impostazione-e-validazione-3'],
            ['La risposta trapela', 'impostazione-e-validazione-4']
        ],
        apri: () => import('./validazione.js')
    },
    classifica: {
        nome: 'Classificazione',
        galassia: 'dati',
        stazione: 'classificazione',
        testo: 'Fai votare i vicini, adatta una probabilità, sposta una soglia fra due errori, leggi duecento cifre scritte a mano.',
        banco: [
            ['Il voto dei vicini', 'classificazione-1'],
            ['Una probabilità', 'classificazione-2'],
            ['La soglia', 'classificazione-3'],
            ['Dieci cifre', 'classificazione-4']
        ],
        apri: () => import('./classifica.js')
    },
    alberi: {
        nome: 'Alberi ed ensemble',
        galassia: 'dati',
        stazione: 'alberi-ed-ensemble',
        testo: 'Scegli una domanda, fai crescere un albero, chiedi il parere a cento, correggi gli errori uno strato alla volta.',
        banco: [
            ['Un taglio', 'alberi-ed-ensemble-2'],
            ['Un albero', 'alberi-ed-ensemble-1'],
            ['Una foresta', 'alberi-ed-ensemble-3'],
            ['Correzioni in fila', 'alberi-ed-ensemble-4']
        ],
        apri: () => import('./alberi.js')
    },
    margine: {
        nome: 'Margini e kernel',
        galassia: 'dati',
        stazione: 'metodi-kernel',
        testo: 'Allarga la strada fra due classi, solleva i punti per separarli, scegli quanti errori ammettere, prevedi con un’incertezza.',
        banco: [
            ['La strada', 'metodi-kernel-1'],
            ['La salita', 'metodi-kernel-2'],
            ['Errori ammessi', 'metodi-kernel-3'],
            ['Previsioni incerte', 'metodi-kernel-4']
        ],
        apri: () => import('./margine.js')
    },
    raggruppa: {
        nome: 'Raggruppamento',
        galassia: 'dati',
        stazione: 'raggruppamento',
        testo: 'Sposta i centri finché si fermano, sovrapponi campane, taglia un albero di fusioni, segui le zone fitte, conta i gruppi veri.',
        banco: [
            ['I centri', 'raggruppamento-1'],
            ['Il miscuglio', 'raggruppamento-2'],
            ['Le fusioni', 'raggruppamento-3'],
            ['Le zone fitte', 'raggruppamento-3', 'densita'],
            ['Quanti gruppi', 'raggruppamento-4']
        ],
        apri: () => import('./raggruppa.js')
    },
    componenti: {
        nome: 'Componenti principali',
        galassia: 'dati',
        stazione: 'analisi-delle-componenti-principali',
        testo: 'Cerca la direzione più larga, disegna una mappa di vini, rifai una cifra con pochi numeri, stendi una nuvola arrotolata.',
        banco: [
            ['L’ombra', 'analisi-delle-componenti-principali-1'],
            ['La mappa dei vini', 'analisi-delle-componenti-principali-3'],
            ['Rifare una cifra', 'analisi-delle-componenti-principali-2'],
            ['Una nuvola arrotolata', 'analisi-delle-componenti-principali-4']
        ],
        apri: () => import('./componenti.js')
    },
    indizi: {
        nome: 'Indizi e credenze',
        galassia: 'dati',
        stazione: 'reti-bayesiane',
        testo: 'Accendi un indizio e guarda cambiare le altre probabilità, segui i cammini aperti, estrai casi, scopri uno stato nascosto.',
        banco: [
            ['Una rete', 'reti-bayesiane-1'],
            ['I cammini', 'reti-bayesiane-2'],
            ['Rispondere estraendo', 'reti-bayesiane-3'],
            ['Stati nascosti', 'reti-bayesiane-4']
        ],
        apri: () => import('./indizi.js')
    },
    bloch: {
        nome: 'Sfera di Bloch',
        galassia: 'quantum',
        stazione: 'qubit',
        testo: 'Muovi un qubit sulla sfera, ruotalo con le porte e misuralo lungo tre assi.',
        apri: () => import('./bloch.js')
    },
    circuiti: {
        nome: 'Circuiti quantistici',
        galassia: 'quantum',
        stazione: 'porte-a-piu-qubit',
        testo: 'Posa le porte su otto qubit al massimo e osserva ampiezze, fasi, sfera di Bloch e misure.',
        apri: () => import('./circuiti.js')
    }
};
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
