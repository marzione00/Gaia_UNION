---
id: m13
titolo: Il guasto nascosto della miniera Vaora
sottotitolo: Caso di studio su un cuscinetto che si ruppe in una miniera senza che il sistema di sorveglianza lo segnalasse, ricostruito con le frequenze; un difetto travestito proprio sulla frequenza del motore, la scelta della cadenza e del filtro, la risoluzione necessaria, il volume dei dati e la decisione di calcolare lo spettro sul posto
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: campionamento e aliasing; trasformata discreta di Fourier; trasformata veloce di Fourier; traslazioni, fasi e filtri; ricostruzione e identità di Parseval
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Raddoppiare il problema dividendolo in due», «Dal blocco di dati a un segnale continuo» e «Misure regolari e frequenze indistinguibili»; la miniera, il guasto, le frequenze e i costi sono di fantasia
---
## Una miniera chiusa {#miniera}

La miniera Vaora fu chiusa nove anni fa, quando il filone di silicati si esaurì: portare il minerale in orbita richiedeva di superare la velocità di fuga del pianeta, quasi 13 chilometri al secondo, e con un filone povero il costo superava il valore del carico. Restano i serbatoi, i container e un grande frantoio fermo. Nevio Bortolotti, che oggi dirige per la colonia {{colonia}} la miniera Tenmar, lavorava qui come tecnico, e porta la classe di Gelsomina Rapisarda davanti al frantoio per raccontare un incidente avvenuto qualche anno prima della chiusura. L'albero principale si spezzò per la rottura di un cuscinetto, e la miniera rimase ferma quattro mesi. Il sistema che sorvegliava le vibrazioni non aveva dato alcun allarme.

## Il sistema di sorveglianza {#sistema}

Un accelerometro sul supporto dell'albero registrava le vibrazioni a 100 campioni al secondo. Ogni minuto il calcolatore della miniera eseguiva la trasformata discreta di un secondo di dati e controllava l'altezza di alcuni picchi: quello del motore, che girava a 30 giri al secondo, e le sue armoniche a 60 e a 90 cicli al secondo. Se un picco superava una soglia, scattava l'allarme. Nelle settimane prima della rottura il picco a 30 cicli al secondo era cresciuto del 20 per cento circa, sotto la soglia; i tecnici lo avevano attribuito a uno sbilanciamento del rotore, un difetto comune e poco pericoloso.

## Che cosa successe {#analisi}

Arduino Tamburrini ha ricostruito l'incidente con i dati salvati. Un cuscinetto con un difetto sull'anello esterno produce una serie di colpi a una frequenza che dipende dalla geometria del cuscinetto e dalla velocità dell'albero; per quel cuscinetto, a 30 giri al secondo, la frequenza dei colpi era di circa 130 cicli al secondo. Olindo Ceccarelli fa subito il conto: con 100 campioni al secondo, la metà della frequenza di campionamento è 50, e una vibrazione a 130 compare come $130-100=30$ cicli al secondo.

Il difetto si era travestito proprio sulla frequenza del motore. Il suo segnale finiva nello stesso coefficiente della trasformata, e la crescita del picco a 30, attribuita allo sbilanciamento, era in realtà il cuscinetto che si consumava. Gelsomina sottolinea la sfortuna e la lezione insieme: anche con un'altra geometria il difetto sarebbe comparso a una frequenza falsa, magari in un punto dello spettro che nessuno controllava. Senza un filtro prima del campionamento, ogni vibrazione sopra i 50 cicli al secondo era ricondotta fra 0 e 50, e confusa con quelle vere. Le stesse armoniche controllate a 60 e a 90 cicli al secondo erano travestite: a 100 campioni al secondo comparivano a 40 e a 10.

## Le scelte per il nuovo sistema {#scelte}

Dopo l'incidente la miniera dovette progettare un nuovo sistema, e Nevio chiede alla classe di ripercorrere le scelte.

La prima riguarda la cadenza. I difetti dei cuscinetti di quelle macchine producono frequenze fino a circa 400 cicli al secondo, e le prime armoniche dei colpi arrivano più in alto. Per rappresentare correttamente le frequenze fino a 400 serve una cadenza superiore a 800 campioni al secondo; i tecnici scelsero 2000, con un margine. La seconda riguarda il filtro: un circuito che attenua le vibrazioni sopra i 500 cicli al secondo, davanti al registratore, perché nulla di più rapido potesse travestirsi da frequenza più bassa. Fra 500 e 1000, la metà della cadenza, il filtro ha lo spazio per passare dalla trasmissione all'attenuazione.

