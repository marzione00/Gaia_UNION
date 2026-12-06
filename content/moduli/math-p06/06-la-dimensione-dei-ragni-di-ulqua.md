---
id: m06
titolo: La dimensione dei ragni di Ulqua
sottotitolo: Stima della dimensione di una rete di canali ramificati, scavati dal gas che sfugge sotto una lastra di ghiaccio, contando i quadrati di una griglia sempre più fine che toccano i canali; la legge di potenza letta su assi logaritmici, il confronto con le figure autosimili, la lunghezza che dipende dalla risoluzione e il limite sotto il quale l'estrapolazione perde senso
tipo: stima
livello: applica
minuti: 40
luogo: raro:ragni
concetti: frattali e dimensione di similitudine; leggi di potenza e scale logaritmiche
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Una retta che compare cambiando scala», «Ripetere una costruzione a scale sempre minori» e «Una dimensione che segue il rapporto di scala»; il rilievo dei canali e i conteggi sono di fantasia
---
## Ragnatele sul suolo {#ragni}

A qualche chilometro dalla colonia {{colonia}} il suolo è segnato da sei ragnatele di canali scuri, larghe fino a 31 metri, che si diramano a raggiera da un punto centrale. Si formano in primavera. D'inverno sul suolo si deposita una lastra trasparente di ghiaccio di anidride carbonica, che con una pressione di 0,17 bar gela a circa 99 gradi sotto zero. Quando la luce della stella torna ad attraversarla, scalda il terreno scuro sotto la lastra; il ghiaccio sublima dal basso, il gas in pressione rompe la lastra e sfugge in getti che trascinano polvere, scavando canali che convergono verso le aperture. Su Marte strutture simili si osservano vicino al polo sud.

Ubaldo Tramontin ha fotografato dall'alto la ragnatela più grande con un drone, e la classe di Domitilla Ciampolini vuole descriverne la forma con un numero. Gisella Frassinelli osserva che i canali non sono linee semplici, perché si ramificano e si ramificano ancora; e non riempiono la superficie, perché fra un canale e l'altro c'è suolo intatto. Domitilla propone di stimarne la dimensione.

## Contare i quadrati {#conteggio}

Il metodo è semplice. Si sovrappone alla fotografia una griglia di quadrati di lato $\varepsilon$ e si contano i quadrati che contengono almeno un tratto di canale. Per una linea liscia, dimezzando il lato dei quadrati il numero raddoppia; per una superficie piena, quadruplica. Se una figura è composta da $N$ pezzi quando la si guarda con quadrati di lato $\varepsilon$, e il numero cresce come $\varepsilon^{-D}$ quando i quadrati si rimpiccioliscono, l'esponente $D$ si chiama dimensione della figura, misurata contando i quadrati.

La classe esegue il conteggio sulla fotografia, che copre un quadrato di 32 metri di lato. Con quadrati di 16 metri i quadrati toccati sono 4, con quadrati di 8 metri sono 13, poi 40 con quadrati di 4 metri, 122 con quadrati di 2 metri e 370 con quadrati di un metro. A ogni dimezzamento il numero si moltiplica per circa tre: per 3,25, poi per 3,08, per 3,05 e per 3,03.

## Una retta su assi logaritmici {#logaritmi}

Domitilla fa riportare i dati su un grafico con il logaritmo in base 2 di $1/\varepsilon$ sull'asse orizzontale e il logaritmo in base 2 di $N$ sull'asse verticale. Se $N=C\varepsilon^{-D}$, allora
$$\log_2N=\log_2C+D\log_2\frac1\varepsilon,$$
e i punti stanno su una retta di pendenza $D$. Una legge di potenza diventa una retta quando entrambi gli assi sono logaritmici; una legge esponenziale lo diventerebbe con il solo asse verticale logaritmico.

Le pendenze fra punti successivi sono $\log_23{,}25\approx1{,}70$, poi circa 1,62, 1,61 e 1,60. La pendenza fra il primo e l'ultimo punto è $\ln(370/4)/\ln16\approx1{,}63$. La classe stima che la rete di canali abbia una dimensione di circa 1,6, con la prima pendenza più alta, perché con quadrati di 16 metri ogni quadrato contiene ancora un pezzo di canale e il conteggio si satura. La dimensione sta fra quella di una linea, 1, e quella di una superficie, 2.

## Confronto con le figure autosimili {#autosimili}

