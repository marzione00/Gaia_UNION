---
id: m03
titolo: Deriva contro selezione, e la coalescenza
sottotitolo: Il prodotto fra popolazione e coefficiente, e lo sguardo all'indietro
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: deriva genetica; probabilità di fissazione; prodotto fra popolazione e coefficiente; coalescenza; antenato comune più recente; allele quasi neutro; teoria neutrale; orologio molecolare; tasso di sostituzione
fonti: M. Kimura, Nature 217, 624 (1968); J. F. C. Kingman, Stochastic Processes and their Applications 13, 235 (1982); Libro della galassia, capitolo «Deriva genetica», sezioni Deriva e selezione, La coalescenza e La teoria neutrale
c-gr: g/9.81
---

La stessa stanza dell'incubatore ospita la seconda tavola, che Eila Rantanen chiama la tavola del confronto, e questo modulo ne ricava le righe.

## Quando la selezione prevale {#prevale}

La probabilità che un allele con coefficiente $s$ si fissi partendo da una singola copia vale

$$u \simeq \frac{1 - \mathrm e^{-2s}}{1 - \mathrm e^{-4Ns}}$$

Il rapporto fra questa probabilità e quella di un allele neutro, pari a $1/2N$, dipende soltanto dal prodotto $S = 4Ns$.

$$\frac{u}{1/2N} \simeq \frac{S}{1-\mathrm e^{-S}}$$

| S = 4Ns | Rapporto rispetto al neutro | Interpretazione |
|---|---|---|
| −10 | 4,5×10⁻⁴ | eliminato quasi sempre |
| −1 | 0,58 | leggermente sfavorito |
| 0 | 1,00 | neutro |
| 1 | 1,58 | leggermente favorito |
| 10 | 10,0 | selezione dominante |
| 100 | 100 | selezione dominante |

Le righe centrali definiscono l'intervallo in cui deriva e selezione competono, cioè quando il prodotto è dell'ordine dell'unità.

::: legge Criterio di prevalenza
Un allele si comporta come neutro quando il prodotto fra quattro volte la dimensione efficace e il coefficiente di selezione è molto minore di uno, e come selezionato quando è molto maggiore.
:::

| Dimensione efficace | Coefficiente sotto cui l'allele è quasi neutro |
|---|---|
| 50 | 0,005 |
| 10³ | 2,5×10⁻⁴ |
| 10⁶ | 2,5×10⁻⁷ |
| 10⁹ | 2,5×10⁻¹⁰ |

La prima riga ha una conseguenza pratica: nelle linee sperimentali del programma qualunque allele con un coefficiente inferiore a mezzo per cento si comporta come neutro, quindi la deriva domina su una fascia larga di effetti.

| Popolazione della colonia | Soglia di neutralità |
|---|---|
| linee parallele, N = 50 | 0,5 % |
| colture di laboratorio, N = 10⁶ | 2,5×10⁻⁵ % |
| riciclo dell'aria, N = 10⁹ | 2,5×10⁻⁸ % |

La terza riga mostra una popolazione in cui anche differenze minime di fitness sono visibili alla selezione, e il confronto con la prima è il contenuto sperimentale del programma.

## La coalescenza {#coalescenza}

Lo stesso processo si descrive guardando all'indietro, dalle copie attuali verso il loro antenato comune.

| Grandezza | Valore atteso |
|---|---|
| tempo in cui due copie coalescono | 2N generazioni |
| tempo in cui tutte le copie di un campione coalescono | circa 4N |
| tempo in cui due copie di un campione grande coalescono | 2N |

La prima riga ha una dimostrazione immediata: due copie hanno probabilità $1/2N$ di coalescere a ogni generazione, quindi il tempo atteso vale l'inverso di quella probabilità.

| Dimensione efficace | Tempo di coalescenza di due copie |
|---|---|
| 50 | 100 generazioni |
| 10³ | 2 000 |
| 10⁶ | 2×10⁶ |
| 10⁴, popolazione umana | 2×10⁴ generazioni, circa 500 000 anni |

L'ultima riga è il valore stimato per l'antenato comune di due copie umane prese a caso, e corrisponde a un tempo molto superiore all'età della nostra specie, perché la coalescenza di un singolo sito precede la formazione della specie.

