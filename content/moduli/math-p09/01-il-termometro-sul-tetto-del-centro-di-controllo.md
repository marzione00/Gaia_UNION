---
id: m01
titolo: Il termometro sul tetto del centro di controllo
sottotitolo: Capitolo introduttivo sulle frequenze di una sequenza di campioni, a partire da otto letture di temperatura in un giorno lunghissimo; le radici dell'unità e le loro somme, l'ortogonalità delle oscillazioni, la trasformata discreta di Fourier con la sua inversa, l'identità di Parseval, l'effetto di una traslazione e di una media sui coefficienti
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: radici dell'unità e ortogonalità; trasformata discreta di Fourier; ricostruzione e identità di Parseval; traslazioni, fasi e filtri
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Somme che si cancellano per simmetria», «Quattro campioni, quattro frequenze» e «La stessa energia in coordinate diverse»; le letture del termometro sono di fantasia
---
## Otto letture in un giorno {#letture}

Sul tetto del centro di controllo della colonia {{colonia}} un termometro registra la temperatura dell'aria. Il giorno del pianeta dura quasi 48 ore, e Arduino Tamburrini, il tecnico che cura gli strumenti di misura, ha impostato il registratore perché salvi otto letture al giorno, una ogni sei ore circa. Gelsomina Rapisarda porta la classe sul tetto e mostra le letture di una giornata, in gradi, a partire da mezzogiorno:
$$76;\ 67{,}1;\ 50;\ 38{,}9;\ 36;\ 38{,}9;\ 50;\ 67{,}1.$$
La temperatura scende dal caldo del mezzogiorno al freddo della notte e risale. In un giorno così lungo il suolo resta al sole per quasi ventiquattro ore di fila, e di notte ha il tempo di cedere gran parte del calore accumulato: l'escursione fra il massimo e il minimo supera i quaranta gradi, molto più che in un deserto terrestre. L'aria sottile, che trattiene poco calore, accentua il contrasto. Olindo Ceccarelli, uno studente, osserva che i valori sono simmetrici rispetto alla lettura di mezzanotte e chiede se si possano descrivere con poche oscillazioni, invece che con otto numeri separati. Gelsomina propone di trattare le otto letture come le coordinate di un vettore in uno spazio a otto dimensioni, e di cambiare coordinate.

## Radici che si compensano {#radici}

Il nuovo sistema di coordinate si costruisce con i numeri complessi. Sia $\zeta=e^{2\pi i/N}$, il numero di modulo 1 che forma un angolo di un $N$-esimo di giro con l'asse reale. Le sue potenze $1,\zeta,\dots,\zeta^{N-1}$ sono le radici $N$-esime dell'unità, disposte come i vertici di un poligono regolare. La loro somma è zero: per la formula della somma geometrica,
$$1+\zeta+\dots+\zeta^{N-1}=\frac{1-\zeta^N}{1-\zeta}=0,$$
perché $\zeta^N=1$ e $\zeta\ne1$. Con $N=4$ le radici sono $1$, $i$, $-1$, $-i$, e si compensano a coppie.

Gelsomina generalizza: per un intero $m$,
$$\sum_{j=0}^{N-1}e^{2\pi imj/N}=\begin{cases}N&\text{se }N\text{ divide }m,\\0&\text{altrimenti}.\end{cases}$$
Se $N$ divide $m$ ogni termine vale 1; altrimenti il rapporto della progressione è diverso da 1, e la somma si annulla. Olindo prova con $N=4$: le quarte potenze di $1$, $i$, $-1$, $-i$ valgono tutte 1, e la somma è 4; i quadrati valgono $1$, $-1$, $1$, $-1$, e la somma è zero.

Da questa relazione segue l'ortogonalità. Si chiami $u_k$ la sequenza $u_k(j)=e^{2\pi ikj/N}$, un'oscillazione che compie $k$ giri in $N$ campioni. Il prodotto di $u_k$ con il coniugato di $u_h$, sommato sui campioni, vale $\sum_je^{2\pi i(k-h)j/N}$: è $N$ quando $k=h$ e zero negli altri casi, per $k$ e $h$ fra 0 e $N-1$. Le $N$ oscillazioni sono quindi $N$ direzioni perpendicolari nello spazio delle sequenze di $N$ numeri, e ogni sequenza si può scomporre lungo di esse.

## La trasformata discreta di Fourier {#dft}

La componente di una sequenza $x_0,\dots,x_{N-1}$ lungo l'oscillazione di $k$ giri si misura con il coefficiente
$$X_k=\sum_{j=0}^{N-1}x_j\,e^{-2\pi ikj/N},\qquad k=0,\dots,N-1.$$
La successione dei coefficienti si chiama trasformata discreta di Fourier. Il segno meno nell'esponente e l'assenza del fattore $1/N$ sono convenzioni, che il percorso mantiene sempre. I fattori complessi fanno ruotare i contributi dei campioni: quelli che oscillano con $k$ giri si allineano e si sommano, quelli con altre frequenze si cancellano.

