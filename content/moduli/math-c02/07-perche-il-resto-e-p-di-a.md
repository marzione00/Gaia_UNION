---
id: m07
titolo: Perché il resto è P di a
sottotitolo: Dimostrazione svolta alla miniera dei fondali costieri, dove la bilancia del minerale si tara con un polinomio, per ricavare il teorema del resto, il teorema di Ruffini, il criterio degli zeri razionali e il principio per cui un polinomio di grado n ha al più n zeri
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: teorema del resto; divisione fra polinomi; radici razionali di un polinomio; zeri e molteplicità; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Divisione tra polinomi e significato del resto» e «Zeri e molteplicità»
c-wt: 10*gRel
---
## La bilancia della Miniera Vaar {#bilancia}

Alla Miniera Vaar nove persone estraggono il minerale dei fondali costieri, e un rover lo porta a {{colonia}}, a settecento metri. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano quanto {{wt|1}} tonnellate sulla Terra: la massa è la stessa, il peso cambia con la gravità. La bilancia del molo misura il peso, e un piccolo calcolatore lo converte in massa con una curva di taratura, che corregge anche la deformazione non lineare della piattaforma sotto carico. Ermanno Castelvetro sa che la curva è un polinomio di secondo grado, e ne ha controllato il valore in tre punti con pesi campione. Lucilla Arcangeli gli chiede se tre controlli bastino. Nel capitolo sui prodotti aveva imparato che verificare un'uguaglianza con qualche numero non la dimostra.

La risposta di Ermanno è sorprendente: per un polinomio di secondo grado, tre controlli bastano davvero. Per capirne la ragione bisogna dimostrare alcuni teoremi sulla divisione fra polinomi.

## La divisione con resto {#divisione}

Come fra i numeri interi, anche fra i polinomi esiste una divisione con resto. Dati un polinomio $P(x)$ e un polinomio non nullo $D(x)$, esistono e sono unici due polinomi $Q(x)$ e $R(x)$ tali che
$$P(x)=D(x)\,Q(x)+R(x),$$
con $R$ nullo oppure di grado minore di quello di $D$. L'esistenza è garantita dall'algoritmo della divisione in colonna, che a ogni passo elimina il termine di grado massimo del resto parziale e si ferma quando il grado del resto scende sotto quello del divisore. È l'analogo di $17=5\cdot3+2$, dove il resto 2 è più piccolo del divisore 5. Quando il divisore è un binomio di primo grado, $x-a$, il resto ha grado zero oppure è nullo: è un numero, che indichiamo con $r$.

## Il teorema del resto {#resto}

**Teorema del resto.** Il resto della divisione di un polinomio $P(x)$ per $x-a$ è $P(a)$.

**Dimostrazione.** Per la divisione con resto, $P(x)=(x-a)\,Q(x)+r$ per ogni valore di $x$, con $r$ numero. L'uguaglianza vale in particolare per $x=a$, e in quel punto il primo addendo si annulla:
$$P(a)=(a-a)\,Q(a)+r=0\cdot Q(a)+r=r.$$
∎

La dimostrazione occupa una riga, e la sua forza sta nel fatto che l'uguaglianza fra polinomi vale per ogni $x$: si può scegliere il valore che annulla il fattore $x-a$. Il resto, che con la divisione richiederebbe tutta la tabella di Ruffini, si ottiene con una sola sostituzione.

## Il teorema di Ruffini {#ruffini}

**Teorema di Ruffini.** Un polinomio $P(x)$ è divisibile per $x-a$ se e solo se $P(a)=0$.

**Dimostrazione.** Se $P(x)$ è divisibile per $x-a$, allora $P(x)=(x-a)\,Q(x)$, e sostituendo $x=a$ si ottiene $P(a)=0$. Viceversa, se $P(a)=0$, per il teorema del resto la divisione per $x-a$ ha resto zero, cioè $P(x)=(x-a)\,Q(x)$. ∎

Il teorema è una doppia implicazione, e collega un fatto numerico, il valore del polinomio in un punto, a un fatto algebrico, la presenza di un fattore. È la ragione per cui la ricerca degli zeri e la scomposizione sono lo stesso problema.

## Il criterio degli zeri razionali {#razionali}

**Teorema.** Sia $P(x)=a_nx^n+\dots+a_1x+a_0$ un polinomio a coefficienti interi, con $a_n\neq0$ e $a_0\neq0$. Se la frazione ridotta $p/q$, con $q>0$, è uno zero di $P$, allora $p$ divide $a_0$ e $q$ divide $a_n$.

**Dimostrazione.** Sostituendo $x=p/q$ e moltiplicando per $q^n$ si ottiene
$$a_np^n+a_{n-1}p^{n-1}q+\dots+a_1pq^{n-1}+a_0q^n=0.$$
Tutti i termini tranne l'ultimo contengono il fattore $p$, quindi $p$ divide $a_0q^n$. Poiché $p$ e $q$ non hanno fattori primi comuni, nessun fattore primo di $p$ divide $q^n$, e quindi $p$ divide $a_0$. Allo stesso modo tutti i termini tranne il primo contengono il fattore $q$, quindi $q$ divide $a_np^n$, e per la stessa ragione $q$ divide $a_n$. ∎

Il passaggio decisivo è la scelta della frazione ridotta, che rende $p$ e $q$ privi di fattori comuni. Senza quella condizione il ragionamento non funzionerebbe, come nella dimostrazione dell'irrazionalità di $\sqrt2$ che si incontra su un altro pianeta del percorso.

