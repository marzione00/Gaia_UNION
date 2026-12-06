---
id: m12
titolo: I vortici della stazione Rase
sottotitolo: Dati di un anno di cali di pressione registrati dal barometro di una stazione meteorologica al passaggio dei vortici di polvere; il conteggio cumulato per soglie che raddoppiano, la retta su assi logaritmici e il suo esponente, il confronto con un modello esponenziale, gli eventi rari previsti dalla legge e i limiti dell'estrapolazione
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: leggi di potenza e scale logaritmiche; frattali e dimensione di similitudine
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Una retta che compare cambiando scala» e «Una dimensione che segue il rapporto di scala»; le registrazioni della stazione sono di fantasia
---
## Un barometro fra le dune {#stazione}

La stazione meteorologica Rase è automatica, e i tecnici della colonia {{colonia}} la visitano una volta al mese. Registra una temperatura media al suolo di 30 gradi sotto zero e una pressione di 0,17 bar, cioè circa 17 000 pascal; l'effetto serra dell'aria alza la temperatura di 32 gradi rispetto a quella che il pianeta avrebbe senza atmosfera. Nei pomeriggi d'estate il suolo scuro si scalda, e sulle dune si alzano vortici di polvere, colonne d'aria che girano su sé stesse. Quando un vortice passa sopra la stazione, il barometro registra un calo di pressione breve, di pochi pascal, perché al centro del vortice la pressione è più bassa.

Telesforo Guidotti, il tecnico che cura la stazione, vuole sapere quanto spesso arrivano i vortici più forti, che possono strappare i pannelli. Porta alla classe di Domitilla Ciampolini un anno locale di registrazioni.

## Le misure {#misure}

Telesforo ha contato i vortici il cui calo di pressione supera ciascuna di sette soglie, ognuna doppia della precedente. Ogni vortice con un calo di 10 pascal, per esempio, è contato nelle colonne di 1, 2, 4 e 8 pascal.

| soglia del calo (Pa) | 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| vortici con calo almeno pari alla soglia | 812 | 380 | 171 | 82 | 37 | 18 | 6 |

Gisella Frassinelli divide ogni conteggio per il successivo: 2,14, poi 2,22, 2,09, 2,22 e 2,06, e infine 3,0 fra le ultime due colonne. Raddoppiando la soglia, il numero dei vortici si divide ogni volta per poco più di due. Domitilla osserva che un rapporto costante a ogni raddoppio è il segno di una legge di potenza. Gisella prova anche a contare i vortici fascia per fascia, per differenza fra colonne vicine: 432 fra 1 e 2 pascal, 209 fra 2 e 4, 89 fra 4 e 8, 45 fra 8 e 16, 19 fra 16 e 32, 12 fra 32 e 64. Anche questi numeri si dividono per circa due a ogni raddoppio, e Domitilla spiega perché: se il conteggio cumulato è una potenza della soglia, la differenza fra due soglie in rapporto fisso è la stessa potenza moltiplicata per una costante.

## Una retta su assi logaritmici {#retta}

Se il numero dei vortici con calo almeno $x$ segue la legge $N(x)=Cx^{-\alpha}$, il logaritmo di entrambi i membri dà
$$\log_2N=\log_2C-\alpha\log_2x,$$
e i punti con coordinate $\log_2x$ e $\log_2N$ stanno su una retta di pendenza $-\alpha$. Le pendenze fra soglie successive valgono circa $-1{,}10$, $-1{,}15$, $-1{,}06$, $-1{,}15$ e $-1{,}04$, e la classe calcola la retta che passa più vicino ai primi sei punti con il metodo dei minimi quadrati: pendenza $-1{,}10$ e $C\approx807$. La legge $N(x)\approx807\,x^{-1{,}1}$ prevede 376 vortici sopra i 2 pascal, 175 sopra i 4, 81 sopra gli 8, 38 sopra i 16, 18 sopra i 32: scarti di pochi vortici rispetto ai conteggi.

Gisella si chiede se non sarebbe stata altrettanto buona una legge esponenziale, $N=Ae^{-kx}$, che diventa una retta quando soltanto l'asse verticale è logaritmico. La classe calcola il logaritmo naturale dei conteggi: 6,70, 5,94, 5,14, 4,41, 3,61, 2,89. Fra 1 e 2 pascal il logaritmo scende di 0,76 in un solo pascal, fra 16 e 32 pascal scende di 0,72 in sedici pascal. Con una legge esponenziale le discese per pascal sarebbero tutte uguali. I dati scelgono la legge di potenza: a ogni moltiplicazione della soglia corrisponde una divisione del conteggio, e la stessa divisione vale a ogni scala.

