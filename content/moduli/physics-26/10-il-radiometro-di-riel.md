---
id: m10
titolo: Il radiometro di Riel
sottotitolo: Strumento descritto sul tetto della stazione meteorologica di Riel, dove un piranometro con due cupole di vetro e una termopila misura i watt per metro quadrato che arrivano dalla stella e dal cielo, per capire come la luce diventa una tensione elettrica, perché il sensore deve rispondere come il coseno dell'angolo, come si separano la luce diretta e quella diffusa e come si tara uno strumento confrontando la luce con una corrente
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: intensità e vettore di Poynting; costante solare e flusso dei pianeti; finestre dell'atmosfera; legge dell'inverso del quadrato
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «L'energia trasportata e l'intensità» e «L'inverso del quadrato e la costante solare»
c-wm: flux*1361
c-sv: flux*1361*0.87*0.010
c-tr: 100*0.87
---
## Il tetto della stazione {#tetto}

La stazione meteorologica di Riel sorge su un promontorio a qualche chilometro da {{colonia}}, e sul suo tetto piatto Joaquín Paredes tiene una fila di strumenti: un anemometro, un pluviometro, un sensore d'umidità e, montati su un braccio orizzontale, tre radiometri. Il più importante è il piranometro, un disco metallico bianco con al centro due piccole cupole di vetro una dentro l'altra, sotto le quali si intravede una superficie nera opaca. Benedetta Ruggeri chiede come faccia un disco nero a misurare la luce. Joaquín risponde che misura quanto si scalda.

## Dalla luce al calore {#calore}

La superficie nera assorbe quasi tutta la radiazione che la colpisce, dall'ultravioletto vicino all'infrarosso, e si scalda. Sotto di essa c'è una termopila, una fila di decine di termocoppie collegate in serie: giunzioni fra due metalli diversi, alternate fra la faccia inferiore della superficie nera e il corpo massiccio dello strumento, che resta alla temperatura dell'aria. Ogni coppia di giunzioni a temperature diverse produce una piccola tensione, per l'effetto Seebeck, e la serie somma le tensioni di tutte le coppie.

All'equilibrio, la potenza assorbita dalla superficie nera è uguale a quella che essa cede al corpo dello strumento attraverso la termopila, e la differenza di temperatura è proporzionale al flusso assorbito. La tensione d'uscita è quindi proporzionale al flusso, con una sensibilità tipica di una decina di microvolt per ogni watt per metro quadrato. A mezzogiorno, con circa l'{{tr|0}}% della luce del limite dell'atmosfera che arriva al suolo, lo strumento di Riel dà circa {{sv|1}} millivolt. Il tempo di risposta è di qualche secondo: il sensore deve scaldarsi o raffreddarsi prima che la lettura si stabilizzi.

## Le due cupole {#cupole}

Le cupole di vetro proteggono la superficie nera dal vento, che la raffredderebbe in modo irregolare, e dalla pioggia. Sono due, una dentro l'altra, per ridurre lo scambio di calore fra la superficie e il cielo: la cupola esterna si raffredda di notte e si scalda di giorno, e quella interna fa da schermo.

Il vetro ha però un limite: lascia passare la radiazione fra circa 300 nanometri e circa tre micrometri, e assorbe il resto. Per la luce di una stella come il Sole questo intervallo contiene quasi tutta l'energia. Per la stella del pianeta, più calda e più ricca d'ultravioletto, una parte non trascurabile del flusso cade sotto i 300 nanometri, e la stazione affianca al piranometro un secondo radiometro con una finestra di quarzo e un filtro, dedicato all'ultravioletto. Allo stesso modo il calore emesso dal cielo e dal suolo, nell'infrarosso lontano, si misura con un altro strumento, un pirgeometro, che ha una finestra di silicio opaca al visibile.

## La risposta al coseno {#coseno}

Una superficie piana riceve dalla stella un flusso proporzionale al coseno dell'angolo fra i raggi e la verticale. Un buon piranometro deve rispondere esattamente così, con una sensibilità a ogni angolo di elevazione uguale a quella che avrebbe un disco ideale. È la caratteristica più difficile da ottenere: quando la stella è bassa, i raggi colpiscono la superficie quasi di striscio, una parte viene riflessa, e la lettura scende più del coseno. Per questo la superficie nera è piatta e opaca, e il bordo bianco dello strumento è a filo con essa, in modo che nessuna ombra la copra.

## Diretta e diffusa {#diretta}

Il piranometro misura la luce globale, che arriva da tutto il cielo: quella diretta dal disco della stella e quella diffusa dall'aria e dalle nubi. Sul braccio della stazione c'è un secondo piranometro uguale, con un dischetto nero montato su un'asta che un piccolo motore tiene sempre fra il sensore e la stella. Il dischetto oscura soltanto il disco della stella, e lo strumento misura la sola luce diffusa. La differenza fra le due letture, divisa per il coseno dell'angolo zenitale della stella, dà la luce diretta su una superficie perpendicolare ai raggi.