Gelsomina comincia con un caso piccolo, quattro campioni $x=(1,0,-1,0)$. Il coefficiente $X_0$ è la somma dei dati, zero. Per $k=1$ i fattori sono $1$, $-i$, $-1$, $i$, e $X_1=1\cdot1+(-1)(-1)=2$. Per $k=2$ i fattori sono $1$, $-1$, $1$, $-1$, e $X_2=0$. Infine $X_3=2$. I due coefficienti non nulli corrispondono a due rotazioni opposte che, sommate, formano un coseno: in un blocco di quattro campioni la frequenza 3 coincide con la frequenza $-1$.

## Le frequenze della giornata {#giornata}

Arduino calcola la trasformata delle otto temperature con il calcolatore della colonia. Il coefficiente $X_0$ vale 424, la somma delle letture: diviso per 8 dà la temperatura media della giornata, 53 gradi. I coefficienti $X_1$ e $X_7$ valgono entrambi 80, i coefficienti $X_2$ e $X_6$ valgono entrambi 12, e tutti gli altri sono zero, a meno degli arrotondamenti delle letture. Gelsomina interpreta il risultato: la coppia $X_1$, $X_7$ descrive un'oscillazione di un giro al giorno con ampiezza $2\cdot80/8=20$ gradi, la coppia $X_2$, $X_6$ un'oscillazione di due giri al giorno con ampiezza $2\cdot12/8=3$ gradi. Le letture sono quindi
$$x_j=53+20\cos\frac{2\pi j}8+3\cos\frac{4\pi j}8.$$

Olindo nota che i coefficienti vengono a coppie uguali. Gelsomina spiega il motivo: quando i dati sono reali, coniugando la definizione si trova che $X_{N-k}$ è il coniugato di $X_k$. Il coefficiente $X_0$ è reale, e lo è anche $X_{N/2}$ quando $N$ è pari; gli altri formano coppie coniugate, perché un coseno è la media di due esponenziali che ruotano in versi opposti. Un coseno occupa sempre due frequenze opposte.

## Tornare ai campioni {#inversa}

I coefficienti contengono tutta l'informazione dei campioni, che si ricostruiscono con
$$x_j=\frac1N\sum_{k=0}^{N-1}X_k\,e^{2\pi ikj/N}.$$
Per dimostrarlo si sostituisce la definizione dei coefficienti e si scambiano le due somme finite: la somma sulle frequenze vale $N$ quando i due indici dei campioni coincidono e zero altrimenti, per la relazione delle radici dell'unità, e resta esattamente $x_j$. Per $x=(1,0,-1,0)$ la formula restituisce $\cos(\pi j/2)$. Gelsomina avverte che infinite altre curve passano per gli stessi quattro punti: la trasformata decompone i campioni e tace su ciò che accade fra un campione e l'altro.

Olindo chiede quale sia l'oscillazione più rapida che otto letture al giorno possano descrivere. Gelsomina mostra che la frequenza di quattro giri al giorno corrisponde a letture che cambiano segno a ogni campione, e che una frequenza di sette giri al giorno produce sugli otto istanti di lettura gli stessi valori di una frequenza di un giro, percorsa all'indietro. Con otto campioni, frequenze che differiscono di otto giri al giorno sono indistinguibili. Una variazione rapida della temperatura, come il passaggio di una nube di polvere che dura un'ora, sfugge quindi del tutto al registratore, oppure compare travestita da oscillazione lenta. Arduino aggiunge che per questo il registratore conserva anche una lettura al minuto, che si usa quando serve vedere i dettagli.

## La stessa energia in coordinate diverse {#parseval}

La somma dei quadrati dei moduli dei campioni si chiama energia della sequenza, per analogia con le applicazioni in cui il quadrato di un'ampiezza è proporzionale a un'energia fisica. Con la normalizzazione scelta vale l'identità di Parseval,
$$\sum_{j=0}^{N-1}|x_j|^2=\frac1N\sum_{k=0}^{N-1}|X_k|^2.$$
Per $x=(1,0,-1,0)$ l'energia è 2, e la somma dei quadrati dei coefficienti, $4+4=8$, divisa per 4 dà ancora 2. Per le temperature della giornata la somma dei quadrati dei coefficienti è $424^2+2\cdot80^2+2\cdot12^2=192\,864$, che divisa per 8 dà 24 108, la somma dei quadrati delle temperature date dal modello; con le letture arrotondate al decimo si ottiene 24 103, e la piccola differenza viene dagli arrotondamenti. Gelsomina fa notare che quasi tutta l'energia sta nel coefficiente $X_0$, cioè nella media: per studiare le oscillazioni conviene sottrarre prima la media, e allora l'energia rimanente, $2\cdot80^2+2\cdot12^2$ divisa per 8, cioè 1636, si divide fra l'oscillazione di un giro, con 1600, e quella di due giri, con 36.

