---
id: m14
titolo: Dove i raggi si arrendono
sottotitolo: Limiti discussi nella galleria buia della miniera abbandonata di Ralo, dove un foro nella porta proietta il paesaggio sulla parete come una camera oscura, sui casi in cui l'ottica dei raggi smette di descrivere la luce: il foro troppo piccolo che sfoca invece di rendere nitido, i raggi lontani dall'asse, le lenti spesse, l'aria che trema sopra il telescopio e i colori dei veli sottili
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: aberrazioni; lenti sottili e punti coniugati; raccolta della luce e magnitudine limite; rifrazione e legge di Snell
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafi «Lenti sottili», «Specchi sempre più grandi» ed «Errori frequenti»
c-po: 1.9*sqrt(2*5.5e-7)*1000
---
## La camera oscura {#camera}

La miniera di Ralo fu chiusa quando il suo filone di sale si esaurì, e il suo ingresso è sbarrato da una porta di lamiera con un foro di bullone saltato. Quando Eitan Mizrahi ci entra con Sakura Hayashi, nel buio della galleria vede sulla parete di fondo, a due metri dalla porta, un'immagine capovolta e sfocata del paesaggio fuori: il cielo in basso, la laguna lontana, il verde delle palme. È una camera oscura, la più antica delle macchine ottiche. Ogni punto del paesaggio manda attraverso il foro un sottile fascio di raggi, che disegna sulla parete una macchiolina; l'insieme delle macchioline è l'immagine.

## Il foro più piccolo {#foro}

Eitan pensa che un foro più piccolo darebbe un'immagine più nitida, perché ogni macchiolina sarebbe più piccola. Sakura copre il foro con un nastro e vi pratica fori di diametri diversi. Fino a un certo punto Eitan ha ragione: con un foro di cinque millimetri l'immagine è un acquerello confuso, con uno di due millimetri compaiono le case della colonia. Ma con un foro di mezzo millimetro, oltre che più buia, l'immagine torna sfocata.

L'ottica dei raggi non spiega questo peggioramento. La luce è un'onda, e un'onda che attraversa un'apertura piccola si allarga per diffrazione, con un angolo dell'ordine della lunghezza d'onda divisa per il diametro del foro. Sulla parete la macchiolina ha quindi due contributi: uno geometrico, uguale al diametro del foro, che cala con il foro; e uno di diffrazione, circa $2\lambda L/d$ a distanza $L$, che cresce quando il foro si stringe. Il foro migliore è quello che bilancia i due, e una formula pratica proposta da Lord Rayleigh lo fissa a circa $1{,}9\sqrt{\lambda L}$. Per la luce verde e una parete a due metri, circa {{po|1}} millimetri: proprio il foro con cui Eitan aveva visto le case.

## Gli angoli piccoli {#angoli}

Tutte le formule delle lenti e degli specchi, $1/p + 1/q = 1/f$ compresa, sono state ricavate con un'approssimazione: angoli piccoli, raggi vicini all'asse, per i quali il seno e la tangente di un angolo si confondono con l'angolo stesso. Per i raggi lontani dall'asse, o molto inclinati, l'approssimazione cede e compaiono le aberrazioni. L'aberrazione sferica porta i raggi del bordo di una lente sferica a fuoco più vicino di quelli centrali. Il coma trasforma le stelle fuori dal centro del campo in piccole comete, con una coda che punta verso l'esterno. L'astigmatismo porta a fuoco a distanze diverse le linee orizzontali e quelle verticali. La curvatura di campo fa sì che l'immagine nitida di un piano stia su una superficie curva. La distorsione incurva le linee diritte ai bordi dell'immagine. Sakura dedica metà del suo lavoro su ogni obiettivo a combinare lenti e superfici in modo che questi difetti si compensino.

## Le lenti spesse {#spesse}

La formula della lente sottile tratta la lente come se piegasse la luce in un solo piano. Per una lente spessa, o per un obiettivo fatto di molte lenti, le distanze non si possono misurare da un unico piano. Si introducono due piani, detti principali: le distanze degli oggetti si misurano dal primo, quelle delle immagini dal secondo, e con questa correzione l'equazione delle lenti torna a valere. Per un teleobiettivo i piani principali possono stare fuori dal corpo dell'obiettivo, e la distanza focale risulta più lunga dell'obiettivo stesso.

## L'aria che trema {#seeing}

Fuori dalla miniera, l'aria sopra la laguna non è uniforme. Bolle d'aria a temperature diverse, con indici di rifrazione leggermente diversi, la attraversano continuamente, e ogni bolla devia un poco i raggi. In un telescopio, al posto del punto che l'ottica ideale prevede, l'immagine di una stella è una macchia che danza e si allarga a circa un secondo d'arco nelle notti buone, molto di più nelle notti agitate. Gli astronomi chiamano questo effetto seeing. L'ottica dei raggi descrive bene la deviazione prodotta da una singola bolla, ma l'immagine di una stella attraverso l'atmosfera turbolenta si capisce soltanto pensando alla luce come a un'onda il cui fronte viene deformato.

