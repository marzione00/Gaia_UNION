---
id: m08
titolo: I quaderni dell'Excubitorium Elli
sottotitolo: Sei errori trovati nei quaderni di un avamposto abbandonato dopo una colata; un indice scelto prima della tolleranza, un limite dichiarato inesistente, una regola della catena dimenticata, uno spostamento scambiato per una distanza, due soluzioni perdute dividendo e gli angoli misurati in gradi dentro una derivata
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: convergenza e tolleranza; limite di una funzione; regole di derivazione e regola della catena; somme di Riemann e integrale; equazioni separabili, esistenza e unicità; derivata come approssimazione lineare
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Una precisione assegnata prima dell'approssimazione», «La derivata come parte lineare della variazione», «Il teorema fondamentale e le primitive» e «Quando l'incognita è una funzione del tempo»; i quaderni dell'avamposto sono di fantasia
---
## Una strada tagliata dalla lava {#avamposto}

L'Excubitorium Elli fu abbandonato ventinove anni fa. Una colata di lava tagliò la strada che lo collegava alla colonia {{colonia}}, e le scosse che accompagnarono l'eruzione incrinarono le fondamenta dei moduli. Gli strumenti sono rimasti al loro posto, sepolti dalla polvere delle colate. Venanzio Ruggerini, che da giovane vi ha lavorato prima di passare alla miniera, ha recuperato una cassetta di quaderni di calcolo. Gilberta Mazzocchi ne ha scelti sei calcoli, ciascuno con un errore, e li propone alla classe con la solita consegna: trovare l'errore, correggerlo e dire quale regola lo avrebbe evitato.

## Primo calcolo: un indice per tutte le tolleranze {#indice}

Un sensore di gas dell'avamposto restituiva letture che si avvicinavano al valore vero come $1/n$ dopo $n$ campionamenti. Il quaderno afferma: «esiste un numero di campionamenti dopo il quale la lettura è esatta entro qualunque tolleranza». Ninfa Bellagamba prova a trovarlo. Per una tolleranza di un centesimo servono 101 campionamenti, per un millesimo 1001; qualunque numero $N$ si scelga, la tolleranza $1/(2N)$ lo fa fallire. Il quaderno ha scambiato l'ordine dei quantificatori. La frase giusta è: «per ogni tolleranza esiste un numero di campionamenti dopo il quale la lettura è entro quella tolleranza». L'indice si sceglie dopo la tolleranza.

## Secondo calcolo: un limite dichiarato inesistente {#limite}

In una formula di taratura compariva il rapporto $(x^2-9)/(x-3)$, e il quaderno annota che in $x=3$ «il limite non esiste, perché si ottiene 0 diviso 0». Gilberta spiega che $0/0$ segnala soltanto che la sostituzione diretta non dà informazioni. Per $x\ne3$ il rapporto vale $x+3$, e il limite per $x\to3$ è 6. La definizione di limite esclude proprio il punto $x=3$ e guarda gli ingressi vicini. L'espressione è priva di valore in 3, e il suo limite esiste.

## Terzo calcolo: la catena dimenticata {#catena}

Per calcolare la velocità con cui cambiava un volume, il quaderno deriva $(1+t^2)^5$ e scrive $5(1+t^2)^4$. Ninfa trova il fattore mancante: la potenza agisce su $1+t^2$, che a sua volta cambia con $t$, e la regola della catena moltiplica per la derivata interna, $2t$. Il risultato giusto è $10t\,(1+t^2)^4$. Un controllo rapido con un rapporto incrementale lo conferma: in $t=1$, con $h=0{,}001$, il rapporto vale circa 160, mentre la formula del quaderno darebbe 80.

## Quarto calcolo: uno spostamento non è una distanza {#distanza}

Un rover dell'avamposto si muoveva avanti e indietro su una pista rettilinea con velocità $v(t)=3t^2-2$, in metri al secondo, e il quaderno calcola la distanza percorsa nei primi due secondi come $\int_0^2(3t^2-2)\,dt=\bigl[t^3-2t\bigr]_0^2=4$ m. Gilberta fa notare che la velocità è negativa all'inizio: il rover va indietro finché $3t^2=2$, cioè fino a $t\approx0{,}816$ s, e poi va avanti. L'integrale della velocità è lo spostamento, la differenza fra la posizione finale e quella iniziale, ed è davvero 4 m. La distanza percorsa richiede l'integrale del valore assoluto della velocità: nel primo tratto il rover arretra di circa 1,09 m, nel secondo avanza di circa 5,09 m, e la distanza percorsa è circa 6,18 m. Il contachilometri del rover avrebbe segnato questo secondo numero.

