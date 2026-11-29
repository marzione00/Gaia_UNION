---
id: m03
titolo: Dal filmato alla velocità
sottotitolo: Campionare un moto, calcolare differenze finite, domare il rumore con la retta dei minimi quadrati e arrivare alla derivata come limite
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: campionamento e differenze finite; rumore e derivata numerica; retta dei minimi quadrati per la legge oraria; velocità istantanea; limite e derivata; velocità media; grafico posizione-tempo e pendenza
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Dal filmato ai dati: campionamento, differenze finite e rumore», «Successioni, somme e idea di limite» e «Differenze finite e derivate»; il filmato della medusa è di fantasia
c-sv: sqrt(2)*0.01*30
c-sw: sqrt(2)*0.01/1
c-sq: 0.01*sqrt(12/(31*(31^2-1)))*30
---
## Una medusa davanti allo steccato {#medusa}

All'avamposto abitato più vicino alla colonia, il recinto delle serre è uno steccato di paletti piantati ogni due metri. Nelle giornate di vento costante, le meduse galleggianti del pianeta lo superano lentamente, sacche trasparenti piene di gas leggero che si lasciano trasportare dall'aria a mezzo metro dal suolo. Noah Brandt ne filma una con la telecamera fissata su un treppiede, perpendicolare allo steccato, a trenta fotogrammi al secondo. Vuole sapere quanto veloce va la medusa, e se va davvero a velocità costante, come sembra a occhio.

Il problema sembra banale e non lo è. Il filmato dà posizioni a istanti separati, ciascuna con un piccolo errore di lettura. Per passare dalle posizioni alla velocità bisogna fare delle differenze, e le differenze amplificano gli errori. Questo capitolo mostra come gestire il problema, e come la stessa operazione, portata al limite, definisca la velocità istantanea.

## Campionare {#campionare}

Un filmato a trenta fotogrammi al secondo registra la posizione della medusa a intervalli di $\Delta t = 1/30$ s, circa 33 millisecondi. È un campionamento: il moto continuo viene sostituito da una successione di posizioni $x_0, x_1, x_2, \dots$ agli istanti $t_0, t_1, t_2, \dots$, separati dallo stesso intervallo. Fra un fotogramma e l'altro non sappiamo che cosa succede; se la medusa facesse un rapido zig-zag in meno di 33 millisecondi, il filmato non lo vedrebbe.

La regola pratica è che il campionamento deve essere abbastanza fitto da seguire le variazioni più rapide che interessano. Per una medusa che si sposta di un metro e mezzo al secondo, trenta posizioni al secondo sono moltissime; per il battito d'ali di un insetto sarebbero troppo poche. Noah, per cominciare, usa un fotogramma ogni sei, cioè una posizione ogni 0,2 secondi.

## Differenze finite {#differenze}

Con i paletti dello steccato come scala, Noah legge le posizioni del centro della sacca:

| $t$ (s) | 0,0 | 0,2 | 0,4 | 0,6 | 0,8 | 1,0 |
|---|---|---|---|---|---|---|
| $x$ (m) | 0,00 | 0,31 | 0,59 | 0,91 | 1,19 | 1,52 |

La velocità media in ciascun intervallo è il rapporto fra la differenza di due posizioni successive e l'intervallo di tempo, una differenza finita:

$$ v_{i} \approx \frac{x_{i+1} - x_i}{\Delta t} . $$

I cinque valori sono 1,55; 1,40; 1,60; 1,40 e 1,65 m/s. Oscillano intorno a un valore di circa un metro e mezzo al secondo, con scarti di quasi un decimo. La medusa accelera e frena davvero, oppure le oscillazioni vengono dagli errori di lettura?

Una seconda formula, la differenza centrata, usa i due punti ai lati di quello che interessa:

$$ v_{i} \approx \frac{x_{i+1} - x_{i-1}}{2\,\Delta t} . $$

