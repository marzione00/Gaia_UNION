---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un cambio di segno fra 1 e 2 al livello del ghiaccio che una gru può sollevare, con la profondità di un cratere, il raggio di un masso, tre radici da separare, l'equazione di Keplero e un contatto incerto
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: teorema degli zeri; esistenza di una radice; unicità e monotonia stretta; monotonia dimostrata senza derivate; separazione delle radici; tabulazione e cambi di segno; metodo di bisezione; errore massimo del punto medio; numero di passi necessari; residuo; certificazione di un'approssimazione; controllo nelle equazioni di partenza
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafo «Esercizi svolti»; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riguardano la colonia {{colonia}} e i suoi dintorni. Il Cratere Ulcor è largo 70 m e profondo 7 m, e il suo bordo è ancora netto. Il Masso di Ulcor ha una massa di circa 430 t. La gravità vale {{gRel|2}} volte quella terrestre. Le forme del cratere e del masso sono semplificate in una calotta sferica e in una sfera, e i serbatoi, la gru e le misure di contatto sono inventati per gli esercizi.

## Come verificare un risultato {#verifica}

Una radice approssimata si controlla in tre modi. Si sostituisce nell'equazione di partenza, e il residuo deve essere piccolo, ricordando che un residuo piccolo da solo garantisce poco. Si calcola la funzione in due punti vicini, uno per parte, e i segni devono essere opposti: è la certificazione, e l'errore è al più metà della distanza fra i due punti. Infine si confronta l'errore di calcolo con l'incertezza dei dati, e si riportano soltanto le cifre che i dati sostengono. Quando si dimostra l'unicità, la monotonia va verificata su tutto l'intervallo considerato.

## Livello base {#base}

::: esercizio Un cambio di segno [base]
Mostra che $x^3+x-3=0$ ha almeno una radice in $(1;2)$.
>>> soluzione
$f(x)=x^3+x-3$ è un polinomio, quindi continuo. $f(1)=-1$ e $f(2)=7$ hanno segno opposto, e il teorema degli zeri garantisce almeno una radice fra 1 e 2.
:::

::: esercizio La stessa radice è unica [base]
Dimostra senza derivate che $x^3+x-3$ è strettamente crescente su tutta la retta.
>>> soluzione
$x^3$ e $x$ sono strettamente crescenti, e la somma di due funzioni strettamente crescenti lo è. La radice dell'esercizio precedente è quindi l'unica radice reale.
:::

::: esercizio Due passi [base]
Esegui due passi di bisezione per $x^3+x-3$ da $[1;2]$. Riporta l'intervallo finale, il punto medio e l'errore garantito.
>>> soluzione
$f(1{,}5)=1{,}875>0$: $[1;1{,}5]$. $f(1{,}25)\approx0{,}203>0$: $[1;1{,}25]$. Punto medio 1,125, errore al più 0,125.
:::

::: esercizio Quanti passi [base]
Quanti passi di bisezione servono, partendo da $[1;2]$, per garantire un errore del punto medio non superiore a 0,001?
>>> soluzione
$1/2^{n+1}\le0{,}001$ richiede $2^{n+1}\ge1000$; $2^{10}=1024$, quindi $n+1=10$ e $n=9$.
:::

::: esercizio Segni uguali agli estremi [base]
Per $f(x)=x^2-2{,}5x+1{,}5$ si ha $f(0)=1{,}5$ e $f(3)=3$. Mostra che in $[0;3]$ ci sono comunque due radici, calcolando $f(1{,}25)$.
>>> soluzione
$f(1{,}25)=1{,}5625-3{,}125+1{,}5=-0{,}0625<0$. I cambi di segno in $(0;1{,}25)$ e in $(1{,}25;3)$ danno due radici, che sono 1 e 1,5.
:::

## Livello medio {#medio}

::: esercizio La profondità del cratere [medio]
Una calotta sferica con raggio di base $a$ e altezza $h$ ha volume $V=\pi h\,(3a^2+h^2)/6$. Con $a=35$ m, il volume del Cratere Ulcor è circa 13 650 m³. Quale profondità avrebbe un cratere largo uguale con un volume di 10 000 m³? Trova l'intervallo di un decimetro che la contiene.
>>> soluzione
$V$ cresce con $h$. $V(5)\approx9687$ e $V(6)\approx11\,658$; poi $V(5{,}1)\approx9883$ e $V(5{,}2)\approx10\,080$. La profondità sta fra 5,1 e 5,2 m, circa 5,16 m.
:::

::: esercizio Il raggio del masso [medio]
Supponi che il Masso di Ulcor sia una sfera con densità 2700 kg/m³. Trova il volume, poi esegui due passi di bisezione per il raggio partendo da due metri interi consecutivi.
>>> soluzione
$V=430\,000/2700\approx159{,}3$ m³. $\tfrac43\pi\,3^3\approx113{,}1$ e $\tfrac43\pi\,4^3\approx268{,}1$: raggio in $[3;4]$. $\tfrac43\pi\,3{,}5^3\approx179{,}6$: $[3;3{,}5]$. $\tfrac43\pi\,3{,}25^3\approx143{,}8$: $[3{,}25;3{,}5]$. Punto medio 3,375 m, errore al più 0,125 m; il valore vero è circa 3,36 m.
:::

