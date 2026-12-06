---
id: m04
titolo: Il ricevitore del faro Isver
sottotitolo: Analogia fra il calcolo di un coefficiente di Fourier e un ricevitore radio che ascolta una sola stazione; il segnale moltiplicato per un'oscillazione di riferimento e sommato nel tempo, le altre frequenze che si cancellano, il tempo di ascolto che fissa la capacità di separare stazioni vicine, e i punti in cui l'immagine smette di valere
tipo: analogia
livello: base
minuti: 35
luogo: sito:faro
concetti: trasformata discreta di Fourier; radici dell'unità e ortogonalità; fasori, interferenza e battimenti; campionamento e aliasing
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Somme che si cancellano per simmetria», «Quattro campioni, quattro frequenze» e «Fasi che si accordano e traiettorie che ruotano»; il ricevitore e le frequenze sono di fantasia
---
## Un faro crollato {#faro}

Il faro Isver guidava le navi della prima spedizione verso il luogo in cui sarebbe sorta la colonia {{colonia}}. Crollò quando la colonia accese il proprio faro, e nessuno lo ha più riparato. Le onde radio viaggiano alla velocità della luce, e dal faro alla base, distante 600 metri, impiegano circa due milionesimi di secondo. Arduino Tamburrini, tecnico delle comunicazioni, porta qui la classe di Gelsomina Rapisarda con un vecchio ricevitore recuperato dalle macerie e lo collega a un'antenna portatile. Nell'aria passano insieme i segnali del faro della colonia, delle radio degli avamposti, della stazione meteorologica e dei rover. Olindo Ceccarelli chiede come faccia il ricevitore a sentire un solo segnale in mezzo a tutti gli altri.

## Moltiplicare e sommare {#ricevitore}

Arduino spiega il principio, in una versione semplificata. Il ricevitore produce al suo interno un'oscillazione di riferimento, alla frequenza della stazione che si vuole ascoltare. Moltiplica il segnale dell'antenna per questa oscillazione e somma i prodotti per un certo tempo. Se nel segnale c'è una componente alla stessa frequenza, i prodotti hanno sempre lo stesso segno e la somma cresce in proporzione al tempo. Le componenti alle altre frequenze danno prodotti che cambiano segno con regolarità, e la loro somma oscilla attorno a zero senza crescere.

Gelsomina riconosce nel ricevitore il calcolo di un coefficiente della trasformata discreta di Fourier,
$$X_k=\sum_jx_j\,e^{-2\pi ikj/N}.$$
I campioni $x_j$ sono il segnale dell'antenna; i fattori $e^{-2\pi ikj/N}$ sono l'oscillazione di riferimento, scritta con i numeri complessi; la somma è l'accumulo dei prodotti. La cancellazione delle altre stazioni è la relazione delle radici dell'unità: la somma $\sum_je^{2\pi imj/N}$ vale zero quando $N$ non divide $m$, cioè quando la frequenza del segnale e quella del riferimento differiscono di un numero intero di giri, diverso da un multiplo di $N$, nel blocco di campioni.

## Perché il riferimento è complesso {#fase}

Olindo chiede perché servano i numeri complessi, se la radio usa segnali reali. Arduino risponde con un esperimento. Se il riferimento è un coseno e la stazione trasmette un seno della stessa frequenza, i prodotti sono positivi per un quarto di giro e negativi per il quarto successivo, e la somma resta vicina a zero: il ricevitore perderebbe la stazione soltanto per uno sfasamento. Per questo i ricevitori usano due riferimenti, un coseno e un seno sfasati di un quarto di giro, e combinano le due somme. Gelsomina traduce: le due somme sono la parte reale e la parte immaginaria del coefficiente complesso. Il modulo del coefficiente dice quanto è forte la stazione, qualunque sia la sua fase; l'angolo dice la fase. Arduino racconta che lo stesso principio è usato nei laboratori di fisica per estrarre segnali debolissimi sepolti nel rumore: lo strumento, chiamato amplificatore sincrono, moltiplica il segnale per due riferimenti sfasati alla frequenza nota dell'esperimento e media i prodotti per molti secondi. Il rumore, che contiene tutte le frequenze, si cancella nella media; il segnale, che ha proprio la frequenza del riferimento, si accumula.

## Il tempo di ascolto {#tempo}

