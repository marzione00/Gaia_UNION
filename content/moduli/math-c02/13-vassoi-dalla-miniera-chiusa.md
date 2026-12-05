---
id: m13
titolo: Vassoi dalla miniera chiusa
sottotitolo: Caso della colonia discusso fra i container di una miniera abbandonata, le cui lamiere possono diventare vassoi per le serre, per tradurre un progetto in un polinomio di terzo grado, trovare con Ruffini le dimensioni che danno un volume richiesto e scegliere fra soluzioni diverse con i vincoli del magazzino
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: polinomi e grado; regola di Ruffini; radici razionali di un polinomio; zeri e molteplicità; trinomio di secondo grado
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Divisione tra polinomi e significato del resto» e «Zeri e molteplicità»; le misure delle lamiere sono di fantasia
c-r21: sqrt(21)
c-xb: (11-r21)/2
c-lb: 12-2*xb
---
## Lamiere da recuperare {#lamiere}

La Miniera Veris fu abbandonata dodici anni fa, quando il filone di minerale dei fondali costieri si esaurì. Portare il minerale in orbita richiedeva di superare la velocità di fuga del pianeta, {{vesc|1}} km/s, e il costo superava ormai il valore del carico. Restano i serbatoi, i container e le macchine ferme. Gianmaria Tavernari, il magazziniere di {{colonia}}, ha un'idea: le pareti dei container sono lamiere d'acciaio inossidabile in ottimo stato, e le serre hanno bisogno di vassoi per la coltura delle piantine. Le lamiere tagliate in quadrati di 12 decimetri di lato potrebbero diventare vassoi senza coperchio: si ritaglia un quadratino uguale in ogni angolo e si piegano i lembi verso l'alto.

Ermanno Castelvetro e Lucilla Arcangeli lo raggiungono alla miniera per studiare il progetto. La domanda di Gianmaria è precisa: le serre chiedono vassoi da 100 litri. Quanto devono essere grandi i quadratini da ritagliare?

## Il polinomio del volume {#modello}

Chiamiamo $x$ il lato dei quadratini ritagliati, in decimetri. Piegando i lembi, il vassoio ha altezza $x$ e base quadrata di lato $12-2x$, perché da ogni lato della lamiera si tolgono due quadratini. Il volume, in decimetri cubi, cioè in litri, è
$$V(x)=x\,(12-2x)^2=4x^3-48x^2+144x.$$
Prima di calcolare, Lucilla scrive il dominio. Un lato $x$ deve essere positivo, e la base deve avere lato positivo, quindi $12-2x>0$: il modello ha senso per $0<x<6$. Fuori da quell'intervallo il polinomio dà ancora dei numeri, ma non descrive alcun vassoio.

## Il vassoio più grande {#massimo}

Gianmaria chiede prima quale sia il vassoio più capiente ottenibile da una lamiera. Lucilla prova qualche valore: $V(1)=100$, $V(2)=2\cdot64=128$, $V(3)=3\cdot36=108$. Il massimo sembra vicino a $x=2$. Per capire se 128 litri sia davvero il massimo, risolve $V(x)=128$:
$$4x^3-48x^2+144x-128=0\quad\Longleftrightarrow\quad x^3-12x^2+36x-32=0.$$
Il valore $x=2$ è uno zero, perché $8-48+72-32=0$. La regola di Ruffini con 2 dà il quoziente $x^2-10x+16=(x-2)(x-8)$, e quindi
$$x^3-12x^2+36x-32=(x-2)^2(x-8).$$
Lo zero $x=2$ è doppio. Ricordando il significato della molteplicità, il polinomio $V(x)-128$ tocca lo zero in $x=2$ senza cambiare segno: vicino a 2 è negativo da entrambe le parti, perché $(x-2)^2\ge0$ e $x-8<0$ nel dominio. Quindi $V(x)\le128$ per ogni $x$ del dominio, e il vassoio da 128 litri, con quadratini di 2 dm, è il più capiente possibile. L'altro zero, $x=8$, cade fuori dal dominio. Lucilla nota con soddisfazione di aver trovato un massimo senza alcun metodo dell'analisi, soltanto con una scomposizione.

## Due vassoi da cento litri {#cento}

Ora la richiesta delle serre: $V(x)=100$.
$$4x^3-48x^2+144x-100=0\quad\Longleftrightarrow\quad x^3-12x^2+36x-25=0.$$
I candidati zeri razionali sono i divisori di 25: $\pm1,\pm5,\pm25$. Con $x=1$ si ottiene $1-12+36-25=0$. Ruffini con 1 dà il quoziente $x^2-11x+25$. Questo trinomio non si scompone con interi, perché nessuna coppia di interi ha somma $-11$ e prodotto 25; i suoi zeri sono
$$x=\frac{11\pm\sqrt{21}}{2},$$
cioè circa {{xb|2}} e circa 7,79. Il secondo cade fuori dal dominio. Restano due soluzioni: $x=1$ e $x\approx{{xb|2}}$.

I due vassoi hanno lo stesso volume e forme molto diverse:

| progetto | lato dei quadratini | base | altezza | volume |
|---|---|---|---|---|
| A | 1 dm | 10 dm × 10 dm | 1 dm | 100 L |
| B | {{xb|2}} dm | {{lb|2}} dm × {{lb|2}} dm | {{xb|2}} dm | 100 L |

