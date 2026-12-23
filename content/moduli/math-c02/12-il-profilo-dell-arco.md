---
id: m12
titolo: Il profilo dell'arco
sottotitolo: Lettura di dati sotto un arco di roccia largo trentadue metri, misurato punto per punto con un telemetro, per riconoscere dalle differenze successive che il profilo è quasi un polinomio di secondo grado, scriverne la formula partendo dagli zeri e giudicare quanto il modello si scosta dalle misure
tipo: dati
livello: applica
minuti: 30
luogo: raro:arco
concetti: polinomi e grado; zeri e molteplicità; trinomio di secondo grado; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Scomporre: leggere la distributività al contrario» e «Zeri e molteplicità»; i valori della tabella sono misure di fantasia, arrotondate al decimetro
c-k: 19/256
c-a1: 32*k
c-m8: k*8*(32-8)
c-m4: k*4*(32-4)
c-sd: -2*k*16
---
## L'arco di Lernor {#arco}

A sud della laguna l'Arcus Lernor scavalca un avvallamento con una campata di 32 metri, alto 19 metri nel punto più alto. Lo hanno scavato l'acqua e il vento in uno strato di roccia tenera che sta sotto uno più resistente. Sotto il proprio peso la roccia dell'arco è compressa lungo la curva, come i conci di un arco di pietra, e l'arco resiste finché la sua forma segue la linea delle spinte. Ermanno Castelvetro vuole tenerlo sotto controllo, perché un sentiero di {{colonia}} passa sotto la campata, e ha chiesto a Lucilla Arcangeli di misurarne il profilo dell'intradosso, cioè della superficie inferiore, ogni quattro metri.

## I dati {#tabella}

Lucilla prende come origine il piede occidentale dell'arco e misura, con un telemetro laser puntato verso l'alto, l'altezza dell'intradosso a distanze orizzontali di 4 metri. Le misure sono arrotondate al decimetro.

| $x$ (m) | 0 | 4 | 8 | 12 | 16 | 20 | 24 | 28 | 32 |
|---|---|---|---|---|---|---|---|---|---|
| altezza (m) | 0,0 | 8,4 | 14,2 | 17,9 | 19,0 | 17,7 | 14,3 | 8,2 | 0,0 |

La prima osservazione è la simmetria: i valori a uguale distanza dal centro, 16 metri, sono quasi uguali, come 8,4 e 8,2 oppure 17,9 e 17,7. La seconda è la forma: l'altezza cresce rapidamente vicino ai piedi e lentamente vicino alla sommità.

## Le differenze {#differenze}

Per capire che tipo di polinomio potrebbe descrivere il profilo, Lucilla usa il metodo delle differenze successive, valido per valori misurati a passi uguali. Le differenze prime, cioè gli incrementi da un punto al successivo, sono
$$8{,}4;\ 5{,}8;\ 3{,}7;\ 1{,}1;\ -1{,}3;\ -3{,}4;\ -6{,}1;\ -8{,}2.$$
Diminuiscono con regolarità. Le differenze seconde sono
$$-2{,}6;\ -2{,}1;\ -2{,}6;\ -2{,}4;\ -2{,}1;\ -2{,}7;\ -2{,}1,$$
tutte vicine a $-2{,}4$. Se il profilo fosse esattamente un polinomio di secondo grado, le differenze seconde sarebbero costanti; qui oscillano di qualche decimo attorno a un valore medio. Le oscillazioni sono compatibili con l'arrotondamento al decimetro: un errore di mezzo decimetro su ciascuna misura può spostare una differenza seconda di quasi due decimetri, perché ogni differenza seconda combina tre misure, una delle quali con peso doppio. La conclusione prudente è che un polinomio di secondo grado descrive il profilo entro l'incertezza delle misure.

## La formula dagli zeri {#formula}

Un polinomio di secondo grado che si annulla in $x=0$ e in $x=32$ si può scrivere in forma fattorizzata,
$$h(x)=k\,x\,(32-x),$$
dove $k$ è un numero da determinare. La forma fattorizzata incorpora già i due zeri, e resta un solo coefficiente. Lucilla lo ricava dalla sommità: per $x=16$ deve essere $h(16)=19$, quindi $k\cdot16\cdot16=19$ e
$$k=\frac{19}{256}\approx{{k|4}}.$$
Sviluppando, $h(x)=32k\,x-k\,x^2\approx{{a1|3}}\,x-{{k|4}}\,x^2$. Il modello è simmetrico rispetto a $x=16$ per costruzione, perché scambiando $x$ con $32-x$ il prodotto $x(32-x)$ resta lo stesso.

## Il confronto con le misure {#confronto}

Il modello prevede, per esempio, $h(8)\approx{{m8|2}}$ metri, contro i 14,2 misurati, e $h(4)\approx{{m4|2}}$ metri, contro gli 8,4 misurati. Gli scarti sono di qualche centimetro, entro l'arrotondamento. La differenza seconda prevista dal modello, con passo di 4 metri, vale $-2k\cdot16\approx{{sd|3}}$ metri, in accordo con la media delle differenze seconde misurate.

