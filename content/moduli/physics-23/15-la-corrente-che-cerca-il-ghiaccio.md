---
id: m15
titolo: La corrente che cerca il ghiaccio
sottotitolo: Ponte fra i circuiti e la geologia, raccontato accanto a un affioramento di roccia venata dove la colonia cerca acqua sotto la regolite, sul metodo dei quattro elettrodi che misura la resistività del terreno, sulla corrente che si allarga nel sottosuolo e sulla firma elettrica del ghiaccio, della roccia secca e delle salamoie
tipo: ponte
livello: approfondisci
minuti: 40
luogo: minore:affioramento
concetti: resistività e sua dipendenza dalla temperatura; legge di Ohm e resistenza; corrente elettrica e densità di corrente; leggi di Kirchhoff; resistori in serie e in parallelo
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Corrente e conservazione locale della carica» e «Resistenza e resistività»; per le resistività del permafrost, gli studi di tomografia elettrica sul permafrost artico pubblicati su The Cryosphere e Frontiers in Earth Science (2022); i valori del rilievo sono di fantasia
---
## L'affioramento {#affioramento}

La vena di Siller è una striscia di roccia chiara che taglia un affioramento di basalto scuro, a qualche chilometro dal borgo. I geologi della colonia sospettano che sotto la regolite circostante ci sia ghiaccio, e il ghiaccio, per un borgo che oggi estrae l'acqua dai minerali idrati della regolite con molta energia, varrebbe più di qualunque metallo. Scavare pozzi di prova costa giorni di lavoro; Ignacio Valdivia propone invece di interrogare il sottosuolo con la corrente. Con Pietro Sartori stende sulla regolite un cavo lungo cento metri, con elettrodi d'acciaio piantati a intervalli regolari.

## La resistività come firma {#firma}

Materiali diversi hanno resistività molto diverse, e il sottosuolo non fa eccezione. La roccia e la regolite secche sono pessimi conduttori: senza acqua, la corrente deve passare attraverso i granuli minerali, quasi isolanti, e la resistività arriva a migliaia o decine di migliaia di ohm metro. Il ghiaccio puro è anch'esso un cattivo conduttore. Le salamoie, acqua carica di sali che resta liquida anche molto sotto zero, sono invece ottimi conduttori, con resistività di pochi ohm metro.

Sulla Terra le misure di resistività sono uno degli strumenti principali per studiare il permafrost, il suolo che resta gelato tutto l'anno. Le zone ricche di ghiaccio danno resistività di migliaia di ohm metro, i sedimenti non gelati di poche decine o centinaia, le sacche di salamoia sotto i dieci. Il contrasto è abbastanza forte da permettere di disegnare, dalla superficie, dove il terreno è gelato e dove no.

## La corrente nel sottosuolo {#semisfera}

Un elettrodo piantato nel terreno, da cui esce una corrente $I$, la vede allargarsi in tutte le direzioni verso il basso. In un terreno uniforme di resistività $\rho$ la corrente attraversa semisfere sempre più grandi, e la densità di corrente a distanza $r$ vale $J = I/2\pi r^2$. Con la legge di Ohm locale, $E = \rho J$, e il potenziale che ne discende è

$$V(r) = \frac{\rho I}{2\pi r},$$

la stessa espressione che serviva a calcolare la tensione di passo intorno a un fulmine. Con due elettrodi di corrente, uno da cui la corrente entra nel terreno e uno da cui esce, il potenziale in un punto è la somma dei due contributi.

## Il metodo dei quattro elettrodi {#wenner}

Misurare la resistenza fra due soli elettrodi darebbe un numero inutile: nella regolite secca la resistenza di contatto fra l'acciaio e i granuli intorno all'elettrodo è enorme, e varia da un elettrodo all'altro. Ignacio usa allora quattro elettrodi in fila, a distanze uguali $a$. Dai due esterni fa passare una corrente nota; fra i due interni misura la tensione con un voltmetro dalla resistenza d'ingresso altissima, che non preleva corrente. È lo stesso principio del collegamento a quattro fili del termometro della stazione: la resistenza dei contatti di corrente esce dal conto, perché nei contatti del voltmetro non passa corrente.

Con gli elettrodi di corrente in $0$ e in $3a$ e quelli di tensione in $a$ e $2a$, la somma dei potenziali dei due elettrodi di corrente dà ai punti interni

$$V_1 = \frac{\rho I}{2\pi}\left(\frac1a - \frac1{2a}\right) = \frac{\rho I}{4\pi a}, \qquad V_2 = -\frac{\rho I}{4\pi a},$$

e la differenza misurata è $\Delta V = \rho I/2\pi a$. La resistività si ricava allora come

$$\rho = 2\pi a\,\frac{\Delta V}{I}.$$

Il risultato vale per un terreno uniforme. In un terreno a strati il numero che si ottiene è una resistività apparente, una media pesata degli strati che la corrente attraversa. Allargando la distanza fra gli elettrodi la corrente scende più in profondità, e la resistività apparente comincia a sentire gli strati più bassi: grosso modo, la misura riguarda gli strati fino a una profondità di circa metà della distanza $a$.

## Il rilievo {#rilievo}

Ignacio fa passare dieci milliampere e misura la tensione con quattro distanze diverse:

