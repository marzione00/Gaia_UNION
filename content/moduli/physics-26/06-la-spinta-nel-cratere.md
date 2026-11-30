---
id: m06
titolo: La spinta nel cratere
sottotitolo: Stima fatta sul bordo del cratere di Tonvel, una conca larga tre chilometri che a mezzogiorno raccoglie miliardi di watt di luce, per calcolare con quale forza la luce della stella spinge il fondo del cratere, una persona, un campo di pannelli e il pianeta intero, confrontarla con la spinta di una brezza e con la gravità della stella, e capire perché tanta potenza produce così poca forza
tipo: stima
livello: applica
minuti: 30
luogo: raro:cratere
concetti: pressione di radiazione; quantità di moto della luce; intensità e vettore di Poynting; rapporto fra pressione della luce e gravità
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafo «La luce spinge: pressione di radiazione»
c-ig: flux*1361*0.87
c-pg: ig/3e8*1e6
c-pw: ig*pi*1500^2/1e9
c-fc: ig/3e8*pi*1500^2
c-mc: fc/g
c-rho: pPa*0.044/(8.314*T)
c-wd: 0.5*rho*1^2
c-rw: wd/(pg*1e-6)/1000
c-fp: flux*1361/3e8*pi*(R*1000)^2/1e8
c-gp: M*5.972e24*5.93e-3*(a^3/(year/365.25)^2)/a^2/1e21
c-rt: fp*1e8/(gp*1e21)*1e13
c-hpa: pPa/100
---
## La conca di Tonvel {#conca}

Il cratere di Tonvel è una conca quasi circolare larga circa tre chilometri, aperta da un meteorite antico a qualche ora di rover da {{colonia}}. Il suo fondo è coperto di sabbia chiara, e a mezzogiorno, visto dal bordo, brilla come uno specchio opaco. Tomasz Wiśniewski e Benedetta Ruggeri ci si fermano durante un sopralluogo per il campo di pannelli che la colonia vorrebbe installare sul fondo. Benedetta, che ha appena visto la vela nella camera a vuoto di Seto, chiede quanto spinga la luce che cade in tutto il cratere.

## La pressione al suolo {#pressione}

A mezzogiorno, con il cielo limpido, al suolo arriva circa l'87% della luce del limite dell'atmosfera, cioè circa {{ig|0}} watt per metro quadrato. Su una superficie che la assorbe tutta, questa luce esercita una pressione

$$p = \frac{I}{c},$$

che con {{ig|0}} watt per metro quadrato vale circa {{pg|2}} micropascal. La sabbia chiara del fondo riflette una parte della luce, e la pressione vera è un poco più grande, fino al doppio per una superficie perfettamente riflettente; per una stima basta il valore per l'assorbimento.

## La forza sul fondo del cratere {#fondo}

Il fondo del cratere, con un raggio di un chilometro e mezzo, ha una superficie di circa sette chilometri quadrati. Sopra ci cade una potenza luminosa di circa {{pw|1}} gigawatt, quanta ne producono sei grandi centrali nucleari. La forza che questa luce esercita sul fondo, $F = pA$, è però di appena {{fc|0}} newton, il peso, sul pianeta, di circa {{mc|1}} chilogrammi. Benedetta è stupita: miliardi di watt producono la forza di un sacchetto di patate.

La ragione è nel rapporto fra energia e quantità di moto della luce. Una potenza $P$ porta ogni secondo una quantità di moto $P/c$, e $c$ è un numero enorme. Per ottenere un newton di spinta da un fascio assorbito servono trecento milioni di watt. Un'automobile che spinge sulla strada con mille newton userebbe, se dovesse spingere con la luce, la potenza di un'intera centrale elettrica moltiplicata per trecento.

## La sabbia che rimanda la luce {#sabbia}

Il fondo del cratere riflette una parte della luce, e la riflessione aggiunge spinta. Uno specchio rimanda la luce nella direzione opposta e raddoppia la pressione; la sabbia invece la diffonde in tutte le direzioni del semispazio sopra di sé, con un'intensità che cala come il coseno dell'angolo dalla verticale. Per una superficie di questo tipo il rinculo della luce diffusa vale due terzi di quello che darebbe la stessa luce rimandata tutta in verticale, e la pressione diventa $(1 + \tfrac23A)I/c$, dove $A$ è la frazione riflessa. Con la sabbia chiara del cratere, che riflette circa il quaranta per cento, la spinta cresce di poco più di un quarto. La conclusione resta la stessa: il fondo del cratere riceve dalla luce la forza di qualche chilogrammo appoggiato sul suolo.

## La forza su una persona {#persona}

Una persona in piedi sul fondo, con il sole alto, offre alla luce una sezione di circa mezzo metro quadrato, e riceve una spinta di circa un milionesimo di newton, il peso, sul pianeta, di circa due decimi di milligrammo. Nessun sensore umano può avvertirla. Il calore che la stessa luce porta, circa quattrocento watt sulla stessa sezione, si sente invece benissimo.