La terza riguarda la risoluzione. La frequenza di un difetto non è esattamente un multiplo della velocità dell'albero, e un difetto a 128 cicli al secondo va distinto dalla quarta armonica del motore, a 120, e da altre vibrazioni vicine. Con blocchi di un secondo i coefficienti distano un ciclo al secondo, sufficiente; con blocchi di un decimo di secondo disterebbero dieci cicli al secondo, e i picchi si confonderebbero. Olindo calcola che un secondo a 2000 campioni al secondo significa trasformate di 2048 punti, se si arrotonda alla potenza di due più vicina, che con l'algoritmo veloce richiedono circa $2048\cdot11\approx22\,500$ operazioni elementari, contro i circa quattro milioni del calcolo diretto.

## Il volume dei dati {#dati}

La quarta scelta fu la più discussa. Con dodici accelerometri, 2000 campioni al secondo ciascuno e 16 cifre binarie per campione, il flusso di dati è di $12\cdot2000\cdot16=384\,000$ cifre binarie al secondo. Il ponte radio della miniera ne trasmetteva circa 50 000. Nevio racconta che la prima proposta fu di ridurre la cadenza per far stare i dati nel ponte radio, cioè di ricadere nell'errore che aveva causato l'incidente.

La soluzione adottata fu di calcolare lo spettro sul posto, con un piccolo calcolatore accanto a ogni accelerometro, e di trasmettere soltanto un riassunto: le frequenze e le ampiezze dei trenta picchi più alti di ogni blocco, più l'energia totale. Gelsomina mostra che l'identità di Parseval permette di controllare la qualità del riassunto: la differenza fra l'energia totale e quella dei trenta picchi dice quanta parte delle vibrazioni non è rappresentata. Se quella differenza cresce, qualcosa di nuovo sta comparendo nello spettro anche se nessun picco singolo supera la soglia. Con trenta picchi da 32 cifre binarie ciascuno, ogni accelerometro trasmette circa mille cifre binarie al secondo, e i dodici insieme stanno ampiamente nel ponte radio.

## Che cosa costò {#costi}

Nevio fa il bilancio. Il nuovo sistema costò quanto due settimane di produzione della miniera; la rottura dell'albero ne era costata quattro mesi. Nei cinque anni successivi, fino alla chiusura, il sistema segnalò tre cuscinetti in deterioramento, sostituiti durante le fermate programmate. Olindo osserva che il vecchio sistema funzionava come era stato progettato: eseguiva correttamente una trasformata su dati che, per come erano stati raccolti, erano privi dell'informazione cercata.

## Che cosa il caso insegna {#lezione}

La classe raccoglie tre lezioni. La prima: la cadenza e il filtro vanno scelti in base alle frequenze dei fenomeni che si vogliono vedere, prima ancora di pensare alla capacità di trasmissione; un dato campionato troppo di rado resta sbagliato per sempre. La seconda: un picco che cresce va interpretato tenendo conto di tutte le frequenze che possono travestirsi su di esso. La terza: quando i dati sono troppi, conviene calcolare lo spettro dove i dati nascono e trasmettere un riassunto controllato, invece di impoverire la misura.

## Domande di controllo {#controllo}

::: esercizio Il travestimento di un'armonica [base]
Con 100 campioni al secondo e nessun filtro, dove compare una vibrazione a 170 cicli al secondo?
>>> soluzione
$170-200=-30$, quindi a 30 cicli al secondo, ancora sulla frequenza del motore.
:::

::: esercizio La risoluzione necessaria [medio]
Per distinguere un difetto a 123 cicli al secondo dalla quarta armonica del motore, a 120, quale durata minima deve avere ogni blocco?
>>> soluzione
La differenza è di 3 cicli al secondo; servono blocchi di almeno $1/3$ di secondo, e per sicurezza più lunghi, perché un picco occupa qualche coefficiente.
:::

::: esercizio Il controllo con Parseval [medio]
In un blocco, l'energia totale vale 1000 unità e i trenta picchi trasmessi ne contengono 960. Dopo una settimana i picchi ne contengono ancora 960, ma l'energia totale è salita a 1200. Che cosa suggerisce il dato?
>>> soluzione
La parte esclusa dai picchi è passata da 40 a 240 unità. Una vibrazione nuova, distribuita su molte frequenze, come i colpi irregolari di un cuscinetto danneggiato, sta crescendo senza produrre un singolo picco alto.
:::