Arduino sintonizza il ricevitore fra due stazioni vicine, una a 100 e una a 101 unità di frequenza. Con un ascolto breve il ricevitore le sente entrambe, mescolate; con un ascolto lungo riesce a separarle. Gelsomina collega il fenomeno ai battimenti: il prodotto del segnale a 101 per il riferimento a 100 contiene un'oscillazione lenta, con la differenza delle frequenze, che compie un giro intero soltanto dopo un tempo pari all'inverso di quella differenza. Prima di quel tempo la somma dei prodotti non ha avuto modo di compensarsi, e la stazione vicina disturba.

Nella trasformata discreta la stessa regola si legge nella griglia delle frequenze. Con $N$ campioni presi in un tempo $T$, le frequenze rappresentate distano $1/T$ l'una dall'altra: per distinguere due frequenze che differiscono di una certa quantità bisogna registrare per un tempo almeno uguale al suo inverso. Olindo calcola: per separare stazioni che distano un millesimo dell'unità servono mille unità di tempo di ascolto.

## Le stazioni che si travestono {#travestimento}

Arduino mostra infine un difetto del ricevitore digitale, che campiona il segnale a intervalli regolari prima di elaborarlo. Se i campioni sono presi a una frequenza $f_s$, una stazione a frequenza $f$ e una a frequenza $f+f_s$ producono esattamente gli stessi campioni. Senza un filtro che elimini in anticipo le frequenze troppo alte, una trasmissione lontana nello spettro può comparire nel ricevitore come se fosse vicina alla stazione cercata. Gelsomina ritrova la regola dei coefficienti: nella trasformata discreta le frequenze $k$ e $k+N$ hanno gli stessi fattori su tutti i campioni, e sono indistinguibili.

## Dove l'immagine cede {#limiti}

Gelsomina elenca le differenze fra il ricevitore e la trasformata. La prima riguarda la durata. Il ricevitore ascolta un segnale continuo, e la sua somma scorre nel tempo, dimenticando gradualmente il passato; la trasformata usa un blocco finito di campioni e lo tratta come un periodo che si ripete. Se il blocco non contiene un numero intero di oscillazioni, il raccordo fra la fine e l'inizio crea un salto, e l'energia di una sola frequenza si sparpaglia su molti coefficienti.

La seconda riguarda il numero di stazioni. Il ricevitore calcola un solo coefficiente alla volta, quello della stazione sintonizzata. La trasformata li calcola tutti insieme, e l'algoritmo veloce ne sfrutta le relazioni per farlo con un costo molto minore di quello di $N$ ricevitori separati. La terza riguarda le frequenze negative. Per il ricevitore una stazione ha una sola frequenza; per la trasformata un segnale reale occupa sempre due coefficienti coniugati, a frequenze opposte, perché un coseno è la media di due rotazioni in versi contrari.

## Che cosa resta {#bilancio}

Il ricevitore rende concreto il significato di un coefficiente di Fourier: moltiplicare il segnale per un'oscillazione di riferimento e sommare, lasciando che le altre frequenze si cancellino. L'immagine spiega perché servono due riferimenti sfasati, cioè un numero complesso, perché il tempo di ascolto fissa la capacità di separare frequenze vicine e perché il campionamento può travestire una frequenza da un'altra. Le differenze, il blocco finito che si ripete, il calcolo simultaneo di tutte le frequenze e le frequenze negative, mostrano ciò che la trasformata possiede di proprio.

## Domande di controllo {#controllo}

::: esercizio Il tempo per separare due stazioni [base]
Due stazioni trasmettono a 1000 e a 1002 cicli al secondo. Per quanto tempo bisogna ascoltare, almeno, per separarle?
>>> soluzione
La differenza è di 2 cicli al secondo, quindi serve un tempo almeno di $1/2$ secondo.
:::

::: esercizio Un riferimento sfasato [base]
Con quattro campioni del seno, $(0,1,0,-1)$, calcola la somma dei prodotti con il coseno di riferimento $(1,0,-1,0)$ e con il seno di riferimento $(0,1,0,-1)$.
>>> soluzione
Con il coseno la somma è $0+0+0+0=0$; con il seno è $0+1+0+1=2$. Un solo riferimento a coseno avrebbe perso il segnale.
:::

::: esercizio Una stazione travestita [medio]
Un ricevitore campiona a 8000 campioni al secondo. Quale frequenza fra 0 e 4000 cicli al secondo produce gli stessi campioni di una trasmissione a 9000 cicli al secondo?
>>> soluzione
$9000-8000=1000$ cicli al secondo: le due frequenze differiscono di un multiplo della frequenza di campionamento e danno gli stessi campioni.
:::