È più accurata quando la velocità cambia, perché il punto in cui si stima la velocità sta esattamente a metà dell'intervallo usato. Con i dati di Noah dà 1,48; 1,50; 1,50 e 1,53 m/s, valori molto più regolari dei precedenti.

## Il rumore cresce dividendo {#rumore}

Noah stima di leggere ogni posizione con un'incertezza di circa un centimetro: la sacca ha un bordo sfumato e la scala dei paletti è lontana. Un centimetro su un metro e mezzo sembra poco. Nella differenza di due posizioni, però, le due incertezze indipendenti si combinano in quadratura, e la differenza ha un'incertezza di $\sqrt 2$ centimetri. Dividendo per l'intervallo di tempo, l'incertezza sulla velocità vale

$$ \sigma_v = \frac{\sqrt 2\,\sigma_x}{\Delta t} . $$

Con $\Delta t = 0{,}2$ s si ottengono circa 0,07 m/s: le oscillazioni della tabella sono proprio di questo ordine, e si spiegano con gli errori di lettura. Con tutti i fotogrammi, cioè con $\Delta t = 1/30$ s, l'incertezza sulla velocità salirebbe a circa {{sv|2}} m/s, più di un quarto della velocità da misurare: le differenze fra fotogrammi successivi sarebbero quasi soltanto rumore. Con $\Delta t = 1$ s scenderebbe a circa {{sw|3}} m/s.

La lezione è generale. La derivata numerica, cioè la stima di una velocità con differenze di posizioni, amplifica il rumore tanto più quanto più l'intervallo è piccolo. Allargare l'intervallo riduce il rumore e fa perdere dettaglio: se la medusa cambiasse davvero velocità in un decimo di secondo, un intervallo di un secondo lo nasconderebbe. La scelta di $\Delta t$ è un compromesso fra rumore e risoluzione temporale, e dipende da che cosa si vuole vedere.

## La retta dei minimi quadrati {#minimi-quadrati}

Se si sa, o si suppone, che il moto è uniforme, esiste un metodo migliore delle differenze: si cerca la retta $x = x_0 + vt$ che passa più vicino a tutti i punti insieme. Il criterio usuale sceglie la retta che rende minima la somma dei quadrati delle distanze verticali fra i punti e la retta, cioè dei residui. È il metodo dei minimi quadrati, introdotto da Legendre nel 1805 e giustificato da Gauss pochi anni dopo.

Per una retta, la pendenza che minimizza la somma dei quadrati si calcola con una formula chiusa:

$$ v = \frac{\sum_i (t_i - \bar t)(x_i - \bar x)}{\sum_i (t_i - \bar t)^2} , $$

dove $\bar t$ e $\bar x$ sono le medie dei tempi e delle posizioni. Con i sei punti di Noah, $\bar t = 0{,}5$ s e $\bar x \approx 0{,}753$ m; il numeratore vale circa 1,056 m·s e il denominatore 0,70 s², e la pendenza vale circa 1,51 m/s. L'intercetta vale $\bar x - v\,\bar t \approx -0{,}001$ m, praticamente zero. I residui sono tutti di qualche millimetro o di un centimetro, coerenti con l'incertezza di lettura.

Il vantaggio della retta è che usa tutti i punti. Con $N$ punti equidistanti e incertezze uguali $\sigma_x$, l'incertezza della pendenza vale

$$ \sigma_v = \frac{\sigma_x}{\Delta t}\sqrt{\frac{12}{N\,(N^2 - 1)}} , $$

che diminuisce rapidamente con il numero di punti. Con tutti i 31 fotogrammi del primo secondo e un centimetro di incertezza ciascuno, l'incertezza della velocità vale circa {{sq|4}} m/s, più del doppio meglio della differenza fra il primo e l'ultimo punto, e settanta volte meglio della differenza fra due fotogrammi successivi. La retta dei minimi quadrati ha però un prezzo: presuppone il modello. Se la medusa accelerasse, la retta darebbe una velocità media, e i residui mostrerebbero un andamento sistematico, a forma di arco, invece di oscillare a caso intorno allo zero. Guardare i residui è il modo di verificare il modello.