## Quinto calcolo: due soluzioni perdute {#soluzioni}

Il quaderno studia la frazione $y$ di un gas trasformato in un serbatoio, che segue l'equazione $y'=y\,(1-y)$. Per risolverla divide per $y\,(1-y)$, separa le variabili e trova una famiglia di soluzioni che crescono da 0 a 1. Poi conclude che ogni soluzione cresce. Ninfa osserva che la divisione è lecita soltanto dove $y\,(1-y)$ è diverso da zero, e che le funzioni costanti $y=0$ e $y=1$ risolvono l'equazione: la derivata è nulla e anche il secondo membro. Sono gli stati in cui la trasformazione del gas deve ancora cominciare oppure è già completa. Prima di dividere per un'espressione bisogna esaminare i valori in cui si annulla, e controllare se corrispondono a soluzioni costanti.

## Sesto calcolo: gradi dentro una derivata {#gradi}

Un inclinometro dell'avamposto misurava l'inclinazione $\theta(t)$ di un pendio in gradi, e il quaderno calcola la velocità di variazione della quota di un punto, proporzionale a $\sin\theta$, usando $(\sin\theta)'=\cos\theta\cdot\theta'$ con $\theta'$ in gradi all'ora. Il risultato è circa 57 volte troppo grande. La formula $(\sin x)'=\cos x$ vale con gli angoli in radianti, perché deriva dal limite $\sin h/h\to1$, che vale soltanto in quella unità. Con gli angoli in gradi la derivata è $(\pi/180)\cos x$, e il fattore $\pi/180\approx0{,}0175$ è proprio l'inverso di circa 57. Gilberta consiglia di convertire sempre gli angoli in radianti prima di derivare.

## Da dove vengono gli errori {#origine}

Gilberta raggruppa gli errori. Il primo scambia l'ordine di due quantificatori, il secondo confonde il valore in un punto con il limite, il terzo dimentica che la variazione attraversa due trasformazioni. Il quarto confonde l'integrale con segno con l'accumulazione di una grandezza sempre positiva. Il quinto divide per un'espressione che può annullarsi. Il sesto usa una formula fuori dalle unità per cui è stata ricavata. Venanzio conclude che l'avamposto aveva buoni strumenti, e che gli errori stavano tutti nel passaggio dalle misure alle formule.

Gilberta chiede alla classe di ricavare dagli errori alcune abitudini di controllo. Ninfa ne propone quattro. Prima di dichiarare che un limite non esiste, si semplifica l'espressione e si prova ad avvicinarsi al punto con qualche valore numerico. Dopo ogni derivata si controlla il risultato con un rapporto incrementale con passo piccolo. Prima di integrare una velocità si guarda dove cambia segno, e si decide se si cerca uno spostamento o una distanza. Prima di separare le variabili si elencano le soluzioni costanti. Venanzio aggiunge una quinta abitudine, imparata a sue spese nella miniera: scrivere le unità accanto a ogni numero, anche dentro le funzioni trigonometriche ed esponenziali, perché un angolo in gradi o un tempo in secondi al posto dei minuti producono errori enormi senza alcun segnale.

## Domande di controllo {#controllo}

::: esercizio Un altro limite [base]
Calcola $\lim_{x\to1}\frac{x^3-1}{x-1}$.
>>> soluzione
Per $x\ne1$ il rapporto vale $x^2+x+1$, che tende a 3.
:::

::: esercizio Spostamento e distanza [base]
Una slitta si muove con velocità $v(t)=2t-2$ per $0\le t\le3$. Calcola lo spostamento e la distanza percorsa.
>>> soluzione
Lo spostamento è $\bigl[t^2-2t\bigr]_0^3=3$. La velocità si annulla in $t=1$: nel primo tratto la slitta arretra di 1, nel secondo avanza di 4. La distanza è 5.
:::

::: esercizio Soluzioni costanti [medio]
Trova le soluzioni costanti di $y'=y^2-4$ e spiega perché vanno cercate prima di separare le variabili.
>>> soluzione
Le costanti con derivata nulla soddisfano $y^2-4=0$: sono $y=2$ e $y=-2$. Separando si divide per $y^2-4$, e queste due soluzioni sparirebbero dalla famiglia trovata.
:::

::: esercizio Un controllo numerico [medio]
Uno studente afferma che la derivata di $e^{3x}$ è $e^{3x}$. Controlla con un rapporto incrementale in $x=0$ con passo $0{,}001$ e correggi.
>>> soluzione
$(e^{0{,}003}-1)/0{,}001\approx3{,}0045$, vicino a 3 e lontano da 1. Per la regola della catena la derivata è $3e^{3x}$, che in 0 vale 3.
:::
