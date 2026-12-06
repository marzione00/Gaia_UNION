---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dai convergenti di un tirante a un angolo che riga e compasso non trisecano, passando per un inverso in un campo quadratico, le relazioni di Viète, una divisione nel reticolo, una soluzione di Pell, le simmetrie di un campo biquadratico, le somme di due quadrati, le cifre di un inverso 2-adico e una radice 5-adica
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: frazioni continue e convergenti; equazione di Pell e discesa; campi quadratici e norma; grado di un'estensione e legge della torre; impossibilità della duplicazione del cubo; relazioni di Viète; automorfismi di un campo; polinomio minimo e coniugati algebrici; interi gaussiani e unità; divisione euclidea e algoritmo di Euclide; fattorizzazione unica e teorema di Wilson; somme di due quadrati; valutazione e distanza p-adica; interi p-adici e completezza; sollevamento di Hensel; metodo di Newton in due distanze
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», problemi AV-P05.01–AV-P05.08; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni incontrate nella colonia {{colonia}} e nei siti vicini, come i tiranti della miniera Tose; gli altri sono problemi astratti, in cui compaiono soltanto numeri. Le lunghezze dei tiranti sono in decimetri. I numeri $p$-adici si descrivono attraverso i loro resti modulo le potenze del primo, scritti fra 0 e la potenza meno uno.

## Come verificare un risultato {#verifica}

Un convergente si controlla calcolando $p^2-2q^2$, che deve valere $\pm1$. Un inverso si controlla moltiplicando. Una divisione nel reticolo si controlla confrontando la norma del resto con quella del divisore. Una rappresentazione come somma di due quadrati si controlla sommando i quadrati, e un'impossibilità con il criterio dei primi della forma $4k+3$. Un resto $p$-adico si controlla elevando o moltiplicando e riducendo modulo la potenza del primo, e la compatibilità riducendo il resto al livello precedente.

I problemi di livello base applicano una definizione o una regola a un caso semplice. Quelli di livello medio uniscono due passaggi, per esempio una divisione e una relazione di Bézout. Quelli di livello avanzato chiedono di scegliere il metodo e di verificare le ipotesi di un teorema. Ermelinda Saporiti consiglia di affrontare ogni problema in tre tempi: una previsione, il calcolo, e un controllo indipendente.

## Livello base {#base}

::: esercizio Due tiranti oltre il 41 [base]
Dalla coppia tirante e lato $(41,29)$, calcola con la regola $p'=p+2q$, $q'=p+q$ le due coppie successive, e stabilisci per ciascuna se il tirante è corto o lungo.
>>> soluzione
Si ottengono $(99,70)$ e $(239,169)$. Le norme sono $99^2-2\cdot70^2=1$, tirante lungo, e $239^2-2\cdot169^2=-1$, tirante corto.
:::

::: esercizio Un inverso nel campo [base]
Calcola l'inverso di $5+3\sqrt2$ in $\mathbb Q(\sqrt2)$ e verifica il risultato. È un'unità di $\mathbb Z[\sqrt2]$?
>>> soluzione
La norma è $25-18=7$, e l'inverso è $(5-3\sqrt2)/7$. Infatti $(5+3\sqrt2)(5-3\sqrt2)/7=7/7=1$. Ha coefficienti frazionari, quindi l'elemento è escluso dalle unità.
:::

::: esercizio Un polinomio dalle radici [base]
Scrivi il polinomio monico di terzo grado con radici 2, 3 e 5, e calcola dai coefficienti la somma dei quadrati delle radici.
>>> soluzione
Somma 10, somma dei prodotti a coppie $6+10+15=31$, prodotto 30: il polinomio è $x^3-10x^2+31x-30$. La somma dei quadrati è $10^2-2\cdot31=38$, e infatti $4+9+25=38$.
:::

::: esercizio Una divisione nel reticolo [base]
Dividi $11+3i$ per $1+2i$ arrotondando il quoziente complesso, e verifica che il resto ha norma minore di quella del divisore.
>>> soluzione
$(11+3i)(1-2i)/5=(17-19i)/5=3{,}4-3{,}8i$, che si arrotonda a $3-4i$. Si ha $(1+2i)(3-4i)=11+2i$, e il resto è $i$, di norma 1, minore di 5.
:::