| Campione | Tempo di coalescenza totale atteso |
|---|---|
| 2 copie | 2N |
| 10 copie | 3,6 N |
| 100 copie | 3,96 N |
| infinite copie | 4 N |

La quarta riga mostra la saturazione: raddoppiare il campione aggiunge pochissimo al tempo totale, perché le coalescenze recenti sono rapide e quelle antiche riguardano poche linee.

## La teoria neutrale {#neutrale}

Se la maggior parte delle sostituzioni è neutra, il tasso con cui si accumulano ha una forma notevole.

Le mutazioni neutre comparse per generazione valgono $2N\mu$, e ciascuna si fissa con probabilità $1/2N$, quindi

$$k = 2N\mu \cdot \frac{1}{2N} = \mu$$

::: legge Tasso di sostituzione neutro
Il tasso di sostituzione eguaglia il tasso di mutazione, indipendentemente dalla dimensione della popolazione.
:::

Il risultato è la base dell'orologio molecolare: la divergenza fra due linee separate da un tempo $t$ vale

$$d = 2\mu t$$

perché le sostituzioni si accumulano in entrambe le linee.

| Tempo di separazione | Divergenza attesa, μ = 10⁻⁹ |
|---|---|
| 10⁶ anni | 2,0×10⁻³ |
| 10⁷ anni | 2,0×10⁻² |
| 10⁸ anni | 0,20 |
| 10⁹ anni | saturazione |

L'ultima riga segnala il limite del metodo: oltre una divergenza di qualche decimo le sostituzioni multiple nello stesso sito nascondono una parte degli eventi, e la relazione lineare cade.