## La velocità in un istante {#istantanea}

Fin qui la velocità è sempre stata una velocità media su un intervallo. Che cosa significa la velocità della medusa in un istante preciso? Per un moto uniforme la domanda è facile, perché la velocità media è la stessa in ogni intervallo. Per un moto che cambia, la risposta richiede un'idea nuova.

Si consideri un oggetto che parte da fermo e accelera, con legge oraria $x = 0{,}5\,t^2$, in metri e secondi. Si vuole la sua velocità all'istante $t = 1$ s. La velocità media fra 1 e 2 secondi vale $(2 - 0{,}5)/1 = 1{,}5$ m/s. Fra 1 e 1,1 secondi vale $(0{,}605 - 0{,}5)/0{,}1 = 1{,}05$ m/s. Fra 1 e 1,01 secondi vale circa 1,005 m/s. Restringendo l'intervallo, le velocità medie si avvicinano sempre più a 1 m/s, e la differenza si riduce in proporzione all'intervallo. Il valore a cui tendono si chiama limite, e definisce la velocità istantanea:

$$ v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx}{dt} . $$

L'operazione si chiama derivata della posizione rispetto al tempo. Geometricamente, la velocità media fra due istanti è la pendenza della corda che unisce due punti del grafico posizione-tempo; quando i due punti si avvicinano, la corda tende alla retta tangente al grafico, e la velocità istantanea è la pendenza della tangente. Per un moto uniforme il grafico è già una retta, ogni corda coincide con la retta stessa, e la velocità istantanea è uguale alla velocità media in ogni intervallo. Il libro della galassia sviluppa l'idea nei paragrafi sul [limite](unit:physics-03#s-0-26) e sulle [differenze finite e derivate](unit:physics-03#s-0-27).

## Il limite e il filmato {#limite-filmato}

C'è una tensione evidente fra la definizione matematica e la misura. La derivata chiede un intervallo che tende a zero; il filmato offre al massimo trenta posizioni al secondo, e la sezione sul rumore ha mostrato che gli intervalli più piccoli danno le stime peggiori. Nella pratica la velocità istantanea si stima sempre con un intervallo finito, abbastanza piccolo da seguire le variazioni del moto e abbastanza grande da contenere il rumore, oppure si adatta un modello ai dati e se ne calcola la derivata. Il limite resta la definizione, il concetto verso cui le stime convergono quando le misure migliorano.

## Che cosa ha imparato Noah {#imparato}

Con tutti i fotogrammi del primo secondo e la retta dei minimi quadrati, la medusa risulta muoversi a circa 1,51 m/s, con un'incertezza di qualche millimetro al secondo, e i residui oscillano a caso intorno allo zero, senza andamenti sistematici. Entro la precisione del filmato, il moto è uniforme. Il vento della stazione, nello stesso momento, soffiava a circa 1,6 m/s. La medusa va un poco più piano dell'aria che la trasporta, e la differenza è una domanda per i biologi.

## Domande di controllo {#controllo}

::: esercizio Differenze centrate [medio]
Calcola con la differenza centrata la velocità della medusa agli istanti 0,2 s e 0,8 s, con i dati della tabella.
>>> soluzione
A 0,2 s: $(0{,}59 - 0{,}00)/0{,}4 \approx 1{,}48$ m/s. A 0,8 s: $(1{,}52 - 0{,}91)/0{,}4 \approx 1{,}53$ m/s.
:::

::: esercizio Il limite di un'altra legge [avanzato]
Per la legge oraria $x = 2t^2$, calcola le velocità medie fra $t = 3$ s e $t = 3 + \Delta t$ per $\Delta t = 1$; 0,1; 0,01 s, e indica il loro limite.
>>> soluzione
La velocità media vale $[2(3 + \Delta t)^2 - 18]/\Delta t = 12 + 2\Delta t$: 14, 12,2 e 12,02 m/s. Il limite vale 12 m/s, cioè la derivata $4t$ calcolata in $t = 3$ s.
:::
