---
id: m11
titolo: Cinque radici al faro Toto
sottotitolo: Fra i ruderi di un faro radio, un dialogo su un'equazione di quinto grado: i candidati razionali che falliscono, la regola di Cartesio che limita le radici positive e negative, i cambi di segno che le localizzano, il teorema fondamentale che le conta, le coppie coniugate che spiegano le radici mancanti e una formula che per questa equazione non esiste
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:faro
concetti: criterio delle radici razionali; regola dei segni di Cartesio; teorema fondamentale dell'algebra; fattori quadratici irriducibili; zeri di un polinomio; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Radici razionali e fattori quadratici», con il sottoparagrafo «Un criterio da usare entro i suoi limiti», ed esercizi svolti A.04, A.05 e A.11; il dialogo è di fantasia
---
## La scena {#scena}

Il Pharus Toto guidava le navi della prima spedizione verso il sito di {{colonia}}, a 1,7 km dalla base attuale. Crollò ventisette anni fa, quando la colonia accese il proprio faro, e nessuno lo ha più rimesso in piedi. Fra le lamiere del traliccio sono rimaste bobine di rame, e Tiberio Sangalli è salito a recuperarne alcune per l'avamposto. Con lui sono venuti Graziella Ingrassia, Ilde Vaccari e Tamaru, che doveva consegnare a Tiberio le misure del fiume. Seduti sul basamento del faro, mentre aspettano che il rover torni a prenderli, Graziella scrive un'equazione sul taccuino.

## Il dialogo {#dialogo}

**Graziella.** Ecco un polinomio: $x^5-6x+3$. Quante radici reali ha, e dove stanno?

**Ilde.** Comincio dai candidati razionali. Il coefficiente principale è 1 e il termine noto 3, quindi provo $\pm1$ e $\pm3$. $P(1)=1-6+3=-2$, $P(-1)=-1+6+3=8$, $P(3)=243-18+3=228$, $P(-3)=-243+18+3=-222$. Nessuno si annulla.

**Tiberio.** Allora le radici sono irrazionali, se ci sono.

**Graziella.** Se ci sono. Ilde, che cosa dice Cartesio?

**Ilde.** I coefficienti diversi da zero sono 1, $-6$ e 3, con segni più, meno, più: due variazioni, quindi due radici positive oppure nessuna. Per le negative scrivo $P(-x)=-x^5+6x+3$: segni meno, più, più, una variazione, quindi esattamente una radice negativa.

**Tamaru.** Due oppure nessuna non è una risposta.

**Graziella.** Hai ragione: la regola lascia aperte due possibilità. Per scegliere servono dei valori. Ilde, guarda i segni che hai già calcolato.

**Ilde.** $P(0)=3$, positivo, e $P(1)=-2$, negativo. Fra 0 e 1 il polinomio passa da positivo a negativo, e siccome un polinomio non salta, lì c'è una radice. $P(2)=32-12+3=23$, positivo: un'altra radice fra 1 e 2. Le positive sono due.

**Tiberio.** E la negativa?

**Ilde.** $P(-1)=8$ e $P(-2)=-32+12+3=-17$: sta fra $-2$ e $-1$. In tutto tre radici reali.

**Tamaru.** Il polinomio ha grado cinque. Mancano due radici?

**Graziella.** Il teorema fondamentale dell'algebra dice che un polinomio di grado cinque ha esattamente cinque radici, contate con la molteplicità, se si ammettono i numeri complessi. Qui tre sono reali, e le altre due non lo sono.

**Ilde.** Perché proprio due? Non potrebbe essercene una sola non reale?

**Graziella.** No, e la ragione è la simmetria dei coefficienti reali. Se un numero complesso non reale è radice di un polinomio a coefficienti reali, lo è anche il suo coniugato. Le radici non reali vengono a coppie, e ogni coppia dà un fattore di secondo grado a coefficienti reali, senza zeri reali. Il nostro polinomio si scompone nei reali in tre fattori di primo grado e un fattore quadratico irriducibile.

**Tiberio.** Allora un polinomio di grado dispari ha sempre almeno una radice reale.

**Graziella.** Sì. Il grado è dispari e le radici complesse coniugate sono in numero pari, quindi almeno una radice deve restare reale. Si vede anche dal grafico: per $x$ molto grande il termine principale $x^5$ rende il polinomio positivo, per $x$ molto negativo lo rende negativo, e in mezzo il grafico deve attraversare l'asse almeno una volta.

**Ilde.** Il grafico di $x^5-6x+3$ allora parte dal basso, attraversa l'asse fra $-2$ e $-1$, risale, ridiscende attraversando fra 0 e 1, risale attraversando fra 1 e 2, e va verso l'alto.

**Graziella.** Esatto. Tre attraversamenti, tre radici semplici. Ora, se volessimo i valori esatti?

**Tamaru.** E la radice negativa? Per il fiume mi servirebbe sapere a che punto sta, se fosse un tempo.

**Ilde.** $P(-1{,}5)=-7{,}59+9+3\approx4{,}4$, positivo, e $P(-2)=-17$: sta fra $-2$ e $-1{,}5$. Con $P(-1{,}7)\approx-14{,}2+10{,}2+3=-1{,}0$ si restringe fra $-1{,}7$ e $-1{,}5$.

