---
id: m07
titolo: Tre leggi da una definizione
sottotitolo: La legge della velocità, la legge oraria e la relazione senza il tempo ricavate dalla sola ipotesi di accelerazione costante, con la regola dei numeri dispari come corollario
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: minore:affioramento
concetti: moto uniformemente accelerato; legge della velocità; legge oraria del moto accelerato; relazione fra velocità e spostamento; piano inclinato e regola dei numeri dispari; grafico velocità-tempo e area del trapezio
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto uniformemente accelerato», «Grafici del moto: pendenze e aree» e «Integrali: accumulare contributi continui»; G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (1638), giornata terza, teorema II e corollario I
---
## L'ipotesi {#ipotesi}

Sull'affioramento di roccia stratificata vicino alla laguna, Ilse Varga ha piantato una fotocamera e ha ripreso un sasso che rotola giù per una lastra inclinata, con un lampeggiatore che scatta dieci volte al secondo. La fotografia mostra il sasso in posizioni sempre più distanziate. Per interpretarla servono le leggi del moto uniformemente accelerato, e questo modulo le ricava tutte da una sola ipotesi: l'accelerazione $a$ è costante nel tempo. Le leggi sono già state usate nei capitoli del pianeta; qui si mostra perché valgono, e che cosa ne segue.

## Prima legge: la velocità {#velocita}

Se l'accelerazione è costante, l'accelerazione media su qualunque intervallo è uguale ad $a$. Fra l'istante zero, con velocità $v_0$, e un istante qualunque $t$, con velocità $v$, la definizione di accelerazione media dà

$$ \frac{v - v_0}{t - 0} = a \qquad\Rightarrow\qquad v = v_0 + a\,t . $$

La stessa conclusione si ottiene con le aree. Nel grafico accelerazione-tempo, un'accelerazione costante è una retta orizzontale, e l'area sotto la retta fra 0 e $t$ vale $a\,t$. Per lo stesso ragionamento che lega l'area sotto il grafico velocità-tempo allo spostamento, l'area sotto il grafico accelerazione-tempo è la variazione di velocità. La prima legge è dimostrata.

## Seconda legge: la posizione {#posizione}

La velocità cresce linearmente, e il grafico velocità-tempo è una retta che va da $v_0$, all'istante zero, a $v_0 + at$, all'istante $t$. Per il teorema dell'area, lo spostamento fra 0 e $t$ è l'area del trapezio sotto la retta, con basi $v_0$ e $v_0 + at$ e altezza $t$:

$$ x - x_0 = \frac{v_0 + (v_0 + at)}{2}\,t = v_0\,t + \tfrac12\,a\,t^2 . $$

Il primo passaggio ha un significato da sottolineare: la velocità media sull'intervallo è la media aritmetica fra la velocità iniziale e quella finale. È vero soltanto perché la velocità cresce linearmente: in un intervallo con velocità che cresce prima in fretta e poi lentamente, come quella del pacco sotto il paracadute, la media aritmetica degli estremi darebbe un valore sbagliato. Nel moto uniformemente accelerato, invece, la parte della retta sopra la media compensa esattamente quella sotto. La seconda legge è dimostrata.

## Terza legge: senza il tempo {#senza-tempo}

Le prime due leggi contengono il tempo. Per eliminarlo si usa la forma della seconda legge con la velocità media,

$$ x - x_0 = \frac{v_0 + v}{2}\,t , $$

e si sostituisce il tempo ricavato dalla prima, $t = (v - v_0)/a$, valida se $a$ è diversa da zero:

$$ x - x_0 = \frac{(v + v_0)(v - v_0)}{2a} = \frac{v^2 - v_0^2}{2a} . $$

Moltiplicando per $2a$ si ottiene $v^2 = v_0^2 + 2a\,(x - x_0)$, la terza legge. Il prodotto di una somma per una differenza ha fatto sparire il tempo.

## Un corollario: i numeri dispari {#dispari}

Si consideri un oggetto che parte da fermo, e si divida il tempo in intervalli uguali di durata $\tau$. Alla fine dell'intervallo numero $n$ la posizione vale $\tfrac12 a (n\tau)^2$. Lo spazio percorso durante l'intervallo numero $n$ è la differenza fra le posizioni alla fine di quell'intervallo e alla fine del precedente:

$$ \Delta x_n = \tfrac12 a \tau^2 \left[n^2 - (n-1)^2\right] = \tfrac12 a \tau^2\,(2n - 1) . $$

Il fattore $2n - 1$ vale 1, 3, 5, 7, … per $n = 1, 2, 3, 4, \dots$: gli spazi percorsi in tempi uguali successivi stanno fra loro come i numeri dispari a partire dall'unità. È il corollario che Galileo enunciò nella giornata terza dei Discorsi, e che le sfere delle terrazze hanno verificato.

