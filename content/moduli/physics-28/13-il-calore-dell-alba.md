---
id: m13
titolo: Il calore dell'alba
sottotitolo: Caso delle serre di Moar, dove per settimane l'impianto di raffreddamento lavorò al massimo nelle ore dopo l'alba e prima del tramonto, ricostruito con il rivestimento a strati dei vetri, che respinge il calore della stella quando la luce arriva di fronte e lo lascia passare quando arriva radente, e con le soluzioni discusse per correggerlo
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: strati antiriflesso e specchi dielettrici; interferenza nei film sottili; differenza di cammino; colori strutturali
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Film sottili e colori» e «Strati antiriflesso e specchi a strati»; le serre, i nomi e le misure del caso sono di fantasia
c-wq: flux*1361*0.05*cos(75*pi/180)
c-wn: flux*1361*0.05
---
## Le settimane calde {#settimane}

Le serre di Moar sono lunghi tunnel pressurizzati, a qualche chilometro dal borgo di {{colonia}}, con il tetto quasi piano fatto di pannelli di vetro. Il vetro porta un rivestimento a strati che respinge una parte del vicino infrarosso della stella, la parte del suo calore che le piante non usano per crescere. Dopo la sostituzione dei pannelli di un'intera serra, Iselda Corradini, che dirige le coltivazioni, notò un'anomalia ripetuta ogni giorno: nelle due ore dopo l'alba e nelle due ore prima del tramonto la temperatura interna saliva più del previsto, e l'impianto di raffreddamento lavorava al massimo. A metà giornata, con la stella alta e la luce più intensa, tutto tornava nei limiti.

## Le prime ipotesi {#ipotesi}

La prima ipotesi era un difetto del rivestimento. Un campione di vetro fu portato al laboratorio ottico della colonia e misurato con lo spettrofotometro, che illumina il campione di fronte: la banda riflessa andava da 760 a 1150 nanometri, esattamente come da progetto. La seconda ipotesi era un guasto dei sensori, e anche questa cadde: tre termometri diversi davano la stessa curva. Una terza ipotesi chiamava in causa l'impianto di raffreddamento, che però a metà giornata smaltiva senza fatica un carico maggiore.

## L'indizio rosso {#indizio}

La chiave venne da un sensore che nessuno guardava. Le serre misurano anche la luce rossa, quella che la clorofilla assorbe di più, intorno ai 660 nanometri. All'alba e al tramonto quel sensore segnava un calo che la sola geometria della luce radente spiegava soltanto in parte. Marisol Quintero, che progetta i rivestimenti ottici della colonia, capì subito che cosa significava: la banda riflessa dal vetro, quando la luce arrivava molto inclinata, si era spostata verso le lunghezze d'onda corte ed era entrata nel rosso.

## La banda che scivola {#banda}

Un rivestimento a strati riflette perché le onde rimandate dalle tante superfici di separazione escono in fase. Per uno strato di indice $n$ e spessore $d$ il ritardo fra due riflessioni successive vale $2nd\cos\theta_t$, dove $\theta_t$ è l'angolo del raggio dentro lo strato. Quando la luce arriva inclinata, $\cos\theta_t$ diminuisce, il ritardo si accorcia, e la condizione di rinforzo è soddisfatta da lunghezze d'onda più corte. Per un rivestimento con indice efficace $n_e$ la banda si sposta all'incirca secondo

$$\lambda(\theta) \approx \lambda_0\sqrt{1-\frac{\sin^2\theta}{n_e^2}},$$

dove $\theta$ è l'angolo d'incidenza sul vetro. Con un indice efficace di circa 1,8, a 75° il fattore vale circa 0,84. Marisol inclinò il campione nello spettrofotometro e misurò la banda a quell'angolo: andava da circa 640 a circa 970 nanometri. Il rivestimento respingeva ora anche una parte del rosso visibile, e lasciava passare il vicino infrarosso fra 970 e 1150 nanometri.

## Quanto calore {#calore}

La stella, di tipo A con una superficie a circa 7760 kelvin, emette molta della sua energia nel blu e nell'ultravioletto vicino, e circa il 16% nella banda fra 760 e 1150 nanometri. La parte fra 970 e 1150 nanometri, che il rivestimento lasciava passare alla luce radente, vale circa il 5% del totale: un terzo di quello che il vetro avrebbe dovuto respingere. Per un fascio che arriva di fronte, quel 5% corrisponde a circa {{wn|0}} watt per metro quadrato. Su un tetto piano, con la stella a 75° dalla verticale, la luce si distribuisce su una superficie quattro volte più grande, e l'infrarosso in più vale circa {{wq|0}} watt per metro quadrato di tetto. Per una serra di mille metri quadrati sono decine di chilowatt in più, proprio nelle ore in cui l'impianto, progettato con il rivestimento misurato di fronte, si aspettava un carico basso.

