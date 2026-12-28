/** I laboratori di Cogitastra, la galassia dei dati. */
export const DATI = {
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
        apri: () => import('../dati.js')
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
        apri: () => import('../stime.js')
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
        apri: () => import('../intervalli.js')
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
        apri: () => import('../verifica.js')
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
        apri: () => import('../regressione.js')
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
        apri: () => import('../varianza.js')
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
        apri: () => import('../serie.js')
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
        apri: () => import('../validazione.js')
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
        apri: () => import('../classifica.js')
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
        apri: () => import('../alberi.js')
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
        apri: () => import('../margine.js')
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
        apri: () => import('../raggruppa.js')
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
        apri: () => import('../componenti.js')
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
        apri: () => import('../indizi.js')
    },
    neuroni: {
        nome: 'Neuroni',
        galassia: 'dati',
        stazione: 'gradiente-e-retropropagazione',
        testo: 'Allena una rete su un confine curvo, fai tornare indietro le derivate di un conto, scendi una valle stretta, attraversa trenta strati.',
        banco: [
            ['Una rete', 'gradiente-e-retropropagazione-1'],
            ['Il conto all’indietro', 'gradiente-e-retropropagazione-2'],
            ['La discesa', 'gradiente-e-retropropagazione-3'],
            ['Molti strati', 'gradiente-e-retropropagazione-4']
        ],
        apri: () => import('../neuroni.js')
    },
    filtri: {
        nome: 'Filtri',
        galassia: 'dati',
        stazione: 'reti-convoluzionali',
        testo: 'Fai scorrere una finestra su un’immagine, conta i pesi di una pila di strati, sposta una cifra, guarda che cosa accende una rete.',
        banco: [
            ['La finestra', 'reti-convoluzionali-1'],
            ['La cifra spostata', 'reti-convoluzionali-2'],
            ['La pila', 'reti-convoluzionali-3'],
            ['Le mappe', 'reti-convoluzionali-4']
        ],
        apri: () => import('../filtri.js')
    },
    attenzione: {
        nome: 'Attenzione',
        galassia: 'dati',
        stazione: 'transformer',
        testo: 'Taglia le parole in pezzi, guarda una parola che interroga le altre, segui una rete che riconosce un motivo, scrivi un testo una parola alla volta.',
        banco: [
            ['Ogni parola interroga', 'transformer-2'],
            ['I pezzi', 'transformer-1'],
            ['Un motivo che torna', 'transformer-3'],
            ['Una parola alla volta', 'transformer-4']
        ],
        apri: () => import('../attenzione.js')
    },
    genera: {
        nome: 'Generare',
        galassia: 'dati',
        stazione: 'modelli-generativi',
        testo: 'Tocca un piano e disegna una cifra mai scritta, imita due gobbe con una campana, fai tornare una forma dal rumore, insisti su una richiesta.',
        banco: [
            ['Il piano delle cifre', 'modelli-generativi-1'],
            ['Coprire o scegliere', 'modelli-generativi-2'],
            ['Dal rumore', 'modelli-generativi-3'],
            ['La richiesta', 'modelli-generativi-4']
        ],
        apri: () => import('../genera.js')
    },
    agenti: {
        nome: 'Agenti',
        galassia: 'dati',
        stazione: 'apprendimento-per-rinforzo',
        testo: 'Tira leve dai premi sconosciuti, guarda il valore di un arrivo allargarsi in un labirinto, impara un sentiero cadendo, tieni un’asta in piedi.',
        banco: [
            ['Le leve', 'apprendimento-per-rinforzo-1'],
            ['Il labirinto', 'apprendimento-per-rinforzo-2'],
            ['Il precipizio', 'apprendimento-per-rinforzo-3'],
            ['L’asta', 'apprendimento-per-rinforzo-4']
        ],
        apri: () => import('../agenti.js')
    },
    lente: {
        nome: 'Lente',
        galassia: 'dati',
        stazione: 'spiegabilita-e-limiti',
        testo: 'Chiedi a un modello quali misure usa, dividi il merito di una risposta, inganna una rete con un ritocco invisibile, prova una soglia su due gruppi.',
        banco: [
            ['Quali misure contano', 'spiegabilita-e-limiti-1'],
            ['Dividere il merito', 'spiegabilita-e-limiti-2'],
            ['Il ritocco', 'spiegabilita-e-limiti-3'],
            ['Due gruppi', 'spiegabilita-e-limiti-4']
        ],
        apri: () => import('../lente.js')
    }
};
