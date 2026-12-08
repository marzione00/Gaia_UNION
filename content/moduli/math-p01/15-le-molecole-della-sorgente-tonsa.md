---
id: m15
titolo: Le molecole della sorgente Tonsa
sottotitolo: Ai bordi di una sorgente calda, le molecole di RNA dei microrganismi si ripiegano formando coppie di basi che non si incrociano; i ripiegamenti contati come scritture di parentesi, i numeri di Catalan e quelli di Motzkin, i vincoli chimici che riducono il conteggio e le coppie più stabili che prevalgono dove l'acqua è più calda
tipo: ponte
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: numeri di Catalan; corrispondenza biunivoca; definizione ricorsiva; cammini di Dyck e principio di riflessione; serie formali
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafo «Parentesi, cammini e alberi: i numeri di Catalan»; per la combinatoria delle strutture secondarie dell'RNA, i lavori di Michael Waterman a partire dal 1978; per la relazione fra coppie G–C e temperatura di crescita, gli studi sull'RNA ribosomiale dei procarioti, fra cui Galtier e Lobry (1997)
---
## Anelli di colore {#anelli}

La Scaturigo Tonsa è una pozza d'acqua calda larga una trentina di metri, in una conca di depositi minerali. L'aria densa del pianeta alza il punto di ebollizione dell'acqua ben oltre i cento gradi, e al centro della pozza l'acqua è vicina a bollire; verso il bordo si raffredda, fino alla temperatura dell'aria. Lungo questo cammino di temperature, tappeti di microrganismi diversi formano anelli di colore, ciascuno abitato da organismi adatti a un intervallo di temperatura. Il centro, troppo caldo per qualunque organismo che usa la luce, resta azzurro.

Adelmo Sabbatini preleva campioni dagli anelli per l'avamposto della colonia {{colonia}}. Vuole capire come le molecole di questi organismi resistano al calore. Fra le molecole che studia ci sono gli RNA, catene di basi che si ripiegano su sé stesse, e Taoni gli chiede in quanti modi una catena possa ripiegarsi.

## Una catena che si ripiega {#catena}

Un RNA è una catena di basi di quattro tipi, indicati con A, U, G e C. La catena è flessibile, e alcune basi lontane lungo la catena possono accoppiarsi, unite da legami deboli: A con U, G con C e, meno stabilmente, G con U. L'insieme delle coppie che si formano si chiama struttura secondaria della molecola, e da essa dipende in gran parte la forma che la molecola assume.

Adelmo disegna la catena come una fila di punti numerati da sinistra a destra, e ogni coppia come un arco che unisce due punti. Nelle strutture più comuni gli archi restano separati o uno dentro l'altro, senza incroci. Se la base 2 è accoppiata con la 9, nessuna base fra 2 e 9 si accoppia con una base fuori da quel tratto. Le strutture con archi incrociati esistono, e i biologi le chiamano pseudonodi, ma sono più rare e si trattano a parte.

## Archi e parentesi {#parentesi}

Cesira Bellincioni riconosce subito la struttura. A ogni base accoppiata con una base più a destra si associa una parentesi aperta, a ogni base accoppiata con una più a sinistra una parentesi chiusa. Poiché gli archi non si incrociano, la scrittura che si ottiene è una scrittura di parentesi corretta, e viceversa ogni scrittura corretta descrive una struttura con archi che non si incrociano. È una corrispondenza biunivoca, la stessa che collegava le parentesi ai cammini di Dyck.

In un primo modello semplificato ogni base è accoppiata, e qualunque coppia è ammessa. Una catena di $2n$ basi ha allora tante strutture quante le scritture corrette di $n$ coppie, cioè il numero di Catalan $C_n$: con sei basi le strutture sono $C_3=5$, con venti basi $C_{10}=16\,796$.

Nelle molecole vere molte basi restano libere. Taoni propone di indicarle con un punto: una struttura diventa una scrittura di parentesi e punti, con le parentesi corrette. Per contarle si guarda la prima base. Se è libera, il resto della catena è una struttura qualsiasi con una base in meno. Se è accoppiata con la base $k+2$, la catena si divide in due tratti, quello interno all'arco, di $k$ basi, e quello che segue, e ciascuno è una struttura per conto proprio. Indicando con $M_n$ il numero di strutture di una catena di $n$ basi, con $M_0=M_1=1$, si ottiene
$$M_{n+1}=M_n+\sum_{k=0}^{n-1}M_k\,M_{n-1-k}.$$
I valori sono 1, 1, 2, 4, 9, 21, 51, 127, 323: sono i numeri di Motzkin. Con sei basi le strutture salgono da 5 a 51.

