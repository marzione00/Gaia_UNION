---
id: m07
titolo: Tre prove sotto la cupola crollata
sottotitolo: Fra le rovine dell'osservatorio della prima spedizione, la taratura di un micrometro introduce tre dimostrazioni: la regola di Cramer con la discussione completa dei casi, il limite al numero di radici di un polinomio e il motivo per cui elevare al quadrato aggiunge soluzioni senza mai toglierne
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: metodo di Cramer; sistemi lineari e posizione delle rette; equazioni di grado superiore e sostituzione; equazioni irrazionali e verifica; trasformazioni equivalenti
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi», «Grado superiore: ridurre la struttura» e «Candidati e soluzioni effettive»
c-yr: year
---
## La taratura del micrometro {#micrometro}

L'Observatorium Sedu fu costruito dalla prima spedizione e lasciato quando {{colonia}} ebbe il proprio. Da qui si misurarono l'anno del pianeta, circa {{yr|0}} giorni terrestri, e la distanza dalla stella, 0,93 unità astronomiche, due numeri che la terza legge di Keplero lega fra loro. La cupola è crollata e il telescopio è stato portato alla colonia; resta il basamento di pietra, con una lavagna di ardesia murata nella parete, dove gli astronomi annotavano i conti.

Ortensia Balestrieri porta qui la classe, e scrive sulla lavagna un problema che gli astronomi della spedizione dovettero risolvere davvero. Il micrometro del telescopio misurava le distanze angolari fra due stelle in divisioni di una vite; per convertirle in secondi d'arco serviva una legge lineare, $\alpha=kr+c$, dove $r$ è la lettura e $k$ e $c$ sono costanti dello strumento. Due coppie di stelle con separazioni note danno due equazioni: una separazione di 31 secondi d'arco letta come 120 divisioni, una di 51 letta come 200. Il sistema
$$\begin{cases}120k+c=31\\200k+c=51\end{cases}$$
si risolve sottraendo la prima equazione dalla seconda: $80k=20$, quindi $k=0{,}25$ e $c=1$. Livia Righini chiede se si possa sapere in anticipo, per un sistema qualsiasi, se la soluzione esiste ed è una sola. Ortensia risponde con la prima dimostrazione.

## Prima prova: la regola di Cramer {#cramer}

**Enunciato.** Si consideri il sistema $a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$, e si ponga $D=a_1b_2-a_2b_1$, $D_x=c_1b_2-c_2b_1$, $D_y=a_1c_2-a_2c_1$. Se $D\neq0$ il sistema ha l'unica soluzione $x=D_x/D$, $y=D_y/D$.

**Dimostrazione.** Si suppone che la coppia $(x,y)$ sia una soluzione. Moltiplicando la prima equazione per $b_2$ e la seconda per $b_1$, e sottraendo, i termini in $y$ si cancellano:
$$(a_1b_2-a_2b_1)\,x=c_1b_2-c_2b_1,\qquad\text{cioè}\qquad D\,x=D_x.$$
Allo stesso modo, moltiplicando la prima per $a_2$ e la seconda per $a_1$ e sottraendo, si ottiene $D\,y=D_y$. Poiché $D\neq0$, si può dividere: ogni soluzione, se esiste, è necessariamente $x=D_x/D$, $y=D_y/D$. Questo prova l'unicità.

Resta da provare che quella coppia è davvero una soluzione, perché il ragionamento ha mostrato soltanto che una soluzione non potrebbe essere diversa. Sostituendo nella prima equazione,
$$a_1\frac{D_x}D+b_1\frac{D_y}D=\frac{a_1c_1b_2-a_1c_2b_1+b_1a_1c_2-b_1a_2c_1}{D}=\frac{c_1(a_1b_2-a_2b_1)}{D}=c_1,$$
e un calcolo analogo vale per la seconda. La coppia soddisfa entrambe le equazioni, e l'esistenza è provata.

Ortensia sottolinea la struttura della prova, che ricorre in tutta la matematica: prima si mostra che una soluzione, se esiste, deve avere una certa forma, poi si verifica che quella forma funziona. Saltare il secondo passo significa trattare una condizione necessaria come se fosse sufficiente.

**Il caso $D=0$.** Le relazioni $Dx=D_x$ e $Dy=D_y$ valgono per ogni soluzione anche quando $D=0$, e diventano $0=D_x$ e $0=D_y$. Se uno dei due numeri $D_x$, $D_y$ è diverso da zero, si ottiene una falsità, e il sistema è impossibile. Se invece $D$, $D_x$ e $D_y$ sono tutti nulli, e in ciascuna equazione almeno un coefficiente delle incognite è diverso da zero, le due equazioni sono proporzionali: la seconda è un multiplo della prima, termine noto compreso, e il sistema ha infinite soluzioni, tutte quelle della prima equazione. Nel linguaggio della geometria, $D=0$ dice che le due rette hanno la stessa pendenza; $D_x$ e $D_y$ dicono se sono distinte o coincidenti.

Per il micrometro, $D=120-200=-80$, diverso da zero: la taratura era determinata da due coppie di stelle. Se gli astronomi avessero usato due coppie lette con lo stesso numero di divisioni, il determinante sarebbe stato nullo, e due misure non sarebbero bastate a separare $k$ da $c$.

## Seconda prova: al massimo $n$ radici {#radici}

**Enunciato.** Un polinomio di grado $n\ge1$ ha al massimo $n$ zeri reali distinti.

**Dimostrazione.** Si usa il teorema del resto: dividendo un polinomio $P(x)$ per $x-r$, il resto è il numero $P(r)$. Quindi, se $r$ è uno zero, la divisione è esatta e $P(x)=(x-r)\,Q(x)$, con $Q$ di grado $n-1$.