## La scelta {#scelta}

Nessuna delle due soluzioni è sbagliata, e la scelta dipende dai vincoli. Gianmaria ne elenca tre. Gli scaffali delle serre hanno ripiani distanti 2,5 dm, e un vassoio alto più di 2 dm toglierebbe lo spazio alle piantine; il progetto B, alto più di 3 dm, è escluso. Le piantine hanno bisogno di superficie più che di profondità, perché le radici crescono poco nelle prime settimane: anche questo favorisce A. Infine la saldatura degli spigoli verticali costa in proporzione alla loro lunghezza totale, $4x$, che vale 4 dm per A e quasi 13 per B.

Ermanno aggiunge un vincolo di materiale. La lamiera usata è sempre la stessa, ma lo scarto, cioè i quattro quadratini ritagliati, vale $4x^2$ decimetri quadrati: 4 per A, più di 40 per B. Con il progetto A si spreca meno acciaio, e i ritagli possono diventare le etichette dei vassoi.

La decisione cade su A. Ermanno fa notare a Lucilla che il polinomio ha dato due soluzioni matematicamente valide, e che soltanto i vincoli esterni, scaffali, radici, saldature, scarti, hanno permesso di scegliere. Un caso reale si risolve così: la matematica restringe le possibilità, la conoscenza del contesto decide.

## Lamiere rettangolari {#rettangolari}

Alcuni container hanno pareti rettangolari, e Gianmaria chiede se il metodo funzioni anche con lamiere di 12 decimetri per 8. Il volume diventa
$$V(x)=x\,(12-2x)(8-2x),$$
e il dominio si restringe a $0<x<4$, perché il lato corto si esaurisce prima. Sviluppato, è $4x^3-40x^2+96x$, ancora un polinomio di terzo grado. Lucilla prova qualche valore: $V(1)=60$, $V(1{,}5)=67{,}5$, $V(2)=64$. Il massimo sta fra 1 e 2, vicino a 1,6, e vale poco più di 67 litri. Questa volta la verifica è meno elegante che per la lamiera quadrata. Risolvendo $V(x)=67{,}5$ si trovano due soluzioni vicine nel dominio, 1,5 e circa 1,64, e nessuno zero doppio: il massimo sta fra le due, in un punto irrazionale, e il suo valore esatto richiede un metodo dell'analisi, che Lucilla incontrerà più avanti.

Il confronto è istruttivo. Con la lamiera quadrata il massimo coincideva con uno zero doppio razionale, e l'algebra bastava a trovarlo; con quella rettangolare il massimo cade in un punto irrazionale. Gianmaria decide di usare le lamiere rettangolari per vassoi più bassi, con $x=1$, da 60 litri, destinati alle piantine appena seminate.

## Che cosa resta {#bilancio}

Il progetto si è tradotto in un polinomio di terzo grado con un dominio preciso. La regola di Ruffini e il criterio degli zeri razionali hanno trovato le soluzioni; il dominio ha scartato quelle prive di senso; la molteplicità di uno zero ha rivelato il vassoio di volume massimo; i vincoli del magazzino hanno scelto fra due soluzioni valide. Gianmaria parte con l'elenco dei container da smontare, uno per ogni trenta vassoi.

## Domande di controllo {#controllo}

::: esercizio Un volume impossibile [avanzato]
Le serre chiedono vassoi da 150 litri ricavati dalle stesse lamiere. Che cosa risponde Lucilla, e su quale risultato del modulo si basa?
>>> soluzione
Che è impossibile: si è dimostrato che $V(x)\le128$ per ogni $x$ del dominio, grazie alla scomposizione $V(x)-128=4(x-2)^2(x-8)$, che nel dominio non è mai positiva. Per 150 litri servono lamiere più grandi. Chi prova a risolvere $V(x)=150$ trova un solo zero reale, compreso fra 8 e 9, fuori dal dominio: il polinomio raggiunge 150 soltanto per valori di $x$ che non descrivono alcun vassoio.
:::

::: esercizio Un'altra lamiera [avanzato]
Con lamiere quadrate di 6 dm di lato, quale lato devono avere i quadratini per un vassoio di 16 litri? Il trinomio quoziente ha soluzioni nel dominio?
>>> soluzione
$V(x)=x(6-2x)^2=16$, cioè $4x^3-24x^2+36x-16=0$, ovvero $x^3-6x^2+9x-4=0$. Con $x=1$: $1-6+9-4=0$. Ruffini dà il quoziente $x^2-5x+4=(x-1)(x-4)$, quindi $(x-1)^2(x-4)$. Il dominio è $0<x<3$: l'unica soluzione è $x=1$, ed è doppia, quindi 16 litri è il volume massimo per quelle lamiere.
:::

::: esercizio Il dominio del vassoio [avanzato]
Perché il polinomio $V(x)=x(12-2x)^2$ dà valori positivi anche per $x=7$, e che cosa significa?
>>> soluzione
$V(7)=7\cdot(-2)^2=28$: il fattore $12-2x$ è negativo, ma compare al quadrato, e il prodotto torna positivo. Il numero è privo di significato per il problema, perché un lato di base negativo è impossibile; il dominio $0<x<6$ fa parte del modello, e un valore del polinomio fuori dal dominio non è una soluzione del problema, anche se è un numero corretto.
:::
