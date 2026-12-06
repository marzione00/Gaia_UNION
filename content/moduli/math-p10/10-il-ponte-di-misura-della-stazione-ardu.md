---
id: m10
titolo: Il ponte di misura della stazione Ardu
sottotitolo: Lo strumento che misura la temperatura dell'aria con un filo di platino, letto come una piccola rete; la resistenza del sensore e la sua legge, il ponte di Wheatstone con i suoi due nodi interni, la condizione di equilibrio che non dipende dal rivelatore, la sensibilità in millivolt per grado e l'errore dei fili di collegamento
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: legge di Ohm e legge dei nodi di Kirchhoff; potenziali fissati al bordo e resistenza efficace; funzioni armoniche e principio del massimo; grafo pesato e matrice laplaciana
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Vertici, archi e bilanci locali» e «Potenziali fissati al bordo»; coefficienti del termometro al platino dalla norma IEC 60751, come riportati nel calcolatore Pt100 di Fluke; i valori del ponte della stazione sono di fantasia
---
## Un termometro senza mercurio {#termometro}

La stazione meteorologica Ardu è automatica: misura temperatura e pressione dell'aria, e i tecnici della colonia {{colonia}} la visitano una volta al mese. Registra al suolo una temperatura media di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; senza l'effetto serra della sua atmosfera ricca di anidride carbonica, il pianeta sarebbe più freddo di circa settanta gradi. Valdemaro Ugolini ha portato alla stazione la classe di Rosalinda Sanfelice durante una visita di manutenzione, per mostrare come lavora il termometro. Il sensore è un sottile filo di platino avvolto su un supporto di ceramica, protetto da uno schermo bianco che lo ripara dal sole. La sua resistenza cresce con la temperatura, e la stazione ricava la temperatura misurando la resistenza.

Il sensore è di un tipo diffuso, chiamato Pt100 perché a zero gradi la sua resistenza vale 100 ohm. Per temperature fra 0 e alcune centinaia di gradi la norma internazionale fissa la legge
$$R(t)=R_0\,(1+At+Bt^2),\qquad A=3{,}9083\cdot10^{-3}\ ^\circ\mathrm C^{-1},\quad B=-5{,}775\cdot10^{-7}\ ^\circ\mathrm C^{-2},$$
con $R_0=100$ ohm e $t$ in gradi Celsius. A 19 gradi si ottiene $R=107{,}40$ ohm. La pendenza, cioè l'aumento di resistenza per grado, è $R_0(A+2Bt)\approx0{,}389$ ohm per grado. Corradino Scarpellini fa un conto rapido: per distinguere un decimo di grado bisogna accorgersi di una variazione di 0,04 ohm su 107, meno di quattro parti su diecimila. Il problema dello strumento è misurare una resistenza con questa precisione.

## Il ponte come piccola rete {#ponte}

La soluzione adottata nella stazione è un ponte di Wheatstone. Quattro resistori formano un rombo: in alto un nodo $T$ collegato al polo positivo di un generatore, in basso un nodo $O$ collegato al polo negativo. Sul lato sinistro due resistori fissi da 100 ohm, $R_1$ fra $T$ e il nodo $S$ e $R_2$ fra $S$ e $O$; sul lato destro un resistore da 100 ohm, $R_3$, fra $T$ e il nodo $D$, e il sensore $R_t$ fra $D$ e $O$. Fra i due nodi interni $S$ e $D$ è collegato un voltmetro.

Per la classe la figura è una rete con due vertici di bordo, $T$ e $O$, con potenziali fissati a 1 V e a 0 V, e due vertici interni, $S$ e $D$. Se il voltmetro è ideale e non assorbe corrente, i due lati sono indipendenti, e ogni potenziale interno è la media pesata dei due capi. Nel nodo $S$ le conduttanze verso $T$ e verso $O$ sono uguali, quindi $V_S=1/2$ V. Nel nodo $D$ la media pesata dà
$$V_D=\frac{c_3\cdot1+c_t\cdot0}{c_3+c_t}=\frac{R_t}{R_3+R_t},$$
dove le conduttanze sono i reciproci delle resistenze. A 19 gradi $V_D=107{,}40/207{,}40\approx0{,}51785$ V, e il voltmetro legge la differenza $V_D-V_S\approx17{,}85$ millivolt. La lettura cresce con la temperatura: ogni grado in più aggiunge circa 0,90 millivolt, perché la derivata di $R_t/(R_3+R_t)$ rispetto a $R_t$ è $R_3/(R_3+R_t)^2$, e moltiplicata per 0,389 ohm per grado dà $0{,}000903$ volt per grado.

## L'equilibrio e il metodo dello zero {#equilibrio}

Il ponte offre una seconda modalità di misura, più precisa. Al posto di $R_3$ si mette un resistore regolabile di grande precisione, e lo si regola finché il voltmetro legge zero. In quel momento $V_S=V_D$, cioè $R_2/(R_1+R_2)=R_t/(R_3+R_t)$, e con un passaggio algebrico
$$\frac{R_1}{R_2}=\frac{R_3}{R_t},\qquad R_t=R_3\,\frac{R_2}{R_1}.$$
La resistenza del sensore si legge sulla scala del resistore regolabile. Valdemaro sottolinea i vantaggi: la condizione non contiene la tensione del generatore, che può variare senza falsare la misura, e il voltmetro deve soltanto riconoscere lo zero, senza essere tarato.