Joaquín mostra a Benedetta il registro di una giornata limpida. A mezzogiorno la luce diffusa è soltanto un ventesimo della globale, perché l'aria sottile del pianeta diffonde poco; sulla Terra, al livello del mare, è circa un decimo. Nei giorni coperti la luce diretta sparisce e la diffusa diventa tutto.

## La taratura {#taratura}

Il numero che trasforma i millivolt in watt per metro quadrato va misurato. La stazione lo fa ogni anno confrontando il piranometro con uno strumento di riferimento, un radiometro a cavità. Questo strumento ha un'apertura di area nota che lascia entrare la luce diretta in una cavità annerita, dalla quale quasi nessuna luce può uscire. La cavità si scalda, e un circuito di controllo la scalda poi elettricamente, al buio, fino alla stessa temperatura. La potenza elettrica necessaria, misurata con un voltmetro e un amperometro, è uguale alla potenza luminosa che entrava dall'apertura. Il radiometro a cavità confronta la luce con una corrente, e la sua misura poggia soltanto su grandezze elettriche e sull'area dell'apertura: è uno strumento assoluto. Strumenti di questo tipo, portati sui satelliti, hanno misurato il flusso del Sole fuori dall'atmosfera terrestre, circa 1361 watt per metro quadrato, con un'incertezza di qualche decimo per cento.

## L'eclissi sul registro {#eclissi}

Durante l'ultima eclissi la luna del pianeta ha coperto quasi tutta la stella per pochi minuti. Il registro del piranometro mostra la luce globale che cala, si ferma a un valore minimo e risale, con un ritardo di qualche secondo rispetto al fotometro dell'osservatorio, che risponde in millesimi di secondo. Il ritardo è il tempo che la superficie nera impiega a raffreddarsi e a scaldarsi.

## Il registro al servizio della colonia {#servizio}

I dati del piranometro non servono soltanto ai meteorologi. Ogni sera la stazione manda al centro di controllo dell'energia di {{colonia}} la luce globale raccolta durante il giorno, e il centro la confronta con la potenza prodotta dai campi di pannelli. Il rapporto fra le due è il rendimento dei pannelli, che dovrebbe restare quasi costante. Quando cala di qualche per cento in pochi giorni, la causa è quasi sempre la polvere portata dal vento, e le squadre di pulizia partono. Quando cala lentamente per mesi, i pannelli stanno invecchiando.

Il registro serve anche a capire il clima. In un anno del pianeta, che dura più di cinque anni terrestri, il flusso fuori dall'atmosfera cambia soltanto con la distanza dalla stella lungo l'orbita; la luce globale al suolo cambia invece con le stagioni, con l'altezza della stella e con le nuvole. Separando i due effetti, Joaquín ricostruisce quanta luce l'atmosfera trattiene o rimanda nello spazio, uno dei termini del bilancio energetico del pianeta.

## Riassunto {#riassunto}

Un piranometro misura il flusso di radiazione con una superficie nera che si scalda e una termopila che trasforma la differenza di temperatura in una tensione, di una decina di microvolt per W/m². Le due cupole di vetro proteggono il sensore e lasciano passare la radiazione fra circa 300 nm e 3 µm; l'ultravioletto e l'infrarosso lontano richiedono strumenti con finestre di quarzo e di silicio. Il sensore deve rispondere come il coseno dell'angolo d'incidenza. Un dischetto che oscura la stella separa la luce diffusa dalla diretta. La taratura si fa con un radiometro a cavità, che confronta la luce con una potenza elettrica.

## Domande di controllo {#controllo}

::: esercizio La lettura del mattino [base]
Con una sensibilità di 10 µV per W/m², quale flusso corrisponde a una lettura di 4,2 mV?
>>> soluzione
$4200/10 = 420$ W/m².
:::

::: esercizio La stella bassa [medio]
La luce diretta perpendicolare ai raggi vale 820 W/m² e la stella è a 60° dallo zenit. Quanta luce diretta riceve un piranometro orizzontale?
>>> soluzione
$820 \times \cos 60° = 410$ W/m².
:::

::: esercizio Diretta dalla differenza [medio]
La luce globale vale 700 W/m², quella diffusa 50 W/m², e la stella è a 30° dallo zenit. Quanto vale la luce diretta su una superficie perpendicolare ai raggi?
>>> soluzione
$(700 - 50)/\cos 30° = 650/0{,}866 \approx 751$ W/m².
:::

::: esercizio Il radiometro a cavità [avanzato]
Un'apertura di 0,50 cm² lascia entrare luce diretta. Per riportare la cavità alla stessa temperatura al buio servono 0,0680 W. Quanto vale il flusso?
>>> soluzione
$0{,}0680/(0{,}50 \times 10^{-4}) = 1360$ W/m².
:::