| Distanza fra gli elettrodi (m) | Tensione (V) | Resistività apparente (Ω·m) |
|---|---|---|
| 2 | 3,98 | 5000 |
| 5 | 1,34 | 4200 |
| 10 | 1,35 | 8500 |
| 20 | 0,95 | 12 000 |

Con le distanze piccole la resistività apparente è di qualche migliaio di ohm metro, quella della regolite secca. Fra due e cinque metri cala un poco, forse per uno strato più fine e più compatto. Con le distanze maggiori cresce invece decisamente, fino a dodicimila ohm metro. Sotto i quattro o cinque metri di regolite c'è un materiale che conduce molto peggio: le proprietà corrispondono a quelle di un terreno ricco di ghiaccio, molto più che a quelle di una salamoia, che avrebbe fatto calare la resistività. La misura da sola non distingue il ghiaccio dalla roccia compatta, anch'essa poco conduttiva, e per questo la colonia scaverà un pozzo di prova nel punto indicato; ma un solo pozzo, invece di dieci a caso.

## Perché la corrente cambia verso {#alternata}

Ignacio fa passare la corrente nel terreno invertendone il verso ogni mezzo secondo. Il motivo è che il contatto fra un elettrodo metallico e un terreno umido o salato non è un semplice resistore. Una corrente continua che attraversa quel contatto provoca reazioni chimiche sulla superficie dell'elettrodo, che si ricopre di uno strato di ioni e di gas: l'elettrodo si polarizza, e fra esso e il terreno compare una piccola forza elettromotrice che si oppone alla corrente e falsa la misura della tensione. Invertendo periodicamente il verso, gli effetti di polarizzazione si annullano in media, e il voltmetro misura soltanto la caduta di tensione dovuta alla resistività del terreno. Nella regolite secca della pianura il problema è minore; diventa importante nei punti dove la regolite contiene sali, gli stessi punti che una misura di resistività cerca di individuare.

::: esercizio Il mezzo secondo [base]
Perché l'inversione della corrente non può essere troppo rapida, per esempio migliaia di volte al secondo, in un rilievo con cavi lunghi cento metri?
>>> soluzione
A frequenze alte entrano in gioco la capacità e l'induttanza dei cavi e del terreno, e la tensione misurata conterrebbe contributi che con la resistività non hanno niente a che fare; mezzo secondo è lento abbastanza per una misura in regime quasi stazionario.
:::

## Un ponte con la planetologia {#planetologia}

Lo stesso ragionamento guida la ricerca dell'acqua su altri mondi. Sulla Terra la corrente iniettata nel suolo rivela il permafrost, le falde acquifere, le zone inquinate da liquidi conduttori. Su un pianeta freddo e secco il contrasto fra la regolite asciutta, il ghiaccio e le salamoie è ancora più netto, e i metodi elettrici e quelli radar, che sfruttano le stesse proprietà a frequenze molto più alte, sono fra i modi più economici di scegliere dove scavare. Il circuito di Ignacio, con un generatore, due elettrodi e un voltmetro, è una rete di Kirchhoff in cui uno dei resistori è un pezzo di pianeta.

## Riassunto {#riassunto}

La resistività del sottosuolo dipende dalla sua composizione e dal suo stato: la regolite secca e il ghiaccio sono cattivi conduttori, le salamoie ottimi. La corrente che esce da un elettrodo si allarga su semisfere, e il potenziale cala come $\rho I/2\pi r$. Con quattro elettrodi in fila, due per la corrente e due per la tensione, la resistenza di contatto si elimina e la resistività si ricava da $2\pi a\,\Delta V/I$; allargando gli elettrodi la misura scende in profondità. Un aumento della resistività apparente con la distanza indica uno strato sottostante poco conduttivo, come un terreno ricco di ghiaccio.

## Domande di controllo {#controllo}

::: esercizio La resistività apparente [base]
Con elettrodi distanti 8 m, una corrente di 20 mA produce fra gli elettrodi interni una tensione di 2,5 V. Quanto vale la resistività apparente?
>>> soluzione
$\rho = 2\pi \cdot 8 \cdot 2{,}5/0{,}020 \approx 6{,}3 \times 10^3$ Ω·m.
:::

::: esercizio La salamoia [medio]
Se sotto la regolite ci fosse uno strato di salamoia con resistività di 5 Ω·m, come cambierebbe la resistività apparente allargando gli elettrodi?
>>> soluzione
Calerebbe, perché la corrente, scendendo più in profondità, troverebbe uno strato molto conduttore e lo percorrerebbe in gran parte: la tensione misurata diminuirebbe.
:::

::: esercizio Il contatto [medio]
Perché la resistenza di contatto degli elettrodi di corrente non influisce sulla misura, mentre quella degli elettrodi di tensione è trascurabile soltanto se il voltmetro ha una resistenza d'ingresso molto alta?
>>> soluzione
La resistenza di contatto degli elettrodi di corrente cambia soltanto la tensione che il generatore deve applicare, e la corrente viene misurata direttamente. Negli elettrodi di tensione passa la corrente del voltmetro, e la caduta sui loro contatti resta trascurabile soltanto se quella corrente è piccolissima.
:::