Si supponga che $r_1,\dots,r_k$ siano zeri distinti di $P$. Dal primo si ha $P(x)=(x-r_1)Q_1(x)$. Sostituendo $x=r_2$ si ottiene $0=(r_2-r_1)\,Q_1(r_2)$; il primo fattore è diverso da zero perché gli zeri sono distinti, quindi $Q_1(r_2)=0$, e $Q_1(x)=(x-r_2)Q_2(x)$. Proseguendo, dopo $k$ passi
$$P(x)=(x-r_1)(x-r_2)\cdots(x-r_k)\,Q_k(x),$$
dove $Q_k$ ha grado $n-k$. Un grado non può essere negativo, quindi $k\le n$.

La conseguenza è un controllo prezioso. Un'equazione di terzo grado ha al massimo tre soluzioni, e chi ne trova quattro ha sbagliato un calcolo. L'enunciato dice «al massimo»: un polinomio può avere meno zeri reali del suo grado, come $x^2+1$, che non ne ha nessuno.

## Una conseguenza: il principio di identità {#identita}

La seconda prova ha un corollario utile. Se due polinomi di grado al massimo $n$ assumono lo stesso valore in $n+1$ punti distinti, allora sono identici. Infatti la loro differenza è un polinomio di grado al massimo $n$ con $n+1$ zeri, e l'unico polinomio con questa proprietà è quello nullo. Il principio permette di verificare un'identità polinomiale con pochi controlli numerici: per controllare che due espressioni di secondo grado coincidano, basta che diano lo stesso valore in tre punti. Ortensia lo mostra con $(x+1)^2$ e $x^2+2x+1$, che valgono 1, 4 e 9 in 0, 1 e 2.

## Terza prova: il quadrato aggiunge e non toglie {#quadrato}

**Enunciato.** Siano $A$ e $B$ due espressioni nella stessa incognita. Ogni soluzione di $A=B$ è soluzione di $A^2=B^2$; le soluzioni di $A^2=B^2$ sono esattamente quelle di $A=B$ insieme a quelle di $A=-B$.

**Dimostrazione.** Se per un certo valore dell'incognita $A$ e $B$ sono uguali, lo sono anche i loro quadrati: la prima affermazione è immediata. Per la seconda si scrive
$$A^2-B^2=(A-B)(A+B),$$
e per la legge di annullamento del prodotto questa quantità è zero se e soltanto se $A-B=0$ oppure $A+B=0$. Quindi $A^2=B^2$ equivale ad $A=B$ oppure $A=-B$.

La prova spiega in modo preciso da dove vengono le soluzioni estranee delle equazioni irrazionali: sono le soluzioni dell'equazione «gemella» $A=-B$ che non risolvono quella di partenza. Nell'equazione $\sqrt{x+6}=x$, elevando al quadrato si trovano 3 e $-2$; il valore $-2$ risolve $\sqrt{x+6}=-x$, perché $\sqrt4=2$, mentre rende falsa l'equazione data. Per evitare la gemella basta imporre che $A$ e $B$ abbiano lo stesso segno prima di elevare al quadrato: con una radice principale a sinistra, positiva o nulla, serve $x\ge0$.

## Che cosa resta {#bilancio}

Le tre prove hanno una lezione comune: un calcolo che produce candidati va completato da un argomento che li conferma o li esclude. La regola di Cramer si dimostra in due tempi, unicità ed esistenza, e il caso $D=0$ si discute con gli altri due determinanti. Il teorema del resto limita il numero di radici di un polinomio al suo grado. La fattorizzazione $A^2-B^2=(A-B)(A+B)$ spiega perché l'elevamento al quadrato aggiunge esattamente le soluzioni dell'equazione con il segno cambiato. Sulla lavagna di ardesia, prima di andarsene, Livia ricopia la taratura del micrometro, $\alpha=0{,}25\,r+1$.

## Domande di controllo {#controllo}

::: esercizio Un sistema degenere [avanzato]
Calcola $D$, $D_x$ e $D_y$ per il sistema $2x+4y=6$, $3x+6y=9$, e stabilisci se è impossibile o indeterminato.
>>> soluzione
$D=2\cdot6-3\cdot4=0$, $D_x=6\cdot6-9\cdot4=0$, $D_y=2\cdot9-3\cdot6=0$. I tre determinanti sono nulli e ciascuna equazione ha almeno un coefficiente diverso da zero. La seconda è la prima moltiplicata per 1,5, e il sistema è indeterminato, con infinite soluzioni del tipo $x=3-2y$.
:::

::: esercizio Quattro radici? [avanzato]
Un compagno sostiene che $x^3-7x+6=0$ ha le soluzioni $1$, $2$, $-3$ e $3$. Senza risolvere l'equazione, che cosa puoi dire? Poi controlla per sostituzione quale valore è sbagliato.
>>> soluzione
Un polinomio di terzo grado ha al massimo tre zeri distinti, quindi almeno uno dei quattro valori è sbagliato. Sostituendo: $1-7+6=0$, $8-14+6=0$, $-27+21+6=0$, mentre $27-21+6=12$. Il valore 3 è sbagliato; le soluzioni sono 1, 2 e $-3$.
:::

::: esercizio La gemella [avanzato]
Elevando al quadrato $\sqrt{2x+3}=x$ si trovano 3 e $-1$. Scrivi l'equazione gemella $A=-B$ e mostra quale dei due valori la risolve.
>>> soluzione
La gemella è $\sqrt{2x+3}=-x$. Per $x=-1$ si ha $\sqrt1=1=-(-1)$: il valore $-1$ risolve la gemella ed è estraneo all'equazione data. Per $x=3$ si ha $\sqrt9=3$, e il valore risolve l'equazione di partenza.
:::
