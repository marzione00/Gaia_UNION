---
id: m12
titolo: Le righe della lampada
sottotitolo: Dati del quaderno di laboratorio conservato al campo della prima spedizione, con gli angoli a cui un reticolo di diffrazione disperde le righe colorate di una lampada a vapori di mercurio, e analisi delle lunghezze d'onda che se ne ricavano, del secondo ordine che conferma la misura e della coppia di righe gialle che il reticolo riesce a separare
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: interferenza e diffrazione; onde elettromagnetiche; riflessione, rifrazione e principio di Fermat
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Ottica fisica: interferenza, coerenza e diffrazione» e attività «Diffrazione e misura della lunghezza d'onda»; i dati del quaderno sono di fantasia, le lunghezze d'onda di riferimento del mercurio sono quelle delle tabelle spettroscopiche
---
## Il quaderno dello spettroscopio {#quaderno}

Al campo della prima spedizione, nella baracca che fa da archivio, c'è lo spettroscopio che i primi coloni usavano per analizzare la luce della stella e quella delle lampade delle serre. È un cerchio graduato con un cannocchiale girevole, un tubo che porta la luce attraverso una fenditura sottile e, al centro, un reticolo di diffrazione: una lastrina di vetro su cui sono incise 600 righe parallele per millimetro. Prima di ogni campagna di misure la spedizione tarava lo strumento con una lampada a vapori di mercurio, le cui righe colorate hanno lunghezze d'onda note con grande precisione. Tommaso Rizzi ha ritrovato il quaderno di una di quelle tarature e vuole ripetere l'analisi.

## Il reticolo {#reticolo}

Ogni riga incisa sul vetro si comporta come una sorgente di onde. In una direzione che forma l'angolo $\theta$ con la direzione d'arrivo della luce, le onde di due righe vicine, distanti $d$, percorrono cammini diversi di $d\sin\theta$. Quando quella differenza è un numero intero di lunghezze d'onda, le onde di tutte le righe arrivano in fase e si rinforzano: in quella direzione compare una riga luminosa. La condizione è

$$d\sin\theta = m\lambda, \qquad m = 1, 2, 3, \dots$$

e $m$ si chiama ordine. Ogni colore ha la sua direzione: il reticolo separa la luce nelle sue componenti come un prisma, ma con un angolo che si calcola esattamente. Con 600 righe per millimetro, $d = 1/600$ mm $\approx 1{,}667$ µm.

## I dati {#dati}

| Riga | Colore | Angolo nel primo ordine |
|---|---|---|
| 1 | violetto | 14,05° |
| 2 | blu | 15,15° |
| 3 | verde | 19,15° |
| 4 | giallo | 20,25° |
| 5 | giallo | 20,35° |

Nel secondo ordine la riga verde compare a 40,95°.

## Le lunghezze d'onda {#lunghezze}

Dalla condizione del reticolo, $\lambda = d\sin\theta$ nel primo ordine. Per la riga verde, $\lambda = 1{,}667\ \mu\text{m} \cdot \sin 19{,}15° \approx 546{,}7$ nm. Ripetendo il conto per tutte le righe, Tommaso trova circa 404,6, 435,6, 546,7, 576,9 e 579,6 nanometri. Le tabelle danno per il mercurio 404,7, 435,8, 546,1, 577,0 e 579,1 nanometri. Le differenze sono di qualche decimo di nanometro, e corrispondono all'incertezza di lettura del cerchio graduato, cinque centesimi di grado: a quegli angoli un errore di 0,05° sposta la lunghezza d'onda di circa 1,4 nm.

Il secondo ordine offre un controllo indipendente. Per la riga verde, $\lambda = d\sin\theta/2 = 1{,}667\ \mu\text{m} \cdot \sin 40{,}95°/2 \approx 546{,}2$ nm, più vicino al valore delle tabelle. Nel secondo ordine gli angoli sono più grandi e cambiano più rapidamente con la lunghezza d'onda, e lo stesso errore di lettura pesa meno della metà: per misure precise si usano gli ordini più alti, finché la luce basta.

## Le due righe gialle {#doppietto}

Le righe 4 e 5 sono separate da appena 2,1 nanometri, eppure nel cannocchiale compaiono distinte. La capacità di un reticolo di separare due lunghezze d'onda vicine, il suo potere risolutivo, è uguale al prodotto dell'ordine per il numero di righe illuminate:

$$\frac{\lambda}{\Delta\lambda} = mN.$$

Per separare le due righe gialle nel primo ordine serve $N \geq 578/2{,}1 \approx 275$ righe. La fenditura dello spettroscopio illumina sul reticolo una striscia larga circa tre millimetri, cioè 1800 righe: abbastanza per separare le due righe con ampio margine. Con un fascio largo un terzo di millimetro, 200 righe, le due righe gialle si fonderebbero in una.

