---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalle dimensioni di un pendolo all'orbita ricavata dalle distanze estreme, passando per dimezzamenti, assorbanze, una calibrazione, due livelli energetici, un acido debole, un tampone, l'equazione di Nernst e la velocità di fuga
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: dimensioni e omogeneità delle leggi; gruppi adimensionali e teorema di Buckingham; similitudine e numero di Reynolds; cinetica del primo ordine e tempo di dimezzamento; ordini di reazione e reazioni reversibili; legge di Beer e Lambert e assorbanza; retta di calibrazione e incertezza; distribuzione canonica e funzione di partizione; energia libera e principio di minimo; costante di equilibrio e composizione; pH ed equilibrio di un acido debole; soluzioni tampone e relazione di Henderson e Hasselbalch; equazione di Nernst; orbite coniche ed eccentricità; energia orbitale, vis viva e legge dei periodi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», problemi da AV-P11.01 ad AV-P11.13, ripresi con dati nuovi; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni della colonia {{colonia}} e dei siti vicini: il pendolo del nodo di comando, il colorante delle serre, l'elettrodo a vetro, le lune e le comete dell'osservatorio. Gli altri sono astratti. Le temperature, quando non sono indicate, sono di 25 gradi, e a quella temperatura il coefficiente di Nernst per una mole di elettroni vale circa 0,05916 V per unità di logaritmo decimale. Nei problemi sulle orbite si usano unità in cui $\gamma=1$, salvo indicazione diversa.

## Come verificare un risultato {#verifica}

Un risultato con unità di misura si controlla prima di tutto con le dimensioni: un tempo di dimezzamento deve essere un tempo, l'argomento di un logaritmo un numero puro. Un'assorbanza si verifica ricalcolando la trasmittanza, una concentrazione ricavata da una calibrazione rimettendola nella retta. Un pH si controlla con l'ordine di grandezza della concentrazione degli ioni idrogeno, e la radice di un'equazione quadratica deve stare nell'intervallo fisico. Per le orbite, il prodotto della distanza per la velocità nei punti estremi deve essere lo stesso, e il periodo deve dipendere soltanto dal semiasse maggiore.

Il primo livello chiede un solo passaggio, spesso una formula da applicare con attenzione alle unità. Il secondo combina due idee, per esempio una legge cinetica e un equilibrio. Il terzo chiede di confrontare situazioni o di giustificare la scelta di un modello. Tecla Pedrazzini suggerisce di scrivere sempre, prima del calcolo, quali ipotesi si stanno usando.

## Livello base {#base}

::: esercizio Due pendoli [base]
Supponi $T_p=C\ell^ag^b$ con $C$ adimensionale. Trova $a$ e $b$ e il rapporto fra i periodi di due pendoli con lunghezze in rapporto 25 a 16.
>>> soluzione
Da $L^{a+b}T^{-2b}=T$ seguono $b=-1/2$, $a=1/2$. Il rapporto è $\sqrt{25/16}=5/4$, senza bisogno di conoscere $C$.
:::

::: esercizio Un dimezzamento di quindici minuti [base]
Una sostanza del primo ordine si dimezza in 15 minuti. Trova $k$ e la frazione residua dopo 40 minuti.
>>> soluzione
$k=\ln2/15\approx0{,}0462$ al minuto; dopo 40 minuti resta $2^{-40/15}\approx0{,}157$.
:::

::: esercizio Due strati [base]
Due strati della stessa soluzione hanno assorbanze 0,25 e 0,35. Trova la trasmittanza complessiva e, se il primo è spesso 1 cm con $\varepsilon=200$ litri per mole e per centimetro, la concentrazione.
>>> soluzione
L'assorbanza totale è 0,60 e la trasmittanza $10^{-0{,}60}\approx0{,}25$. La concentrazione è $0{,}25/200=1{,}25\cdot10^{-3}$ moli per litro.
:::

::: esercizio Un rapporto di acidità [base]
Una soluzione ha concentrazione di ioni idrogeno $3{,}2\cdot10^{-4}$ moli per litro. Trova il pH e il rapporto con l'attività di una soluzione a pH 5,0.
>>> soluzione
$\mathrm{pH}\approx3{,}49$. Il rapporto delle attività è $10^{5{,}0-3{,}49}\approx32$.
:::

::: esercizio Un'orbita da due distanze [base]
Un'orbita ellittica ha distanze estreme 1 e 4. Trova semiasse maggiore, eccentricità e periodo.
>>> soluzione
$a=2{,}5$, $e=3/5=0{,}6$, $T_p=2\pi\sqrt{2{,}5^3}\approx24{,}8$.
:::

## Livello medio {#medio}

::: esercizio Un modello in scala uno a otto [medio]
Un modello di antenna in scala uno a otto si prova nello stesso gas. Trova il rapporto fra le velocità che conserva il numero di Reynolds e il rapporto previsto fra le forze, indicando le ipotesi.
>>> soluzione
La velocità del modello deve essere otto volte maggiore; il rapporto fra le forze è $8^2(1/8)^2=1$. Si assume che nessun altro gruppo, come il rapporto con la velocità del suono, diventi importante.
:::

::: esercizio Una reversibile rapida [medio]
Per $A\rightleftharpoons B$ con $k_f=4$ e $k_b=1$ al secondo e $[B](0)=0$, trova la frazione di equilibrio di $B$ e il tempo per raggiungerne il 90 per cento. Che cosa cambia raddoppiando entrambe le costanti?
>>> soluzione
$b^*=4C/5$ e $b(t)=b^*(1-e^{-5t})$; il 90 per cento si raggiunge per $t=\ln10/5\approx0{,}46$ secondi. Raddoppiando le costanti l'equilibrio resta $4/5$ e il tempo si dimezza.
:::

