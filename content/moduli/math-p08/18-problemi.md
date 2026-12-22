---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un'orbita che alterna i lati a un passo di apprendimento scelto per due curvature, passando per una contrazione, un equilibrio logistico, una sottrazione da riscrivere, un intervallo per la radice di tre, un ciclo di periodo due, due rette quasi parallele, un residuo da certificare, un numero duale, l'equazione di Keplero, una radice tripla, un regolatore in ritardo, una contrazione esponenziale e una derivata numerica
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: orbite e punti fissi; costruzione a ragnatela; contrazioni e stime dell'errore; mappa logistica; stabilità e derivata nel punto fisso; cicli e moltiplicatore; residuo ed errore in avanti; condizionamento; radici multiple; cancellazione numerica; arrotondamento e precisione finita; metodo di Newton e convergenza quadratica; intervalli certificati; numeri duali e derivazione automatica
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», problema AV-P08.01 ed esercizi svolti B.07–B.11; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni incontrate nella colonia {{colonia}} e nei siti vicini: la vasca dei bioreattori, gli impollinatori delle serre di Vapa, il calcolatore di orbite dell'osservatorio Arca, il regolatore delle pompe della miniera Riri, il programma dell'avamposto Verora che impara dai dati. Gli altri sono problemi astratti. Gli angoli sono in radianti. Quando un problema parla di cifre significative, ogni risultato intermedio va arrotondato a quel numero di cifre prima di proseguire.

## Come verificare un risultato {#verifica}

Un punto fisso si verifica sostituendolo nella funzione, e la sua stabilità con il valore della derivata. Un ciclo si controlla applicando la funzione a ciascun punto e verificando che si torni al primo dopo il numero di passi previsto. Una contrazione richiede due verifiche distinte: che l'intervallo sia mandato in sé stesso e che le distanze si riducano di un fattore uniforme. Un'approssimazione di una radice si certifica con due valori in cui la funzione ha segni opposti, oppure dividendo il residuo per un limite inferiore della pendenza. Un calcolo con i numeri duali si confronta con la derivata ottenuta a mano.

Il livello base applica una definizione o una formula. Il livello medio unisce due passaggi, per esempio un calcolo e il controllo della sua stabilità. Il livello avanzato chiede di scegliere il metodo, di verificare le ipotesi e di discutere che cosa accade al variare dei parametri. Benvenuta Lazzarotto consiglia di disegnare la costruzione a ragnatela ogni volta che la funzione è di una sola variabile, per controllare a colpo d'occhio il verso della convergenza.

## Livello base {#base}

::: esercizio L'attrazione senza monotonia [base]
Per $g(x)=1-(x-1)/2$, trova il punto fisso e una formula per l'orbita che parte da $x_0=0$. La successione è monotona? Converge?
>>> soluzione
Il punto fisso risolve $p=1-(p-1)/2$, cioè $p=1$. Sottraendo 1 si ha $x_{n+1}-1=-\frac12(x_n-1)$, quindi $x_n=1-(-\frac12)^n$. La successione alterna i lati del punto fisso e non è monotona; la distanza $2^{-n}$ tende a zero, e la successione converge a 1.
:::

::: esercizio Una contrazione su un intervallo [base]
Verifica che $g(x)=(x+6)/4$ è una contrazione su $[0,4]$, trova il punto fisso e il fattore della stima a posteriori.
>>> soluzione
$g([0,4])=[\frac32,\frac52]$, contenuto in $[0,4]$, e $|g(x)-g(y)|=\frac14|x-y|$. Il punto fisso risolve $4x=x+6$, cioè $x=2$. Il fattore è $\frac{q}{1-q}=\frac{1/4}{3/4}=\frac13$.
:::

::: esercizio Un equilibrio logistico [base]
Per la mappa logistica con $r=2{,}8$, trova il punto fisso positivo e la derivata in esso. Le piccole perturbazioni cambiano segno?
>>> soluzione
$p=1-1/2{,}8\approx0{,}643$ e $f'(p)=2-2{,}8=-0{,}8$. Il punto è attrattivo, e le perturbazioni cambiano segno a ogni passo riducendosi del 20 per cento.
:::