Il motivo fisico è che la direzione in cui le onde si rinforzano diventa tanto più precisa quanto più numerose sono le sorgenti che contribuiscono: con molte righe basta una piccola deviazione dall'angolo esatto perché le onde delle righe lontane arrivino sfasate e si annullino. Lo stesso principio fissa il limite di risoluzione di un telescopio, legato al diametro del suo obiettivo.

## La luce delle lampade di coltivazione {#coltivazione}

Tommaso ripete la misura con una barra di diodi delle serre di {{colonia}}. Lo spettro dei diodi è diverso da quello del mercurio, fatto di righe sottili: ogni diodo dà una banda colorata larga una ventina di nanometri. Nel primo ordine la banda rossa occupa gli angoli fra circa 22,9° e 23,6°, che corrispondono a lunghezze d'onda fra circa 648 e 667 nanometri; quella blu gli angoli fra circa 15,4° e 16,1°, fra circa 442 e 462 nanometri. Le due bande cadono dove la clorofilla assorbe di più, ai due estremi dello spettro visibile, mentre il verde, che le piante riflettono, resta quasi assente: per questo le serre, viste da fuori, brillano di una luce violacea. Con lo spettroscopio i biologi controllano ogni anno che i diodi invecchiati non spostino le loro bande.

::: esercizio La banda rossa [base]
A quale lunghezza d'onda corrisponde un angolo di 23,2° nel primo ordine del reticolo da 600 righe per millimetro?
>>> soluzione
$\lambda = 1{,}667\ \mu\text{m} \cdot \sin 23{,}2° \approx 657$ nm.
:::

## Che cosa fece la spedizione {#spedizione}

Con lo strumento tarato, la prima spedizione registrò lo spettro della luce della stella, attraversato da righe scure dove gli elementi della sua atmosfera assorbono la luce, e scelse per le serre lampade con righe nelle bande di luce che le piante del pianeta assorbono meglio. Il quaderno riporta anche lo spettro di un'aurora osservata dal campo: una riga verde e una rossa intense, che i coloni attribuirono provvisoriamente a gas dell'alta atmosfera eccitati dalle particelle della stella, in attesa di analisi più accurate.

## Righe e onde {#onde}

Tommaso nota che il reticolo è la prova più diretta che la luce è un'onda: nessun modello di particelle che viaggiano in linea retta spiegherebbe perché luce di colore diverso esca dal reticolo ad angoli diversi, secondo una legge che contiene la lunghezza d'onda e la distanza fra le righe. La stessa misura, però, dice qualcosa di più. Le righe del mercurio sono sottili e ben separate: gli atomi del gas emettono soltanto certe lunghezze d'onda, una per ogni salto fra livelli d'energia. È un indizio che la luce e la materia si scambiano energia a pacchetti, e sarà il punto di partenza del percorso sui fotoni.

## Riassunto {#riassunto}

In un reticolo con passo $d$ le onde provenienti dalle righe si rinforzano nelle direzioni in cui $d\sin\theta = m\lambda$. Gli angoli misurati per la lampada a vapori di mercurio danno lunghezze d'onda entro qualche decimo di nanometro dai valori delle tabelle, compatibili con l'incertezza di lettura; il secondo ordine dà una misura più precisa. Il potere risolutivo del reticolo, $mN$, permette di separare la coppia di righe gialle distanti 2,1 nm purché siano illuminate almeno 275 righe.

## Domande di controllo {#controllo}

::: esercizio La riga rossa [base]
Una riga rossa compare nel primo ordine a 23,0° con lo stesso reticolo. Quale lunghezza d'onda ha?
>>> soluzione
$\lambda = 1{,}667\ \mu\text{m} \cdot \sin 23{,}0° \approx 651$ nm.
:::

::: esercizio L'ordine massimo [medio]
Fino a quale ordine si può osservare la riga verde da 546 nm con questo reticolo?
>>> soluzione
Serve $\sin\theta = m\lambda/d \leq 1$, cioè $m \leq 1667/546 \approx 3{,}05$: si arriva al terzo ordine.
:::

::: esercizio Il reticolo più fitto [medio]
Con un reticolo da 1200 righe per millimetro, a quale angolo compare la riga verde nel primo ordine?
>>> soluzione
$d = 0{,}833$ µm e $\sin\theta = 0{,}546/0{,}833 \approx 0{,}655$: $\theta \approx 40{,}9°$, lo stesso angolo del secondo ordine del reticolo da 600 righe.
:::
