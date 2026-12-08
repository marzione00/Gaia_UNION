---
id: m03
titolo: Scomporre per trovare gli zeri
sottotitolo: Capitolo di campo presso una sorgente calda circondata da anelli di depositi minerali, dove un profilo del bacino va letto al contrario, per imparare a scomporre un polinomio in fattori con il raccoglimento, i prodotti notevoli e il trinomio, e per usare la scomposizione nella ricerca degli zeri e della loro molteplicità
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:sorgente
concetti: raccoglimento totale e parziale; scomposizione con i prodotti notevoli; trinomio di secondo grado; legge di annullamento del prodotto; zeri e molteplicità
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Scomporre: leggere la distributività al contrario» e «Zeri e molteplicità»; per la temperatura di ebollizione dell'acqua ad alta pressione, IAPWS, Revised Release on the IAPWS Industrial Formulation 1997 for the Thermodynamic Properties of Water and Steam, 2007
---
## Gli anelli della Scaturigo Rinmi {#sorgente}

La Scaturigo Rinmi è una conca larga trentacinque metri, al centro di un anello di depositi minerali. Con un'aria di {{pBar|2}} bar l'acqua bolle soltanto a circa 185 °C, e al centro della sorgente arriva vicina all'ebollizione; verso il bordo si raffredda, e la superficie si colora di anelli diversi, ciascuno formato da tappeti di microrganismi adatti a un intervallo di temperatura. Bianca Santamaria, la biologa dell'avamposto di ricerca, vi lavora da settimane con Lucilla Arcangeli, che la aiuta a misurare la profondità del bacino.

Lucilla ha costruito un modello del profilo: lungo un diametro, a distanza $x$ metri dal bordo occidentale, la profondità vale circa $0{,}01\,x(35-x)$ metri. Bianca le chiede dove la profondità si annulla e dove raggiunge certi valori, e Lucilla scopre che la risposta è facile in alcune forme della formula e difficile in altre. In questa forma la risposta alla prima domanda si legge subito: un prodotto si annulla quando si annulla uno dei suoi fattori, e quindi la profondità è zero per $x=0$ e per $x=35$, cioè sui due bordi. Se la formula fosse scritta come $0{,}35x-0{,}01x^2$, la stessa informazione sarebbe nascosta. Scomporre un polinomio significa riscriverlo come prodotto, e il prodotto rende visibili gli zeri.

## La legge di annullamento del prodotto {#annullamento}

Fra i numeri reali vale una proprietà semplice e decisiva: un prodotto è zero se e solo se almeno uno dei fattori è zero,
$$AB=0\iff A=0\ \text{oppure}\ B=0.$$
Il verso da destra a sinistra è evidente, perché qualunque numero moltiplicato per zero dà zero. Il verso da sinistra a destra si dimostra per contronominale: se $A\neq0$ e $B\neq0$, si può dividere per entrambi, e $AB=0$ darebbe $1=0$. La legge si estende a un numero qualsiasi di fattori, e trasforma un'equazione difficile in alcune equazioni facili. L'equazione $x(x-3)(2x+1)=0$ si risolve leggendo i fattori: $x=0$, $x=3$, $x=-\tfrac12$.

La legge vale soltanto quando il secondo membro è zero. Da $(x-1)(x-2)=6$ non segue che $x-1=6$ oppure $x-2=6$, perché un prodotto può valere 6 in infiniti modi, come $2\cdot3$ o $\tfrac12\cdot12$. Per usare la legge bisogna prima portare tutto a primo membro e scomporre di nuovo.

## Il raccoglimento {#raccoglimento}

La prima domanda davanti a un polinomio da scomporre è sempre la stessa: tutti i termini hanno un fattore comune? Se sì, lo si raccoglie, scrivendo fuori dalla parentesi il MCD dei termini e dentro i quozienti:
$$6x^3-9x^2=3x^2(2x-3).$$
È la proprietà distributiva letta da destra a sinistra. Il controllo consiste nello sviluppare il prodotto e ritrovare il polinomio di partenza. Il profilo di Lucilla, scritto come $0{,}35x-0{,}01x^2$, ha il fattore comune $0{,}01x$, e il raccoglimento restituisce $0{,}01x(35-x)$.

Quando il fattore comune riguarda soltanto alcuni gruppi di termini, si prova il raccoglimento parziale:
$$ax+ay+bx+by=a(x+y)+b(x+y)=(a+b)(x+y).$$
Il passaggio funziona perché, dopo il primo raccoglimento, la parentesi $(x+y)$ è identica nei due gruppi e si può raccogliere a sua volta. Se le parentesi risultano diverse, si prova a raggruppare i termini in un altro modo, oppure si cambia strategia.

## I prodotti notevoli al contrario {#notevoli}