::: figura libro-orologio
{"w":730,"h":135,"items":[{"t":"rect","p":[20,30,200,56],"c":"body","r":4},{"t":"poly","pts":[[20,30],[220,30],[220,86],[20,86]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[120.0,55.0],"s":"mutazioni nuove","c":"force2","size":12},{"t":"text","p":[120.0,69.0],"s":"per generazione: 2Nμ","c":"force2","size":12},{"t":"text","p":[250,64],"s":"×","c":"ax","size":20},{"t":"rect","p":[280,30,200,56],"c":"body","r":4},{"t":"poly","pts":[[280,30],[480,30],[480,86],[280,86]],"close":true,"c":"force4","w":1.6},{"t":"text","p":[380.0,55.0],"s":"probabilità di","c":"force4","size":12},{"t":"text","p":[380.0,69.0],"s":"fissazione: 1/(2N)","c":"force4","size":12},{"t":"text","p":[510,64],"s":"=","c":"ax","size":20},{"t":"rect","p":[540,30,170,56],"c":"body","r":4},{"t":"poly","pts":[[540,30],[710,30],[710,86],[540,86]],"close":true,"c":"force","w":1.6},{"t":"text","p":[625.0,55.0],"s":"sostituzioni per","c":"force","size":12},{"t":"text","p":[625.0,69.0],"s":"generazione: μ","c":"force","size":12},{"t":"text","p":[365,120],"s":"le popolazioni grandi producono più mutazioni, ma ciascuna si fissa più di rado","c":"muted","size":11}]}
---
Perché il tasso di sostituzione neutra è uguale al tasso di mutazione. In una popolazione di $N$ individui compaiono $2N\mu$ mutazioni nuove per generazione, ognuna con probabilità $1/(2N)$ di fissarsi: il prodotto è $\mu$, qualunque sia $N$.
:::

## Il confronto nelle colture {#colture}

| Coltura | Tasso di sostituzione atteso | Misurato |
|---|---|---|
| linee parallele, N = 50 | 1,4×10⁻⁹ | 1,5×10⁻⁹ |
| laboratorio, N = 10⁶ | 1,4×10⁻⁹ | 1,3×10⁻⁹ |
| riciclo dell'aria, N = 10⁹ | 1,4×10⁻⁹ | 0,9×10⁻⁹ |

Le prime due righe confermano l'indipendenza dalla dimensione, e la terza mostra uno scostamento del trentacinque per cento verso il basso.

La spiegazione è la selezione: in una popolazione di un miliardo anche le mutazioni leggermente dannose vengono eliminate, quindi una parte delle sostituzioni attese non avviene e il tasso osservato scende sotto quello di mutazione.

| Popolazione | Frazione delle mutazioni che si comporta da neutra |
|---|---|
| N = 50 | oltre il 99 % |
| N = 10⁶ | 93 % |
| N = 10⁹ | 64 % |

La terza riga è coerente con lo scostamento osservato, e il registro delle linee la riporta come la verifica più diretta della teoria quasi neutra, secondo cui la frazione di mutazioni effettivamente neutre dipende dalla dimensione della popolazione.

## Che cosa la coalescenza permette di stimare {#stimare}

Guardare all'indietro ha un vantaggio pratico: permette di ricavare la dimensione efficace da un campione attuale, senza conoscere la storia della popolazione.

| Grandezza misurabile | Relazione con la dimensione |
|---|---|
| numero di differenze fra due sequenze | 4Nμ |
| numero di siti polimorfici in un campione | cresce con il logaritmo del campione |
| eterozigosi media | 4Nμ/(1+4Nμ) |
| distribuzione delle frequenze alleliche | prevista dalla teoria neutrale |

La prima riga è il metodo più usato: contando le differenze fra due sequenze e conoscendo il tasso di mutazione si ricava il prodotto fra dimensione e tasso, e quindi la dimensione.

| Coltura | Eterozigosi per sito misurata | 4Nμ ricavato | Dimensione efficace stimata |
|---|---|---|---|
| riciclo dell'aria | 0,71 | 2,45 | 4,4×10⁸ |
| laboratorio | 0,0061 | 6,1×10⁻³ | 1,1×10⁶ |
| linee parallele | 0,019 | fuori equilibrio | non stimabile |

La terza riga mostra il limite del metodo: le linee parallele sono troppo giovani rispetto alla propria dimensione per aver raggiunto l'equilibrio fra deriva e mutazione, quindi la formula non si applica e la loro eterozigosi residua va interpretata come accumulo recente invece che come equilibrio.

| Metodo di stima della dimensione efficace | Applicabile a |
|---|---|
| differenze fra sequenze | popolazioni grandi |
| decadimento dell'eterozigosi nel tempo | linee seguite per molte generazioni |
| varianza delle frequenze fra linee parallele | insiemi di linee |
| conteggio diretto delle cellule trasferite | colture di laboratorio |

Le righe due e tre sono quelle che il programma usa per le linee piccole, e la quarta fornisce un controllo indipendente.

| Linea | Dimensione da conteggio | Da varianza delle frequenze | Da decadimento di H |
|---|---|---|---|
| gruppo A | 50 | 47 | 52 |
| gruppo B | 50 | 44 | 49 |
| gruppo C | 200 | 171 | 183 |

Le tre colonne concordano entro il quindici per cento, e gli scostamenti verso il basso delle ultime due sono attesi, perché la dimensione efficace è sempre minore di quella censita quando il numero di discendenti varia fra individui.

Rantanen annota nel registro delle linee che la concordanza fra tre metodi indipendenti è il risultato metodologico di cui il programma va più fiero, perché ciascuno dipende da assunzioni diverse e un errore in una sola di esse sarebbe visibile.

Il registro delle linee aggiunge che la dimensione efficace stimata dalle sequenze è inferiore di circa due volte a quella censita nella coltura di riciclo, e che il divario si spiega con i trasferimenti: ogni passaggio di coltura preleva un campione, quindi impone un collo di bottiglia periodico, e il modulo sui colli di bottiglia mostra come la media armonica ne tenga conto.

## La deriva all'origine della vita {#origine}

La teoria ha un'applicazione che il capitolo sull'origine della vita riprende: in una popolazione di replicatori molto piccola, anche una variante nettamente superiore si perde quasi sempre.

| Dimensione della popolazione di replicatori | Coefficiente sotto cui la variante è neutra |
|---|---|
| 10 | 0,025 |
| 100 | 0,0025 |
| 10³ | 2,5×10⁻⁴ |

La prima riga descrive un compartimento primordiale con poche decine di molecole, dove soltanto un vantaggio superiore al due e mezzo per cento sarebbe visibile alla selezione.

| Grandezza di un compartimento primordiale | Valore stimato |
|---|---|
| volume di una vescicola | 10⁻¹⁵ L |
| concentrazione di RNA | 10⁻⁶ mol/L |
| molecole per vescicola | 600 |
| copie di una data sequenza | da 1 a 10 |

L'ultima riga è il numero che conta: con poche copie per compartimento la deriva domina su qualunque selezione interna, e la selezione efficace agisce fra compartimenti invece che fra molecole.

| Livello | Dimensione efficace | Processo dominante |
|---|---|---|
| molecole in una vescicola | 1-10 | deriva |
| vescicole in uno stagno | 10¹² | selezione |

Il confronto fra le due righe è l'argomento principale a favore della compartimentazione. Essa trattiene il vantaggio di una variante e insieme sposta la selezione a un livello in cui la popolazione è abbastanza numerosa da renderla efficace.

Eila Rantanen annota nel registro che questo è l'unico punto in cui il programma della colonia tocca l'origine della vita, e che il contributo è teorico invece che sperimentale, perché nessuna coltura riproduce una popolazione di dieci individui.

## Perché il criterio usa il prodotto {#prodotto}

Il criterio di prevalenza confronta due spostamenti di natura diversa, e il prodotto nasce da quel confronto.

| Processo | Spostamento per generazione |
|---|---|
| selezione | proporzionale a s, cioè sp(1−p) |
| deriva | proporzionale alla radice di p(1−p)/2N |

Il rapporto fra i due, calcolato a frequenza intermedia, vale

$$\frac{s\,p(1-p)}{\sqrt{p(1-p)/2N}} = s\sqrt{2N\,p(1-p)}$$

che per frequenza vicina a metà è dell'ordine di $s\sqrt{N}$, e il confronto con l'unità dà una soglia che scala come l'inverso della radice della dimensione invece che come il suo inverso.

| Criterio | Soglia |
|---|---|
| confronto fra spostamenti in una generazione | proporzionale a 1/√N |
| confronto fra esiti complessivi | proporzionale a 1/N |

La seconda riga è quella corretta, e la differenza fra le due spiega un errore ricorrente.

| Ragione della differenza | Spiegazione |
|---|---|
| gli spostamenti da deriva si accumulano come radice | su molte generazioni si sommano le varianze |
| gli spostamenti da selezione si accumulano linearmente | ogni generazione aggiunge la stessa quantità |
| su un percorso di durata proporzionale a N | il rapporto guadagna un altro fattore radice di N |

La terza riga completa il conto: il percorso dalla frequenza iniziale alla fissazione dura un tempo proporzionale alla dimensione, quindi la selezione accumula un effetto proporzionale a $sN$ mentre la deriva ne accumula uno proporzionale alla radice di $N$ moltiplicata per la radice del tempo, cioè a $\sqrt{N}\sqrt{N}$.

Il risultato è che il confronto corretto riguarda il prodotto fra dimensione e coefficiente, e il registro delle linee annota che la derivazione intuitiva basata su una sola generazione dà la risposta sbagliata di un fattore radice di N.

## Domande {#esercizi}

::: esercizio Il criterio di prevalenza [base]
In una popolazione di 50 individui efficaci, sotto quale coefficiente un allele si comporta da neutro?
>>> soluzione
Sotto $1/4N = 0{,}005$, cioè mezzo per cento.
:::

::: esercizio Il tasso neutro [medio]
Perché il tasso di sostituzione neutro non dipende dalla dimensione della popolazione?
>>> soluzione
Perché le mutazioni comparse per generazione crescono in proporzione alla dimensione, mentre la probabilità che ciascuna si fissi diminuisce nella stessa proporzione: i due fattori si semplificano e resta il solo tasso di mutazione.
:::

::: esercizio Lo scostamento nelle popolazioni grandi [avanzato]
Perché il tasso misurato nella popolazione da un miliardo è inferiore a quello di mutazione?
>>> soluzione
Perché in una popolazione molto grande la soglia di neutralità è bassissima, pari a un quarto dell'inverso della dimensione, quindi soltanto le mutazioni con effetto inferiore a due decimi di miliardesimo si comportano da neutre. Tutte le altre, pur avendo effetti minuscoli, vengono eliminate dalla selezione e non contribuiscono alle sostituzioni.
:::
