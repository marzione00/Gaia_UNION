---
id: m03
titolo: Dalle misure al modello
sottotitolo: Propagazione delle incertezze, linearizzazione e retta dei minimi quadrati con i sassi lasciati cadere dal monolite
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: propagazione delle incertezze; incertezza relativa; linearizzazione e retta dei minimi quadrati; leggi di potenza e grafici logaritmici; errori casuali ed errori sistematici; compatibilità fra misure
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM); A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes (1805), appendice sul metodo dei minimi quadrati; C. F. Gauss, Theoria motus corporum coelestium (1809); Libro della galassia, capitolo «Misure, unità e incertezza», paragrafo «Dai dati al modello»
c-t1: 1.115
c-t2: 1.569
c-t3: 2.217
c-t4: 3.128
c-t5: 4.424
c-y1: sqrt(5)
c-y2: sqrt(10)
c-y3: sqrt(20)
c-y4: sqrt(40)
c-y5: sqrt(80)
c-g1: 2*5/t1^2
c-g2: 2*10/t2^2
c-g3: 2*20/t3^2
c-g4: 2*40/t4^2
c-g5: 2*80/t5^2
c-mx: (t1+t2+t3+t4+t5)/5
c-my: (y1+y2+y3+y4+y5)/5
c-sxx: (t1-mx)^2+(t2-mx)^2+(t3-mx)^2+(t4-mx)^2+(t5-mx)^2
c-sxy: (t1-mx)*(y1-my)+(t2-mx)*(y2-my)+(t3-mx)*(y3-my)+(t4-mx)*(y4-my)+(t5-mx)*(y5-my)
c-bb: sxy/sxx
c-aa: my-bb*mx
c-gf: 2*bb^2
c-dl: -aa/bb
c-rs: (y1-aa-bb*t1)^2+(y2-aa-bb*t2)^2+(y3-aa-bb*t3)^2+(y4-aa-bb*t4)^2+(y5-aa-bb*t5)^2
c-sr: sqrt(rs/3)
c-ub: sr/sqrt(sxx)
c-ugf: 4*bb*ub
c-ut: 0.002
c-uh: 0.05
c-rg1: sqrt((uh/5)^2+(2*ut/t1)^2)*100
c-rg5: sqrt((uh/80)^2+(2*ut/t5)^2)*100
---
## Un esperimento sul monolite {#monolite}

A qualche chilometro dalla colonia il terreno si alza in un monolite di roccia scura, con una parete quasi verticale alta più di ottanta metri. Nora Lindqvist ed Emeka Obi lo hanno scelto per la misura più accurata della gravità mai fatta su {{pianeta}} con mezzi semplici. Sulla cima hanno montato un braccio che sporge oltre la parete, da cui lasciano cadere una sfera d'acciaio; due fotocellule, una sotto il braccio e una alla quota d'arrivo, misurano il tempo di caduta con una risoluzione di un millesimo di secondo. Senz'aria, la sfera cade senza attrito, e il modello fisico è quello del moto uniformemente accelerato con partenza da ferma:

$$h = \tfrac{1}{2}\,g\,t^2 .$$

Le altezze di caduta, misurate con un telemetro laser, sono 5, 10, 20, 40 e 80 metri, con un'incertezza di circa 5 centimetri; i tempi misurati, mediati su dieci lanci per ciascuna altezza, sono {{t1|3}}, {{t2|3}}, {{t3|3}}, {{t4|3}} e {{t5|3}} secondi, con un'incertezza di circa 2 millesimi.

## Primo passo: una gravità per ogni altezza {#punto}

La strada più diretta è ricavare $g$ da ciascuna coppia di dati, con $g = 2h/t^2$. Si ottengono cinque valori: {{g1|2}}, {{g2|2}}, {{g3|2}}, {{g4|2}} e {{g5|2}} metri al secondo quadrato.

Per sapere quanto sia affidabile ciascun valore bisogna sapere come le incertezze dell'altezza e del tempo si trasmettono alla gravità. È il problema della propagazione delle incertezze, introdotto nel paragrafo [Dai dati al modello](unit:physics-01#s-0-40) del libro. Per una grandezza ottenuta come prodotto o quoziente di grandezze indipendenti, le incertezze relative si sommano in quadratura, cioè come i lati di un triangolo rettangolo, e un esponente moltiplica l'incertezza relativa della grandezza a cui si applica:

$$\frac{u(g)}{g} = \sqrt{\left(\frac{u(h)}{h}\right)^2 + \left(2\,\frac{u(t)}{t}\right)^2} .$$