::: esercizio I valori assoluti di 360 [base]
Calcola $|360|_2$, $|360|_3$, $|360|_5$ e $|360|_7$, e il prodotto di 360 per i quattro valori trovati.
>>> soluzione
$360=2^3\cdot3^2\cdot5$, quindi i valori sono $1/8$, $1/9$, $1/5$ e 1. Il prodotto $360\cdot\frac18\cdot\frac19\cdot\frac15\cdot1$ vale 1: ogni fattore primo compare una volta nel numero e una volta, con esponente opposto, nei valori assoluti.
:::

## Livello medio {#medio}

::: esercizio Una potenza che produce una soluzione di Pell [medio]
Calcola $(3+2\sqrt2)^3$ e verifica con la norma la soluzione di $x^2-2y^2=1$ che ne risulta. Ricava la soluzione successiva senza sviluppare quadrati, e dai un limite superiore all'errore della frazione corrispondente come approssimazione di $\sqrt2$.
>>> soluzione
Il cubo è $99+70\sqrt2$, di norma $1^3=1$. La regola $x'=3x+4y$, $y'=2x+3y$ dà $(577,408)$. La frazione $577/408$ supera $\sqrt2$ di $1/\big(408^2(577/408+\sqrt2)\big)<1/408^2=1/166464$.
:::

::: esercizio Simmetrie e punti fissi [medio]
Nel campo $\mathbb Q(\sqrt2,\sqrt3)$, trova gli elementi fissati dall'automorfismo che cambia segno a entrambe le radici. Lo scambio di $\sqrt2$ con $\sqrt3$ si estende a un automorfismo?
>>> soluzione
L'automorfismo manda $a+b\sqrt2+c\sqrt3+d\sqrt6$ in $a-b\sqrt2-c\sqrt3+d\sqrt6$, perché $\sqrt6=\sqrt2\sqrt3$ cambia segno due volte. Restano fissi gli elementi con $b=c=0$, cioè il campo $\mathbb Q(\sqrt6)$. Lo scambio è escluso: trasformerebbe $(\sqrt2)^2=2$ in $3=2$.
:::

::: esercizio Euclide fra 13 e 5 più i [medio]
Applica l'algoritmo di Euclide a 13 e $5+i$, scrivi il massimo comun divisore come combinazione dei due numeri e ricava una rappresentazione di 13 come somma di due quadrati. Perché il massimo comun divisore non si può scegliere imponendo che sia positivo?
>>> soluzione
$13=(2-i)(5+i)+(2+3i)$ e $5+i=(1-i)(2+3i)$, quindi il massimo comun divisore è $2+3i=13-(2-i)(5+i)$, con norma $4+9=13$. Gli associati $-2-3i$, $-3+2i$ e $3-2i$ sono altrettanto validi, e nei complessi manca un ordine compatibile con le operazioni che permetta di chiamarne uno positivo; si può soltanto fissare una convenzione dichiarata.
:::

::: esercizio Quattro candidati [medio]
Stabilisci quali fra 85, 90, 99 e 130 sono somme di due quadrati, e per quelli possibili trova tutte le rappresentazioni con addendi positivi o nulli.
>>> soluzione
$85=5\cdot17=2^2+9^2=6^2+7^2$. $90=2\cdot3^2\cdot5=3^2+9^2$. $99=3^2\cdot11$ è escluso, perché 11 è della forma $4k+3$ con esponente uno. $130=2\cdot5\cdot13=3^2+11^2=7^2+9^2$.
:::

::: esercizio Le cifre di un quinto [medio]
Determina i resti di $1/5$ modulo $2^n$ per $n$ da 1 a 8, controlla la compatibilità e scrivi in binario il resto modulo 256.
>>> soluzione
I resti sono 1, 1, 5, 13, 13, 13, 77 e 205. Ciascuno, ridotto al modulo precedente, dà il resto precedente: $205-128=77$, $77-64=13$, $13-8=5$, $5-4=1$. Infatti $5\cdot205=1025=4\cdot256+1$, e $205=1+4+8+64+128$.
:::