I prodotti notevoli del capitolo precedente si leggono anche nel verso opposto. Una differenza di quadrati si scompone nel prodotto di una somma per una differenza:
$$x^2-9=(x-3)(x+3),\qquad 4a^2-25b^2=(2a-5b)(2a+5b).$$
Un trinomio con due quadrati e il doppio del loro prodotto è il quadrato di un binomio:
$$x^2+6x+9=(x+3)^2,\qquad 9y^2-12y+4=(3y-2)^2.$$
Per riconoscerlo si controllano i due termini estremi, che devono essere quadrati positivi, e il termine centrale, che deve valere il doppio del prodotto delle loro basi. Anche le somme e le differenze di cubi hanno una scomposizione:
$$a^3-b^3=(a-b)(a^2+ab+b^2),\qquad a^3+b^3=(a+b)(a^2-ab+b^2).$$
Il secondo fattore, chiamato falso quadrato, resta irriducibile fra i reali.

L'ordine dei tentativi conta. Davanti a $2x^3-8x$ conviene raccogliere prima $2x$, ottenendo $2x(x^2-4)$, e poi riconoscere la differenza di quadrati: $2x(x-2)(x+2)$. Chi cerca subito un prodotto notevole del terzo grado non trova nulla, e perde tempo.

## Il trinomio di secondo grado {#trinomio}

Molti polinomi di secondo grado hanno la forma $x^2+sx+p$. Se si trovano due numeri $u$ e $v$ con somma $s$ e prodotto $p$, allora
$$x^2+sx+p=(x+u)(x+v),$$
perché sviluppando il secondo membro si ottiene $x^2+(u+v)x+uv$. Per $x^2-4x-12$, il polinomio che nel modulo del pontile confrontava due progetti, servono due numeri con somma $-4$ e prodotto $-12$: sono $-6$ e $2$. Quindi $x^2-4x-12=(x-6)(x+2)$, e i due progetti si equivalgono per $x=6$; il valore $x=-2$ è uno zero del polinomio, privo di significato per una lunghezza.

Quando il coefficiente di $x^2$ è diverso da 1 si può separare il termine centrale. Per $6x^2+x-2$ si cercano due numeri con somma 1 e prodotto $6\cdot(-2)=-12$: sono 4 e $-3$. Allora
$$6x^2+x-2=6x^2+4x-3x-2=2x(3x+2)-(3x+2)=(2x-1)(3x+2).$$
La scelta dei due numeri serve proprio a far comparire due parentesi uguali dopo il raccoglimento parziale. Se due numeri interi con la somma e il prodotto richiesti non esistono, il trinomio può avere zeri irrazionali, oppure nessuno zero reale. Il capitolo sulle equazioni di secondo grado mostrerà come trovarli in ogni caso con il completamento del quadrato.

## Dove la conca è profonda due metri {#due}

Bianca vuole posare un sensore di temperatura dove la conca è profonda esattamente 2 metri. Con il modello di Lucilla l'equazione è $0{,}01\,x(35-x)=2$. La tentazione è leggere i fattori, come per gli zeri, ma il secondo membro è 2, e la legge di annullamento del prodotto non si applica. Si moltiplica per 100 e si porta tutto a primo membro:
$$x^2-35x+200=0.$$
Servono due numeri con somma $-35$ e prodotto 200. Le coppie di interi con prodotto 200 sono poche, e nessuna ha somma 35: 5 e 40 danno 45, 8 e 25 danno 33, 10 e 20 danno 30. Il trinomio non si scompone con coefficienti interi. Le soluzioni esistono comunque, e sono numeri irrazionali, che nessuna coppia di interi può rappresentare esattamente. Provando qualche valore, Lucilla trova che il polinomio vale $+4$ per $x=7$ e $-6{,}25$ per $x=7{,}5$, e quindi si annulla fra 7 e 7,5; per simmetria rispetto al centro della conca, che sta a 17,5 m, l'altro punto è fra 27,5 e 28 m. Il capitolo sulle equazioni di secondo grado darà la formula esatta; per posare il sensore, mezzo metro di incertezza è già sufficiente, e Bianca sceglie il punto a circa 7,2 m dal bordo occidentale, dove il polinomio vale quasi zero, $-0{,}16$.

La scomposizione resta comunque lo strumento giusto per la domanda iniziale, dove il secondo membro era zero, e per le domande sul segno, come quella su dove la conca è più profonda di zero. Una forma non va bene per tutte le domande, e saper passare da una forma all'altra è la competenza che questo pianeta vuole insegnare.

## Dipende dai numeri che si accettano {#numeri}

La scomposizione dipende dall'insieme di numeri ammessi per i coefficienti. Il polinomio $x^2-2$ non ha fattori di primo grado con coefficienti razionali, perché $\sqrt2$ è irrazionale; fra i reali si scompone come $(x-\sqrt2)(x+\sqrt2)$. Il polinomio $x^2+1$ non ha fattori di primo grado reali, perché $x^2+1\ge1$ per ogni $x$ e non si annulla mai; diventerà scomponibile soltanto con i numeri complessi, studiati in un altro pianeta della galassia. Dire che un polinomio «non si scompone» ha senso soltanto precisando in quale insieme di numeri.

