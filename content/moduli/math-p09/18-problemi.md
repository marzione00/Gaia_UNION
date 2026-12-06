---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da una trasformata di quattro campioni a un calcolo veloce contato, passando per somme di radici, una frequenza travestita, un angolo di Bragg, una macchia che si allarga, un filtro, un prodotto di polinomi, due fasori, una sbarra che si raffredda, un passo numerico, due sbarre a confronto, tre centri in una cella, un'autocorrelazione e un'onda di calore nel suolo
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: radici dell'unità e ortogonalità; trasformata discreta di Fourier; ricostruzione e identità di Parseval; traslazioni, fasi e filtri; trasformata veloce di Fourier; convoluzione e prodotto di polinomi; fasori, interferenza e battimenti; campionamento e aliasing; cammino casuale e diffusione; decadimento dei modi nell'equazione del calore; schema esplicito e condizione di stabilità; legge di Bragg; fattore di struttura e problema delle fasi
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», problemi AV-P09.01 e AV-P09.03; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni incontrate nella colonia {{colonia}} e nei siti vicini: le letture di un termometro, le vibrazioni di una macchina in miniera, la diffusione nei letti delle serre, i cristalli di gesso, le temperature del suolo. Gli altri sono problemi astratti. La trasformata discreta è $X_k=\sum_jx_je^{-2\pi ikj/N}$, senza fattore davanti, e l'inversa porta il fattore $1/N$. Le lunghezze d'onda dei raggi X sono in nanometri, le diffusività in metri quadrati al secondo.

## Come verificare un risultato {#verifica}

Una trasformata si controlla con l'identità di Parseval e, per dati reali, con la simmetria dei coefficienti coniugati; il coefficiente $X_0$ deve essere la somma dei campioni. Una frequenza travestita si controlla verificando che differisca da quella vera di un multiplo della frequenza di campionamento. Un angolo di Bragg si controlla ricordando che lo strumento misura $2\theta$, e che $n\lambda$ non può superare $2d$. Una soluzione dell'equazione del calore si controlla sostituendola nell'equazione e nelle condizioni al bordo. Un prodotto di polinomi ottenuto con la convoluzione circolare si controlla sviluppando il prodotto a mano.

I problemi di livello base chiedono di usare una sola definizione o formula. Il livello medio combina due passaggi, per esempio una trasformata e un filtro. Il livello avanzato chiede di confrontare situazioni diverse, di scegliere il modello e di discutere che cosa accade al variare dei dati. Gelsomina Rapisarda consiglia di calcolare sempre a mano un caso piccolo, con quattro campioni, prima di fidarsi di un risultato del calcolatore.

## Livello base {#base}

::: esercizio Una trasformata di quattro campioni [base]
Calcola la trasformata discreta di $x=(2,0,-2,0)$ e verifica l'identità di Parseval.
>>> soluzione
$X_0=0$, $X_1=2+(-2)(-1)=4$, $X_2=2-2=0$, $X_3=4$. L'energia dei campioni è 8; quella dei coefficienti è $(16+16)/4=8$.
:::

::: esercizio Somme di radici ottave [base]
Calcola $\sum_{j=0}^7e^{2\pi imj/8}$ per $m=3$ e per $m=16$.
>>> soluzione
Per $m=3$ il numero 8 non divide 3 e la somma è zero. Per $m=16$ ogni termine vale 1 e la somma è 8.
:::

::: esercizio Una frequenza travestita [base]
Una vibrazione a 70 cicli al secondo viene campionata 50 volte al secondo. A quale frequenza fra 0 e 25 compare?
>>> soluzione
$70-50=20$ cicli al secondo, già compresa fra 0 e 25.
:::

::: esercizio Un angolo di Bragg [base]
Con raggi X di lunghezza d'onda 0,154 nanometri e piani distanti 0,250 nanometri, a quale angolo $2\theta$ compare il primo ordine?
>>> soluzione
$\sin\theta=0{,}154/0{,}500=0{,}308$, quindi $\theta\approx17{,}9$ gradi e $2\theta\approx35{,}9$ gradi.
:::

::: esercizio Una macchia dopo mille secondi [base]
Una sostanza concentrata in un punto diffonde con $D=10^{-9}$. Quale deviazione standard ha la distribuzione dopo 1000 secondi?
>>> soluzione
La varianza è $2Dt=2\cdot10^{-6}$ metri quadrati, e la deviazione standard circa $1{,}4$ millimetri.
:::

## Livello medio {#medio}

::: esercizio Un filtro riconosciuto dalle frequenze [medio]
Per sequenze periodiche di lunghezza 4, sia $y_j=(x_{j-1}+2x_j+x_{j+1})/4$. Trova il fattore che moltiplica ogni coefficiente e applica il filtro a $x=(1,0,-1,0)$. Verifica Parseval per il risultato.
>>> soluzione
I due spostamenti moltiplicano $X_k$ per $e^{\mp2\pi ik/4}$, e il fattore è $(2+2\cos(\pi k/2))/4=\cos^2(\pi k/4)$, con valori $1,\frac12,0,\frac12$. Poiché $X=(0,2,0,2)$, si ha $Y=(0,1,0,1)$ e $y=(\frac12,0,-\frac12,0)$. L'energia dei campioni è $\frac12$, quella dei coefficienti $2/4=\frac12$.
:::

::: esercizio Un prodotto di polinomi [medio]
Calcola il prodotto di $1+x+x^2$ e $2-x$ con una convoluzione circolare di lunghezza 4, e controlla il risultato sviluppando.
>>> soluzione
Le sequenze sono $(1,1,1,0)$ e $(2,-1,0,0)$. La convoluzione dà $c_0=2$, $c_1=-1+2=1$, $c_2=-1+2=1$, $c_3=-1$, cioè $2+x+x^2-x^3$. Sviluppando: $2-x+2x-x^2+2x^2-x^3=2+x+x^2-x^3$. La lunghezza 4 basta, perché il prodotto ha grado 3.
:::

