---
id: m12
titolo: Gli ultimi dieci secondi del relitto Paver
sottotitolo: Il registratore di un rimorchiatore precipitato conserva la quota negli ultimi dieci secondi di volo; le differenze successive dei dati rivelano un polinomio di terzo grado, lo zero noto dell'impatto lo scompone, le altre radici cadono fuori dall'intervallo dei dati, e una sola lettura sporca basta a rompere la regolarità
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: zeri di un polinomio; teorema del resto; regola di Ruffini; ricostruzione di un polinomio dai suoi zeri; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Molteplicità e cambiamento di segno», ed esercizio svolto A.12; capitolo «Algebra», paragrafi sulla divisione fra polinomi e sulla regola di Ruffini; i dati del registratore sono di fantasia
---
## Il rimorchiatore e il suo registratore {#relitto}

Il Naufragium Paver è un rimorchiatore minerario precipitato nove anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. L'aria, a {{pBar|2}} bar, rallentò la caduta, e lo scafo arrivò al suolo spezzato in due ma riconoscibile. Il registratore di volo fu recuperato subito; la commissione d'inchiesta ne ha da poco reso pubblici i dati, e Graziella Ingrassia ne ha avuto una copia per la scuola. Nelle ultime righe c'è la quota del rimorchiatore sopra il terreno negli ultimi dieci secondi, ogni due secondi.

## I dati {#dati}

| Tempo $t$ (s) | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Quota $h$ (m) | 500 | 464 | 372 | 248 | 116 | 0 |

Al tempo 10 il rimorchiatore tocca il suolo. Ilde Vaccari chiede se esista un polinomio semplice che descriva i sei valori, e come trovarlo senza indovinare.

## Le differenze successive {#differenze}

Graziella propone un metodo che usa soltanto sottrazioni. Si calcolano le differenze fra valori consecutivi, poi le differenze delle differenze, e così via. Per i dati del registratore:

| | | | | | |
|---|---|---|---|---|---|
| quote | 500 | 464 | 372 | 248 | 116 | 0 |
| prime differenze | $-36$ | $-92$ | $-124$ | $-132$ | $-116$ | |
| seconde differenze | $-56$ | $-32$ | $-8$ | 16 | | |
| terze differenze | 24 | 24 | 24 | | | |

Le terze differenze sono costanti. Per valori presi a passo costante, un polinomio di primo grado ha le prime differenze costanti, uno di secondo grado le seconde, uno di terzo grado le terze. I dati sono quindi quelli di un polinomio di terzo grado.

## Ricostruire il polinomio {#ricostruire}

Il valore costante delle terze differenze dà il coefficiente principale. Per $h(t)=a\,t^3+\dots$ con passo 2, la terza differenza vale $6a\cdot2^3=48a$, e quindi $48a=24$, $a=0{,}5$. Ilde toglie $0{,}5\,t^3$ dai dati: restano 500, 460, 340, 140, $-140$, $-500$, con seconde differenze costanti e uguali a $-80$. Per un termine $b\,t^2$ con passo 2 la seconda differenza è $2b\cdot2^2=8b$, quindi $b=-10$. Tolto anche $-10\,t^2$, restano sei valori tutti uguali a 500: il termine di primo grado è nullo e il termine noto vale 500. Il polinomio è
$$h(t)=0{,}5\,t^3-10\,t^2+500.$$
Ilde verifica un valore: $h(6)=108-360+500=248$. Graziella ricorda il principio di identità: per quattro punti con ascisse distinte passa al più un polinomio di terzo grado, e qui i punti sono sei, tutti sullo stesso polinomio. La coerenza fra sei dati e quattro coefficienti è un controllo forte del modello.

## Un modello più semplice non basta {#semplice}

Ilde prova prima un polinomio di secondo grado, che è più facile da maneggiare. Le seconde differenze dei dati, però, sono $-56$, $-32$, $-8$ e 16, lontane dall'essere costanti: una parabola che passasse per tre dei punti sbaglierebbe gli altri di decine di metri. Per esempio la parabola per i punti di 0, 4 e 8 secondi, $500-16t-4t^2$, darebbe al sesto secondo una quota di 260 m invece di 248, e al decimo una quota di $-60$ m. Il grado del modello va scelto in base ai dati, prima della comodità, e le differenze successive sono il modo più semplice per sceglierlo.

## Lo zero dell'impatto {#zero}

Al tempo 10 la quota è zero: $t=10$ è uno zero di $h$. Per il teorema del resto $h(t)$ è divisibile per $t-10$. La regola di Ruffini, con i coefficienti 0,5, $-10$, 0, 500, dà:

| | 0,5 | $-10$ | 0 | 500 |
|---|---|---|---|---|
| $t=10$ | | 5 | $-50$ | $-500$ |
| | 0,5 | $-5$ | $-50$ | 0 |