Gisella chiede se esistano figure con dimensione esattamente fra 1 e 2. Domitilla ricorda le costruzioni della dispensa. Una figura composta da $N$ copie di sé stessa ridotte di un fattore $r$ ha dimensione $D$ tale che $Nr^D=1$, cioè $D=\log N/\log(1/r)$. La curva di Koch è formata da quattro copie ridotte a un terzo, con $D=\log4/\log3\approx1{,}26$; il triangolo di Sierpiński da tre copie ridotte a metà, con $D=\log3/\log2\approx1{,}58$. Per un segmento, $N=2$ e $r=1/2$ danno $D=1$; per un quadrato, $N=4$ e $r=1/2$ danno $D=2$.

I canali di Ulqua somigliano al triangolo di Sierpiński per la dimensione, mentre la forma è del tutto diversa. Una ragnatela vera è autosimile soltanto in modo approssimato: ogni ramo assomiglia all'intera rete soltanto in senso statistico, e in pochi passi di scala. La stima per conteggio dei quadrati è adatta proprio a questi oggetti, perché non richiede di conoscere una regola di costruzione.

## Una lunghezza che dipende dallo sguardo {#lunghezza}

Ubaldo vuole sapere quanto sono lunghi i canali, per stimare la quantità di polvere spostata. Moltiplicando il numero dei quadrati per il loro lato si ottiene una lunghezza approssimata: 64 metri con quadrati di 16 metri, 104 con quadrati di 8, 160 con quadrati di 4, 244 con quadrati di 2 e 370 con quadrati di un metro. La lunghezza cresce quando la griglia si fa più fine, come la costa di un'isola misurata con un compasso sempre più piccolo. Con $D\approx1{,}6$, dimezzando il lato dei quadrati la lunghezza misurata si moltiplica per circa $2^{0{,}6}\approx1{,}5$: con quadrati di mezzo metro sarebbe circa 560 metri.

Gisella prova a estrapolare fino al centimetro. Da un metro a un centimetro il lato si riduce di cento volte, e il numero dei quadrati cresce di $100^{1{,}6}\approx1600$ volte: circa 590 mila quadrati, e una lunghezza di quasi sei chilometri. Ubaldo la ferma. I canali hanno una larghezza di alcuni decimetri, e sotto quella scala la fotografia mostra il fondo di un solco, una superficie, e la legge di potenza smette di valere. Anche sopra i 16 metri la legge si interrompe, perché la ragnatela intera è larga 31 metri. La dimensione stimata descrive la rete fra queste due scale, e soltanto lì. Per la polvere, Ubaldo decide di usare la superficie dei canali misurata sulla fotografia alla risoluzione di un decimetro, invece di una lunghezza che dipende dalla griglia.

## Che cosa resta {#bilancio}

Contare i quadrati di una griglia sempre più fine trasforma una forma ramificata in una legge di potenza, e la pendenza della retta su assi logaritmici ne stima la dimensione: circa 1,6 per i canali di Ulqua, fra una linea e una superficie. La lunghezza di una figura così cresce con la risoluzione, e l'estrapolazione vale soltanto nell'intervallo di scale in cui la legge è stata osservata.

## Domande di controllo {#controllo}

::: esercizio Una pendenza da due punti [base]
Con 40 quadrati di 4 metri e 370 quadrati di un metro, stima la dimensione con la pendenza fra i due punti.
>>> soluzione
Il lato si riduce di 4 volte e il numero cresce di $370/40=9{,}25$ volte: $D\approx\ln9{,}25/\ln4\approx1{,}61$.
:::

::: esercizio La dimensione dell'insieme di Cantor [base]
L'insieme di Cantor si ottiene togliendo il terzo centrale di un segmento e ripetendo su ogni parte. Quante copie e quale fattore di riduzione? Qual è la dimensione?
>>> soluzione
Due copie ridotte a un terzo: $D=\log2/\log3\approx0{,}63$, fra quella di un punto e quella di un segmento.
:::

::: esercizio Una griglia più grossa [medio]
Se con quadrati di 32 metri la fotografia intera fosse un solo quadrato, quale pendenza si otterrebbe fra 32 e 16 metri? Perché non va usata per la stima?
>>> soluzione
Da 1 a 4 quadrati la pendenza è $\log_24=2$. A quelle scale ogni quadrato contiene un pezzo di canale e il conteggio misura soltanto l'area occupata dalla fotografia: la legge di potenza della rete compare sotto la grandezza della rete stessa.
:::