::: esercizio Due fasori [medio]
Scrivi $2\cos t+2\cos(t+2\pi/3)$ come una sola oscillazione.
>>> soluzione
Il quadrato dell'ampiezza è $4+4+8\cos(2\pi/3)=4$, quindi l'ampiezza è 2. La fase è la media delle due, $\pi/3$, perché i fasori hanno lo stesso modulo: la somma è $2\cos(t+\pi/3)$.
:::

::: esercizio Una sbarra che si raffredda [medio]
Una sbarra lunga 0,20 metri, con diffusività $10^{-5}$ e estremi a temperatura fissa, ha un profilo iniziale proporzionale a $\sin(\pi x/L)$. Dopo quanto tempo l'ampiezza si riduce a $1/e$ di quella iniziale? E per il modo $\sin(2\pi x/L)$?
>>> soluzione
Il tempo caratteristico del primo modo è $L^2/(\alpha\pi^2)=0{,}04/(10^{-5}\cdot9{,}87)\approx405$ secondi. Il secondo modo decade quattro volte più in fretta, in circa 101 secondi.
:::

::: esercizio Il passo massimo [medio]
Con $D=2\cdot10^{-5}$ e una griglia di passo 2 millimetri, quale passo temporale massimo rende stabile lo schema esplicito? Che cosa accade alla componente alternata con un passo di 0,15 secondi?
>>> soluzione
Serve $\Delta t\le(2\cdot10^{-3})^2/(2\cdot2\cdot10^{-5})=0{,}1$ secondi. Con 0,15 secondi $r=0{,}75$, e la componente alternata viene moltiplicata per $1-3=-2$ a ogni passo.
:::

## Livello avanzato {#avanzato}

::: esercizio Una sbarra isolata e una sbarra raffreddata [avanzato]
Per $u_t=D\,u_{xx}$ su $[0,L]$, confronta il dato $u_0=5+2\cos(\pi x/L)$ con estremi isolati e il dato $v_0=2\sin(\pi x/L)$ con estremi mantenuti a zero. Scrivi le soluzioni e i loro limiti per tempi lunghi.
>>> soluzione
La derivata del coseno si annulla agli estremi, quindi $u=5+2e^{-D\pi^2t/L^2}\cos(\pi x/L)$ soddisfa le condizioni di isolamento e tende a 5, conservando l'integrale $5L$. Il seno si annulla agli estremi, e $v=2e^{-D\pi^2t/L^2}\sin(\pi x/L)$ tende a zero, perdendo quantità attraverso i bordi. Il modo non costante decade con lo stesso tasso nei due casi; il comportamento globale dipende dalle condizioni al bordo.
:::

::: esercizio Tre centri in una cella [avanzato]
Una cella di lunghezza $a$ contiene tre centri uguali nelle posizioni $0$, $a/3$ e $2a/3$. Calcola il fattore di struttura $F_h$ alle frequenze $2\pi h/a$ e indica quali riflessi si estinguono.
>>> soluzione
$F_h=f\,(1+e^{-2\pi ih/3}+e^{-4\pi ih/3})$, una somma di radici terze dell'unità. Vale $3f$ quando 3 divide $h$, e zero altrimenti: si osservano soltanto i riflessi con $h$ multiplo di 3, come per un reticolo di passo $a/3$.
:::

::: esercizio Un'autocorrelazione [avanzato]
Sulla griglia circolare di quattro siti, per $\rho=(3,1,0,0)$, calcola la trasformata, le intensità e l'autocorrelazione $P_m=\sum_j\rho_j\rho_{j+m}$. Verifica che la trasformata inversa delle intensità restituisce $P$.
>>> soluzione
$F=(4,\,3-i,\,2,\,3+i)$ e le intensità sono $(16,10,4,10)$. L'autocorrelazione vale $P=(10,3,0,3)$. L'inversa delle intensità dà $P_0=(16+10+4+10)/4=10$ e $P_1=(16+10i-4-10i)/4=3$, come previsto; la densità traslata $(0,3,1,0)$ avrebbe le stesse intensità.
:::

::: esercizio Un'onda di calore nel suolo [avanzato]
Un suolo con diffusività $2\cdot10^{-7}$ è soggetto a un'oscillazione di superficie con periodo di 24 ore. Calcola la profondità di penetrazione, il rapporto fra l'ampiezza a 20 centimetri e quella in superficie, e il ritardo del massimo a quella profondità.
>>> soluzione
$\delta=\sqrt{\alpha P/\pi}=\sqrt{2\cdot10^{-7}\cdot86\,400/3{,}14}\approx0{,}074$ metri. Il rapporto delle ampiezze è $e^{-0{,}20/0{,}074}\approx0{,}067$. Il ritardo è di $0{,}20/0{,}074\approx2{,}7$ radianti, cioè circa $2{,}7/(2\pi)\cdot24\approx10{,}3$ ore.
:::

::: esercizio Un calcolo veloce contato [avanzato]
Per $N=1024$, quanti livelli ha la trasformata veloce, e quante moltiplicazioni per i fattori di fase servono in tutto, con una moltiplicazione per ogni coppia di uscite combinate? Confronta con le moltiplicazioni del calcolo diretto.
>>> soluzione
I livelli sono $\log_21024=10$; a ogni livello si combinano 512 coppie, con una moltiplicazione ciascuna, per un totale di 5120. Il calcolo diretto richiede $1024^2\approx1{,}05\cdot10^6$ moltiplicazioni, circa duecento volte di più.
:::