::: esercizio Una calibrazione da invertire [medio]
Una calibrazione dà $A=0{,}020+0{,}050x$, con $x=c/u$. Un campione ha $A=0{,}270$ con errore assoluto 0,003. Assumendo esatti i coefficienti, trova l'intervallo per $c$.
>>> soluzione
Il valore centrale è $x=5{,}00$, e l'errore è $0{,}003/0{,}050=0{,}06$: $c$ è fra $4{,}94\,u$ e $5{,}06\,u$. Restano escluse le incertezze dei coefficienti e degli standard.
:::

::: esercizio Due livelli energetici [medio]
Due stati hanno energie 0 e $\Delta$, con $\Delta/(k_BT)=\ln4$. Trova le probabilità canoniche e confronta l'energia libera canonica con quella della distribuzione uniforme.
>>> soluzione
$q_0=4/5$, $q_1=1/5$, $F=-k_BT\ln\frac54\approx-0{,}223\,k_BT$. Per la distribuzione uniforme $U=\Delta/2\approx0{,}693\,k_BT$ e $TS=k_BT\ln2\approx0{,}693\,k_BT$, quindi $F=0$, maggiore del minimo canonico.
:::

::: esercizio Un acido debole [medio]
Con $C=2\cdot10^{-3}$ e $K_a=2\cdot10^{-5}$, trova la radice fisica di $x^2+K_ax-K_aC=0$, il pH e l'errore dell'approssimazione $x\approx\sqrt{K_aC}$.
>>> soluzione
$x=(-K_a+\sqrt{K_a^2+4K_aC})/2\approx1{,}90\cdot10^{-4}$, $\mathrm{pH}\approx3{,}72$; la frazione dissociata è circa il 9,5 per cento. L'approssimazione dà $2{,}00\cdot10^{-4}$, il 5 per cento di troppo.
:::

## Livello avanzato {#avanzato}

::: esercizio Un tampone perturbato [avanzato]
Un tampone contiene 0,15 mol di base coniugata e 0,10 mol di acido, con $pK_a=4{,}2$, in un volume fisso. Si aggiungono 0,03 mol di acido forte. Stima il pH prima e dopo, con le ipotesi.
>>> soluzione
Prima $4{,}2+\log_{10}1{,}5\approx4{,}38$; dopo la neutralizzazione le quantità sono 0,12 e 0,13 mol, e il pH è $4{,}2+\log_{10}(0{,}12/0{,}13)\approx4{,}17$. Si assumono idealità, neutralizzazione completa e piccola correzione dovuta all'equilibrio.
:::

::: esercizio Una cella con un elettrone [avanzato]
Una cella con $n=1$ e $E^\circ=0{,}300$ V ha $Q=10^3$. Trova $E$ e il rapporto fra due valori di $Q$ che abbassano il potenziale di 0,05916 V. Che cosa accade alla tensione se la cella eroga corrente?
>>> soluzione
$E=0{,}300-0{,}05916\cdot3\approx0{,}123$ V. Un abbassamento di 0,05916 V corrisponde a un aumento di uno in $\log_{10}Q$, cioè a un rapporto 10. Erogando corrente la tensione scende sotto il valore di Nernst, per la resistenza interna e la lentezza degli elettrodi.
:::

::: esercizio La direzione di una miscela [avanzato]
Nel modello ideale $A\rightleftharpoons B$ con $\Delta_rG^\circ/(RT)=-\ln4$, trova $K$ e $x^*$. In quale verso procede una miscela con $x=0{,}9$? Verifica con il segno di $g'(x)$.
>>> soluzione
$K=4$ e $x^*=0{,}8$. Con $x=0{,}9$ si ha $Q=9>K$: è favorita la trasformazione di $B$ in $A$. Infatti $g'(0{,}9)=RT\ln(9/4)>0$, e diminuire $x$ fa diminuire $g$.
:::

::: esercizio La soglia di fuga dall'orbita bassa [avanzato]
Mostra che un corpo a distanza $r_0$ dal centro ha energia specifica non negativa se e solo se $v\ge\sqrt{2\gamma/r_0}$. Con $\gamma=2{,}337\cdot10^{14}$ metri cubi al secondo quadrato, calcola la soglia a 500 km di quota sul pianeta, il cui raggio è 5333 km. La condizione basta a dire se il corpo si allontanerà?
>>> soluzione
$E=v^2/2-\gamma/r_0\ge0$ equivale a $v^2\ge2\gamma/r_0$. Con $r_0=5{,}833\cdot10^6$ metri la soglia è circa 8,95 chilometri al secondo. La condizione è energetica: un corpo lanciato verso il centro, con momento angolare nullo, può urtare il pianeta pur avendo energia positiva.
:::

::: esercizio Un'orbita completa [avanzato]
Un'orbita ha distanze estreme 3 e 9. Trova $a$, $e$, $p$, $h$, $E$, il periodo e il rapporto fra le velocità estreme.
>>> soluzione
$a=6$, $e=1/2$, $p=a(1-e^2)=4{,}5$, $h=\sqrt{4{,}5}\approx2{,}12$, $E=-1/(2a)=-1/12$, $T_p=2\pi\sqrt{216}\approx92{,}3$. Il rapporto fra la velocità al punto più vicino e quella al più lontano è $9/3=3$.
:::