## I fattori decidono il segno {#segno}

La scomposizione serve anche a studiare il segno di un polinomio, cioè a sapere dove è positivo e dove negativo. Il segno di un prodotto dipende soltanto dai segni dei fattori: è positivo se i fattori negativi sono in numero pari, negativo se sono in numero dispari. Per il profilo $0{,}01\,x(35-x)$ i fattori $x$ e $35-x$ sono entrambi positivi fra 0 e 35, e il prodotto è positivo, cioè la profondità è positiva; per $x$ maggiore di 35 il secondo fattore diventa negativo, e il modello dà una profondità negativa, che non ha senso fisico.

Per un polinomio con più fattori conviene una tabella: una riga per ogni fattore, con il segno nei vari intervalli delimitati dagli zeri, e un'ultima riga con il segno del prodotto. Per $P(x)=(x+2)(x-1)(x-4)$ gli zeri dividono la retta in quattro intervalli; prima di $-2$ tutti e tre i fattori sono negativi e il prodotto è negativo; fra $-2$ e 1 è positivo; fra 1 e 4 negativo; dopo 4 positivo. Il segno si alterna a ogni zero semplice. Questa tecnica è il cuore delle disequazioni, che un altro pianeta del percorso studia nel dettaglio, e funziona soltanto se il polinomio è stato scomposto: nella forma sviluppata il segno non si legge.

## Zeri e molteplicità {#molteplicita}

Uno zero di un polinomio $P(x)$ è un numero $a$ per cui $P(a)=0$. Dalla scomposizione gli zeri si leggono fattore per fattore, ma un fattore può comparire più volte. Nel polinomio
$$P(x)=(x-1)^2(x+3)$$
lo zero 1 compare due volte e si dice di molteplicità 2, lo zero $-3$ compare una volta e ha molteplicità 1. La molteplicità ha un effetto visibile sul segno del polinomio. Vicino a $x=-3$ il fattore $x+3$ cambia segno, e con esso il polinomio; vicino a $x=1$ il fattore $(x-1)^2$ resta positivo da entrambe le parti, e il polinomio tocca lo zero senza cambiare segno. Sul grafico, uno zero di molteplicità pari corrisponde a un punto in cui la curva sfiora l'asse orizzontale e torna indietro, uno di molteplicità dispari a un punto in cui lo attraversa.

Il profilo della sorgente ha due zeri semplici, i due bordi, e il segno del modello è positivo fra l'uno e l'altro, come deve essere per una profondità. Fuori dall'intervallo da 0 a 35 il modello dà valori negativi, cioè «profondità» sopra il livello del suolo: è il segno che quella formula descrive la conca soltanto fra i due bordi.

## Che cosa resta {#bilancio}

Scomporre significa leggere la proprietà distributiva al contrario, e la sequenza dei tentativi è quasi sempre la stessa: raccoglimento totale, raccoglimento parziale, prodotti notevoli, trinomio. Il risultato si controlla sviluppando. La scomposizione rende visibili gli zeri grazie alla legge di annullamento del prodotto, e mostra la loro molteplicità, cioè il modo in cui il polinomio si comporta vicino a ciascuno di essi. Bianca usa il profilo di Lucilla per scegliere i punti di campionamento: uno per ogni anello di colore, fra i due zeri del modello. Lucilla, dal canto suo, annota sul quaderno le tre forme del profilo, sviluppata, raccolta e scomposta, con accanto la domanda a cui ciascuna risponde meglio.

## Domande di controllo {#controllo}

::: esercizio Scomporre in ordine [medio]
Scomponi $3x^3-12x^2+12x$ e indica gli zeri con la loro molteplicità.
>>> soluzione
Si raccoglie $3x$: $3x(x^2-4x+4)$. Il trinomio è il quadrato di $x-2$, quindi $3x(x-2)^2$. Gli zeri sono $0$, semplice, e $2$, di molteplicità 2. Chi si ferma a $3x(x^2-4x+4)$ ha scomposto soltanto in parte.
:::

::: esercizio Il raccoglimento parziale [medio]
Scomponi $x^3+2x^2-9x-18$.
>>> soluzione
Raggruppando: $x^2(x+2)-9(x+2)=(x^2-9)(x+2)=(x-3)(x+3)(x+2)$. Gli zeri sono 3, $-3$ e $-2$, tutti semplici. Il controllo con $x=1$ dà a sinistra $1+2-9-18=-24$ e a destra $(-2)\cdot4\cdot3=-24$.
:::

::: esercizio Uguale a sei [avanzato]
Risolvi $(x-1)(x-2)=6$ senza commettere l'errore descritto nel modulo.
>>> soluzione
Si porta tutto a primo membro: $x^2-3x+2-6=x^2-3x-4=0$. Due numeri con somma $-3$ e prodotto $-4$ sono $-4$ e 1, quindi $(x-4)(x+1)=0$ e $x=4$ oppure $x=-1$. La verifica: $3\cdot2=6$ e $(-2)\cdot(-3)=6$.
:::
