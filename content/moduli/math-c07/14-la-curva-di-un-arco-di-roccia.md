---
id: m14
titolo: La curva di un arco di roccia
sottotitolo: Davanti a un arco naturale, la domanda su quale conica ne descriva il profilo apre una rassegna dei limiti della geometria analitica: curve che nessuna conica descrive, mappe piane di un pianeta curvo, equazioni che non hanno punti reali e misure che non bastano a scegliere fra due modelli
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:arco
concetti: classificazione delle coniche; riduzione a forma canonica; parabola, fuoco e direttrice; ellisse, fuochi e semiassi; distanza fra due punti; luogo geometrico
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Classificazione delle coniche», «Riduzione delle coniche alla forma canonica» e «Ripasso e collegamenti»; Robert Hooke, A Description of Helioscopes, Londra 1676
---
## L'arco di Saton {#arco}

L'Arco di Saton misura 37 metri di luce e 23 di altezza. L'acqua e il vento hanno asportato uno strato tenero, lasciando sospesa la roccia più dura che lo copriva. Il peso comprime l'arco lungo la sua curva, e la struttura regge finché la curva accompagna il percorso delle spinte interne. Poiché lo sforzo cresce con la gravità, che qui vale {{gRel|2}} volte quella terrestre, la dimensione massima di un arco simile supera di circa il 10% quella di un suo gemello sulla Terra.

Ercole Canossa deve inserire l'arco nella mappa di {{colonia}}, e Fulvio Gherardesca propone di descriverne il profilo con un'equazione. Una parabola? Una mezza ellisse? Ercole risponde che la domanda è buona, e che la risposta mostra alcuni limiti degli strumenti studiati.

## Primo limite: non tutte le curve sono coniche {#coniche}

Con l'origine al centro della base e l'arco largo 37 metri, i piedi stanno in $(\pm18{,}5;0)$ e la sommità in $(0,23)$. Per questi tre punti passano sia la parabola $y=23\left(1-x^2/342{,}25\right)$ sia la mezza ellisse $x^2/342{,}25+y^2/529=1$. A un quarto della luce, in $x=9{,}25$, la parabola prevede un'altezza di 17,25 metri, l'ellisse di circa 19,9. Una misura in quel punto basterebbe a scegliere fra le due.

Ercole però avverte che probabilmente nessuna delle due è giusta. Un arco che regge soltanto il proprio peso, con uno spessore uniforme, ha la forma migliore quando segue la curva di una catena appesa capovolta. Lo intuì Robert Hooke, che nel suo libro sugli elioscopi, stampato con la data del 1676, nascose l'idea in un anagramma latino sciolto soltanto dopo la sua morte. Il senso della frase è che l'arco rigido sta in piedi capovolgendo la forma della catena flessibile che pende. Galileo, nei Discorsi del 1638, aveva paragonato la curva della catena a una parabola; nel 1691 Leibniz, Huygens e Johann Bernoulli trovarono la sua equazione esatta. La curva, chiamata catenaria, assomiglia a una parabola vicino al vertice. Resta però fuori dalla famiglia delle coniche, perché la sua equazione contiene una funzione esponenziale e sfugge a ogni scrittura di secondo grado in $x$ e $y$.

Le coniche sono una famiglia piccola e preziosa, descritta da equazioni di secondo grado. Molte curve importanti stanno fuori da questa famiglia, e la geometria analitica le studia con strumenti diversi, come le funzioni esponenziali e trigonometriche.

## Secondo limite: una mappa piana di un pianeta curvo {#curvatura}

La mappa di Ercole è piana, e su di essa le distanze si calcolano con il teorema di Pitagora. Il pianeta, però, è una sfera di raggio {{R|0}} chilometri. Su distanze di qualche chilometro la differenza è invisibile, e cresce rapidamente con la distanza. Ercole calcola che fra la lunghezza di un arco di cerchio massimo e quella della corda corrispondente c'è una differenza di circa un metro su cento chilometri, e di oltre un chilometro su mille. Inoltre nessuna mappa piana può conservare insieme tutte le distanze di una regione curva: è un teorema dimostrato da Gauss nel 1827.

Per la mappa della colonia, che copre pochi chilometri, il piano cartesiano è un'approssimazione eccellente. Per una mappa dell'intero continente servirebbero coordinate sulla sfera, latitudine e longitudine, e formule diverse per le distanze.

## Terzo limite: equazioni che non descrivono niente {#vuote}