## Due bande al posto di una {#polarizzazione}

Inclinando il campione, Marisol trovò un secondo effetto. La luce che arriva obliqua su una superficie si comporta in modo diverso secondo la direzione in cui oscilla il suo campo elettrico: perpendicolare al piano d'incidenza oppure parallelo. Per la prima polarizzazione le riflessioni sulle superfici fra gli strati crescono con l'angolo, e la banda riflessa si allarga; per la seconda si indeboliscono, perché si avvicinano all'angolo di Brewster, e la banda si restringe. La luce della stella non è polarizzata, e contiene le due componenti in parti uguali. A 75° il vetro respingeva bene la prima e male la seconda, e una parte dell'infrarosso che cadeva ancora dentro la banda passava lo stesso. I conti fatti con la sola banda spostata sottovalutavano quindi il calore in più, e la misura alla luce radente, fatta con un sensore di potenza dietro il campione, ne diede un valore un poco maggiore di quello stimato.

## Il ruolo dell'aria che manca {#aria}

Sulla Terra lo stesso rivestimento avrebbe dato un problema molto minore. Quando il Sole è basso, la sua luce attraversa uno spessore d'aria parecchie volte maggiore che a mezzogiorno, e arriva indebolita e arrossata. Su un pianeta senza atmosfera la luce dell'alba ha la stessa intensità e lo stesso colore della luce di mezzogiorno, e cambia soltanto la sua inclinazione. I progettisti avevano usato tabelle preparate per serre terrestri, in cui le ore radenti contano poco.

## Il precedente terrestre {#precedente}

Lo spostamento delle bande con l'angolo è un fenomeno ben noto a chi costruisce filtri a interferenza. Le fotocamere dei telefoni, per esempio, hanno davanti al sensore un filtro che taglia il vicino infrarosso; con gli obiettivi grandangolari la luce che raggiunge i bordi del sensore arriva molto inclinata, il taglio del filtro si sposta verso il blu, e i bordi dell'immagine possono prendere una dominante di colore. Molti costruttori affiancano al filtro a strati un vetro che assorbe l'infrarosso, il cui comportamento dipende poco dall'angolo.

## Le soluzioni {#soluzioni}

Il gruppo di Iselda e Marisol propose tre rimedi. Il primo allarga la banda progettata verso le lunghezze d'onda lunghe, fino a circa 1350 nanometri, in modo che a 75° copra ancora fino a 1150: servono più strati e il vetro costa di più. Il secondo usa materiali con indice più alto, che aumentano l'indice efficace e riducono lo spostamento. Il terzo aggiunge un vetro che assorbe l'infrarosso: è indipendente dall'angolo, ma il calore assorbito scalda il vetro, che lo irradia in parte verso l'interno. La colonia scelse il primo rimedio per le serre nuove e, per quelle già costruite, una tenda riflettente che si stende sul tetto nelle ore radenti.

## Riassunto {#riassunto}

Nelle serre di Moar il caldo anomalo dell'alba e del tramonto veniva da un rivestimento a strati provato soltanto con luce perpendicolare. In un rivestimento a interferenza il ritardo fra le riflessioni vale $2nd\cos\theta_t$ e diminuisce con l'inclinazione, e la banda riflessa si sposta verso le lunghezze d'onda corte: a 75° passava da 760–1150 a circa 640–970 nanometri, lasciando entrare circa il 5% della potenza della stella. Senza atmosfera la luce radente conserva intensità e colore, e il difetto pesa più che sulla Terra. Le soluzioni allargano la banda, alzano gli indici o affiancano un assorbitore.

## Domande di controllo {#controllo}

::: esercizio Il bordo a 60° [base]
Con un indice efficace di 1,8, dove si trova a 60° d'incidenza il bordo della banda progettato a 1150 nm?
>>> soluzione
Il fattore vale $\sqrt{1-0{,}75/3{,}24} \approx 0{,}877$, e il bordo scende a circa 1010 nm.
:::

::: esercizio La banda più larga [medio]
Fino a quale lunghezza d'onda deve arrivare la banda, misurata di fronte, perché a 75° copra ancora fino a 1150 nm?
>>> soluzione
Serve $\lambda_0 \times 0{,}844 = 1150$ nm, cioè $\lambda_0 \approx 1360$ nm, in accordo con i circa 1350 nm del primo rimedio.
:::

::: esercizio L'indice più alto [avanzato]
Con un indice efficace di 2,2, di quanto si sposta a 75° il bordo progettato a 1150 nm? Confronta con il caso a 1,8.
>>> soluzione
Il fattore vale $\sqrt{1-0{,}933/4{,}84} \approx 0{,}898$ e il bordo scende a circa 1030 nm, uno spostamento di circa 120 nm contro i circa 180 nm del caso a 1,8.
:::
