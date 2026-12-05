---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalla misura in radianti alle disequazioni, con l'antenna di un avamposto, l'ombra di una stromatolite, le distanze fra la colonia, una miniera e un avamposto, una parete di lava misurata da due stazioni e la velocità di un punto del pianeta che ruota
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: radianti e lunghezza dell'arco; angoli associati; relazione fondamentale; triangolo rettangolo; teorema dei seni; teorema del coseno; area di un triangolo; equazioni goniometriche; disequazioni goniometriche; formule di addizione; sinusoidi, ampiezza, periodo e fase; selezione delle soluzioni in un intervallo
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-tq: dayH/4
c-v40: 2*3.14159265*R*0.76604/dayH
c-veq: 2*3.14159265*R/dayH
---
## I dati {#dati}

Diversi problemi riguardano i dintorni di {{colonia}}. Il pianeta ha un raggio di {{R|0}} km e ruota su se stesso in circa {{dayH|1}} ore. Il rover della Miniera Paca percorre 1,9 km fino alla colonia; l'Avamposto Solten, dove si studia l'età delle lave, dista 1,3 km dalla base. Le Stromatoliti di Corcor sono trentasette cupole alte fino a 1,5 m lungo la riva. Gli altri dati si trovano nei testi.

## Come verificare un risultato {#verifica}

Prima di calcolare si controlla l'impostazione della calcolatrice, gradi o radianti. Un valore di seno o di coseno deve stare fra $-1$ e 1, e il suo segno deve corrispondere al quadrante. Un triangolo risolto si controlla verificando che la somma degli angoli sia $180°$ e che al lato maggiore stia opposto l'angolo maggiore. Le soluzioni di un'equazione si sostituiscono nell'equazione di partenza, comprese quelle trovate dopo una divisione. Un disegno della circonferenza goniometrica, o un triangolo in scala, rivela quasi tutti gli errori di segno e di quadrante.

## Livello base {#base}

::: esercizio Gradi, radianti, archi [base]
Converti $225°$ in radianti e $7\pi/6$ in gradi. Quanto misura l'arco di $225°$ su una circonferenza di raggio 6 metri?
>>> soluzione
$225°=225\cdot\pi/180=5\pi/4$; $7\pi/6=210°$. L'arco misura $6\cdot5\pi/4=7{,}5\pi\approx23{,}6$ metri.
:::

::: esercizio Un angolo del quarto quadrante [base]
Calcola seno, coseno e tangente di $300°$.
>>> soluzione
$300°=360°-60°$: il coseno resta, il seno cambia segno. $\sin300°=-\tfrac{\sqrt3}2$, $\cos300°=\tfrac12$, $\tan300°=-\sqrt3$.
:::

::: esercizio Dal coseno al seno [base]
Sapendo che $\cos\theta=-0{,}28$ e che $\theta$ sta nel terzo quadrante, trova $\sin\theta$ e $\tan\theta$.
>>> soluzione
$\sin^2\theta=1-0{,}0784=0{,}9216$, e nel terzo quadrante il seno è negativo: $\sin\theta=-0{,}96$. $\tan\theta=-0{,}96/(-0{,}28)\approx3{,}43$, positiva come deve essere nel terzo quadrante.
:::

::: esercizio L'antenna dell'avamposto [base]
Dalla colonia, l'antenna dell'Avamposto Solten, a 1,3 km di distanza orizzontale, si vede $2{,}2°$ sopra l'orizzonte. Di quanto è più alta la cima dell'antenna rispetto all'occhio dell'osservatore?
>>> soluzione
$1300\tan2{,}2°\approx1300\cdot0{,}0384\approx50$ metri. L'approssimazione degli angoli piccoli dà lo stesso risultato: $1300\cdot2{,}2\cdot\pi/180\approx49{,}9$ metri.
:::

::: esercizio L'ombra di una cupola [base]
Una stromatolite alta 1,5 metri proietta, con la stella a $25°$ sull'orizzonte, un'ombra misurata dal centro della sua base. Quanto è lunga l'ombra?
>>> soluzione
$1{,}5/\tan25°\approx1{,}5/0{,}466\approx3{,}2$ metri.
:::

## Livello medio {#medio}

::: esercizio Un triangolo con il teorema dei seni [medio]
In un triangolo $A=40°$, $B=75°$ e $c=50$. Trova gli altri lati.
>>> soluzione
$C=65°$. $a=50\sin40°/\sin65°\approx35{,}5$; $b=50\sin75°/\sin65°\approx53{,}3$. Controllo: il lato maggiore, $b$, sta opposto all'angolo maggiore, $B$.
:::

