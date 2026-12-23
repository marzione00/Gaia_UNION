---
id: m08
titolo: Correzioni sotto la cupola di Moar
sottotitolo: Fra le rovine dell'osservatorio della prima spedizione, una classe corregge insieme i compiti sulle disequazioni e trova sette errori frequenti, dal verso dimenticato all'estremo vietato, ciascuno con il controllo che lo avrebbe scoperto
tipo: errore
livello: base
minuti: 25
luogo: sito:osservatorio
concetti: trasformazioni che conservano o invertono il verso; disequazioni fratte e punti esclusi; disequazioni irrazionali; disequazioni con valore assoluto; intervalli, intersezione e unione; disequazioni di secondo grado
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio», «Frazioni: distinguere zeri e punti vietati», «Il valore assoluto misura una distanza» e «Radicali: prima il segno, poi il quadrato»
c-yr: year
---
## La lezione fra le rovine {#rovine}

L'Observatorium Moar fu costruito dalla prima spedizione e lasciato quando {{colonia}} ebbe il proprio. Da qui si misurarono l'anno del pianeta, circa {{yr|0}} giorni terrestri, e la distanza dalla stella, 3,18 unità astronomiche. La cupola è crollata e il telescopio è stato portato alla colonia. Restano i muri circolari e una piattaforma di cemento, riparata dal vento, dove Sveva Chiaramonti porta talvolta la classe per una lezione all'aperto, con le tute pressurizzate e i caschi collegati alla stessa radio.

Oggi la lezione è una correzione collettiva. Sveva ha raccolto gli errori più frequenti dei compiti sulle disequazioni, senza i nomi degli autori, e li proietta sul visore dei caschi uno alla volta. Galeazzo Malaspina e i compagni devono trovare l'errore e il controllo che lo avrebbe scoperto.

## Primo errore: il verso dimenticato {#verso}

Il primo compito risolve $-2x<6$ dividendo per $-2$ e scrivendo $x<-3$. Galeazzo prova un valore: con $x=0$ la disequazione di partenza dà $0<6$, vera, mentre la soluzione scritta esclude lo zero. Dividendo per un numero negativo il verso si inverte, e la risposta corretta è $x>-3$. Il controllo è un numero di prova scelto dentro e uno fuori dall'insieme trovato: se il numero interno rende falsa la disequazione, o quello esterno la rende vera, c'è un errore.

## Secondo errore: moltiplicare per un'incognita {#incognita}

Il secondo compito affronta $\dfrac{x+1}{x-2}>1$ moltiplicando i due membri per $x-2$: ottiene $x+1>x-2$, cioè $1>-2$, vera sempre, e conclude che la disequazione vale per ogni $x$ diverso da 2. Basta provare $x=0$: il primo membro vale $-\tfrac12$, che non supera 1. L'errore sta nella moltiplicazione per un'espressione di segno ignoto: dove $x-2$ è negativo il verso andava invertito. Il metodo sicuro porta tutto a sinistra e studia il segno di un unico quoziente:
$$\frac{x+1}{x-2}-1=\frac{3}{x-2}>0,$$
vero soltanto per $x>2$. Il controllo è ricordare che nelle disequazioni fratte non si moltiplica per un denominatore di segno ignoto.

## Terzo errore: il quadrato con un membro negativo {#quadrato}

Il terzo compito risolve $\sqrt{x+3}>x-1$ elevando subito al quadrato: $x+3>x^2-2x+1$, cioè $x^2-3x-2<0$, con soluzioni fra $\tfrac{3-\sqrt{17}}2\approx-0{,}56$ e $\tfrac{3+\sqrt{17}}2\approx3{,}56$. Galeazzo prova $x=-2$, che sta nel dominio della radice e fuori dall'intervallo trovato: $\sqrt1=1$ supera $-3$, quindi $-2$ è una soluzione dimenticata.

Il quadrato conserva l'ordine soltanto fra numeri positivi o nulli. Per $x<1$ il secondo membro è negativo, e la disequazione è vera in tutto il dominio, cioè per $-3\le x<1$, perché una radice è positiva o nulla. Per $x\ge1$ si può elevare, e si ottiene $1\le x<\tfrac{3+\sqrt{17}}2$. Unendo, la soluzione è $\left[-3;\tfrac{3+\sqrt{17}}2\right)$. Il controllo è separare i casi secondo il segno del membro senza radice, prima di elevare.

## Quarto errore: un valore assoluto minore di un negativo {#assoluto}

Il quarto compito contiene $|x-4|<-1$, sciolta in $1<x-4<-1$, poi in $5<x<3$, e lasciata con la scritta «controllare». La catena è contraddittoria, e il motivo sta prima del calcolo: un valore assoluto è positivo o nullo, quindi non può essere minore di $-1$. La disequazione è impossibile. Il controllo è guardare il segno della soglia prima di sciogliere il valore assoluto.

## Quinto errore: «e» al posto di «oppure» {#unione}

