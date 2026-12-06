---
id: m17
titolo: Le parole delle reti e dei bilanci
sottotitolo: Glossario ragionato dei termini incontrati nei moduli del pianeta, dal grafo pesato alla strategia dominata, con il significato di ogni termine, un esempio preso dai luoghi visitati e l'uso scorretto da evitare
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: grafo pesato e matrice laplaciana; matrice di incidenza e fattorizzazione del laplaciano; legge di Ohm e legge dei nodi di Kirchhoff; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo; passeggiata casuale e probabilità di arrivo; tempo medio di arresto; energia di Dirichlet e potenza dissipata; matrice di composizione e bilanciamento; vettore stechiometrico e nucleo; avanzamento di reazione e reagente limitante; bilancio della carica; quantità conservate e nucleo sinistro; flussi stazionari e nucleo destro; strategia mista e garanzia; teorema minimax e valore del gioco; dualità della programmazione lineare; indifferenza sul supporto e dominanza
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi da «Vertici, archi e bilanci locali» a «Simmetria e limiti dell'interpretazione»
---
Alla fine del percorso i tecnici della colonia {{colonia}} hanno chiesto alla scuola un elenco di termini da affiggere nella sala centrale, accanto allo schema della rete elettrica. Rosalinda Sanfelice ha affidato il lavoro a Corradino Scarpellini con una regola precisa: ogni voce deve dire che cosa significa il termine, mostrarlo in uno dei luoghi visitati e indicare l'errore che si commette più spesso usandolo. Valdemaro Ugolini e Guendalina Carandini hanno riletto le voci delle loro discipline.

## Come sono ordinate le voci {#ordine}

Le trenta voci sono divise in cinque gruppi di sei. Il primo raccoglie i termini con cui una rete diventa un grafo e una matrice; il secondo quelli dei potenziali e delle passeggiate casuali; il terzo quelli del bilanciamento chimico. Il quarto gruppo riunisce le grandezze che si conservano e i principi di minimo, il quinto i termini dei giochi a somma zero. All'interno di ogni gruppo le voci seguono l'ordine in cui compaiono nei moduli.

## La rete come grafo {#grafo}

**Grafo pesato.** Un insieme di vertici collegati da archi, ciascuno con un numero positivo detto peso. Nella rete dei cavi della colonia i vertici sono i quadri e le cassette, i pesi le conduttanze. Il disegno del grafo è libero: le distanze sulla pagina non contano, contano soltanto i collegamenti e i loro pesi.

**Conduttanza.** Il reciproco della resistenza di un tratto di rete, misurato in siemens; nell'analogia delle vasche di Dape corrisponde alla larghezza di un tubo. Due tratti in parallelo sommano le conduttanze, due tratti in serie le resistenze; confondere le due regole è l'errore più comune.

**Matrice laplaciana.** La matrice con il peso totale di ogni vertice sulla diagonale e i pesi degli archi, cambiati di segno, fuori dalla diagonale. Le sue righe hanno somma zero, e il prodotto con un vettore di valori dà lo sbilanciamento di ogni vertice rispetto ai vicini. Non è invertibile, perché ogni vettore costante sta nel suo nucleo.

**Matrice di incidenza.** La matrice con una colonna per arco, che vale $+1$ nel vertice di partenza e $-1$ in quello di arrivo. Con la matrice diagonale dei pesi scompone la laplaciana nel prodotto $DCD^T$. Il verso scelto per gli archi è una convenzione, e la laplaciana non dipende da esso.

**Legge di Ohm.** La proporzionalità fra la corrente in un conduttore e la differenza di potenziale ai suoi capi. Vale per i cavi della colonia e per i resistori del cubo del faro Arli. Un diodo la viola, e così l'aria nelle gallerie della miniera Moel, dove la caduta di pressione cresce con il quadrato della portata.

**Legge dei nodi.** La regola di Kirchhoff per cui, in un nodo dove nulla si accumula, la somma delle correnti uscenti è zero. Esprime una conservazione, della carica nei cavi, dell'acqua nelle vasche, dell'aria nelle gallerie. Ai capi collegati a un generatore la legge cambia, perché lì la corrente entra dall'esterno.

## Potenziali e passeggiate {#potenziali}

**Bordo.** L'insieme dei vertici in cui i valori sono imposti dall'esterno, come i due quadri collegati al generatore di prova. Gli altri vertici sono interni. Una parte della rete che non tocca il bordo lascia i propri valori indeterminati, come il tratto isolato del relitto Arne.

