---
id: m18
titolo: Dove la costante smette di essere costante
sottotitolo: Attività, soluzioni concentrate e altri limiti del modello
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:affioramento
concetti: attività; stato standard; costante di equilibrio; equilibrio eterogeneo; prodotto di solubilità; condizione di equilibrio
fonti: P. Debye, E. Hückel, Zur Theorie der Elektrolyte, Physikalische Zeitschrift 24 (1923) 185-206; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2ª edizione, CRC Press, 1991, capitolo 3; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitolo 3; Libro della galassia, capitolo «Equilibrio chimico», sezione «Errori frequenti»
---

## Il primo limite: le soluzioni concentrate {#concentrate}

La legge dell'azione di massa scritta con le concentrazioni funziona nelle soluzioni diluite e si scosta dai dati quando le concentrazioni crescono. Il fenomeno è generale e ha una causa precisa.

Gli ioni in soluzione si attraggono e si respingono a distanza, e ciascuno si circonda di una nuvola di ioni di carica opposta. La nuvola scherma la carica, e lo ione si comporta come se fosse presente in quantità minore di quella effettiva. La grandezza che descrive il comportamento effettivo è l'attività, legata alla concentrazione dal coefficiente di attività:

$$a_i = \gamma_i\,\frac{c_i}{c^\circ} .$$

Nelle soluzioni molto diluite $\gamma$ tende a uno, e la costante scritta con le concentrazioni coincide con quella termodinamica. A forza ionica 0,1 molari i coefficienti degli ioni monovalenti valgono circa 0,78 e quelli dei bivalenti circa 0,36, con scostamenti della costante apparente di un fattore due o tre.

La forza ionica si calcola come

$$I = \frac{1}{2}\sum_i c_i z_i^2 ,$$

dove $z_i$ è la carica di ciascuno ione, e per le acque delle sorgenti vale fra 0,04 e 0,11 molari, cioè nella regione in cui le correzioni contano.

## Il secondo limite: le costanti apparenti {#apparenti}

Nella pratica la correzione completa è laboriosa, e si usa una scorciatoia: si misura la costante nelle condizioni di lavoro e la si usa in quelle condizioni, chiamandola costante apparente o condizionale.

La scorciatoia funziona a tre condizioni, e il registro le elenca.

La forza ionica deve restare entro il venti per cento di quella in cui la costante è stata misurata, perché i coefficienti dipendono da essa.

La composizione ionica deve essere simile, perché la legge di Debye-Hückel estesa dipende dalla dimensione degli ioni oltre che dalla carica, e un'acqua ricca di solfati si comporta diversamente da una ricca di cloruri a pari forza ionica.

La temperatura deve essere quella di misura, o la dipendenza dalla temperatura deve essere nota.

Fuori da queste condizioni una costante apparente va rimisurata, e questa è la ragione per cui la spedizione ha determinato la costante dell'acido carbonico nelle acque locali invece di usare quella tabulata.

## Il terzo limite: i solidi impuri {#solidi}

L'attività unitaria dei solidi vale per i solidi puri, e il travertino delle terrazze non lo è.

Il deposito contiene magnesio in sostituzione del calcio, in frazione variabile fra il due e il nove per cento, e un carbonato misto è una soluzione solida. La sua attività, rispetto alla calcite pura, è minore di uno, e il prodotto di solubilità apparente ne risulta modificato.

L'effetto si misura: campioni di travertino con il nove per cento di magnesio hanno mostrato una solubilità superiore del venti per cento a quella della calcite pura. Per i conti sulle terrazze la correzione è dello stesso ordine delle altre incertezze, e per i conti sulle incrostazioni nelle tubazioni si può trascurare, perché lì il solido che precipita è quasi puro.

Un secondo caso riguarda la forma cristallina. Il carbonato di calcio esiste come calcite e come aragonite, con prodotti di solubilità diversi di un fattore 1,5. Un deposito di aragonite e uno di calcite in equilibrio con la stessa acqua danno concentrazioni diverse, e l'aragonite si trasforma lentamente in calcite, che è la forma stabile. Un sistema con due forme solide presenti non è quindi all'equilibrio, anche se sembra fermo.

## Il quarto limite: gli equilibri accoppiati {#accoppiati}

Un sistema reale contiene molti equilibri che condividono le stesse specie, e trattarne uno alla volta dà risultati sbagliati.

Le acque delle sorgenti ne contengono almeno sei: le due dissociazioni dell'acido carbonico, l'autoprotolisi dell'acqua, la dissoluzione della calcite, la formazione di coppie ioniche fra calcio e bicarbonato, e lo scambio con l'anidride carbonica dell'aria.

Risolvere il sistema richiede di imporre tutte le condizioni di equilibrio insieme ai bilanci di massa e alla condizione di elettroneutralità, e si arriva a un sistema di equazioni non lineari che si risolve per via numerica. Tomás Enquist usa un programma che la spedizione ha scritto, e il registro riporta un avvertimento: il programma restituisce una soluzione anche quando una delle costanti è sbagliata, e l'unico controllo è il confronto con una misura indipendente.

## Il quinto limite: che cosa l'equilibrio non dice {#tace}

Il limite più importante è quello che il modulo sul ponte con la cinetica ha già enunciato, e vale la pena di ripeterlo fra i limiti.

Una costante di equilibrio favorevole dice che la trasformazione è possibile, senza dire che avvenga in un tempo utile. Le acque sovrasature delle terrazze ne sono l'esempio: il quoziente supera la costante di sette volte, e il sistema resta in quello stato per tutto il tempo che l'acqua impiega a percorrere i gradini.

La conclusione pratica è che un calcolo di equilibrio stabilisce un limite, e la domanda su quanto il sistema reale vi si avvicini richiede una misura o un calcolo cinetico. Il registro degli equilibri riporta in copertina la frase che Núria ha scelto: la costante dice che cosa è permesso, e permesso non significa fatto.

## Domande {#esercizi}

::: esercizio La forza ionica [medio]
Calcola la forza ionica di una soluzione 0,020 molari in cloruro di calcio.
>>> soluzione
Il calcio è 0,020 molari con carica 2, il cloruro 0,040 molari con carica 1. $I = \frac{1}{2}(0{,}020 \times 4 + 0{,}040 \times 1) = 0{,}060$ molari.
:::

::: esercizio La costante apparente trasferita [medio]
Perché una costante apparente misurata in un'acqua non si può usare in un'altra con forza ionica doppia?
>>> soluzione
Perché i coefficienti di attività dipendono dalla forza ionica, e la costante apparente li incorpora. Cambiando la forza ionica cambiano i coefficienti e quindi il valore della costante apparente.
:::

::: esercizio Calcite e aragonite [avanzato]
Un deposito contiene sia calcite sia aragonite. Perché il sistema non può essere all'equilibrio?
>>> soluzione
Perché le due forme hanno prodotti di solubilità diversi, quindi non possono essere entrambe in equilibrio con la stessa soluzione. L'aragonite, meno stabile, si trasforma lentamente in calcite, e fino ad allora il sistema è soltanto apparentemente fermo.
:::

::: esercizio Il programma che risponde sempre [avanzato]
Quale precauzione richiede l'uso di un programma che risolve sistemi di equilibri accoppiati?
>>> soluzione
Il confronto con almeno una misura indipendente, perché il programma fornisce una soluzione coerente con le costanti che gli sono state date, anche quando una di esse è sbagliata.
:::
