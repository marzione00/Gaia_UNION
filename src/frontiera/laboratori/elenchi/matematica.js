/** I laboratori di Numerantia, la galassia della matematica. */
export const MATEMATICA = {
    successioni: {
        nome: 'Successioni e serie',
        galassia: 'matematica',
        stazione: 'successioni-e-serie-numeriche',
        testo: 'Stringi una fascia attorno a un limite e trova l’indice da cui nessun termine ne esce più.',
        banco: [
            ['Convergenza di una successione', 'successioni-e-serie-numeriche-2'],
            ['Somme parziali di una serie', 'successioni-e-serie-numeriche-1']
        ],
        apri: () => import('../successioni.js')
    },
    funzioni: {
        nome: 'Funzioni di una variabile',
        galassia: 'matematica',
        stazione: 'limiti-e-continuita',
        testo: 'La stessa curva con sei strumenti: limiti, secanti, derivata, polinomi di Taylor, aree e aree senza fine.',
        banco: [
            ['Limite di una funzione', 'limiti-e-continuita-1'],
            ['Derivata come limite', 'derivate-e-studio-di-funzione-1'],
            ['Segno della derivata', 'derivate-e-studio-di-funzione-3'],
            ['Polinomi di Taylor', 'formula-di-taylor-1'],
            ['Integrale definito', 'integrali-propri-e-impropri-1'],
            ['Integrale improprio', 'integrali-propri-e-impropri-4']
        ],
        apri: () => import('../funzioni.js')
    },
    fourier: {
        nome: 'Serie di Fourier',
        galassia: 'matematica',
        stazione: 'serie-di-potenze-e-di-fourier',
        testo: 'Ricostruisci un’onda sommando seni e coseni e guarda quanta energia raccoglie ogni armonica.',
        apri: () => import('../fourier.js')
    },
    pendenze: {
        nome: 'Equazioni differenziali',
        galassia: 'matematica',
        stazione: 'equazioni-differenziali',
        testo: 'Scegli un punto di partenza e segui la soluzione fra le pendenze, poi smorza o spingi un oscillatore.',
        banco: [
            ['Campo di pendenze', 'equazioni-differenziali-1'],
            ['Oscillatore smorzato', 'equazioni-differenziali-3'],
            ['Oscillatore forzato', 'equazioni-differenziali-4']
        ],
        apri: () => import('../pendenze.js')
    },
    livelli: {
        nome: 'Funzioni di due variabili',
        galassia: 'matematica',
        stazione: 'funzioni-di-piu-variabili',
        testo: 'Un terreno visto dall’alto: segui il gradiente, scendi in una valle, cerca il punto più alto lungo una strada.',
        banco: [
            ['Gradiente e curve di livello', 'funzioni-di-piu-variabili-1'],
            ['Discesa del gradiente', 'ottimizzazione-libera-e-vincolata-1'],
            ['Estremi vincolati', 'ottimizzazione-libera-e-vincolata-3']
        ],
        apri: () => import('../livelli.js')
    },
    doppi: {
        nome: 'Integrali doppi',
        galassia: 'matematica',
        stazione: 'integrali-multipli',
        testo: 'Riempi un volume di colonne, affettalo in due direzioni e guarda come un cambio di coordinate allarga le celle.',
        banco: [
            ['Approssimazione con colonne', 'integrali-multipli-1'],
            ['Integrazione per fette', 'integrali-multipli-2'],
            ['Cambio di variabili', 'integrali-multipli-3']
        ],
        apri: () => import('../doppi.js')
    },
    campi: {
        nome: 'Curve, superfici, campi vettoriali',
        galassia: 'matematica',
        stazione: 'curve-superfici-e-campi',
        testo: 'Percorri una curva, misura il lavoro di un campo, cerca vortici e sorgenti, piega un foglio nello spazio.',
        banco: [
            ['Velocità e curvatura', 'curve-superfici-e-campi-1'],
            ['Superfici parametriche', 'curve-superfici-e-campi-2'],
            ['Lavoro di un campo', 'curve-superfici-e-campi-3'],
            ['Divergenza e rotore', 'curve-superfici-e-campi-4']
        ],
        apri: () => import('../campi.js')
    },
    gauss: {
        nome: 'Eliminazione di Gauss',
        galassia: 'matematica',
        stazione: 'sistemi-lineari',
        testo: 'Risolvi un sistema una mossa alla volta e guarda le rette che cambiano mentre il punto comune resta.',
        apri: () => import('../gauss.js')
    },
    trasformazioni: {
        nome: 'Trasformazioni del piano',
        galassia: 'matematica',
        stazione: 'applicazioni-lineari',
        testo: 'Scegli una matrice e guarda che cosa fa alla griglia, alle aree e al verso di una figura.',
        apri: () => import('../trasformazioni.js')
    },
    minimi: {
        nome: 'Minimi quadrati',
        galassia: 'matematica',
        stazione: 'ortogonalita-e-minimi-quadrati',
        testo: 'Sposta una retta fra i punti e rendi più piccola possibile la somma dei quadrati degli scarti.',
        apri: () => import('../minimi.js')
    },
    autovettori: {
        nome: 'Autovettori',
        galassia: 'matematica',
        stazione: 'autovalori',
        testo: 'Ruota un vettore e cerca le direzioni che una matrice lascia sulla loro retta.',
        apri: () => import('../autovettori.js')
    },
    bayes: {
        nome: 'Teorema di Bayes',
        galassia: 'matematica',
        stazione: 'probabilita-e-teorema-di-bayes',
        testo: 'Mille casi, un segnale imperfetto: guarda quanti di quelli segnalati hanno davvero la causa cercata.',
        apri: () => import('../bayes.js')
    },
    leggi: {
        nome: 'Leggi di probabilità',
        galassia: 'matematica',
        stazione: 'variabili-discrete',
        testo: 'Regola sei leggi, colora un intervallo e leggi la sua probabilità, la media e la dispersione.',
        apri: () => import('../leggi.js')
    },
    congiunte: {
        nome: 'Variabili congiunte',
        galassia: 'matematica',
        stazione: 'variabili-congiunte',
        testo: 'Condiziona una tabella di probabilità toccando una riga o una colonna e osserva se qualcosa cambia.',
        apri: () => import('../congiunte.js')
    },
    campioni: {
        nome: 'Teoremi limite',
        galassia: 'matematica',
        stazione: 'teoremi-limite',
        testo: 'Segui la media di molte estrazioni mentre si assesta e scopri la forma che prendono mille medie.',
        apri: () => import('../campioni.js')
    },
    entropia: {
        nome: 'Entropia',
        galassia: 'matematica',
        stazione: 'entropia-e-informazione',
        testo: 'Sposta i pesi dei simboli, misura la sorpresa media in bit e guarda nascere il codice più corto.',
        apri: () => import('../entropia.js')
    },
    verita: {
        nome: 'Tavole di verità',
        galassia: 'matematica',
        stazione: 'logica',
        testo: 'Accendi e spegni le lettere di una formula, confronta due frasi, controlla se una conclusione segue dalle premesse.',
        banco: [
            ['Tavola di una formula', 'logica-4'],
            ['Equivalenza di due formule', 'logica-3'],
            ['Conseguenza logica', 'logica-1']
        ],
        apri: () => import('../verita.js')
    },
    relazioni: {
        nome: 'Relazioni e funzioni',
        galassia: 'matematica',
        stazione: 'insiemi-e-relazioni',
        testo: 'Caselle da accendere e frecce da seguire: quantificatori, proprietà, classi, funzioni.',
        banco: [
            ['Quantificatori', 'logica-2'],
            ['Proprietà di una relazione', 'insiemi-e-relazioni-2'],
            ['Funzioni iniettive e suriettive', 'insiemi-e-relazioni-3']
        ],
        apri: () => import('../relazioni.js')
    },
    ricorrenze: {
        nome: 'Induzione e ricorrenze',
        galassia: 'matematica',
        stazione: 'induzione-e-ricorrenze',
        testo: 'Somme che crescono a strati e successioni in cui ogni termine nasce dai due che lo precedono.',
        banco: [
            ['Passo induttivo in figura', 'induzione-e-ricorrenze-1'],
            ['Ricorrenze lineari', 'induzione-e-ricorrenze-3']
        ],
        apri: () => import('../ricorrenze.js')
    },
    contare: {
        nome: 'Calcolo combinatorio',
        galassia: 'matematica',
        stazione: 'combinatoria',
        testo: 'Il triangolo di Tartaglia come mappa di percorsi, e tre insiemi che si sovrappongono.',
        banco: [
            ['Triangolo di Tartaglia', 'combinatoria-1'],
            ['Inclusione ed esclusione', 'combinatoria-3']
        ],
        apri: () => import('../contare.js')
    },
    orologio: {
        nome: 'Aritmetica modulare',
        galassia: 'matematica',
        stazione: 'aritmetica-modulare',
        testo: 'Somma e moltiplica su un quadrante, segui le potenze di un numero, riempi un rettangolo di quadrati.',
        banco: [
            ['Somme e prodotti modulari', 'aritmetica-modulare-1'],
            ['Algoritmo di Euclide', 'aritmetica-modulare-2'],
            ['Potenze modulari', 'aritmetica-modulare-3']
        ],
        apri: () => import('../orologio.js')
    },
    gruppi: {
        nome: 'Gruppi',
        galassia: 'matematica',
        stazione: 'gruppi-anelli-e-campi-finiti',
        testo: 'Gira e ribalta un poligono, leggi la tabella di una struttura, raccogli gli elementi in classi.',
        banco: [
            ['Simmetrie di un poligono', 'gruppi-anelli-e-campi-finiti-1'],
            ['Tabella di un gruppo', 'gruppi-anelli-e-campi-finiti-2']
        ],
        apri: () => import('../gruppi.js')
    },
    grafi: {
        nome: 'Grafi',
        galassia: 'matematica',
        stazione: 'grafi-e-alberi',
        testo: 'Cinque algoritmi sullo stesso disegno, un passo alla volta: visite, cammini, alberi, colori, percorsi.',
        banco: [
            ['Cammino euleriano', 'grafi-e-alberi-1'],
            ['Albero di costo minimo', 'grafi-e-alberi-2'],
            ['Visite di un grafo', 'grafi-e-alberi-3', 'visita'],
            ['Colorazione dei nodi', 'grafi-e-alberi-3', 'colori'],
            ['Cammini minimi', 'grafi-e-alberi-4']
        ],
        apri: () => import('../grafi.js')
    }
};