**Funzione armonica.** Una funzione sui vertici che in ogni vertice interno vale la media pesata dei vicini. I potenziali di una rete di resistori e le probabilità di arrivo di una passeggiata sono funzioni armoniche. L'aggettivo riguarda soltanto i vertici interni: sul bordo la funzione può assumere qualunque valore assegnato.

**Principio del massimo.** La proprietà per cui una funzione armonica su una rete connessa raggiunge massimo e minimo sul bordo. Garantisce che i potenziali interni stiano fra quelli imposti ai capi, e che il problema con valori al bordo abbia una sola soluzione. Un potenziale interno fuori da quell'intervallo rivela un errore di calcolo.

**Resistenza efficace.** Il rapporto fra la differenza di potenziale imposta a due vertici e la corrente totale che la rete lascia passare. Per la rete della colonia vale $5/7$ di ohm, meno di quella di ogni singolo percorso. Non si ottiene sommando le resistenze lungo un cammino, perché la corrente si divide fra tutti i percorsi.

**Probabilità di arrivo.** La probabilità che una passeggiata casuale raggiunga una parte del bordo prima di un'altra. Soddisfa le stesse equazioni dei potenziali: sul cubo del faro vale $3/5$ partendo da un vicino del vertice di arrivo. Confonderla con la probabilità del primo passo trascura tutti i cammini che arrivano più tardi.

**Tempo medio di arresto.** Il numero medio di passi che una passeggiata compie prima di raggiungere il bordo. Si calcola con equazioni simili a quelle delle probabilità, con un termine 1 per il passo compiuto. È un numero di passi, e diventa un tempo soltanto se il modello assegna una durata a ciascun passo.

## Atomi e reazioni {#reazioni}

**Matrice di composizione.** La matrice con una riga per elemento e una colonna per specie, che conta gli atomi di ogni elemento in una molecola di ogni specie. Le sue colonne descrivono le specie; le reazioni compaiono soltanto con i vettori stechiometrici. Cambiare un pedice in una formula equivale a cambiare una colonna, cioè a parlare di un'altra sostanza.

**Vettore stechiometrico.** Il vettore dei coefficienti di una reazione, negativi per le specie consumate e positivi per quelle prodotte. Una reazione è bilanciata quando il suo vettore sta nel nucleo della matrice di composizione. Il nucleo contiene i due versi di ogni reazione; il segno lo sceglie chi descrive il processo.

**Riga della carica.** La riga aggiunta alla matrice di composizione con il numero di carica di ogni specie, necessaria quando nella reazione compaiono ioni. Nelle vasche delle serre di Tose esclude una falsa nitrificazione che bilancia gli atomi e crea cariche dal nulla. A differenza dei conteggi degli atomi, le sue entrate possono essere negative.

**Avanzamento.** La grandezza, misurata in moli, che dice di quanto una reazione è proceduta: le quantità diventano $n=n_0+\nu\xi$. Non tutti i valori sono ammessi, perché nessuna quantità può diventare negativa. Raggiungere il massimo consentito è un'ipotesi in più, che la stechiometria da sola non garantisce.

**Reagente limitante.** La specie che si esaurisce per prima e fissa l'avanzamento massimo. Nel forno della miniera Tosol è l'idrogeno, che consente circa 370 chilogrammi di ferro al giorno contro i 420 permessi dal minerale. Sommare le moli di specie diverse, invece di confrontarle con i coefficienti, porta a risposte sbagliate.

**Matrice stechiometrica.** La matrice con una riga per specie e una colonna per reazione, che raccoglie i vettori stechiometrici di un insieme di reazioni. Se ogni reazione è bilanciata, il prodotto con la matrice di composizione è nullo. Va distinta dalla matrice di composizione, che ha per righe gli elementi e per colonne le specie.

## Conservazioni e minimi {#conservazioni}

**Quantità conservata.** Una combinazione delle quantità delle specie che nessuna reazione ammessa può cambiare; i suoi coefficienti formano il nucleo sinistro della matrice stechiometrica. Gli atomi di ogni elemento e la massa totale sono sempre conservati in un sistema chiuso. In un sistema aperto, come la pozza della sorgente Mifen, servono termini di ingresso e di uscita.

**Flusso stazionario.** Una combinazione di velocità di reazione che lascia invariate tutte le specie, cioè un vettore del nucleo destro della matrice stechiometrica. Nella serra chiusa fotosintesi e respirazione alla stessa velocità mantengono costante l'aria. Un flusso nel nucleo è possibile per il bilancio, e resta da verificare con la cinetica.

