---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dal resto di una divisione all'altezza di un arco di roccia, con un silo della miniera Arten che chiede una radice irrazionale, una biquadratica, un polinomio da ricostruire, una tabella di differenze e una disequazione fratta con cancellazione
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: zeri di un polinomio; teorema del resto; regola di Ruffini; molteplicità di uno zero; cambiamento di segno e parità della molteplicità; ricostruzione di un polinomio dai suoi zeri; criterio delle radici razionali; regola dei segni di Cartesio; biquadratiche e sostituzione; tabella dei segni; disequazioni polinomiali; cancellazioni e punti esclusi; disequazioni fratte
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Esercizi svolti»; capitoli «Algebra» e «Disequazioni»; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riguardano {{colonia}} e i suoi dintorni. Nella Miniera Arten dieci persone estraggono rame e ferro, a 2,0 km dalla colonia. L'Arco di Peton è largo 43 m e alto 30 m. Le misure della stazione meteorologica e i registri delle miniere, citati in alcuni problemi, sono semplificati e arrotondati, perché i conti si possano fare a mano con la regola di Ruffini. Gli altri dati sono nei testi.

## Come verificare un risultato {#verifica}

Uno zero trovato si controlla sostituendolo nel polinomio: il valore deve essere zero, e la regola di Ruffini lo dà come resto. Una scomposizione si controlla sviluppando, oppure confrontando un valore del polinomio con quello del prodotto. In una tabella dei segni, un valore di prova in ogni intervallo conferma il segno, e il segno all'estremo destro deve essere quello del coefficiente principale. Le soluzioni di un'equazione o di una disequazione fratta vanno confrontate con il dominio. Una radice fuori dall'intervallo in cui il modello vale si scarta.

## Livello base {#base}

::: esercizio Il resto e uno zero [base]
Calcola $P(2)$ e $P(-1)$ per $P(x)=x^3-4x^2+x+6$. Che cosa se ne deduce?
>>> soluzione
$P(2)=8-16+2+6=0$ e $P(-1)=-1-4-1+6=0$: per il teorema del resto, $x-2$ e $x+1$ dividono $P(x)$.
:::

::: esercizio Una divisione con Ruffini [base]
Dividi $x^3-4x^2+x+6$ per $x-2$ e scomponi il polinomio.
>>> soluzione
Coefficienti 1, $-4$, 1, 6 e radice 2: riga 1, $-2$, $-3$, resto 0. Quoziente $x^2-2x-3=(x-3)(x+1)$. Scomposizione $(x-2)(x-3)(x+1)$.
:::

::: esercizio Attraversare o toccare [base]
Per $P(x)=(x-1)^3(x+4)^2$ indica gli zeri, le molteplicità e dove il grafico attraversa l'asse.
>>> soluzione
Zero 1 con molteplicità 3: attraversamento. Zero $-4$ con molteplicità 2: contatto senza attraversamento.
:::

::: esercizio Una disequazione di secondo grado [base]
Risolvi $(x-2)(x+5)\le0$.
>>> soluzione
Il prodotto è negativo fra le radici e nullo in esse: $[-5;2]$.
:::

::: esercizio Un punto escluso [base]
Risolvi $\dfrac{x^2-16}{x-4}=8$.
>>> soluzione
Dominio $x\neq4$. Sul dominio la frazione vale $x+4$, e $x+4=8$ dà $x=4$, escluso: nessuna soluzione.
:::

## Livello medio {#medio}

::: esercizio Candidati razionali [medio]
Trova le radici di $2x^3-5x^2-x+6$.
>>> soluzione
Candidati $\pm1,\pm2,\pm3,\pm6,\pm\tfrac12,\pm\tfrac32$. $P(2)=16-20-2+6=0$. Ruffini con 2, $-5$, $-1$, 6 dà 2, $-1$, $-3$, resto 0; $2x^2-x-3=(2x-3)(x+1)$. Radici 2, $\tfrac32$ e $-1$.
:::

::: esercizio Una biquadratica [medio]
Risolvi $x^4-13x^2+36\ge0$.
>>> soluzione
Con $u=x^2$: $(u-4)(u-9)$, quindi $(x-2)(x+2)(x-3)(x+3)$. Positivo per $|x|>3$ e per $|x|<2$, nullo in $\pm2$ e $\pm3$: soluzione $(-\infty;-3]\cup[-2;2]\cup[3;+\infty)$.
:::