## Al più n zeri {#nzeri}

**Teorema.** Un polinomio non nullo di grado $n$ ha al più $n$ zeri distinti.

**Dimostrazione.** Supponiamo che $P$, di grado $n$, abbia gli zeri distinti $a_1,a_2,\dots,a_k$. Per il teorema di Ruffini $P(x)=(x-a_1)\,Q_1(x)$, con $Q_1$ di grado $n-1$. Poiché $P(a_2)=0$ e $a_2-a_1\neq0$, per la legge di annullamento del prodotto deve essere $Q_1(a_2)=0$, e quindi $Q_1(x)=(x-a_2)\,Q_2(x)$. Ripetendo il ragionamento si ottiene
$$P(x)=(x-a_1)(x-a_2)\cdots(x-a_k)\,Q_k(x),$$
con $Q_k$ non nullo di grado $n-k$. Il grado non può essere negativo, quindi $k\le n$. ∎

## Tre controlli bastano {#principio}

Ora Lucilla può avere la sua risposta. Siano $T(x)$ la curva di taratura vera e $C(x)$ quella memorizzata nel calcolatore, entrambe di grado al più 2. Se coincidono in tre punti distinti, la differenza $T(x)-C(x)$ è un polinomio di grado al più 2 con tre zeri. Per il teorema precedente un polinomio non nullo di quel grado avrebbe al più due zeri, e quindi la differenza è il polinomio nullo; $T$ e $C$ coincidono per ogni valore del peso. È il principio di identità dei polinomi: due polinomi di grado al più $n$ che assumono lo stesso valore in $n+1$ punti distinti sono uguali.

Il principio spiega anche l'avvertenza del capitolo sui prodotti. L'uguaglianza falsa $(x+1)^2=x^2+1$ è vera per $x=0$: un solo controllo non bastava, perché i due membri sono di secondo grado, e ne servivano tre. Con tre valori distinti, per esempio 0, 1 e 2, l'errore sarebbe emerso al secondo controllo. Verificare un'identità fra polinomi con valori numerici è quindi un metodo rigoroso, purché i valori siano in numero sufficiente, cioè uno più del grado massimo.

## Il resto nascosto nelle cifre {#cifre}

Ermanno mostra a Lucilla un'applicazione del teorema del resto che lei usa da anni senza saperlo. Un numero scritto in base dieci, come 3725, è il valore di un polinomio nel punto 10:
$$3725=3\cdot10^3+7\cdot10^2+2\cdot10+5=P(10),\qquad P(x)=3x^3+7x^2+2x+5.$$
Dividendo $P(x)$ per $x-1$, il teorema del resto dice che $P(x)=(x-1)Q(x)+P(1)$, dove $P(1)=3+7+2+5$ è la somma delle cifre. Sostituendo $x=10$ si ottiene $3725=9\cdot Q(10)+17$, con $Q(10)$ intero perché $Q$ ha coefficienti interi. Quindi 3725 e la somma delle sue cifre, 17, danno lo stesso resto nella divisione per 9: è la regola della divisibilità per 9, e per 3, insegnata alle elementari.

Con il divisore $x+1$ il resto è $P(-1)=-3+7-2+5=7$, la somma delle cifre con segni alterni a partire dalle unità. Sostituendo $x=10$ si ottiene che 3725 e 7 danno lo stesso resto nella divisione per 11: è la regola della divisibilità per 11. Lucilla controlla con la calcolatrice dell'officina: $3725=11\cdot338+7$. Due regole imparate a memoria sono diventate due corollari dello stesso teorema.

## Che cosa resta {#bilancio}

Dalla divisione con resto discendono quattro risultati. Il resto della divisione per $x-a$ è $P(a)$; $P(a)=0$ se e solo se $x-a$ è un fattore; gli zeri razionali di un polinomio a coefficienti interi si cercano fra i rapporti dei divisori di termine noto e coefficiente direttore; un polinomio di grado $n$ ha al più $n$ zeri, e due polinomi di grado al più $n$ uguali in $n+1$ punti sono identici. Ermanno aggiunge al registro della bilancia una riga: tarature controllate in tre punti, sufficienti per un polinomio di secondo grado.

## Domande di controllo {#controllo}

::: esercizio Il resto senza dividere [medio]
Calcola il resto della divisione di $x^{10}-3x^5+2$ per $x+1$, senza eseguire la divisione.
>>> soluzione
Per il teorema del resto è $P(-1)=(-1)^{10}-3(-1)^5+2=1+3+2=6$. Chi usa $P(1)=0$ confonde il divisore $x+1$ con $x-1$: il numero da sostituire è quello che annulla il divisore, cioè $-1$.
:::

::: esercizio Quanti controlli [avanzato]
Una curva di taratura è un polinomio di terzo grado. Quanti controlli con pesi campione servono per essere certi che il calcolatore la contenga senza errori? Che cosa si può concludere se coincide in tre punti soltanto?
>>> soluzione
Servono quattro punti distinti, uno più del grado. Con tre soli punti la differenza fra le due curve potrebbe essere un polinomio di terzo grado con quei tre zeri, come $k(x-a)(x-b)(x-c)$ con $k\neq0$, e quindi diverso da zero negli altri punti: il controllo non garantisce nulla.
:::