Quindi $h(t)=(t-10)\,(0{,}5\,t^2-5t-50)=0{,}5\,(t-10)(t^2-10t-100)$. Le radici del fattore quadratico sono $5\pm\sqrt{125}$, circa 16,2 e $-6{,}2$. Entrambe cadono fuori dall'intervallo dei dati, fra 0 e 10 secondi, e restano estranee al volo; dicono soltanto dove il polinomio, prolungato oltre i dati, attraverserebbe di nuovo l'asse. Ilde nota che fra $-6{,}2$ e 10 il polinomio è positivo, e che la radice 10 è semplice: il grafico attraversa l'asse, cioè il modello prolungato «entrerebbe nel terreno», come deve fare una quota che scende fino a zero senza fermarsi.

## Che cosa dicono i dati {#lettura}

Le prime differenze divise per 2 danno le velocità medie in ogni intervallo di due secondi: 18, 46, 62, 66, 58 m/s. Il rimorchiatore accelera nei primi sei secondi, poi rallenta un poco: Tiberio Sangalli, che ha letto il rapporto della commissione, spiega che negli ultimi secondi uno dei motori di frenata si riaccese per un istante. Nel polinomio il cambiamento si vede nelle seconde differenze, che passano da negative a positive fra il sesto e l'ottavo secondo.

Graziella mette in guardia la classe. Il polinomio descrive i dati fra 0 e 10 secondi; fuori, per esempio a $t=-10$, darebbe una quota di $-500-1000+500=-1000$ m, priva di senso. Un modello trovato dai dati vale dove ci sono i dati.

Tiberio aggiunge che la commissione d'inchiesta ha usato il polinomio per un'altra domanda: a quale quota il rimorchiatore ha raggiunto la velocità massima. Le prime differenze, divise per il passo, crescono in valore assoluto fino all'intervallo fra 6 e 8 secondi e poi calano: la velocità massima, circa 66 m/s, è stata raggiunta intorno al settimo secondo, a una quota di circa 180 m. È lì che, secondo il rapporto, il motore di frenata ha avuto il suo ultimo sussulto.

## Una lettura sporca {#sporca}

Ilde chiede che cosa succederebbe se una lettura fosse sbagliata di poco. Graziella modifica la quota al sesto secondo da 248 a 250, un errore di due metri. Le terze differenze diventano 26, 18, 30, invece di 24, 24, 24: la regolarità si rompe, e un errore di due metri su una quota di 250 produce scarti fino a 6 nelle terze differenze. Le differenze successive amplificano gli errori, e per questo con dati reali, sempre un po' rumorosi, le terze differenze non sono mai esattamente costanti. I dati pubblicati dalla commissione erano già stati regolarizzati con un polinomio e arrotondati al metro; con le letture originali, la classe avrebbe dovuto accontentarsi di differenze quasi costanti e di un polinomio che approssima.

## Che cosa resta {#bilancio}

Per dati a passo costante, le differenze successive rivelano il grado di un polinomio: le differenze di ordine $n$ costanti indicano un polinomio di grado $n$, e il loro valore dà il coefficiente principale. Uno zero noto, come il momento dell'impatto, scompone il polinomio con la regola di Ruffini, e le altre radici vanno confrontate con l'intervallo dei dati. Un modello ricavato dai dati vale nell'intervallo dei dati, e le differenze successive amplificano gli errori di misura. La classe allega i conti alla copia del rapporto, che torna nell'archivio della scuola.

## Domande di controllo {#controllo}

::: esercizio Le differenze di un quadrato [medio]
Calcola le prime e le seconde differenze di $t^2$ per $t=0,1,2,3,4$. Quale valore costante si ottiene?
>>> soluzione
Valori 0, 1, 4, 9, 16; prime differenze 1, 3, 5, 7; seconde differenze 2, 2, 2. Per $b\,t^2$ con passo 1 la seconda differenza è $2b$.
:::

::: esercizio Un polinomio dalle differenze [medio]
I valori di un polinomio per $x=0,1,2,3$ sono 1, 2, 9, 28. Trova il grado e il polinomio, sapendo che le terze differenze sono costanti.
>>> soluzione
Prime differenze 1, 7, 19; seconde 6, 12; terza 6. Con passo 1, $6a=6$ dà $a=1$. Togliendo $x^3$: 1, 1, 1, 1, costante. Il polinomio è $x^3+1$.
:::

::: esercizio L'impatto dopo dodici secondi [medio]
Un'altra traiettoria è descritta da $h(t)=0{,}5\,(t-12)(t^2-12t-120)$. Verifica che la quota iniziale è positiva e che fra 0 e 12 secondi il polinomio si annulla soltanto in 12.
>>> soluzione
$h(0)=0{,}5\cdot(-12)\cdot(-120)=720$ m. Le radici di $t^2-12t-120$ sono $6\pm\sqrt{156}$, circa 18,5 e $-6{,}5$, fuori dall'intervallo: fra 0 e 12 l'unico zero è 12.
:::

::: esercizio La quota al settimo secondo [medio]
Calcola $h(7)$ con il polinomio $h(t)=0{,}5\,t^3-10\,t^2+500$ e con la forma scomposta.
>>> soluzione
$h(7)=171{,}5-490+500=181{,}5$ m. Con la forma scomposta: $0{,}5\cdot(-3)\cdot(49-70-100)=0{,}5\cdot(-3)\cdot(-121)=181{,}5$ m.
:::
