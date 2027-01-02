/** I laboratori di Cogitastra, la galassia dei dati. */
export const DATI = {
    dati: {
        nome: 'Statistica descrittiva',
        galassia: 'dati',
        stazione: 'statistica-descrittiva',
        testo: 'Sposta un valore e guarda media e mediana, cambia le classi di un istogramma, confronta gruppi e coppie di misure.',
        banco: [
            ['Centro e dispersione', 'statistica-descrittiva-1'],
            ['Confronto fra gruppi', 'statistica-descrittiva-2'],
            ['Istogramma e densità', 'statistica-descrittiva-3'],
            ['Correlazione e retta', 'statistica-descrittiva-4']
        ],
        apri: () => import('../dati.js')
    },
    stime: {
        nome: 'Stima dei parametri',
        galassia: 'dati',
        stazione: 'stima',
        testo: 'Fai gareggiare più stimatori, cerca il parametro che rende i dati più probabili, aggiorna un’opinione.',
        banco: [
            ['Confronto fra stimatori', 'stima-1'],
            ['Funzione di verosimiglianza', 'stima-3'],
            ['Stima bayesiana', 'stima-4']
        ],
        apri: () => import('../stime.js')
    },
    intervalli: {
        nome: 'Intervalli di confidenza',
        galassia: 'dati',
        stazione: 'intervalli-di-confidenza',
        testo: 'Lancia cento reti sullo stesso numero, controlla una promessa, ripesca da un campione, unisci più studi.',
        banco: [
            ['Copertura di un intervallo', 'intervalli-di-confidenza-1'],
            ['Intervalli per una proporzione', 'intervalli-di-confidenza-3', 'quote'],
            ['Ricampionamento', 'intervalli-di-confidenza-3', 'ripesca'],
            ['Combinazione di più studi', 'intervalli-di-confidenza-4']
        ],
        apri: () => import('../intervalli.js')
    },
    verifica: {
        nome: 'Verifica di ipotesi',
        galassia: 'dati',
        stazione: 'test-di-ipotesi',
        testo: 'Rimescola le etichette, scegli una soglia fra due campane, leggi una tabella di conteggi, prova cento ipotesi.',
        banco: [
            ['Test di permutazione', 'test-di-ipotesi-1'],
            ['Errori e potenza', 'test-di-ipotesi-2'],
            ['Test chi quadro', 'test-di-ipotesi-3'],
            ['Confronti multipli', 'test-di-ipotesi-4']
        ],
        apri: () => import('../verifica.js')
    },
    regressione: {
        nome: 'Regressione',
        galassia: 'dati',
        stazione: 'regressione',
        testo: 'Una retta con le sue fasce, il ventaglio di molti campioni, due cause insieme, il peso di ogni punto.',
        banco: [
            ['Retta e fasce di incertezza', 'regressione-1'],
            ['Variabilità della pendenza', 'regressione-2'],
            ['Due variabili esplicative', 'regressione-3'],
            ['Punti influenti', 'regressione-4']
        ],
        apri: () => import('../regressione.js')
    },
    varianza: {
        nome: 'Analisi della varianza',
        galassia: 'dati',
        stazione: 'anova-e-test-non-parametrici',
        testo: 'Allontana i gruppi, leggi il rapporto F, combina due fattori, conserva soltanto l’ordine dei dati.',
        banco: [
            ['Variabilità fra ed entro i gruppi', 'anova-e-test-non-parametrici-1'],
            ['Legge F', 'anova-e-test-non-parametrici-2'],
            ['Disegno a due fattori', 'anova-e-test-non-parametrici-3'],
            ['Test sui ranghi', 'anova-e-test-non-parametrici-4']
        ],
        apri: () => import('../varianza.js')
    },
    serie: {
        nome: 'Serie temporali',
        galassia: 'dati',
        stazione: 'serie-temporali',
        testo: 'Dividi una serie in tendenza, stagione e resto, misurane la memoria, prevedila, scopri correlazioni nate dal nulla.',
        banco: [
            ['Scomposizione di una serie', 'serie-temporali-1'],
            ['Autocorrelazione', 'serie-temporali-2'],
            ['Previsione', 'serie-temporali-3'],
            ['Correlazioni spurie', 'serie-temporali-4']
        ],
        apri: () => import('../serie.js')
    },
    validazione: {
        nome: 'Validazione dei modelli',
        galassia: 'dati',
        stazione: 'impostazione-e-validazione',
        testo: 'Piega una curva finché impara a memoria, dividi l’errore in tre pezzi, fai ruotare le parti, scopri una risposta che trapela.',
        banco: [
            ['Grado di un polinomio', 'impostazione-e-validazione-1'],
            ['Distorsione e varianza', 'impostazione-e-validazione-2'],
            ['Validazione incrociata', 'impostazione-e-validazione-3'],
            ['Fuga di informazione', 'impostazione-e-validazione-4']
        ],
        apri: () => import('../validazione.js')
    },
    classifica: {
        nome: 'Classificazione',
        galassia: 'dati',
        stazione: 'classificazione',
        testo: 'Fai votare i vicini, adatta una probabilità, sposta una soglia fra due errori, leggi duecento cifre scritte a mano.',
        banco: [
            ['Vicini più prossimi', 'classificazione-1'],
            ['Regressione logistica', 'classificazione-2'],
            ['Scelta della soglia', 'classificazione-3'],
            ['Classificazione di cifre', 'classificazione-4']
        ],
        apri: () => import('../classifica.js')
    },
    alberi: {
        nome: 'Alberi ed ensemble',
        galassia: 'dati',
        stazione: 'alberi-ed-ensemble',
        testo: 'Scegli una domanda, fai crescere un albero, chiedi il parere a cento, correggi gli errori uno strato alla volta.',
        banco: [
            ['Scelta di una suddivisione', 'alberi-ed-ensemble-2'],
            ['Albero di decisione', 'alberi-ed-ensemble-1'],
            ['Foresta casuale', 'alberi-ed-ensemble-3'],
            ['Boosting del gradiente', 'alberi-ed-ensemble-4']
        ],
        apri: () => import('../alberi.js')
    },
    margine: {
        nome: 'Margini e kernel',
        galassia: 'dati',
        stazione: 'metodi-kernel',
        testo: 'Allarga la strada fra due classi, solleva i punti per separarli, scegli quanti errori ammettere, prevedi con un’incertezza.',
        banco: [
            ['Margine massimo', 'metodi-kernel-1'],
            ['Trasformazione dei dati', 'metodi-kernel-2'],
            ['Margine morbido', 'metodi-kernel-3'],
            ['Processi gaussiani', 'metodi-kernel-4']
        ],
        apri: () => import('../margine.js')
    },
    raggruppa: {
        nome: 'Raggruppamento',
        galassia: 'dati',
        stazione: 'raggruppamento',
        testo: 'Sposta i centri finché si fermano, sovrapponi campane, taglia un albero di fusioni, segui le zone fitte, conta i gruppi veri.',
        banco: [
            ['Algoritmo delle k medie', 'raggruppamento-1'],
            ['Modelli a miscuglio', 'raggruppamento-2'],
            ['Raggruppamento gerarchico', 'raggruppamento-3'],
            ['Raggruppamento per densità', 'raggruppamento-3', 'densita'],
            ['Scelta del numero di gruppi', 'raggruppamento-4']
        ],
        apri: () => import('../raggruppa.js')
    },
    componenti: {
        nome: 'Componenti principali',
        galassia: 'dati',
        stazione: 'analisi-delle-componenti-principali',
        testo: 'Cerca la direzione più larga, disegna una mappa di vini, rifai una cifra con pochi numeri, stendi una nuvola arrotolata.',
        banco: [
            ['Direzione di massima varianza', 'analisi-delle-componenti-principali-1'],
            ['Scelta del numero di componenti', 'analisi-delle-componenti-principali-3'],
            ['Ricostruzione di un’immagine', 'analisi-delle-componenti-principali-2'],
            ['Riduzione non lineare', 'analisi-delle-componenti-principali-4']
        ],
        apri: () => import('../componenti.js')
    },
    indizi: {
        nome: 'Reti bayesiane',
        galassia: 'dati',
        stazione: 'reti-bayesiane',
        testo: 'Accendi un indizio e guarda cambiare le altre probabilità, segui i cammini aperti, estrai casi, scopri uno stato nascosto.',
        banco: [
            ['Aggiornamento delle probabilità', 'reti-bayesiane-1'],
            ['Cammini aperti e chiusi', 'reti-bayesiane-2'],
            ['Metodi di campionamento', 'reti-bayesiane-3'],
            ['Modello di Markov nascosto', 'reti-bayesiane-4']
        ],
        apri: () => import('../indizi.js')
    },
    neuroni: {
        nome: 'Reti neurali',
        galassia: 'dati',
        stazione: 'gradiente-e-retropropagazione',
        testo: 'Allena una rete su un confine curvo, fai tornare indietro le derivate di un conto, scendi una valle stretta, attraversa trenta strati.',
        banco: [
            ['Addestramento di una rete', 'gradiente-e-retropropagazione-1'],
            ['Retropropagazione', 'gradiente-e-retropropagazione-2'],
            ['Algoritmi di discesa', 'gradiente-e-retropropagazione-3'],
            ['Stabilità del segnale', 'gradiente-e-retropropagazione-4']
        ],
        apri: () => import('../neuroni.js')
    },
    filtri: {
        nome: 'Reti convoluzionali',
        galassia: 'dati',
        stazione: 'reti-convoluzionali',
        testo: 'Fai scorrere una finestra su un’immagine, conta i pesi di una pila di strati, sposta una cifra, guarda che cosa accende una rete.',
        banco: [
            ['Convoluzione', 'reti-convoluzionali-1'],
            ['Equivarianza per traslazioni', 'reti-convoluzionali-2'],
            ['Dimensioni e pesi degli strati', 'reti-convoluzionali-3'],
            ['Mappe di una rete addestrata', 'reti-convoluzionali-4']
        ],
        apri: () => import('../filtri.js')
    },
    attenzione: {
        nome: 'Attenzione e transformer',
        galassia: 'dati',
        stazione: 'transformer',
        testo: 'Taglia le parole in pezzi, guarda una parola che interroga le altre, segui una rete che riconosce un motivo, scrivi un testo una parola alla volta.',
        banco: [
            ['Meccanismo di attenzione', 'transformer-2'],
            ['Scomposizione in token', 'transformer-1'],
            ['Attenzione su due strati', 'transformer-3'],
            ['Generazione di un testo', 'transformer-4']
        ],
        apri: () => import('../attenzione.js')
    },
    genera: {
        nome: 'Modelli generativi',
        galassia: 'dati',
        stazione: 'modelli-generativi',
        testo: 'Tocca un piano e disegna una cifra mai scritta, imita due gobbe con una campana, fai tornare una forma dal rumore, insisti su una richiesta.',
        banco: [
            ['Spazio latente', 'modelli-generativi-1'],
            ['Divergenza nei due versi', 'modelli-generativi-2'],
            ['Modelli di diffusione', 'modelli-generativi-3'],
            ['Generazione guidata', 'modelli-generativi-4']
        ],
        apri: () => import('../genera.js')
    },
    agenti: {
        nome: 'Apprendimento per rinforzo',
        galassia: 'dati',
        stazione: 'apprendimento-per-rinforzo',
        testo: 'Tira leve dai premi sconosciuti, guarda il valore di un arrivo allargarsi in un labirinto, impara un sentiero cadendo, tieni un’asta in piedi.',
        banco: [
            ['Esplorazione e sfruttamento', 'apprendimento-per-rinforzo-1'],
            ['Valore degli stati', 'apprendimento-per-rinforzo-2'],
            ['Q-learning e SARSA', 'apprendimento-per-rinforzo-3'],
            ['Gradiente della strategia', 'apprendimento-per-rinforzo-4']
        ],
        apri: () => import('../agenti.js')
    },
    lente: {
        nome: 'Spiegabilità dei modelli',
        galassia: 'dati',
        stazione: 'spiegabilita-e-limiti',
        testo: 'Chiedi a un modello quali misure usa, dividi il merito di una risposta, inganna una rete con un ritocco invisibile, prova una soglia su due gruppi.',
        banco: [
            ['Importanza delle variabili', 'spiegabilita-e-limiti-1'],
            ['Valori di Shapley', 'spiegabilita-e-limiti-2'],
            ['Esempi avversari', 'spiegabilita-e-limiti-3'],
            ['Criteri di equità', 'spiegabilita-e-limiti-4']
        ],
        apri: () => import('../lente.js')
    }
};