## I colori dei veli sottili {#veli}

Eitan nota sul pavimento della galleria una pozza d'acqua coperta da un velo d'olio di macchina, che brilla di bande colorate. L'ottica dei raggi non ha niente da dire su quei colori. Il velo è spesso meno di un micrometro, e la luce riflessa dalla sua superficie superiore e quella riflessa dalla superficie inferiore si sommano come onde: per alcuni colori le creste coincidono e la riflessione si rinforza, per altri si cancellano. Lo spessore del velo cambia da punto a punto, e con esso il colore rinforzato. Lo stesso principio, usato al contrario, fa funzionare gli strati antiriflesso delle lenti di Sakura: un velo spesso un quarto di lunghezza d'onda fa cancellare le due riflessioni, e il vetro trasmette quasi tutta la luce.

## Le immagini più piccole del possibile {#limite}

Sakura chiude la visita con un conto che riguarda il suo telescopio. Anche con un'ottica perfetta e senza aria, l'immagine di una stella è un dischetto, perché l'apertura del telescopio, per quanto grande, diffrange la luce. Il raggio angolare del dischetto è circa $1{,}22\lambda/D$: per lo specchio di trenta centimetri e la luce verde, circa mezzo secondo d'arco. Due stelle più vicine di così si confondono, qualunque oculare si usi. È questo limite, più dell'ingrandimento, a fissare i dettagli più fini che un telescopio può mostrare, e per superarlo servono specchi più grandi. L'ottica dei raggi, che vede le immagini come punti, ignora questo limite; l'ottica delle onde lo calcola, ed è l'argomento del pianeta vicino, che studia la diffrazione e il potere risolutivo.

## Riassunto {#riassunto}

L'ottica dei raggi funziona quando le aperture sono molto più grandi della lunghezza d'onda e i raggi sono vicini all'asse. In una camera oscura un foro troppo piccolo sfoca l'immagine per diffrazione, e il foro migliore misura circa $1{,}9\sqrt{\lambda L}$. Fuori dall'approssimazione dei piccoli angoli compaiono le aberrazioni: sferica, coma, astigmatismo, curvatura di campo e distorsione. Le lenti spesse richiedono i piani principali. La turbolenza dell'aria allarga le immagini delle stelle a circa un secondo d'arco. I colori dei veli sottili e gli strati antiriflesso nascono dall'interferenza delle onde, che l'ottica dei raggi ignora.

## Domande di controllo {#controllo}

::: esercizio Il foro migliore [base]
Quale foro dà l'immagine più nitida in una camera oscura lunga 50 cm, con luce da 550 nm?
>>> soluzione
$d \approx 1{,}9\sqrt{5{,}5 \times 10^{-7} \times 0{,}50} \approx 1{,}0 \times 10^{-3}$ m, circa un millimetro.
:::

::: esercizio I due contributi [medio]
Con un foro di 0,5 mm e la parete a 2 m, quanto valgono il contributo geometrico e quello di diffrazione alla macchiolina, per luce da 550 nm?
>>> soluzione
Geometrico 0,5 mm; di diffrazione $2 \times 5{,}5 \times 10^{-7} \times 2/5 \times 10^{-4} \approx 4{,}4 \times 10^{-3}$ m, circa 4 mm: domina la diffrazione.
:::

::: esercizio Lo strato antiriflesso [medio]
Quanto deve essere spesso uno strato con indice 1,38 per annullare la riflessione della luce da 550 nm?
>>> soluzione
Lo spessore è $\lambda/(4n) = 550/(4 \times 1{,}38) \approx 100$ nm.
:::

::: esercizio Il seno e l'angolo [avanzato]
Di quanto per cento il seno di 10° differisce dall'angolo in radianti? E per 30°?
>>> soluzione
$10° = 0{,}1745$ rad e $\sin 10° = 0{,}1736$: lo 0,5%. $30° = 0{,}5236$ rad e $\sin 30° = 0{,}5$: il 4,5%. L'approssimazione regge bene fino a una decina di gradi.
:::

::: esercizio Il dischetto della stella [medio]
Quanto vale in secondi d'arco il raggio angolare $1{,}22\lambda/D$ dell'immagine di una stella in un telescopio di 30 cm, con luce da 550 nm? Un radiante vale 206 265 secondi d'arco.
>>> soluzione
$1{,}22 \times 5{,}5 \times 10^{-7}/0{,}30 \approx 2{,}24 \times 10^{-6}$ rad, cioè circa 0,46 secondi d'arco.
:::