::: esercizio Una sottrazione da riscrivere [base]
Con sei cifre significative, calcola $\sqrt{10001}-\sqrt{10000}$ direttamente e con la forma $1/(\sqrt{10001}+\sqrt{10000})$.
>>> soluzione
Con sei cifre $\sqrt{10001}\approx100{,}005$ e $\sqrt{10000}=100{,}000$: la differenza diretta dà $0{,}005$, con una sola cifra significativa. La seconda forma dà $1/200{,}005\approx0{,}00499988$, con sei cifre corrette.
:::

::: esercizio Un intervallo per la radice di tre [base]
Esegui due passi di Newton per $x^2-3$ partendo da $x_0=2$, con frazioni esatte, e ricava un intervallo che contenga $\sqrt3$.
>>> soluzione
$x_1=\frac12(2+\frac32)=\frac74$ e $x_2=\frac12(\frac74+\frac{12}7)=\frac{97}{56}$. Poiché $x_2\ge\sqrt3$, si ha $\frac3{x_2}\le\sqrt3\le x_2$, cioè $\frac{168}{97}\le\sqrt3\le\frac{97}{56}$, un intervallo largo $\frac1{5432}$.
:::

## Livello medio {#medio}

::: esercizio Un ciclo di periodo due [medio]
Per la mappa logistica con $r=3{,}4$, calcola i punti del ciclo di periodo due e il moltiplicatore. Il ciclo è attrattivo?
>>> soluzione
$\sqrt{(0{,}4)(4{,}4)}=\sqrt{1{,}76}\approx1{,}327$, quindi $a\approx(4{,}4-1{,}327)/6{,}8\approx0{,}452$ e $b\approx(4{,}4+1{,}327)/6{,}8\approx0{,}842$. Il moltiplicatore è $4+6{,}8-11{,}56=-0{,}76$, di valore assoluto minore di 1: il ciclo è attrattivo.
:::

::: esercizio Due rette quasi parallele [medio]
Risolvi il sistema $x+y=2$, $x+1{,}001\,y=2{,}001$, poi ripeti con il secondo termine noto uguale a $2{,}002$. Di quanto viene amplificata la variazione del dato?
>>> soluzione
Sottraendo le equazioni, $0{,}001\,y=0{,}001$, quindi $y=1$ e $x=1$. Con $2{,}002$ si ha $y=2$ e $x=0$. Una variazione di $0{,}001$ nel dato sposta la soluzione di 1: l'amplificazione vale 1000, l'inverso di $0{,}001$.
:::

::: esercizio Un residuo da certificare [medio]
Per $f(x)=x^3-x-1$, il valore $1{,}3247$ ha residuo di circa $-7{,}66\cdot10^{-5}$. Usando un limite inferiore della pendenza su $[1{,}3;1{,}4]$, maggiora l'errore.
>>> soluzione
Su $[1{,}3;1{,}4]$ si ha $f'(x)=3x^2-1\ge3\cdot1{,}69-1=4{,}07$. Per il teorema del valor medio l'errore è al massimo $7{,}66\cdot10^{-5}/4{,}07\approx1{,}9\cdot10^{-5}$.
:::

::: esercizio Un numero duale [medio]
Calcola $f(2+\epsilon)$ per $f(x)=x^3-2x$ e confronta con la derivata calcolata a mano.
>>> soluzione
$(2+\epsilon)^3=8+12\epsilon$ e $2(2+\epsilon)=4+2\epsilon$, quindi $f(2+\epsilon)=4+10\epsilon$. Infatti $f(2)=4$ e $f'(x)=3x^2-2$ dà $f'(2)=10$.
:::

::: esercizio Un passo per l'equazione di Keplero [medio]
Con eccentricità $0{,}5$ e anomalia media $M=1$, esegui un passo di Newton per $E-e\sin E=M$ partendo da $E_0=1$.
>>> soluzione
$f(1)=1-0{,}5\sin1-1\approx-0{,}4207$ e $f'(1)=1-0{,}5\cos1\approx0{,}7298$. Quindi $E_1\approx1+0{,}4207/0{,}7298\approx1{,}5765$.
:::

## Livello avanzato {#avanzato}