Fulvio prova a scrivere a caso un'equazione di secondo grado, $x^2+4y^2+2x+10=0$, e chiede quale conica sia. I coefficienti di $x^2$ e $y^2$ sono positivi e diversi, e il tipo sarebbe ellittico. Completando il quadrato, però, si ottiene $(x+1)^2+4y^2=-9$: nessun punto reale soddisfa l'equazione. La classificazione per tipo riguarda soltanto i termini di secondo grado; la curva esiste o no secondo il segno di ciò che resta dopo il completamento. In altri casi l'equazione descrive una figura degenere: $x^2-y^2=0$ è la coppia di rette $y=\pm x$, e $x^2+y^2=0$ un solo punto.

## Quarto limite: le misure e i modelli {#misure}

Tre punti bastano per far passare una parabola o un'ellisse con l'asse verticale e il vertice in cima, e proprio per questo tre punti non bastano a scegliere fra i due modelli. Servono altri punti, e con altri punti le misure si dispongono quasi sempre un poco fuori da qualunque curva. Bisogna allora cercare la curva più vicina, con i minimi quadrati, e confrontare gli scarti. Se gli scarti dei due modelli sono dello stesso ordine dell'errore di misura, i dati non permettono di scegliere. Fulvio misura l'altezza dell'arco a un quarto della luce con il telemetro, e trova 18,4 metri, a metà fra la parabola e l'ellisse, e vicina a quella di una catenaria con gli stessi piedi e la stessa altezza.

## Quinto limite: intersezioni fragili {#fragili}

L'ultimo limite riguarda i calcoli. Fulvio interseca due bordi del sentiero che passa sotto l'arco, quasi paralleli, con equazioni $y=x$ e $y=1{,}01x-1$, e trova il punto $(100,100)$. Una piccola correzione del secondo coefficiente angolare, da 1,01 a 1,02, sposta l'intersezione in $(50,50)$: un cambiamento dell'1% in un dato dimezza la distanza del punto dall'origine. Il sistema è mal condizionato, e il motivo è geometrico: due rette quasi parallele si incontrano lontano, e una piccola rotazione di una delle due fa scorrere il punto d'incontro lungo l'altra per un tratto lungo.

Ercole ne trae una regola pratica per la mappa. Un punto ricavato come intersezione di rette misurate merita fiducia soltanto se le rette si tagliano con un angolo ampio. Quando l'angolo è piccolo, conviene misurare il punto direttamente, oppure aggiungere una terza retta che tagli le prime due quasi ad angolo retto.

## Che cosa resta {#bilancio}

La geometria analitica descrive con precisione le rette e le coniche, e con esse molte forme utili. La catenaria, forma ideale degli archi, richiede una funzione esponenziale e mostra che le coniche coprono soltanto una parte delle curve. Le mappe piane funzionano su regioni piccole, e su un pianeta intero falliscono per un teorema. Un'equazione di secondo grado può non descrivere alcun punto, o descrivere una figura degenere. Tre misure determinano un modello, e per verificarlo ne servono altre. L'intersezione di due rette quasi parallele è fragile, perché piccoli errori sui coefficienti la spostano di molto. Ercole inserisce l'arco nella mappa con le coordinate dei piedi e della sommità, e con una nota sulla sua forma: probabilmente una catenaria.

## Domande di controllo {#controllo}

::: esercizio Parabola o ellisse [avanzato]
Per un arco largo 20 m e alto 10 m, con i piedi in $(\pm10,0)$ e la sommità in $(0,10)$, quali altezze prevedono in $x=5$ la parabola e la mezza ellisse per i tre punti?
>>> soluzione
Parabola: $y=10(1-x^2/100)$, in $x=5$ vale 7,5 m. Mezza ellisse: $x^2/100+y^2/100=1$, qui una mezza circonferenza di raggio 10, in $x=5$ vale $\sqrt{75}\approx8{,}66$ m. La differenza, più di un metro, è misurabile.
:::

::: esercizio Un'equazione vuota [avanzato]
Stabilisci se $x^2+y^2-4x+6y+20=0$ descrive una circonferenza, un punto o nessun punto.
>>> soluzione
Completando i quadrati: $(x-2)^2+(y+3)^2=4+9-20=-7$. Una somma di quadrati è sempre maggiore o uguale a zero, quindi l'equazione descrive l'insieme vuoto.
:::

::: esercizio Una conica degenere [avanzato]
Quale figura descrive $4x^2-9y^2=0$? A quale tipo appartiene secondo i coefficienti?
>>> soluzione
L'equazione si scompone in $(2x-3y)(2x+3y)=0$: è la coppia di rette $y=\tfrac23x$ e $y=-\tfrac23x$. Per i segni opposti dei coefficienti è del tipo iperbolico, e rappresenta gli asintoti di una famiglia di iperboli.
:::
