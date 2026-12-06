---
id: m04
titolo: I traccianti dei poligoni di Fenpe
sottotitolo: Analogia fra una catena di Markov e una folla di particelle che circolano nella salamoia sotto una crosta di sale divisa in poligoni; la probabilità come frazione di una grande popolazione, la convergenza verso la distribuzione stazionaria e l'equilibrio dei flussi
tipo: analogia
livello: base
minuti: 35
luogo: raro:poligoni
concetti: catene di Markov e distribuzione stazionaria; legge dei grandi numeri; modelli di campionamento e simulazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafo «Dipendere soltanto dallo stato presente»; J. Lasser e altri, «Salt Polygons and Porous Media Convection», Physical Review X 13, 011025 (2023); la catena delle particelle e le sue probabilità sono di fantasia
---
## Una crosta divisa in celle {#poligoni}

I poligoni di Fenpe coprono una piana di sale a qualche chilometro dalla colonia {{colonia}}. La crosta è divisa in figure larghe circa un metro e ottanta, con i bordi rialzati a cresta. Sotto la crosta circola acqua salata: in superficie evapora, diventa più densa e scende in lame sottili, poi risale altrove. Le celle di convezione che si formano così depositano più sale lungo i bordi, e i poligoni ne sono l'impronta. Sulla Terra la stessa spiegazione è stata proposta nel 2023 in un articolo firmato da Jana Lasser e da altri sette autori, che hanno confrontato misure nelle saline della Valle della Morte con esperimenti di laboratorio e simulazioni.

Gioconda Ferraresi accompagna la classe sulla piana. Per studiare la circolazione, i ricercatori dell'avamposto immettono nella salamoia piccole quantità di un tracciante fluorescente e ne seguono la diffusione con sonde piantate nella crosta. Speranza Cavalcanti vede nei traccianti un'immagine utile per un'idea che la classe ha incontrato nelle serre: la catena di Markov.

## Mille particelle invece di una {#traccianti}

Speranza semplifica la cella in due zone, il centro, dove l'acqua risale, e il bordo, dove scende. Una particella di tracciante si sposta in modo irregolare, e Speranza ne descrive il moto ora per ora con un modello probabilistico: una particella che si trova al centro vi resta l'ora successiva con probabilità 0,9 e passa al bordo con probabilità 0,1; una particella al bordo passa al centro con probabilità 0,3 e resta al bordo con probabilità 0,7. Dove andrà la particella dipende soltanto da dove si trova ora, e la strada fatta in precedenza non conta.

Zelinda Rocchetti chiede che cosa significhi, per una sola particella, trovarsi al centro con probabilità 0,3 dopo un'ora. Speranza risponde con l'immagine dei traccianti. Si immagini di immettere mille particelle tutte sul bordo, e di lasciarle muovere ciascuna per conto proprio. Dopo un'ora circa 300 sono passate al centro e circa 700 sono rimaste sul bordo. Dopo due ore il centro contiene circa $300\cdot0{,}9+700\cdot0{,}3=480$ particelle, il bordo le restanti 520. La probabilità che una singola particella si trovi in una zona coincide con la frazione che ci si aspetta di trovarvi in una grande popolazione di particelle indipendenti, e la legge dei grandi numeri assicura che, con mille particelle, la frazione osservata sarà vicina a quella prevista.

## Il livello che smette di cambiare {#equilibrio}

Gioconda mostra i dati delle sonde: dopo qualche ora la concentrazione del tracciante al centro smette di crescere. Speranza ritrova il fenomeno nel modello. Se $c_n$ è il numero atteso di particelle al centro dopo $n$ ore, vale
$$c_{n+1}=0{,}9\,c_n+0{,}3\,(1000-c_n)=300+0{,}6\,c_n.$$
Il valore che non cambia più è $c=750$, e lo scarto da questo valore si moltiplica per 0,6 a ogni ora: $c_n=750-750\cdot0{,}6^n$. Dopo un'ora si ottiene 300, dopo due 480, dopo cinque circa 692, dopo dieci circa 745. Le frazioni $(0{,}75;0{,}25)$ formano la distribuzione stazionaria della catena. Lo stesso valore si raggiunge partendo con tutte le particelle al centro, oppure con qualunque ripartizione iniziale.