**Graziella.** Se fosse un tempo, un tempo negativo non avrebbe senso, e la scarteremmo come la radice negativa del sasso. Ma per un polinomio puro va contata come le altre.

**Ilde.** Per il terzo e il quarto grado ci sono le formule dell'Ars magna. Per il quinto?

**Graziella.** Per il quinto grado in generale una formula fatta di radicali manca del tutto, ed è il teorema di Abel e Ruffini. E per questo polinomio in particolare si dimostra, con la teoria di Galois, che le sue radici non si possono scrivere con radicali dei coefficienti. Esistono, il teorema fondamentale lo garantisce, sono tre reali e le abbiamo localizzate, ma nessuna formula con radici quadrate, cubiche o quinte le esprime.

**Tamaru.** E allora come le trovate?

**Ilde.** Stringendo gli intervalli. $P(0{,}5)=0{,}03125-3+3=0{,}03$, appena positivo; $P(0{,}6)\approx0{,}08-3{,}6+3=-0{,}52$, negativo. La prima radice positiva sta fra 0,5 e 0,6, molto vicina a 0,5.

**Graziella.** Ogni passo dimezza l'intervallo, o lo riduce a un decimo, e dopo pochi passi si hanno tutte le cifre che servono. È un metodo senza formula, con un errore controllato.

**Tamaru.** Quanti passi servono per avere tre cifre giuste?

**Graziella.** Dimezzando ogni volta, da un intervallo largo un decimo servono una decina di passi per arrivare a un decimillesimo, perché dimezzare dieci volte divide per più di mille. Ogni passo costa una valutazione del polinomio, cioè una riga di Ruffini.

**Tiberio.** Il mio registratore lo fa ogni notte, per i modelli dei sedimenti. Non sapevo che dietro ci fossero Abel e Galois.

**Ilde.** Mi resta un dubbio. Se avessi trovato due cambi di segno fra 0 e 2 senza Cartesio, avrei saputo che le radici positive sono esattamente due?

**Graziella.** Avresti saputo che sono almeno due. Fra due valori di segno opposto c'è almeno una radice, ma potrebbero essercene tre, o cinque. Cartesio dice che le positive sono al più due: insieme, i due fatti danno il numero esatto.

**Tamaru.** Mi resta una curiosità. Se Cartesio dice due o nessuna, e i valori dicono due, a che serve Cartesio?

**Graziella.** A sapere quando fermarsi. Dopo aver trovato due radici positive, sappiamo che non ce ne sono altre; senza la regola avremmo dovuto cercare ancora. I criteri dicono che cosa è possibile, i calcoli dicono che cosa succede, e insieme bastano.

## Che cosa resta {#bilancio}

Il criterio delle radici razionali può escludere tutte le radici razionali senza escludere le radici. La regola di Cartesio limita il numero di radici positive e negative, e i cambi di segno fra valori calcolati le localizzano; insieme dicono quante radici reali ci sono. Il teorema fondamentale conta tutte le radici, reali e complesse; per coefficienti reali le non reali vengono in coppie coniugate, e un polinomio di grado dispari ha almeno una radice reale. Per il quinto grado le formule con radicali mancano in generale, e per molti polinomi particolari, ma le radici reali si approssimano quanto si vuole. Il rover arriva, e Tiberio carica le bobine.

## Domande di controllo {#controllo}

::: esercizio Contare con Cartesio [avanzato]
Per $x^5-x-1$ applica la regola di Cartesio a $P(x)$ e a $P(-x)$, e localizza la radice positiva fra due interi.
>>> soluzione
$P$: segni $+$, $-$, $-$, una variazione: esattamente una radice positiva. $P(-x)=-x^5+x-1$: segni $-$, $+$, $-$, due variazioni: due negative o nessuna. $P(1)=-1$, $P(2)=29$: la radice positiva sta fra 1 e 2.
:::

::: esercizio Grado dispari [avanzato]
Spiega perché $x^3+x+1$ ha esattamente una radice reale.
>>> soluzione
Grado dispari: almeno una radice reale. Cartesio su $P$: nessuna variazione, nessuna radice positiva. Su $P(-x)=-x^3-x+1$: una variazione, esattamente una negativa. Le altre due sono non reali.
:::

::: esercizio Le radici negative di x^5 - 5x + 1 [avanzato]
Quante radici negative ha $x^5-5x+1$? Fra quali interi sta?
>>> soluzione
$P(-x)=-x^5+5x+1$: segni $-$, $+$, $+$, una variazione, quindi una radice negativa. $P(-1)=5$, $P(-2)=-21$: sta fra $-2$ e $-1$.
:::

::: esercizio Almeno e al più [avanzato]
Per $x^3-3x+1$ trova due cambi di segno fra $x=0$, $x=1$ e $x=2$, poi usa Cartesio per concludere quante sono le radici positive.
>>> soluzione
$P(0)=1$, $P(1)=-1$, $P(2)=3$: almeno due radici positive, una fra 0 e 1 e una fra 1 e 2. Cartesio: segni $+$, $-$, $+$, due variazioni, al più due. Le radici positive sono esattamente due.
:::