## La stessa scomposizione dei telai {#scomposizione}

Cesira fa notare che la ricorrenza ha la stessa forma di quella dei telai delle serre di Rilo, con un termine in più per la base libera. La scomposizione in un tratto interno e un tratto che segue è quella della scrittura $(A)\,B$. Nazzareno Pagliarani aggiunge che proprio questa scomposizione rende possibile prevedere, con un calcolatore, quale struttura una molecola assumerà. Fra tutte le strutture si cerca quella con l'energia più bassa, e il calcolo si organizza come la ricorrenza: la struttura migliore di un tratto si costruisce dalle strutture migliori dei tratti più piccoli. Senza archi incrociati il calcolo richiede un tempo che cresce come una potenza del numero di basi; con gli pseudonodi il problema diventa molto più difficile. Lo studio combinatorio di queste strutture fu avviato alla fine degli anni Settanta da Michael Waterman e dai suoi collaboratori.

## Ciò che il conteggio trascura {#chimica}

Il conteggio dei numeri di Motzkin ammette strutture impossibili per la chimica. Una base è incapace di accoppiarsi con la sua vicina immediata, perché la catena si piega meno stretta di così, e ogni arco deve racchiudere un anello di almeno tre basi libere. Con questo vincolo una catena di sei basi ha soltanto quattro strutture, compresa quella senza coppie: la prima base con la quinta, la prima con la sesta, la seconda con la sesta. Per dieci basi le strutture scendono da 2188 a 65. Le regole di accoppiamento, A con U e G con C, riducono ancora il numero, e dipendono dalla sequenza della molecola.

Taoni nota che il modello combinatorio dà un limite superiore, valido per ogni sequenza: nessuna molecola di sei basi può avere più di 51 strutture. Le regole chimiche selezionano, fra quelle, le strutture possibili per una sequenza particolare.

## Il caldo e le coppie più forti {#caldo}

Adelmo torna alla sua domanda. Una coppia G–C è tenuta insieme da tre legami a idrogeno, una coppia A–U da due, e le regioni dove molte coppie G–C si susseguono sono più stabili. Negli RNA ribosomiali dei procarioti, gli studi comparativi hanno trovato che la proporzione di G e C nelle regioni accoppiate cresce con la temperatura di crescita ottimale dell'organismo. La composizione dell'intero genoma, invece, è priva di questa relazione: è nelle parti che si ripiegano che il caldo seleziona coppie più forti. Adelmo vuole verificare se i microrganismi degli anelli interni della sorgente seguano la stessa regola.

## Che cosa resta {#bilancio}

Le strutture secondarie dell'RNA senza archi incrociati corrispondono alle scritture di parentesi e punti. Con ogni base accoppiata si contano con i numeri di Catalan, con basi libere con i numeri di Motzkin, e la ricorrenza viene dalla stessa scomposizione in un tratto interno e uno successivo. La stessa scomposizione permette di cercare la struttura più stabile con un calcolo efficiente. I vincoli chimici riducono il conteggio, che resta un limite superiore valido per ogni sequenza. Adelmo etichetta i campioni con la temperatura dell'anello da cui vengono.

## Domande di controllo {#controllo}

::: esercizio Otto basi accoppiate [medio]
Quante strutture con tutte le basi accoppiate e archi che non si incrociano ha una catena di otto basi? Scrivine due con le parentesi.
>>> soluzione
$C_4=14$. Per esempio $(((())))$ e $()()()()$.
:::

::: esercizio Il numero di Motzkin per sette basi [medio]
Calcola $M_7$ con la ricorrenza, sapendo che $M_0,\dots,M_6$ valgono 1, 1, 2, 4, 9, 21, 51.
>>> soluzione
$M_7=M_6+(M_0M_5+M_1M_4+M_2M_3+M_3M_2+M_4M_1+M_5M_0)=51+(21+9+8+8+9+21)=51+76=127$.
:::

::: esercizio Gli archi incrociati [medio]
In una catena di quattro basi, le coppie 1–3 e 2–4 formano archi che si incrociano. Perché questa struttura non corrisponde a una scrittura di parentesi corretta?
>>> soluzione
La scrittura «apre, apre, chiude, chiude», cioè $(())$, accoppia la chiusura in 3 con l'ultima parentesi ancora aperta, quella in 2, e descrive le coppie 2–3 e 1–4. In una scrittura di parentesi ogni chiusura si accoppia con l'ultima apertura libera, e due archi incrociati violano proprio questa regola.
:::