**Energia di Dirichlet.** La metà della somma, sugli archi, delle conduttanze per i quadrati delle differenze di potenziale. Con un volt applicato il suo doppio è la potenza dissipata, e il potenziale vero la rende minima fra tutti quelli con gli stessi valori al bordo. Il nome tradizionale inganna, perché si tratta della metà di una potenza.

**Monotonia della resistenza.** Il risultato per cui aggiungere un arco o aumentare una conduttanza non può far crescere la resistenza efficace. Segue dal principio di minimo, ed è il motivo per cui entrambe le proposte discusse presso le serre di Lover migliorano la rete. Riguarda la rete intera: un singolo ramo, come il fronte della miniera Moel, può perdere corrente o aria.

**Sovrapposizione.** La proprietà delle reti lineari per cui la somma di due soluzioni è la soluzione con la somma dei dati. Permette di scomporre un problema in problemi più semplici. Cade con le leggi non lineari, come quella degli sfioratori delle terrazze di Dape o quella quadratica delle gallerie.

**Ricorrenza.** La proprietà di una passeggiata su una rete infinita che torna quasi certamente al punto di partenza. Secondo il teorema di Pólya vale sui reticoli in una e in due dimensioni, mentre in tre la passeggiata può perdersi. Nella rete elettrica corrisponde a una resistenza infinita fra un punto e l'infinito.

## Giochi e garanzie {#giochi}

**Gioco a somma zero.** Un gioco fra due giocatori in cui ciò che uno guadagna l'altro lo perde, come i rigori del monolite Algi con la probabilità di gol. Molte situazioni reali hanno invece esiti che migliorano o peggiorano insieme, come il falco e la colomba, e richiedono altri strumenti.

**Strategia mista.** Una distribuzione di probabilità sulle mosse, con l'estrazione tenuta segreta all'avversario. Il tiratore che calcia a sinistra una volta su tre si garantisce il 70 per cento di gol contro qualunque portiere. La garanzia riguarda la media su molti tentativi e svanisce se l'avversario osserva l'estrazione.

**Valore del gioco.** Il numero che la migliore garanzia del primo giocatore e il miglior limite del secondo raggiungono insieme quando si usano strategie miste. Il teorema minimax di von Neumann assicura che esista in ogni gioco finito a somma zero. Con le sole scelte fisse i due numeri possono restare diversi.

**Dualità.** La relazione fra due problemi di programmazione lineare in cui ogni soluzione ammissibile dell'uno fornisce un limite per l'altro. Nei giochi, la garanzia del primo giocatore non supera mai il limite del secondo, e all'ottimo i due coincidono. Un certificato di un giocatore è dunque una prova valida contro tutte le scelte dell'altro.

**Supporto.** L'insieme delle mosse usate con probabilità positiva in una strategia ottima. Ognuna di esse rende esattamente il valore del gioco contro la strategia ottima dell'avversario. Imporre la stessa condizione anche alle mosse escluse può produrre probabilità negative, come nelle schede dell'avamposto Nepa.

**Strategia dominata.** Una mossa che rende strettamente meno di un'altra, o di una miscela di altre, contro ogni scelta dell'avversario. Una strategia ottima non le assegna mai probabilità positiva, come il tiro centrale alto dei rigori. Riconoscere le mosse dominate riduce il gioco prima di calcolare le miscele.

## Per verificare le voci {#verifica}

::: esercizio Riconoscere la voce [base]
Indica quale voce del glossario descrive ciascuna situazione: una pedina che parte da un vertice e si ferma quando tocca uno dei due capi della rete; un numero che nessuna reazione della serra chiusa può cambiare; una mossa che non conviene mai usare.
>>> soluzione
La prima situazione riguarda la probabilità di arrivo e il tempo medio di arresto, a seconda della domanda posta sulla passeggiata. La seconda è una quantità conservata, per esempio il numero totale di atomi di carbonio. La terza è una strategia dominata, che una strategia ottima non usa.
:::

::: esercizio Correggere una frase [base]
Correggi la frase seguente: «La resistenza efficace fra due quadri si ottiene sommando le resistenze dei cavi lungo il percorso più breve».
>>> soluzione
La resistenza efficace è il rapporto fra la differenza di potenziale imposta ai due quadri e la corrente totale che la rete lascia passare. La corrente si divide fra tutti i percorsi, quindi la resistenza efficace è minore o uguale a quella di ogni singolo percorso, e coincide con la somma lungo un cammino soltanto se quel cammino è l'unico collegamento.
:::