::: esercizio Un polinomio da ricostruire [medio]
Trova il polinomio di terzo grado con zero semplice $-1$, zero doppio 3 e $P(0)=18$.
>>> soluzione
$P(x)=c\,(x+1)(x-3)^2$; $P(0)=c\cdot9=18$, quindi $c=2$: $P(x)=2(x+1)(x-3)^2$.
:::

::: esercizio La regola dei segni [medio]
Applica la regola di Cartesio a $P(x)=x^4-3x^3+x-5$ e a $P(-x)$.
>>> soluzione
$P$: segni $+$, $-$, $+$, $-$, tre variazioni, quindi tre o una radice positiva. $P(-x)=x^4+3x^3-x-5$: segni $+$, $+$, $-$, $-$, una variazione, quindi esattamente una radice negativa.
:::

::: esercizio Una disequazione fratta [medio]
Risolvi $\dfrac{(x+1)(x-2)}{x-3}\ge0$.
>>> soluzione
Punti critici $-1$, 2, 3; 3 escluso. Segni: negativo per $x<-1$, positivo fra $-1$ e 2, negativo fra 2 e 3, positivo per $x>3$. Soluzione $[-1;2]\cup(3;+\infty)$.
:::

## Livello avanzato {#avanzato}

::: esercizio Il silo della miniera Arten [avanzato]
Un silo con dimensioni $x$, $x+2$ e $x+3$ metri deve contenere 60 m³. Scrivi l'equazione, mostra che non ha radici razionali positive e approssima la radice al centesimo.
>>> soluzione
$x^3+5x^2+6x-60=0$. Cartesio: una variazione, una radice positiva. $P(2)=-20$ e $P(3)=30$: la radice sta fra 2 e 3, dove non cadono divisori di 60, quindi è irrazionale. $P(2{,}46)\approx-0{,}10$ e $P(2{,}47)\approx0{,}39$: la radice vale circa 2,46 m.
:::

::: esercizio Il grado dalle differenze [avanzato]
Un polinomio vale 2, 3, 10, 29 e 66 per $x=0,1,2,3,4$. Trova il grado e il polinomio.
>>> soluzione
Prime differenze 1, 7, 19, 37; seconde 6, 12, 18; terze 6, 6: grado 3, e con passo 1 $6a=6$, $a=1$. Togliendo $x^3$ restano 2, 2, 2, 2, 2: il polinomio è $x^3+2$.
:::

::: esercizio Due divisori imposti [avanzato]
Trova $a$ e $b$ in modo che $x^3+ax^2+bx-6$ sia divisibile per $x-1$ e per $x+2$, poi scomponilo.
>>> soluzione
$P(1)=1+a+b-6=0$ e $P(-2)=-8+4a-2b-6=0$, cioè $a+b=5$ e $2a-b=7$: $a=4$, $b=1$. $P(x)=x^3+4x^2+x-6=(x-1)(x+2)(x+3)$.
:::

::: esercizio L'altezza dell'arco [avanzato]
L'arco di Peton segue la parabola $y=c\,x\,(43-x)$, con altezza massima 30 m. A quali distanze dal piede sinistro l'arco è alto 15 m?
>>> soluzione
$c=30/21{,}5^2\approx0{,}0649$. $0{,}0649\,x(43-x)=15$ dà $x^2-43x+231{,}1=0$, con radici $\tfrac{43\pm\sqrt{1849-924{,}5}}2$, circa 6,3 m e 36,7 m, simmetriche rispetto al centro.
:::

::: esercizio Cancellazione e molteplicità [avanzato]
Risolvi $\dfrac{(x-2)^3(x+1)}{(x-2)(x+4)}\le0$.
>>> soluzione
Dominio $x\neq2$, $x\neq-4$. Sul dominio la frazione vale $\dfrac{(x-2)^2(x+1)}{x+4}$, e $(x-2)^2>0$. Il segno è quello di $\dfrac{x+1}{x+4}$, negativo o nullo per $-4<x\le-1$. Soluzione $(-4;-1]$.
:::