## Il confronto con la brezza {#brezza}

L'aria del pianeta, a circa {{hpa|0}} ettopascal e fatta d'anidride carbonica, ha una densità di circa {{rho|2}} chilogrammi per metro cubo. Una brezza di un metro al secondo che si ferma contro una parete esercita una pressione dell'ordine di $\tfrac12\rho v^2$, circa {{wd|2}} pascal: circa {{rw|0}} mila volte la pressione della luce a mezzogiorno. Anche il vento più leggero spinge molto più della stella. Sulla vela solare della colonia la pressione della luce conta perché nello spazio non c'è aria, e nessun'altra forza, a parte la gravità, la disturba.

## La luce e il pianeta {#pianeta}

Il pianeta intero, con un raggio di {{R|0}} chilometri, intercetta la luce della stella con una sezione circolare. La forza della luce su tutto il pianeta vale circa {{fp|1}} × $10^{8}$ newton, il peso sulla Terra di una ventina di migliaia di tonnellate. Sembra molto, ma la gravità della stella sul pianeta vale circa {{gp|1}} × $10^{21}$ newton. Il rapporto fra le due forze è dell'ordine di {{rt|1}} × $10^{-13}$: la pressione della luce sposta l'orbita del pianeta di una quantità che nessuno strumento misurerebbe. Per un granello di polvere, molto più piccolo, il rapporto diventa invece paragonabile a uno, perché la superficie esposta conta molto più della massa.

## Una vela spinta da un laser {#laser}

Tomasz conclude con un conto che gli piace fare con gli studenti. Nel 2016 un progetto di ricerca propose di spingere vele di pochi grammi verso le stelle vicine con un insieme di laser a terra di potenza complessiva di circa cento gigawatt. Su una vela perfettamente riflettente un fascio di quella potenza esercita una forza

$$F = \frac{2P}{c} = \frac{2 \times 10^{11}\ \text{W}}{3{,}00 \times 10^{8}\ \text{m/s}} \approx 670\ \text{N},$$

il peso sulla Terra di circa settanta chilogrammi. Applicata a una vela di un grammo, questa forza produce un'accelerazione di centinaia di migliaia di metri al secondo quadrato, decine di migliaia di volte quella di gravità. La luce spinge poco per ogni watt, ma con abbastanza watt su una massa abbastanza piccola diventa un motore formidabile.

## Riassunto {#riassunto}

La luce assorbita esercita una pressione $I/c$, circa {{pg|1}} µPa a mezzogiorno sul suolo del pianeta. Sul fondo del cratere di Tonvel, che riceve circa {{pw|0}} GW, la forza è di circa {{fc|0}} N, il peso di pochi chilogrammi, perché ogni newton di spinta richiede $3 \times 10^{8}$ W. Una persona riceve un milionesimo di newton, una brezza di un metro al secondo spinge decine di migliaia di volte più della luce, e sul pianeta intero la luce esercita una forza circa $10^{-13}$ volte la gravità della stella. Su una vela di un grammo, cento gigawatt di laser darebbero un'accelerazione enorme.

## Domande di controllo {#controllo}

::: esercizio La torcia [base]
Quale forza esercita su chi la tiene una torcia che emette 2 W di luce in un fascio?
>>> soluzione
La luce porta via una quantità di moto $P/c$ al secondo, quindi la torcia riceve un rinculo di $2/(3{,}00 \times 10^{8}) \approx 6{,}7 \times 10^{-9}$ N.
:::

::: esercizio Il campo di pannelli [medio]
Un campo di pannelli neri di un ettaro riceve 850 W/m². Quale forza esercita su di esso la luce?
>>> soluzione
$F = 850 \times 10^{4}/(3{,}00 \times 10^{8}) \approx 0{,}028$ N, il peso sul pianeta di circa quattro grammi.
:::

::: esercizio La potenza per un newton [medio]
Quale potenza deve avere un fascio perfettamente riflesso da uno specchio per spingerlo con 1 N?
>>> soluzione
$P = Fc/2 = 1{,}5 \times 10^{8}$ W, centocinquanta megawatt.
:::

::: esercizio La vela di un grammo [avanzato]
Con la forza di 670 N su una vela di 1 g, quanto tempo servirebbe per raggiungere un quinto della velocità della luce, se l'accelerazione restasse costante?
>>> soluzione
$a = 670/10^{-3} = 6{,}7 \times 10^{5}$ m/s², e $t = 0{,}2c/a = 6{,}0 \times 10^{7}/6{,}7 \times 10^{5} \approx 90$ s: un minuto e mezzo, trascurando gli effetti relativistici e il fatto che il fascio si allarga con la distanza.
:::

::: esercizio La sabbia chiara [medio]
Di quale fattore cresce la pressione della luce su una sabbia che diffonde il 40% della luce, rispetto a una superficie nera?
>>> soluzione
$1 + \tfrac23 \times 0{,}40 \approx 1{,}27$: circa il 27% in più.
:::