## Nessuna scala privilegiata {#scala}

Domitilla fa notare che cosa dice la legge trovata. Se $N(x)=Cx^{-\alpha}$, allora $N(2x)=2^{-\alpha}N(x)$ per ogni $x$: raddoppiare la soglia moltiplica il conteggio per $2^{-1{,}1}\approx0{,}47$, che si parta da un pascal o da trenta. La legge non contiene alcuna grandezza tipica, e un grafico di vortici fra 1 e 8 pascal, ingrandito, sembra uguale a uno fra 8 e 64. Telesforo trova un significato pratico in questa proprietà: per stimare quanti vortici superano una soglia qualsiasi, basta conoscere il conteggio a una soglia e l'esponente, senza sapere quale sia il vortice tipico, perché in questa legge un vortice tipico manca del tutto. È la stessa simmetria di scala delle figure autosimili, nelle quali una parte ingrandita assomiglia all'intero. Una legge esponenziale, al contrario, ha una scala propria, il valore $1/k$, oltre il quale gli eventi diventano rapidamente rarissimi.

## L'ultima colonna e gli eventi rari {#rari}

La settima colonna si discosta dalla regola. La legge prevede circa otto vortici sopra i 64 pascal, e Telesforo ne ha contati sei. Gisella propone di correggere l'esponente. Domitilla le chiede di pensare a quanto è affidabile un conteggio di sei eventi. Per eventi rari e indipendenti, lo scarto tipico di un conteggio $n$ è circa $\sqrt n$, quindi sei vortici potrebbero essere, in un altro anno, quattro o otto. La differenza fra sei e otto sta dentro questo margine, e la colonna non contraddice la legge; dice soltanto che gli eventi più grandi sono troppo pochi per misurare l'esponente.

Telesforo vuole una previsione per i vortici che strappano i pannelli, quelli con un calo di almeno 500 pascal. La legge dà $807\cdot512^{-1{,}1}\approx0{,}85$: quasi un vortice all'anno. Domitilla mette in guardia. L'esponente è stato misurato fra 1 e 32 pascal, e la previsione lo usa sedici volte oltre l'ultima soglia affidabile. La forza di un vortice ha un limite, perché dipende dal calore del suolo e dallo spessore dello strato d'aria scaldata, e la legge deve interrompersi da qualche parte. Due punti qualunque definiscono sempre una legge di potenza che li attraversa, e il fatto che molti punti stiano su una retta dice soltanto che la legge vale nell'intervallo osservato. Telesforo decide di rinforzare i pannelli e di continuare a contare: fra qualche anno i conteggi delle soglie alte saranno abbastanza grandi da dire se la legge prosegue.

## Che cosa resta {#bilancio}

I conteggi cumulati dei vortici, per soglie che raddoppiano, si dividono ogni volta per lo stesso fattore, e su assi logaritmici stanno su una retta di pendenza circa $-1{,}1$: una legge di potenza, senza una scala privilegiata, come le figure autosimili. Il confronto con un modello esponenziale si fa guardando quale coppia di assi raddrizza i dati. I conteggi piccoli hanno incertezze grandi, e l'estrapolazione oltre l'intervallo osservato è un'ipotesi da verificare.

## Domande di controllo {#controllo}

::: esercizio Un esponente da due colonne [base]
Usa le colonne di 1 e di 32 pascal per stimare l'esponente $\alpha$.
>>> soluzione
$\alpha\approx\ln(812/18)/\ln32\approx3{,}81/3{,}47\approx1{,}10$.
:::

::: esercizio Una soglia intermedia [base]
Con la legge $N(x)=807\,x^{-1{,}1}$, quanti vortici ci si aspetta con un calo di almeno 10 pascal?
>>> soluzione
$10^{-1{,}1}\approx0{,}079$, quindi circa $807\cdot0{,}079\approx64$ vortici.
:::

::: esercizio Un'altra stazione [medio]
Una seconda stazione conta 600 vortici sopra 1 pascal e 75 sopra 8 pascal. Quale esponente suggeriscono i due dati? Bastano per affermare che la legge è di potenza?
>>> soluzione
$\alpha=\ln(600/75)/\ln8=1$: moltiplicando la soglia per otto, il conteggio si divide per otto. Due punti definiscono sempre una legge di potenza; per verificarla servono altre soglie, che mostrino lo stesso rapporto a ogni raddoppio.
:::
