---
id: m12
titolo: Il termometro della stazione Elsol
sottotitolo: Le letture di un termometro che si avvicina alla temperatura dell'aria, analizzate come l'orbita di una contrazione; il fattore stimato dai rapporti fra differenze successive, il limite previsto prima che lo strumento si stabilizzi, la stima a posteriori dell'errore, l'estrapolazione di Aitken e il rumore che ne limita l'uso
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: contrazioni e stime dell'errore; orbite e punti fissi; cancellazione numerica; condizionamento
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela», «Un intero intervallo che si contrae» e «La cancellazione fra numeri quasi uguali»; le letture del termometro sono di fantasia
---
## Una stazione visitata una volta al mese {#stazione}

La stazione meteorologica Elsol lavora da sola, su un promontorio a qualche chilometro dalla colonia {{colonia}}. Registra una temperatura media al suolo di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; l'atmosfera ricca di anidride carbonica produce un effetto serra che alza la temperatura di circa 56 gradi rispetto a quella di equilibrio radiativo, che sarebbe di 37 gradi sotto zero. Una volta al mese Ludovina Cannavò, tecnica della colonia, ne controlla i sensori. In questa visita deve sostituire il termometro principale, e porta con sé quello nuovo, conservato fino a quel momento nel modulo riscaldato del rover.

Appena installato, il termometro segna 31 gradi, la temperatura del modulo, e comincia a raffreddarsi verso quella dell'aria. Ludovina registra una lettura al minuto. Benvenuta Lazzarotto, che accompagna la classe, propone di usare le letture per stimare la temperatura dell'aria prima che lo strumento si stabilizzi.

## Le letture {#letture}

Ecco le prime tredici letture, in gradi, con le differenze fra una lettura e la successiva:

| minuto | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| lettura | 31,00 | 28,53 | 26,58 | 24,99 | 23,74 | 22,73 | 21,92 |
| differenza | | −2,47 | −1,95 | −1,59 | −1,25 | −1,01 | −0,81 |

| minuto | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|
| lettura | 21,28 | 20,75 | 20,35 | 20,01 | 19,75 | 19,54 |
| differenza | −0,64 | −0,53 | −0,40 | −0,34 | −0,26 | −0,21 |

Le letture sono arrotondate al centesimo di grado, e il termometro ha un rumore di circa un centesimo.

## Un modello a passi di un minuto {#modello}

Un termometro che scambia calore con l'aria perde, in ogni intervallo di tempo, una frazione fissa della differenza fra la propria temperatura e quella dell'aria. A passi di un minuto il modello è
$$T_{n+1}=T_a+q\,(T_n-T_a),$$
dove $T_a$ è la temperatura dell'aria e $q$ un numero fra 0 e 1 che dipende dallo strumento e dal vento. È una contrazione con fattore $q$, e il suo punto fisso è $T_a$. Benvenuta fa notare una conseguenza: le differenze fra letture successive soddisfano $d_{n+1}=q\,d_n$, quindi il loro rapporto dovrebbe essere costante e uguale a $q$, senza bisogno di conoscere $T_a$.

Soravi, studente che viene dal {{villaggio}}, calcola i rapporti fra differenze consecutive: 0,79, 0,82, 0,79, 0,81, 0,80, 0,79, 0,83, 0,75, 0,85, 0,76, 0,81. I primi sono vicini a 0,8 e regolari, gli ultimi oscillano di più. Benvenuta spiega il motivo: le ultime differenze sono di pochi decimi di grado, e un rumore di un centesimo su ciascuna lettura pesa di più sul loro rapporto. È la cancellazione del capitolo sulla precisione: una differenza piccola fra due letture quasi uguali amplifica gli errori delle letture. Per stimare $q$ conviene usare tutte le differenze insieme, per esempio dividendo la somma delle ultime undici per la somma delle prime undici: si ottiene circa 0,80.

## Prevedere il punto fisso {#previsione}

Con $q$ noto, il modello permette di ricavare $T_a$ da due letture consecutive qualunque. Dalla relazione $T_{n+1}-qT_n=(1-q)T_a$ si ottiene
$$T_a=\frac{T_{n+1}-q\,T_n}{1-q}.$$
Con le letture dei minuti 11 e 12 e $q=0{,}80$ si ha $T_a=(19{,}54-0{,}8\cdot19{,}75)/0{,}2=18{,}70$ gradi. Ludovina conferma il risultato un'ora dopo: il termometro si stabilizza fra 18,69 e 18,71.

Benvenuta chiede quanto la previsione dipenda da $q$. Con $q=0{,}79$ si ottiene 18,75, con $q=0{,}81$ circa 18,64. Un errore di un centesimo su $q$ sposta la previsione di circa cinque centesimi di grado, perché la formula divide per $1-q$, che vale soltanto 0,2. Più $q$ è vicino a 1, cioè più lento è lo strumento, più la previsione diventa sensibile alla stima del fattore.