Il quinto compito risolve $x^2>9$ e scrive «$x>3$ e $x<-3$», concludendo che non ci sono soluzioni. Le due condizioni non possono valere insieme, e l'autore ha preso l'intersezione. Ma $x^2>9$ è vera per $x=4$ e per $x=-4$: la soluzione è l'unione $(-\infty;-3)\cup(3;+\infty)$. Un numero maggiore di 3 o minore di $-3$ basta. Il controllo è provare un numero in ciascuno dei tratti, e chiedersi quale congiunzione descrive davvero l'insieme.

## Sesto errore: il punto vietato incluso {#vietato}

Il compito successivo risolve $\dfrac{x-1}{x+2}\ge0$ con una tabella dei segni corretta, e scrive la risposta $(-\infty;-2]\cup[1;+\infty)$. La parentesi quadra su $-2$ è sbagliata: in $-2$ il denominatore si annulla e l'espressione non esiste, quindi il punto è escluso anche se la richiesta comprende l'uguaglianza. La risposta corretta è $(-\infty;-2)\cup[1;+\infty)$. Il controllo è sostituire ogni estremo incluso nella disequazione di partenza.

## Settimo errore: l'estremo arrotondato {#arrotondato}

Un ultimo compito riguarda un problema concreto: quante bombole d'ossigeno da 12 litri servono per avere almeno 75 litri? Lo studente scrive $12n\ge75$, ottiene $n\ge6{,}25$ e risponde «6 bombole». Galeazzo controlla: sei bombole danno 72 litri, meno di 75. L'arrotondamento è andato nella direzione sbagliata. Con $n$ intero e $n\ge6{,}25$, il più piccolo intero ammesso è 7, perché 6 sta fuori dalla semiretta. Il controllo è sostituire l'intero scelto nella disequazione di partenza.

Sveva fa notare che la direzione dell'arrotondamento dipende dal verso: per una condizione del tipo $n\ge6{,}25$ si arrotonda per eccesso, per una del tipo $n\le6{,}25$ per difetto. In entrambi i casi l'intero scelto deve stare dentro l'insieme soluzione reale, e la sostituzione lo conferma in un attimo.

## Da dove vengono gli errori {#origine}

Sveva raggruppa i sette errori. Il primo, il secondo e il terzo nascono da trasformazioni che cambiano il verso o l'insieme soluzione: dividere per un negativo, moltiplicare per un'espressione di segno ignoto, elevare al quadrato con un membro negativo. Il quarto ignora il segno di un valore assoluto. Il quinto confonde intersezione e unione. Il sesto tratta un punto vietato come uno zero, il settimo arrotonda nella direzione sbagliata. Tutti e sette si scoprono con lo stesso strumento: un numero di prova scelto con cura, e gli estremi sostituiti uno per uno.

Galeazzo propone di trasformare i controlli in una lista da scrivere in fondo a ogni compito: verso controllato a ogni divisione, dominio scritto prima del calcolo, segni dei membri controllati prima di ogni quadrato, congiunzioni lette due volte, estremi sostituiti, numeri di prova dentro e fuori. Sveva la appende alla parete della classe, accanto alla mappa della colonia.

## Che cosa resta {#bilancio}

Le disequazioni offrono più occasioni di errore delle equazioni, perché oltre ai valori contano il verso, i segni e le congiunzioni. Offrono anche un controllo più ricco: ogni intervallo trovato si può provare con un numero interno e uno esterno, e ogni estremo con una sostituzione. Sulla piattaforma di Moar, mentre la luce della stella cala dietro i muri della cupola, Galeazzo propone di aggiungere il controllo dei numeri di prova all'ultima riga di ogni compito.

## Domande di controllo {#controllo}

::: esercizio Trova l'errore [base]
Un compito risolve $3-x\ge5$ scrivendo $x\ge-2$. Trova l'errore con un numero di prova e correggilo.
>>> soluzione
Con $x=0$, che appartiene all'insieme scritto, si ha $3\ge5$, falso. Sottraendo 3 si ottiene $-x\ge2$, e moltiplicando per $-1$ il verso si inverte: $x\le-2$. Verifica con $x=-3$: $6\ge5$.
:::

::: esercizio Unione o intersezione [base]
Risolvi $x^2\le16$ e $x^2\ge16$, indicando in quale caso la soluzione è un'unione.
>>> soluzione
$x^2\le16$ equivale a $-4\le x\le4$, un unico intervallo, cioè un'intersezione di due condizioni. $x^2\ge16$ equivale a $x\le-4$ oppure $x\ge4$, un'unione di due semirette.
:::

::: esercizio L'estremo vietato [base]
Risolvi $\dfrac{x}{x-3}\le0$ e controlla gli estremi.
>>> soluzione
Il numeratore si annulla in 0, il denominatore in 3, escluso. Il quoziente è negativo fra 0 e 3 e nullo in 0. L'insieme è $[0;3)$: lo zero è incluso perché la richiesta comprende l'uguaglianza, il 3 escluso perché l'espressione non esiste.
:::
