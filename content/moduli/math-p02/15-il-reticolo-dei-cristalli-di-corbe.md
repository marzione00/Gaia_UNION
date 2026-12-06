---
id: m15
titolo: Il reticolo dei cristalli di Corbe
sottotitolo: I cristalli giganti di gesso crescono seguendo un reticolo di atomi, e la mineralogia lo descrive con tre vettori; le combinazioni intere che formano il reticolo, l'area e il volume della cella calcolati con il determinante, due basi diverse per lo stesso reticolo e la densità del gesso ricavata dalle dimensioni della cella
tipo: ponte
livello: applica
minuti: 35
luogo: raro:cristalli
concetti: vettori e combinazioni lineari; basi e indipendenza lineare; determinante come fattore di area; trasformazioni lineari del piano; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Le colonne indicano dove vanno i vettori», «L'area spiega il determinante» e «Una griglia può essere deformata senza essere spezzata»; per la cella del gesso, i dati di Webmineral (a = 5,68 Å, b = 15,18 Å, c = 6,29 Å, β = 113,83°) e la determinazione di Cole e Lancucki (1974, a = 5,670 Å, b = 15,201 Å, c = 6,533 Å, β = 118,60°)
---
## Prismi in una cavità aperta {#prismi}

Ai Cristalli di Corbe l'erosione ha tagliato il fianco di una collina e ha esposto una cavità tappezzata di prismi di gesso, i più lunghi dei quali raggiungono i dieci metri. Sono cresciuti in un tempo lunghissimo, immersi in acqua ricca di solfato di calcio a temperatura quasi costante. Ora, all'aperto, nell'aria gelida e quasi assente, si consumano molto lentamente. Le loro facce sono piane, e ogni cristallo è più lungo in una direzione che nelle altre. Brunella Zanardelli spiega alla classe della colonia {{colonia}} che la forma esterna rivela un ordine interno: gli atomi del gesso sono disposti in un reticolo che si ripete identico in tre direzioni.

## Un reticolo di combinazioni intere {#reticolo}

Romilda Ferracuti traduce l'idea nel linguaggio dei vettori. Un reticolo si descrive con tre vettori $\vec a$, $\vec b$ e $\vec c$, che partono da un punto e indicano le tre direzioni di ripetizione. I punti del reticolo sono tutte le combinazioni $n_1\vec a+n_2\vec b+n_3\vec c$ con coefficienti interi: ogni punto si raggiunge con un numero intero di passi lungo ciascun vettore. I tre vettori devono essere indipendenti, altrimenti il reticolo sarebbe piatto. Il parallelepipedo costruito sui tre vettori si chiama cella elementare, e il cristallo è una pila di celle identiche, come una parete di mattoni.

Fosca Benvenuti nota la differenza con le combinazioni lineari dei moduli precedenti: lì i coefficienti erano numeri reali qualsiasi, e le combinazioni riempivano tutto lo spazio; qui sono interi, e le combinazioni formano un insieme di punti isolati, regolarmente spaziati.

## La cella del gesso {#cella}

Il gesso appartiene al sistema monoclino. Il vettore $\vec b$ è perpendicolare agli altri due, mentre $\vec a$ e $\vec c$ formano fra loro un angolo $\beta$ diverso da un angolo retto. Le tabelle di mineralogia danno per la cella del gesso $a=5{,}68$ Å, $b=15{,}18$ Å, $c=6{,}29$ Å e $\beta=113{,}83°$, dove un ångström, il simbolo Å, vale $10^{-10}$ m. Fosca controlla le unità: tutte le lunghezze sono nella stessa scala, e un angolo non ha unità.

Per l'area della faccia costruita su $\vec a$ e $\vec c$, la classe mette $\vec a$ lungo il primo asse, $\vec a=(5{,}68;\,0)$, e scrive $\vec c$ con le sue componenti, $\vec c=(c\cos\beta;\,c\sin\beta)\approx(-2{,}54;\,5{,}75)$. L'area del parallelogramma è il valore assoluto del determinante:
$$\left|5{,}68\cdot5{,}75-0\cdot(-2{,}54)\right|=a\,c\sin\beta\approx32{,}68\ \text{Å}^2.$$
Poiché $\vec b$ è perpendicolare a quella faccia, il volume della cella è l'area per la lunghezza di $\vec b$: circa $32{,}68\cdot15{,}18\approx496$ Å³.

## Una cella inclinata {#taglio}

Romilda fa notare che la cella monoclina è un parallelepipedo rettangolo deformato da un taglio: si parte da una cella con gli angoli retti e si fa scorrere ogni strato parallelo ad $\vec a$ di una quantità proporzionale alla sua altezza. Nel modulo sulle trasformazioni la classe aveva visto che un taglio conserva le aree, perché la sua matrice ha determinante 1. Il volume della cella dipende quindi dalla base e dall'altezza, mentre l'inclinazione in sé è irrilevante: due celle con la stessa base e la stessa altezza hanno lo stesso volume, comunque siano inclinate.

## Due basi per lo stesso reticolo {#basi}