::: esercizio La distanza fra la miniera e l'avamposto [medio]
Dalla colonia, la Miniera Paca dista 1,9 km e l'Avamposto Solten 1,3 km, e le due direzioni formano un angolo di $70°$. Quanto distano fra loro la miniera e l'avamposto?
>>> soluzione
$d^2=1{,}9^2+1{,}3^2-2\cdot1{,}9\cdot1{,}3\cos70°\approx3{,}61+1{,}69-1{,}69=3{,}61$, quindi $d\approx1{,}9$ km.
:::

::: esercizio Un'equazione di secondo grado nel coseno [medio]
Risolvi $2\cos^2x-\cos x-1=0$ in $[0;2\pi)$.
>>> soluzione
$(2\cos x+1)(\cos x-1)=0$. $\cos x=1$ dà $x=0$; $\cos x=-\tfrac12$ dà $x=\tfrac{2\pi}3$ e $x=\tfrac{4\pi}3$. Tre soluzioni.
:::

::: esercizio La temperatura della giornata [medio]
La temperatura in un baccello abitativo segue $T(t)=27+6\sin(2\pi t/P)$, con $P$ uguale alla durata del giorno del pianeta e $t$ in ore. Quando cade la massima? Quanto vale la temperatura a $t=P/12$?
>>> soluzione
La massima, 33 gradi, cade quando l'argomento vale $\pi/2$, cioè a $t=P/4\approx{{tq|1}}$ ore. A $t=P/12$ l'argomento è $\pi/6$, e $T=27+6\cdot\tfrac12=30$ gradi.
:::

::: esercizio L'area di un campo [medio]
Un campo triangolare ha due lati di 120 e 85 metri, che formano un angolo di $52°$. Calcola l'area.
>>> soluzione
$\tfrac12\cdot120\cdot85\cdot\sin52°\approx5100\cdot0{,}788\approx4019$ metri quadrati.
:::

## Livello avanzato {#avanzato}

::: esercizio Due triangoli [avanzato]
In un triangolo $a=9$, $b=12$ e $A=40°$. Trova tutti i triangoli compatibili con i dati.
>>> soluzione
$\sin B=12\sin40°/9\approx0{,}857$, quindi $B\approx59{,}0°$ oppure $B\approx121{,}0°$; entrambi sommati a $40°$ restano sotto $180°$. Primo triangolo: $C\approx81{,}0°$, $c=9\sin81{,}0°/\sin40°\approx13{,}8$. Secondo: $C\approx19{,}0°$, $c\approx4{,}6$.
:::

::: esercizio Una tangente esatta [avanzato]
Calcola il valore esatto di $\tan75°$ con la formula di addizione della tangente, $\tan(\alpha+\beta)=\dfrac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}$.
>>> soluzione
$\tan75°=\dfrac{1+\sqrt3/3}{1-\sqrt3/3}=\dfrac{3+\sqrt3}{3-\sqrt3}=\dfrac{(3+\sqrt3)^2}{6}=2+\sqrt3\approx3{,}732$.
:::

::: esercizio Seno contro coseno [avanzato]
Risolvi $\sin x\ge\cos x$ in $[0;2\pi)$.
>>> soluzione
$\sin x-\cos x=\sqrt2\sin(x-\pi/4)\ge0$ richiede $0\le x-\pi/4\le\pi$, cioè $\tfrac\pi4\le x\le\tfrac{5\pi}4$. Prova: per $x=\tfrac\pi2$, $1\ge0$ è vero; per $x=0$, $0\ge1$ è falso.
:::

::: esercizio Una parete da due stazioni [avanzato]
Da due stazioni allineate con la base di una parete di lava, a 20 metri l'una dall'altra, la cima si vede con angoli di $58°$ e $42°$. Quanto è alta la parete sopra l'occhio? A quale distanza dalla parete si trova la stazione più vicina?
>>> soluzione
$h=20/(\cot42°-\cot58°)\approx20/(1{,}111-0{,}625)\approx41{,}2$ metri. La distanza della stazione più vicina è $h\cot58°\approx41{,}2\cdot0{,}625\approx25{,}7$ metri.
:::

::: esercizio La velocità di un punto del pianeta [avanzato]
Un punto alla latitudine di $40°$ descrive, mentre il pianeta ruota, una circonferenza di raggio $R\cos40°$. Calcola la sua velocità e confrontala con quella di un punto dell'equatore.
>>> soluzione
$v=2\pi R\cos40°/P\approx{{v40|0}}$ km/h, contro circa {{veq|0}} km/h all'equatore: il rapporto è $\cos40°\approx0{,}766$.
:::