## La stima a posteriori {#posteriori}

Soravi propone un controllo indipendente dal valore finale: la stima a posteriori delle contrazioni,
$$|T_n-T_a|\le\frac q{1-q}|T_n-T_{n-1}|.$$
Con $q=0{,}8$ il fattore vale 4. Al minuto 12 la differenza è 0,21 gradi, e la stima garantisce che la lettura 19,54 disti dalla temperatura dell'aria al massimo 0,84 gradi. La distanza vera è proprio 0,84: per una successione esattamente geometrica la stima a posteriori è un'uguaglianza. Ludovina osserva che con questa stima si sa, minuto per minuto, quanto aspettare: per un errore inferiore a un decimo di grado serve una differenza fra letture successive inferiore a 0,025 gradi, che con il fattore 0,8 arriva dopo circa ventidue minuti.

## L'estrapolazione di Aitken {#aitken}

Romualdo Pezzimenti, collegato dalla sala centrale, suggerisce un metodo che non richiede di stimare $q$ a parte. Da tre letture consecutive $x_0$, $x_1$, $x_2$ di una successione geometrica si ricava il limite con la formula di Aitken,
$$T_a\approx x_2-\frac{(x_2-x_1)^2}{(x_2-x_1)-(x_1-x_0)}.$$
Con le letture dei minuti 2, 3 e 4 si ottiene circa 19,14; con quelle dei minuti 5, 6 e 7 circa 18,87; con quelle dei minuti 8, 9 e 10 circa 18,08; con quelle dei minuti 10, 11 e 12 circa 18,66.

Soravi nota che i risultati saltano in modo irregolare. Benvenuta indica il denominatore: è la differenza fra due differenze, e verso la fine vale pochi centesimi, dello stesso ordine del rumore. Una differenza seconda di numeri quasi uguali è ancora più esposta alla cancellazione di una differenza prima. La formula di Aitken è esatta per una successione geometrica senza rumore, e diventa inaffidabile quando il rumore pesa sulle differenze seconde. Il metodo che usa tutte le letture per stimare $q$, e poi due letture per il limite, è più robusto.

Ludovina aggiunge un'osservazione pratica sul momento in cui fermarsi. Dopo una cinquantina di minuti le differenze fra letture successive diventano di qualche centesimo, dello stesso ordine del rumore del termometro, e la stima a posteriori perde significato: una differenza dovuta al rumore, moltiplicata per 4, darebbe una garanzia falsa. Da quel momento conviene fare la media di molte letture, che riduce il rumore, invece di confrontare due letture consecutive.

## Che cosa resta {#bilancio}

Le letture del termometro sono l'orbita di una contrazione, e i dati permettono di stimarne il fattore e il punto fisso prima che l'orbita lo raggiunga. Il fattore si legge nei rapporti fra differenze successive, il punto fisso si ricava da due letture, la stima a posteriori indica quanto manca, e il rumore delle misure limita i metodi che dividono per differenze piccole. Più il fattore è vicino a 1, più la previsione è sensibile e più a lungo bisogna aspettare.

## Domande di controllo {#controllo}

::: esercizio Il punto fisso da due letture [base]
Con $q=0{,}8$, ricava la temperatura dell'aria dalle letture dei minuti 9 e 10.
>>> soluzione
$T_a=(20{,}01-0{,}8\cdot20{,}35)/0{,}2=(20{,}01-16{,}28)/0{,}2=18{,}65$ gradi.
:::

::: esercizio Uno strumento più lento [base]
Per un termometro con $q=0{,}95$, quale fattore compare nella stima a posteriori? Che cosa significa per l'attesa?
>>> soluzione
$q/(1-q)=19$: una differenza di un centesimo fra due letture garantisce soltanto un errore inferiore a 0,19 gradi, e bisogna aspettare molto più a lungo.
:::

::: esercizio Aitken senza rumore [medio]
Applica la formula di Aitken alle letture esatte 30, 26 e 22,8 di una successione geometrica.
>>> soluzione
Le differenze sono $-4$ e $-3{,}2$, la differenza seconda $0{,}8$. Il limite è $22{,}8-\frac{3{,}2^2}{0{,}8}=22{,}8-12{,}8=10$.
:::

::: esercizio Il fattore da due differenze [base]
Stima il fattore $q$ dalle differenze dei minuti 4 e 5, $-1{,}25$ e $-1{,}01$. Quale temperatura dell'aria si ricava con questo valore dalle letture dei minuti 11 e 12?
>>> soluzione
$q\approx1{,}01/1{,}25\approx0{,}808$. Con $q=0{,}808$ si ottiene $T_a=(19{,}54-0{,}808\cdot19{,}75)/0{,}192\approx18{,}66$ gradi, quattro centesimi sotto la stima con $q=0{,}8$.
:::