::: esercizio Una radice tripla e la molteplicità nota [avanzato]
Per $f(x)=(x-2)^3$, Newton converge linearmente con fattore $\frac23$. Mostra che la variante $x_{n+1}=x_n-3f(x_n)/f'(x_n)$ raggiunge la radice in un passo da ogni $x_0\ne2$, e spiega perché questa variante richiede di conoscere la molteplicità.
>>> soluzione
Per $x\ne2$, $f(x)/f'(x)=(x-2)/3$, quindi $x-3f(x)/f'(x)=x-(x-2)=2$. La variante moltiplica il passo per la molteplicità; con una molteplicità sbagliata la correzione sarebbe troppo grande o troppo piccola, e per una radice semplice il fattore 3 renderebbe la radice repulsiva, perché la derivata della nuova iterazione vi vale $1-3=-2$.
:::

::: esercizio Un regolatore in ritardo [avanzato]
Lo scarto di un regolatore con un passo di ritardo segue $e_{n+1}=e_n-0{,}21\,e_{n-1}$, con $e_0=e_1=10$. Trova le radici dell'equazione associata e una formula per $e_n$. Lo scarto oscilla?
>>> soluzione
$\lambda^2-\lambda+0{,}21=0$ dà $\lambda=0{,}7$ e $\lambda=0{,}3$. Con $e_n=A\cdot0{,}7^n+B\cdot0{,}3^n$, le condizioni $A+B=10$ e $0{,}7A+0{,}3B=10$ danno $A=17{,}5$ e $B=-7{,}5$. Le radici sono reali e positive, quindi lo scarto si riduce senza oscillare; per esempio $e_2=10-2{,}1=7{,}9$, come dà la formula.
:::

::: esercizio Un passo per due curvature [avanzato]
Una perdita ha curvature 1 e 9 nelle due direzioni. Quale passo di apprendimento fisso $\eta$ rende minimo il più grande dei due fattori $|1-\eta|$ e $|1-9\eta|$? Quanto vale quel fattore?
>>> soluzione
Il massimo è minimo quando i due fattori hanno lo stesso valore assoluto e segni opposti: $1-\eta=-(1-9\eta)$, cioè $\eta=0{,}2$. Entrambi i fattori valgono $0{,}8$ in valore assoluto, cioè $(9-1)/(9+1)$: il rapporto fra le curvature fissa la velocità.
:::

::: esercizio Una contrazione esponenziale [avanzato]
Mostra che $g(x)=e^{-x}$ è una contrazione su $[0{,}4;0{,}8]$, e stima con la stima a priori quanti passi servono da $x_0=0{,}5$ per un errore inferiore a $10^{-6}$.
>>> soluzione
$g$ è decrescente: $g([0{,}4;0{,}8])=[e^{-0{,}8},e^{-0{,}4}]\approx[0{,}449;0{,}670]$, contenuto nell'intervallo. Inoltre $|g'(x)|=e^{-x}\le e^{-0{,}4}\approx0{,}67$. Con $x_1\approx0{,}6065$ e $|x_1-x_0|\approx0{,}1065$, serve $0{,}67^n\cdot0{,}1065/0{,}33<10^{-6}$, cioè $n\ge32$. La soluzione è circa $0{,}567143$.
:::

::: esercizio Il passo della derivata numerica [avanzato]
In un'aritmetica in cui ogni valore della funzione porta un errore relativo di circa $10^{-16}$, si stima $f'(0)$ per $f(x)=e^x$ con il rapporto $(f(h)-f(0))/h$. Scrivi l'errore come somma di troncamento e arrotondamento, trova il passo migliore e confronta con i numeri duali.
>>> soluzione
Il troncamento vale circa $h/2$, perché $(e^h-1)/h\approx1+h/2$; l'arrotondamento fino a $2\cdot10^{-16}/h$. La somma $h/2+2\cdot10^{-16}/h$ è minima per $h=2\cdot10^{-8}$, dove vale circa $2\cdot10^{-8}$: si ottengono circa otto cifre. Con i duali, $e^{0+\epsilon}=1+\epsilon$ dà la derivata con la precisione dell'aritmetica, circa sedici cifre.
:::