## Livello avanzato {#avanzato}

::: esercizio Primi che restano primi [avanzato]
Dimostra che un primo $p\equiv3\pmod4$ è irriducibile negli interi gaussiani, e che un primo $p\equiv1\pmod4$ non lo è. Applica il risultato a 7 e a 13.
>>> soluzione
Se $p=\alpha\beta$ con due fattori che non sono unità, le norme sono maggiori di 1 e hanno prodotto $p^2$, quindi valgono entrambe $p$, e $p$ sarebbe somma di due quadrati, impossibile per $p\equiv3\pmod4$. Se $p\equiv1\pmod4$, si ha $p=a^2+b^2=(a+bi)(a-bi)$ con fattori di norma $p$. Quindi 7 è irriducibile, mentre $13=(3+2i)(3-2i)$.
:::

::: esercizio Un triangolo misurato con il primo cinque [avanzato]
Calcola le distanze 5-adiche fra 1, 6 e 26. Descrivi la più piccola palla di centro 1 che contiene gli altri due punti, e spiega perché 6 ne è un centro.
>>> soluzione
Le differenze sono 5, 25 e 20, quindi $d_5(1,6)=1/5$, $d_5(1,26)=1/25$ e $d_5(6,26)=1/5$: i due lati più lunghi sono uguali. La palla di centro 1 e raggio $1/5$ contiene gli interi congrui a 1 modulo 5, e poiché $6\equiv1\pmod5$, la palla di centro 6 con lo stesso raggio raccoglie gli stessi interi.
:::

::: esercizio L'altra radice di meno uno [avanzato]
Costruisci i primi tre resti della radice 5-adica di $x^2=-1$ che comincia con 3, e confrontala con la radice che comincia con 2, i cui resti sono 2, 7 e 57.
>>> soluzione
Con $r_2=3+5c$ serve $9+30c\equiv-1\pmod{25}$, cioè $6c\equiv-2\pmod5$, quindi $c\equiv3$ e $r_2=18$: infatti $18^2+1=325=13\cdot25$. Con $r_3=18+25c$ serve $325+900c\equiv0\pmod{125}$, cioè $75+25c\equiv0$, quindi $c=2$ e $r_3=68$: infatti $68^2+1=4625=37\cdot125$. Si ha $3+2=5$, $18+7=25$ e $68+57=125$: le due radici sono opposte.
:::

::: esercizio Newton fra i 5-adici [avanzato]
Per $f(x)=x^2-6$, partendo da $x_0=1$, calcola $x_1$ e $x_2$ con il passo di Newton, le valutazioni 5-adiche dei residui, e i rappresentanti di $x_1$ modulo 25 e di $x_2$ modulo 625.
>>> soluzione
$x_1=1+5/2=7/2$ e $x_2=7/2-(25/4)/7=73/28$. I residui $-5$, $25/4$ e $625/784$ hanno valutazioni 1, 2 e 4. Poiché $2\cdot13=26\equiv1\pmod{25}$, si ha $x_1\equiv7\cdot13=91\equiv16$. Poiché $28\cdot67=1876=3\cdot625+1$, si ha $x_2\equiv73\cdot67=4891\equiv516\pmod{625}$.
:::

::: esercizio Un angolo che non si triseca [avanzato]
Usando l'identità $\cos3\theta=4\cos^3\theta-3\cos\theta$, mostra che l'angolo di 60 gradi non si triseca con riga e compasso.
>>> soluzione
Con $\theta=20^\circ$ e $c=\cos20^\circ$ si ha $4c^3-3c=1/2$; ponendo $x=2c$ si ottiene $x^3-3x-1=0$. Una radice razionale sarebbe $\pm1$, e né $1-3-1=-3$ né $-1+3-1=1$ si annullano. Il polinomio è irriducibile, $\cos20^\circ$ ha grado 3, e nessuna potenza di 2 è divisibile per 3: il coseno non è costruibile, e con esso l'angolo di 20 gradi.
:::