Arduino usa l'identità per comprimere i dati. Se si tengono soltanto i coefficienti più grandi e si azzerano gli altri, l'energia dell'errore commesso è esattamente $1/N$ volte la somma dei quadrati dei coefficienti eliminati. Eliminando la coppia $X_2$, $X_6$, l'errore ha energia $2\cdot144/8=36$, cioè uno scarto tipico di circa 2 gradi per lettura. Bisogna però eliminare le coppie intere: togliendo uno solo dei due coefficienti coniugati, la sequenza ricostruita diventa complessa.

## Traslazioni e medie {#filtri}

Olindo chiede che cosa succeda se il registratore comincia la giornata sei ore più tardi. I campioni sono gli stessi, spostati di un posto in modo circolare: $y_j=x_{j-1}$. Sostituendo nella definizione si trova $Y_k=e^{-2\pi ik/N}X_k$. Lo spostamento cambia le fasi dei coefficienti e ne conserva i moduli, quindi anche l'energia. Due segnali spostati nel tempo hanno gli stessi moduli delle frequenze: per ricostruire i campioni servono anche le fasi.

Il giorno seguente il massimo arriva sei ore dopo mezzogiorno, e le letture diventano $67{,}1;\ 76;\ 67{,}1;\ 50;\ 38{,}9;\ 36;\ 38{,}9;\ 50$. Il coefficiente $X_1$ ha ancora modulo 80, ma il suo angolo è passato da zero a $-45$ gradi, cioè a meno un ottavo di giro. Arduino legge così l'ora del massimo senza guardare le letture una per una: l'angolo del coefficiente di un giro al giorno, diviso per un giro intero e moltiplicato per la durata del giorno, dà il ritardo del massimo, qui sei ore circa.

Infine Gelsomina considera la media di due letture consecutive, $y_j=(x_j+x_{j-1})/2$, che Arduino usa per smussare il rumore. Dalla regola dello spostamento segue
$$Y_k=e^{-\pi ik/N}\cos\frac{\pi k}N\,X_k.$$
Ogni frequenza viene moltiplicata per un proprio fattore. La componente costante resta invariata; con otto campioni, l'oscillazione di un giro al giorno si riduce a circa il 92 per cento, quella di due giri a circa il 71 per cento, e quella di quattro giri, che alterna i segni da una lettura all'altra, scompare del tutto. Una media è un filtro, e la trasformata dice quali frequenze attenua.

## Domande di controllo {#controllo}

::: esercizio La somma delle radici seste [base]
Calcola la somma $\sum_{j=0}^5e^{2\pi imj/6}$ per $m=3$ e per $m=12$.
>>> soluzione
Per $m=3$ ogni termine vale $(-1)^j$, e i sei termini si compensano: la somma è zero. Per $m=12$ il numero 6 divide 12, ogni termine vale 1 e la somma è 6.
:::

::: esercizio Una trasformata di quattro campioni [base]
Calcola la trasformata discreta di Fourier di $x=(1,1,1,1)$ e di $x=(1,-1,1,-1)$.
>>> soluzione
Per $(1,1,1,1)$: $X_0=4$ e gli altri coefficienti sono zero. Per $(1,-1,1,-1)$: i fattori di $k=2$ sono $1,-1,1,-1$, quindi $X_2=4$ e gli altri sono zero.
:::

::: esercizio Parseval su un esempio [medio]
Per $x=(2,0,0,0)$, calcola la trasformata e verifica l'identità di Parseval.
>>> soluzione
Ogni coefficiente vale $2$, perché soltanto il primo campione è diverso da zero. L'energia dei campioni è 4; la somma dei quadrati dei coefficienti è 16, che divisa per 4 dà 4.
:::

::: esercizio La media su quattro campioni [medio]
Applica la media $y_j=(x_j+x_{j-1})/2$, con indici circolari, al blocco $(2,0,0,2)$, e controlla che la somma dei campioni non cambi.
>>> soluzione
$y_0=(2+2)/2=2$, $y_1=(0+2)/2=1$, $y_2=0$, $y_3=(2+0)/2=1$: il blocco diventa $(2,1,0,1)$. La somma resta 4, perché il coefficiente $X_0$ non cambia.
:::