Per la caduta da 5 metri l'incertezza relativa vale circa il {{rg1|1}}%, per quella da 80 metri circa il {{rg5|2}}%. Le cadute lunghe sono molto più precise, perché la stessa incertezza assoluta sul tempo e sull'altezza pesa meno su valori più grandi. Il modulo sulla dimostrazione spiega perché la somma avviene in quadratura e non in modo semplice.

## Il segnale di un errore sistematico {#sistematico}

I cinque valori di $g$ hanno una caratteristica che sfugge a una lettura frettolosa, perché crescono con l'altezza. Il valore da 5 metri è il più basso, quelli da 40 e 80 metri i più alti, e la differenza fra il primo e l'ultimo supera di molto l'incertezza del primo. Se le differenze fossero dovute soltanto a errori casuali, i valori dovrebbero disperdersi a caso intorno a un valore medio, senza un andamento.

Un andamento regolare è la firma di un errore sistematico. Emeka formula un'ipotesi: la fotocellula di partenza registra il passaggio della sfera con un piccolo ritardo, sempre uguale. Un ritardo costante $\delta$ allunga tutti i tempi della stessa quantità, e pesa di più sui tempi brevi, quindi abbassa soprattutto le gravità ricavate dalle cadute corte. L'ipotesi spiega l'andamento; resta da misurare il ritardo.

## Secondo passo: rendere lineare il modello {#linearizzare}

Se il ritardo esiste, il tempo misurato è $t = t_\text{vero} + \delta$, e il modello diventa $h = \frac{1}{2}g(t - \delta)^2$. Prendendo la radice quadrata dei due membri si ottiene una relazione lineare fra $\sqrt{h}$ e $t$:

$$\sqrt{h} = \sqrt{\frac{g}{2}}\;t \; - \; \sqrt{\frac{g}{2}}\;\delta .$$

In un grafico con $t$ in ascissa e $\sqrt{h}$ in ordinata i punti devono stare su una retta. La pendenza della retta dà la gravità, $g = 2 \times \text{pendenza}^2$; l'intercetta, divisa per la pendenza e cambiata di segno, dà il ritardo. Trasformare un modello in una retta si chiama linearizzazione, ed è uno degli strumenti più usati nei laboratori: una retta si riconosce a occhio, i suoi due parametri si stimano con formule semplici, e gli scostamenti dalla retta si vedono subito.

## Terzo passo: la retta dei minimi quadrati {#minimi}

Fra tutte le rette possibili si sceglie quella che rende minima la somma dei quadrati delle distanze verticali fra i punti e la retta. Il metodo fu pubblicato da Adrien-Marie Legendre nel 1805, per calcolare le orbite delle comete, e giustificato da Carl Friedrich Gauss nel 1809 con la teoria degli errori: se gli errori seguono la distribuzione a campana, la retta dei minimi quadrati è la più probabile. Per $n$ punti $(x_i, y_i)$ con medie $\bar x$ e $\bar y$, la pendenza e l'intercetta valgono

$$b = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}, \qquad a = \bar y - b\,\bar x .$$

Con i dati del monolite la pendenza vale circa {{bb|4}} e l'intercetta circa {{aa|4}}, in radici di metro al secondo la prima e in radici di metro la seconda. Ne seguono una gravità di circa {{gf|3}} metri al secondo quadrato e un ritardo della fotocellula di circa {{dl|4}} secondi, una decina di millesimi.

Anche la pendenza ha la sua incertezza, che si stima dalla dispersione dei punti intorno alla retta. Gli scarti, cioè le differenze fra i punti e la retta, hanno una deviazione standard di circa {{sr}}, e l'incertezza della pendenza è quella deviazione divisa per la radice di $\sum (x_i - \bar x)^2$. Trasmessa alla gravità, dà circa {{ugf|3}} metri al secondo quadrato. Il risultato finale è

$$g = ({{gf|3}} \pm {{ugf|3}})\ \mathrm{m/s^2},$$

venti volte più preciso di quello che Ivo aveva ottenuto con il cronometro dal tetto della stazione, e in accordo con il valore della scheda del pianeta.

## Controllare la retta: gli scarti {#scarti}

Prima di fidarsi di una retta conviene guardare gli scarti. Se il modello è giusto, gli scarti sono piccoli, cambiano segno in modo irregolare e non mostrano andamenti. Gli scarti della retta del monolite alternano segni positivi e negativi senza una tendenza: il modello con il ritardo costante descrive bene i dati. Se si fosse adattata una retta senza intercetta, imponendo un ritardo nullo, gli scarti avrebbero mostrato una curvatura sistematica, la stessa che si vedeva nell'aumento delle gravità con l'altezza.