Corradino chiede che cosa succeda se il rivelatore fra $S$ e $D$ lascia passare una piccola corrente, come un cavo di conduttanza $g$. In generale i due potenziali interni si influenzano: le equazioni dei nodi diventano un sistema accoppiato. Con resistori da 100 ohm, il sensore a 19 gradi e $g=0{,}01$ siemens, il sistema dà $V_S\approx0{,}5044$ V e $V_D\approx0{,}5133$ V, e la differenza scende da 17,9 a 8,8 millivolt: un rivelatore poco resistente altera la lettura. All'equilibrio, invece, il rivelatore è irrilevante. Rosalinda chiede alla classe di dimostrarlo con l'unicità delle soluzioni. Se il ponte è in equilibrio, i potenziali calcolati senza rivelatore hanno $V_S=V_D$; aggiungendo il rivelatore, nelle equazioni dei nodi compare il termine $g(V_S-V_D)$, che per quei potenziali vale zero. Gli stessi potenziali risolvono dunque anche il nuovo sistema, e per l'unicità sono la sua soluzione. Qualunque sia la sua conduttanza, il rivelatore resta senza corrente.

## I fili di collegamento {#fili}

Nella stazione il sensore sta all'aperto, nello schermo, mentre il ponte è nella cassetta dell'elettronica, a qualche metro di distanza. I due fili che collegano il sensore hanno una resistenza propria, che si somma a quella del platino. Se ciascun filo ha mezzo ohm, il ponte vede 108,40 ohm invece di 107,40, e ne ricava una temperatura di circa 21,6 gradi invece di 19: un errore di oltre due gradi e mezzo, enorme per una stazione meteorologica. Il rimedio usato nella stazione è un terzo filo: uno dei fili del sensore viene portato nel lato del ponte di $R_3$, l'altro nel lato del sensore, e il terzo collega il nodo al voltmetro. Le resistenze dei due fili compaiono così in due rami adiacenti del ponte, e nella condizione di equilibrio i loro effetti si compensano quasi del tutto.

## Che cosa la rete non dice {#limiti}

Il modello a rete descrive bene il ponte in regime stazionario, con resistori ohmici. Valdemaro elenca però tre effetti che restano fuori. La corrente che attraversa il sensore lo scalda un poco, e la temperatura misurata supera quella dell'aria: con il generatore a 1 volt la corrente nel sensore vale circa 4,8 milliampere e la potenza circa 2,5 milliwatt, e per questo gli strumenti di precisione usano correnti più piccole. Il platino segue la legge della norma soltanto entro le tolleranze di fabbricazione, e il sensore va tarato confrontandolo con un riferimento. Infine l'aria deve raggiungere il sensore: lo schermo bianco serve a evitare che la luce della stella lo scaldi direttamente, ma riduce anche la ventilazione, e una misura affidabile richiede entrambe le cose.

## Domande sullo strumento {#esercizi}

::: esercizio La resistenza a 25 gradi [base]
Calcola la resistenza del sensore a 25 gradi e la sua pendenza in ohm per grado.
>>> soluzione
$R(25)=100\,(1+3{,}9083\cdot10^{-3}\cdot25-5{,}775\cdot10^{-7}\cdot625)\approx109{,}73$ ohm. La pendenza è $100\,(3{,}9083\cdot10^{-3}-2\cdot5{,}775\cdot10^{-7}\cdot25)\approx0{,}388$ ohm per grado.
:::

::: esercizio La lettura del ponte [medio]
Con il generatore a 1 V e gli altri tre resistori da 100 ohm, quale differenza di potenziale legge il voltmetro ideale a 25 gradi? Confronta il risultato con la stima ottenuta usando 0,90 millivolt per grado a partire da 19 gradi.
>>> soluzione
La lettura è $109{,}73/209{,}73-0{,}5\approx0{,}02321$ V, cioè 23,2 millivolt. La stima lineare dà $17{,}85+6\cdot0{,}90\approx23{,}3$ millivolt. La piccola differenza viene dalla non linearità della funzione $R_t/(R_3+R_t)$, la cui pendenza diminuisce al crescere di $R_t$.
:::

::: esercizio Un ponte all'equilibrio [medio]
In un ponte $R_1=120$ ohm, $R_2=100$ ohm, e l'equilibrio si raggiunge con il resistore regolabile a $R_3=129{,}0$ ohm. Quanto vale la resistenza del sensore, e a quale temperatura corrisponde all'incirca?
>>> soluzione
All'equilibrio $R_t=R_3R_2/R_1=129{,}0\cdot100/120=107{,}5$ ohm. Con la pendenza di circa 0,389 ohm per grado, la differenza da 107,40 ohm, cioè 0,10 ohm, corrisponde a circa 0,26 gradi in più: la temperatura è circa 19,3 gradi.
:::