Lucilla segnala però un dettaglio. In due delle tre coppie di punti simmetrici il lato orientale risulta più basso di due decimetri, 17,7 contro 17,9 e 8,2 contro 8,4, mentre la terza coppia va nel verso opposto, 14,3 contro 14,2. Potrebbe essere un caso, oppure l'arco potrebbe essere leggermente asimmetrico, con il lato orientale un po' più basso. Con misure arrotondate al decimetro la domanda resta aperta, e Ermanno decide di ripetere le misure al centimetro.

## Misurare meglio {#meglio}

Ermanno e Lucilla preparano la seconda campagna di misure. Le differenze seconde di dati arrotondati al decimetro oscillano di qualche decimo, e per decidere se l'arco è simmetrico servono misure più precise e più numerose. Lucilla propone tre accorgimenti. Misurare al centimetro, con un telemetro migliore, riduce l'errore di arrotondamento di dieci volte. Misurare ogni due metri invece che ogni quattro raddoppia i punti, e permette di confrontare il modello con il profilo in più posizioni. Ripetere ogni misura tre volte e prendere la media riduce gli errori casuali dello strumento.

C'è però un compromesso, che Ermanno le fa notare. Con un passo di due metri le differenze seconde diventano quattro volte più piccole, perché per un polinomio di secondo grado valgono $2ap^2$, mentre gli errori di misura restano gli stessi: il rapporto fra segnale e rumore delle differenze seconde peggiora. Le differenze successive amplificano gli errori, e servono a riconoscere il grado di un polinomio; per misurarne i coefficienti con precisione sono poco adatte. Per i coefficienti è meglio usare tutti i punti insieme, cercando il polinomio che passa più vicino a ciascuno, come si fa con la retta dei minimi quadrati in un altro pianeta del percorso.

## Che cosa dice e che cosa non dice il modello {#limiti}

Il modello è una descrizione compatta: due numeri, gli zeri, e un coefficiente bastano a riprodurre nove misure. Permette di stimare l'altezza in punti non misurati, per esempio a 10 metri dal piede, e di confrontare il profilo con quello misurato fra un anno, per accorgersi di una deformazione. Non spiega perché l'arco abbia questa forma. Gli ingegneri sanno che la forma ideale di un arco caricato soltanto dal proprio peso è una curva leggermente diversa dalla parabola, la catenaria rovesciata, e che la parabola è la forma ideale per un carico distribuito uniformemente in orizzontale. Su un arco così alto le due curve differiscono di quasi un metro a metà strada fra la sommità e il piede, e le misure di Lucilla, precise al decimetro, stanno dalla parte della parabola. Un polinomio di secondo grado è qui un buon modello descrittivo, valido nel tratto misurato. Ermanno lo archivia insieme alle misure grezze, perché chi verrà dopo possa provare altri modelli sugli stessi dati e confrontarli con quello di Lucilla.

## Domande di controllo {#controllo}

::: esercizio La formula dagli zeri [medio]
Un altro arco ha una campata di 20 m e un'altezza massima di 8 m. Scrivi il polinomio del profilo in forma fattorizzata, prendendo l'origine in un piede, e calcola l'altezza a 5 m dal piede.
>>> soluzione
$h(x)=k\,x(20-x)$, con $h(10)=100k=8$, quindi $k=0{,}08$. A 5 m: $h(5)=0{,}08\cdot5\cdot15=6$ m. Chi scrive $h(x)=k(x-20)^2$ costruisce un polinomio con un solo zero doppio, in $x=20$, cioè una curva che tocca il suolo in un solo piede.
:::

::: esercizio Le differenze seconde [medio]
Per il modello $h(x)=0{,}08\,x(20-x)$, quale valore costante hanno le differenze seconde con un passo di 2 m? Perché sono negative?
>>> soluzione
$h(x)=1{,}6x-0{,}08x^2$, e per un polinomio $ax^2+bx+c$ con passo $p$ la differenza seconda vale $2ap^2$: qui $2\cdot(-0{,}08)\cdot4=-0{,}64$ m. Sono negative perché il coefficiente di $x^2$ è negativo: gli incrementi diminuiscono, e la curva si incurva verso il basso, come la volta di un arco.
:::

::: esercizio L'altezza a dieci metri [medio]
Con il modello $h(x)=\frac{19}{256}\,x(32-x)$, quale altezza ha l'arco a 10 m dal piede occidentale? E a 22 m?
>>> soluzione
$h(10)=\frac{19}{256}\cdot10\cdot22\approx16{,}3$ m. Per $x=22$ il prodotto $22\cdot10$ è lo stesso, e quindi anche l'altezza: è la simmetria rispetto al centro, a 16 m, scritta nella forma fattorizzata. Chi trova valori diversi ha sbagliato un calcolo, perché il modello è simmetrico per costruzione.
:::