Zelinda nota un fatto che l'immagine rende evidente: quando la concentrazione al centro si è stabilizzata, le particelle continuano a muoversi. Ogni ora circa $750\cdot0{,}1=75$ particelle lasciano il centro e circa $250\cdot0{,}3=75$ vi entrano dal bordo. L'equilibrio riguarda le quantità complessive, e nasce da flussi uguali e opposti. Per una sola particella significa che, dopo molte ore, la probabilità di trovarla al centro è 0,75 qualunque fosse la sua posizione di partenza, mentre la particella stessa continua a passare da una zona all'altra.

## Due vasche collegate {#vasche}

Speranza propone una seconda immagine, più semplice da disegnare. Due vasche d'acqua sono collegate da due tubi: dalla prima esce ogni ora un decimo dell'acqua contenuta, dalla seconda tre decimi. Se all'inizio tutta l'acqua è nella seconda vasca, la prima si riempie in fretta, poi sempre più lentamente, e il livello si ferma quando l'acqua che esce da ciascuna vasca uguaglia quella che vi entra. Con mille litri in tutto, la prima vasca si ferma a 750 litri, e i due tubi portano ciascuno 75 litri all'ora in direzioni opposte. L'acqua si comporta come la folla dei traccianti, e la frazione d'acqua in ogni vasca segue la stessa ricorrenza delle probabilità.

## Dove l'immagine cede {#limiti}

Gioconda avverte che l'immagine semplifica molto la salina. Il primo limite riguarda la memoria. Una particella vera, appena scesa con una lama di acqua densa, tende a proseguire verso il basso per un certo tempo: la sua prossima posizione dipende anche dalla direzione in cui si muoveva, e un modello con due sole zone perde questa informazione. Per recuperare la proprietà di Markov bisogna arricchire lo stato, distinguendo per esempio le particelle che scendono da quelle che risalgono.

Il secondo limite riguarda l'indipendenza. Nella folla immaginata ogni particella si muove per conto proprio; nella salamoia le particelle sono trascinate dalla stessa corrente, e quando una lama scende ne porta con sé molte insieme. Le frazioni osservate oscillano allora più di quanto prevederebbe la legge dei grandi numeri per particelle indipendenti. Il terzo limite riguarda la crosta stessa. Il sale che si deposita sui bordi cambia nel tempo la forma delle celle, mentre le probabilità del modello restano fisse; e la crosta conserva la propria storia nell'altezza delle creste, cosa che nessuna catena con due stati può rappresentare.

## Che cosa resta {#bilancio}

L'immagine dei traccianti trasforma una probabilità relativa a una sola particella in una frazione di una folla, e rende visibili due fatti che il calcolo stabilisce: la distribuzione converge verso lo stato stazionario con uno scarto che si riduce ogni ora dello stesso fattore, e l'equilibrio è un bilancio di flussi, con particelle che continuano a muoversi. I limiti indicano che cosa la catena di Markov richiede: uno stato che contenga tutto ciò che conta per il futuro, probabilità di transizione costanti, e, se si vuole leggere la probabilità come frazione, particelle che si muovano indipendentemente l'una dall'altra.

## Domande di controllo {#controllo}

::: esercizio Tre ore dopo [base]
Con mille particelle immesse tutte sul bordo, quante se ne attendono al centro dopo tre ore?
>>> soluzione
$c_3=750-750\cdot0{,}6^3=750-162=588$.
:::

::: esercizio Partenza dal centro [base]
Se le mille particelle partono tutte dal centro, quante se ne attendono al centro dopo un'ora e dopo due ore?
>>> soluzione
La ricorrenza è la stessa con $c_0=1000$: $c_1=300+600=900$, $c_2=300+540=840$. Lo scarto da 750 vale 250, poi 150, poi 90.
:::

::: esercizio Una corrente più veloce [medio]
Se una particella al bordo passa al centro con probabilità 0,4 invece di 0,3, quale distribuzione stazionaria si ottiene e di quale fattore si riduce lo scarto a ogni ora?
>>> soluzione
L'equilibrio dei flussi richiede $0{,}1\,\pi_C=0{,}4\,\pi_B$, quindi $\pi_C=0{,}8$ e $\pi_B=0{,}2$. Lo scarto si moltiplica per $1-0{,}1-0{,}4=0{,}5$ a ogni ora.
:::