::: esercizio Tre radici da separare [medio]
Tabula $x^3-6x+2$ negli interi da $-3$ a $3$ e separa le radici in intervalli di lunghezza 1.
>>> soluzione
Valori: $-7$, $6$, $7$, $2$, $-3$, $-2$, $11$. Cambi di segno in $(-3;-2)$, $(0;1)$ e $(2;3)$. Un polinomio di terzo grado ha al più tre radici, quindi ce n'è esattamente una in ciascun intervallo.
:::

::: esercizio La soluzione da scartare [medio]
Risolvi $\sqrt{2x+1}=x-1$ e controlla le soluzioni nell'equazione di partenza.
>>> soluzione
Elevando al quadrato: $2x+1=x^2-2x+1$, cioè $x^2-4x=0$, con soluzioni 0 e 4. Per $x=4$: $3=3$. Per $x=0$: $1$ contro $-1$, soluzione estranea.
:::

::: esercizio Il residuo dei due candidati [medio]
Per $x^3+x-3$ confronta i candidati 1,21 e 1,22: calcola i residui e trova quale dei due è più vicino alla radice, usando un terzo valore.
>>> soluzione
$f(1{,}21)\approx-0{,}0184$ e $f(1{,}22)\approx0{,}0358$: la radice sta fra i due. $f(1{,}215)\approx0{,}0086>0$, quindi la radice sta fra 1,21 e 1,215, più vicina a 1,21.
:::

## Livello avanzato {#avanzato}

::: esercizio Certificare quattro decimali [avanzato]
Certifica che 1,2134 approssima la radice di $x^3+x-3$ con errore al più 0,00005.
>>> soluzione
$f(1{,}21335)\approx-0{,}00033<0$ e $f(1{,}21345)\approx0{,}00021>0$. La funzione è continua, i segni sono opposti, e 1,2134 è il punto medio di un intervallo lungo 0,0001.
:::

::: esercizio Keplero con eccentricità 0,5 [avanzato]
Per $E-0{,}5\sin E=1$ scrivi l'intervallo di partenza $[M-e;M+e]$, verifica i segni agli estremi, dimostra l'unicità e calcola il numero di passi per un errore di $10^{-4}$.
>>> soluzione
Intervallo $[0{,}5;1{,}5]$: $f(0{,}5)\approx-0{,}740$ e $f(1{,}5)\approx0{,}0013$. Con $|\sin E_2-\sin E_1|\le E_2-E_1$ si ha $f(E_2)-f(E_1)\ge0{,}5\,(E_2-E_1)>0$. Passi: $1/2^{n+1}\le10^{-4}$ richiede $2^{n+1}\ge10\,000$, e $2^{14}=16\,384$ dà $n=13$. La radice è circa 1,4987, vicinissima all'estremo destro.
:::

::: esercizio Una quintica [avanzato]
Dimostra che $x^5+x-1=0$ ha una sola radice reale e trovala fra due centesimi consecutivi.
>>> soluzione
$x^5+x-1$ è strettamente crescente, come somma di funzioni strettamente crescenti; $f(0)=-1$ e $f(1)=1$ danno una radice in $(0;1)$, l'unica. $f(0{,}75)\approx-0{,}0127$ e $f(0{,}76)\approx0{,}0136$: la radice sta fra 0,75 e 0,76, circa 0,7549.
:::

::: esercizio Il serbatoio più piccolo [avanzato]
Un serbatoio sferico di raggio 1,2 m ha massa a vuoto 1,0 t ed è pieno di ghiaccio fino all'altezza $h$, con densità 0,92 t/m³. Una gru garantisce 6 t. Imposta l'equazione per il livello limite, esegui dieci passi di bisezione su $[0;2{,}4]$ e indica quale valore riportare.
>>> soluzione
$1{,}0+0{,}92\,V(h)=6$ con $V(h)=\pi h^2(3{,}6-h)/3$, cioè $V(h)\approx5{,}435$ m³. Dopo dieci passi l'intervallo è circa $[1{,}6172;1{,}6195]$. Per un carico garantito si riporta l'estremo sinistro, 1,617 m, che sta certamente sotto la radice; il valore vero è circa 1,618 m.
:::

::: esercizio Un contatto incerto [avanzato]
Per $g(t)=(t-2)^2-\delta$, con $\delta=0{,}0009\pm0{,}0004$, fra quali istanti cade il primo contatto? Che cosa cambierebbe con $\delta=0{,}0009\pm0{,}001$?
>>> soluzione
$\delta$ sta fra 0,0005 e 0,0013, e $\sqrt\delta$ fra circa 0,0224 e 0,0361: il primo contatto cade fra 1,964 e 1,978. Con un'incertezza di 0,001, $\delta$ potrebbe essere negativo, e l'esistenza stessa delle radici diventerebbe incerta.
:::