Fosca ha trovato in un'altra fonte dati diversi per lo stesso minerale: $a=5{,}670$ Å, $b=15{,}201$ Å, $c=6{,}533$ Å e $\beta=118{,}60°$. Le lunghezze di $\vec c$ e l'angolo $\beta$ sono cambiati più di quanto spieghino gli errori di misura. Chi ha ragione?

Romilda risponde che hanno ragione entrambe le fonti: hanno scelto basi diverse per lo stesso reticolo. Nel piano di $\vec a$ e $\vec c$, il vettore $\vec c\,'=-(\vec a+\vec c)$ è anch'esso un vettore del reticolo, perché è una combinazione intera. La classe ne calcola le componenti, circa $(-3{,}14;\,-5{,}75)$: la sua lunghezza è circa 6,55 Å e l'angolo con $\vec a$ circa 118,6°, come nella seconda fonte. Le coppie $(\vec a,\vec c)$ e $(\vec a,\vec c\,')$ generano esattamente gli stessi punti, perché ciascuna si ottiene dall'altra con coefficienti interi.

Il determinante spiega perché le celle hanno lo stesso volume. Il passaggio dalla prima base alla seconda ha matrice con colonne $(1;0)$ e $(-1;-1)$, e determinante $-1$: l'area si moltiplica per $|-1|=1$. Con i dati della seconda fonte, infatti, $a\,c\sin\beta\approx32{,}52$ Å² e il volume è circa 494 Å³, quasi uguale al precedente; la piccola differenza viene dalle misure. Un cambiamento di base con coefficienti interi e determinante uguale a più o meno 1 è l'unico che conserva il reticolo, perché la sua inversa ha ancora coefficienti interi.

## Le facce e i piani del reticolo {#facce}

Fosca chiede perché le facce dei cristalli siano piane. Brunella risponde che un cristallo cresce aggiungendo atomi strato dopo strato, e gli strati seguono i piani del reticolo, quelli che contengono molti punti. Nel piano dei vettori $\vec a$ e $\vec c$, una retta del reticolo passa per infiniti punti regolarmente spaziati; le rette più fitte di punti corrispondono alle facce più frequenti nei cristalli. Romilda collega l'osservazione alle basi: ogni coppia di vettori del reticolo che forma una base individua una famiglia di righe parallele, e scegliere una base diversa significa guardare il reticolo lungo righe diverse, senza cambiare i punti.

## La densità dal reticolo {#densita}

Brunella aggiunge un collegamento con le misure di laboratorio. Ogni cella contiene quattro unità di gesso, $\text{CaSO}_4\cdot2\text{H}_2\text{O}$, e una mole di gesso ha una massa di circa 172,17 g. La massa di una cella è quindi $4\cdot172{,}17/(6{,}022\cdot10^{23})$ grammi, e il suo volume, circa 496 Å³, vale $4{,}96\cdot10^{-22}$ cm³. Il rapporto dà una densità di circa 2,31 g/cm³, proprio quella misurata pesando i cristalli. Fosca nota che la densità, una grandezza che si misura con una bilancia, si ricava da un determinante calcolato sulle dimensioni di una cella il cui lato misura circa un milionesimo di millimetro.

## Che cosa resta {#bilancio}

Un reticolo cristallino è l'insieme delle combinazioni intere di tre vettori indipendenti, e la cella elementare è il parallelepipedo costruito su di essi. L'area e il volume della cella si calcolano con il determinante, che per una cella monoclina dà $a\,c\sin\beta$ moltiplicato per $b$. Lo stesso reticolo ammette basi diverse, legate da matrici intere con determinante più o meno 1, che conservano il volume della cella. Dal volume della cella e dalla massa delle unità che contiene si ricava la densità del minerale. Brunella chiude il quaderno dei campioni con una nota: le facce dei cristalli di Corbe sono piani del reticolo, e i loro angoli si potranno confrontare con quelli calcolati dalla cella.

## Domande di controllo {#controllo}

::: esercizio Una cella ortorombica [medio]
Una cella con tre vettori perpendicolari ha lati 4,0 Å, 5,0 Å e 6,0 Å. Calcola il volume, e il volume di una cella con gli stessi lati ma con un angolo di 120° fra i primi due vettori.
>>> soluzione
Con angoli retti, $4\cdot5\cdot6=120$ Å³. Con 120°, l'area della base diventa $4\cdot5\cdot\sin120°\approx17{,}3$ Å², e il volume circa $17{,}3\cdot6\approx104$ Å³.
:::

::: esercizio Una base che non va [medio]
Nel piano, la coppia $\vec a$, $2\vec c$ genera lo stesso reticolo di $\vec a$, $\vec c$? Usa il determinante.
>>> soluzione
La matrice del cambiamento ha colonne $(1;0)$ e $(0;2)$, con determinante 2: l'area della cella raddoppia, e i punti con un numero dispari di passi lungo $\vec c$ non sono raggiunti. Il reticolo generato è diverso, più rado.
:::

::: esercizio Il numero di celle [medio]
Quante celle elementari di gesso, di volume circa 496 Å³, contiene un centimetro cubo di cristallo?
>>> soluzione
Un centimetro cubo vale $10^{24}$ Å³, quindi contiene circa $10^{24}/496\approx2{,}0\cdot10^{21}$ celle.
:::