Il corollario ha una generalizzazione utile, quando l'oggetto parte con una velocità $v_0$ diversa da zero. Lo spazio percorso nell'intervallo $n$ vale allora $v_0\tau + \tfrac12 a\tau^2(2n - 1)$, e la differenza fra gli spazi di due intervalli consecutivi vale sempre

$$ \Delta x_{n+1} - \Delta x_n = a\,\tau^2 , $$

qualunque sia la velocità iniziale. Gli spazi successivi formano una progressione aritmetica, e la ragione della progressione dà l'accelerazione. Nella fotografia di Ilse, con il lampeggiatore a dieci lampi al secondo, gli spazi fra le immagini del sasso crescono di 1,8 cm da un'immagine alla successiva; l'accelerazione vale quindi $0{,}018/0{,}1^2 = 1{,}8$ m/s², senza bisogno di conoscere né la velocità iniziale né l'istante in cui il sasso è partito.

## La stessa dimostrazione con il calcolo {#calcolo}

Chi conosce le derivate può scrivere la dimostrazione in poche righe. L'ipotesi dice che la derivata della velocità rispetto al tempo è costante, $dv/dt = a$. Le funzioni la cui derivata è una costante $a$ sono tutte e sole le funzioni lineari $a t + C$, dove $C$ è una costante qualunque; il valore all'istante zero fissa $C = v_0$, e si ottiene la prima legge. La velocità, a sua volta, è la derivata della posizione: $dx/dt = v_0 + a t$. Le funzioni con questa derivata sono $v_0 t + \tfrac12 a t^2 + D$, e la posizione iniziale fissa $D = x_0$. È la seconda legge.

Il punto delicato è l'espressione tutte e sole. Che due funzioni con la stessa derivata differiscano soltanto per una costante è una conseguenza del teorema del valor medio di Lagrange: se la loro differenza avesse una derivata nulla in ogni istante e non fosse costante, ci sarebbe un intervallo in cui cambia, e quindi un istante in cui la sua derivata sarebbe diversa da zero. La dimostrazione con le aree e quella con le derivate sono due facce dello stesso teorema fondamentale del calcolo, che lega l'operazione di accumulare a quella di derivare.

## Il viceversa {#viceversa}

Vale anche il contrario? Se gli spazi percorsi in intervalli successivi uguali formano una progressione aritmetica, il moto è uniformemente accelerato? Per una sola scelta di $\tau$, no: un moto potrebbe soddisfare la proprietà per intervalli di un decimo di secondo e accelerare in modo irregolare dentro ogni intervallo, come il moto a scatti che la definizione di Galileo esclude per il moto uniforme. Se invece la proprietà vale per ogni scelta di $\tau$, per quanto piccola, allora la velocità media su intervalli successivi cresce linearmente, e il moto è uniformemente accelerato. È lo stesso tipo di ragionamento: le proprietà misurate su intervalli finiti diventano definizioni soltanto quando valgono per tutti gli intervalli.

## Che cosa resta {#resta}

Le tre leggi del moto uniformemente accelerato non sono tre fatti indipendenti da ricordare. Discendono da un'ipotesi sola, l'accelerazione costante, attraverso la definizione di accelerazione, il teorema dell'area e un po' di algebra. La regola dei numeri dispari e la regola della progressione aritmetica ne sono conseguenze, utili per misurare un'accelerazione da una sequenza di immagini. Ogni volta che l'ipotesi cade, come per un oggetto frenato dall'aria, le leggi cadono con lei, e restano validi soltanto il teorema dell'area e i metodi passo per passo.

## Domande di controllo {#controllo}

::: esercizio La fotografia del sasso [medio]
In una seconda fotografia, con un lampeggiatore a 20 lampi al secondo, gli spazi fra immagini consecutive del sasso valgono 2,10; 2,32; 2,55; 2,77 cm. Quanto vale l'accelerazione?
>>> soluzione
Le differenze fra spazi consecutivi valgono circa 0,22; 0,23; 0,22 cm, con media circa 0,224 cm. Con $\tau = 0{,}05$ s, $a \approx 0{,}00224/0{,}0025 \approx 0{,}90$ m/s².
:::

::: esercizio Una dimostrazione alternativa [avanzato]
Ricava la seconda legge sommando gli spostamenti di $N$ intervalli brevi di durata $\tau = t/N$, usando in ciascuno la velocità all'inizio dell'intervallo, e facendo tendere $N$ all'infinito. Usa la formula $1 + 2 + \dots + (N - 1) = N(N - 1)/2$.
>>> soluzione
All'inizio dell'intervallo $k$ la velocità vale $v_0 + a k\tau$. La somma vale $\sum_{k=0}^{N-1} (v_0 + a k\tau)\tau = v_0 N\tau + a\tau^2 N(N - 1)/2 = v_0 t + \tfrac12 a t^2 (1 - 1/N)$. Per $N \to \infty$ il fattore $1 - 1/N$ tende a 1, e si ritrova $v_0 t + \tfrac12 a t^2$.
:::