## Punti che pesano di più {#pesi}

Il metodo dei minimi quadrati, nella forma usata sopra, tratta tutti i punti allo stesso modo. Se le incertezze dei punti sono molto diverse, conviene invece dare più peso ai punti più precisi. Nei minimi quadrati pesati ogni scarto al quadrato viene diviso per il quadrato dell'incertezza del punto prima di sommare, e la retta segue soprattutto i punti con le incertezze più piccole. Un punto con incertezza doppia di un altro conta quattro volte meno.

Nel caso del monolite le incertezze in ordinata, sulla radice dell'altezza, sono simili per tutti i punti, e il metodo semplice basta. In altri esperimenti la differenza è decisiva. Se Ivo volesse unire nella stessa retta le sue cadute cronometrate a mano, con incertezze di qualche centesimo di secondo, e quelle delle fotocellule, con incertezze di qualche millesimo, il metodo semplice lascerebbe che i suoi punti imprecisi spostassero la retta quanto i punti buoni; il metodo pesato li farebbe contare per quello che valgono.

C'è un altro modo di controllare un risultato, più semplice di qualunque formula: misurare la stessa grandezza con un metodo diverso. Emeka ha costruito un pendolo con un filo lungo due metri e ha misurato cento oscillazioni con le fotocellule. Il periodo dà una gravità compatibile con quella del monolite, con un'incertezza simile. Due metodi con errori sistematici diversi che danno lo stesso risultato valgono più di un solo metodo ripetuto mille volte.

## Leggi di potenza e grafici logaritmici {#logaritmi}

La linearizzazione con la radice quadrata funziona perché si sapeva in anticipo che l'altezza dipende dal quadrato del tempo. Quando l'esponente di una legge di potenza è ignoto, si usa un altro trucco. Se $y = k\,x^n$, prendendo il logaritmo dei due membri si ottiene $\log y = \log k + n \log x$: in un grafico con entrambi gli assi logaritmici la legge di potenza diventa una retta, e la sua pendenza è l'esponente. Con i dati del monolite, la pendenza del grafico logaritmico dell'altezza in funzione del tempo vale circa 2, come previsto dalla fisica della caduta. I grafici logaritmici sono usati in ogni scienza per scoprire leggi di potenza: dal periodo dei pendoli al metabolismo degli animali, come discute il modulo sul ponte fra le discipline.

::: sintesi Che cosa portarsi via
- Nei prodotti e nei quozienti le incertezze relative si sommano in quadratura; un esponente moltiplica l'incertezza relativa.
- Un andamento regolare dei risultati con una variabile indica un errore sistematico.
- La linearizzazione trasforma un modello in una retta, la cui pendenza e intercetta hanno un significato fisico.
- La retta dei minimi quadrati rende minima la somma dei quadrati degli scarti; gli scarti vanno sempre controllati.
- In un grafico con assi logaritmici una legge di potenza è una retta con pendenza uguale all'esponente.
:::

## Domande di controllo {#controllo}

::: esercizio L'incertezza della caduta breve [medio]
Calcola l'incertezza relativa della gravità ricavata dalla caduta da 5 m, con $u(h) = 0{,}05$ m e $u(t) = 0{,}002$ s. Quale dei due contributi pesa di più?
>>> soluzione
$u(h)/h = 1\%$ e $2u(t)/t = 2 \times 0{,}002/{{t1|3}} \approx 0{,}36\%$. Sommati in quadratura danno circa il {{rg1|1}}%: pesa di più l'incertezza dell'altezza.
:::

::: esercizio Il ritardo e la gravità [medio]
Spiega perché un ritardo costante della fotocellula di partenza abbassa la gravità ricavata dalle cadute brevi più di quella ricavata dalle cadute lunghe.
>>> soluzione
Il ritardo allunga ogni tempo della stessa quantità. Su un tempo breve l'aumento relativo è maggiore, e poiché $g = 2h/t^2$ dipende dal quadrato del tempo, la gravità calcolata diminuisce di circa il doppio di quell'aumento relativo. Sulle cadute lunghe lo stesso ritardo pesa meno.
:::

::: esercizio La legge del pendolo [avanzato]
Per verificare che il periodo di un pendolo è proporzionale alla radice della lunghezza, quale grafico conviene costruire? Quale pendenza ci si aspetta?
>>> soluzione
Un grafico con assi logaritmici, del logaritmo del periodo in funzione del logaritmo della lunghezza: la legge $T \propto L^{1/2}$ diventa una retta di pendenza 0,5. In alternativa si può tracciare il quadrato del periodo in funzione della lunghezza, che deve dare una retta passante per l'origine.
:::
