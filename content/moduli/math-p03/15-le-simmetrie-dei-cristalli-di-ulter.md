---
id: m15
titolo: Le simmetrie dei cristalli di Ulter
sottotitolo: Un ponte fra i numeri complessi e la cristallografia; il reticolo degli atomi come insieme di punti del piano, le rotazioni come moltiplicazioni per radici dell'unità, la prova che un reticolo ammette soltanto rotazioni di ordine 1, 2, 3, 4 e 6, e la scoperta dei quasicristalli
tipo: ponte
livello: applica
minuti: 40
luogo: raro:cristalli
concetti: radici n-esime e radici dell'unità; forma polare e prodotto come rotazione; numeri complessi e piano complesso; modulo, coniugato e divisione
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Il prodotto cambia scala e direzione» e «Potenze, radici e poligoni regolari»; teorema di restrizione cristallografica; simmetria del gesso, monoclino con gruppo puntuale 2/m; D. Shechtman, osservazione dell'8 aprile 1982, articolo con I. Blech, D. Gratias e J. W. Cahn in Physical Review Letters (novembre 1984), premio Nobel per la chimica 2011
---
## Cristalli lunghi come un modulo {#cristalli}

I Cristalli di Ulter sono prismi di gesso lunghi fino a quindici metri, venuti alla luce quando l'erosione ha aperto la cavità in cui erano cresciuti. Si formarono in centinaia di migliaia di anni, immersi in acqua satura di solfato di calcio a una temperatura quasi costante e inferiore a circa 58 °C, la soglia sotto la quale il gesso è più stabile dell'anidrite. Le loro facce piane seguono i piani del reticolo degli atomi. All'aperto, senza aria e a {{Tc|0}} gradi, si consumano molto lentamente. Ottavina Bartolozzi accompagna la classe di Smeralda Ricciotti fra i cristalli e pone una domanda: perché in natura si trovano cristalli con sezioni a tre, quattro e sei lati, e nessun cristallo con una simmetria a cinque lati?

Smeralda risponde che la risposta è un teorema, e che i numeri complessi permettono di dimostrarlo in poche righe.

## Il reticolo come insieme di complessi {#reticolo}

In un piano perpendicolare a un asse del cristallo, i punti che si ripetono uguali formano un reticolo: tutte le combinazioni $ma+nb$, con $m$ e $n$ interi, di due vettori $a$ e $b$ non allineati. Scrivendo i punti come numeri complessi, il reticolo quadrato con lato 1 è l'insieme dei numeri $m+ni$, e una rotazione di un quarto di giro attorno all'origine è la moltiplicazione per $i$. Poiché $i\,(m+ni)=-n+mi$, il risultato ha ancora coordinate intere: la rotazione manda il reticolo in sé stesso, ed è una simmetria di ordine 4, perché quattro quarti di giro riportano ogni punto al suo posto.

Il reticolo esagonale, quello di un pavimento di triangoli equilateri, è l'insieme dei numeri $m+n\omega$, con $\omega=e^{2\pi i/3}=-\tfrac12+i\tfrac{\sqrt3}2$. Una rotazione di 60° è la moltiplicazione per $e^{i\pi/3}=\tfrac12+i\tfrac{\sqrt3}2$, e Dalila Giacomazzi nota che questo numero è $1+\omega$, quindi un punto del reticolo. Il prodotto di due punti del reticolo esagonale è ancora un punto del reticolo, perché $\omega^2=-1-\omega$. La rotazione di 60° è dunque una simmetria, di ordine 6. Le sue potenze danno le rotazioni di 120° e di 180°, di ordine 3 e 2.

## Perché il cinque manca {#restrizione}

Smeralda enuncia il teorema: un reticolo del piano può avere come simmetrie soltanto rotazioni di ordine 1, 2, 3, 4 o 6. La prima dimostrazione usa la lunghezza. Si sceglie un punto del reticolo diverso dall'origine e più vicino possibile a essa; scegliendo l'unità di misura, si può supporre che sia il numero 1. Se la rotazione di angolo $2\pi/n$ attorno all'origine, cioè la moltiplicazione per $\zeta=e^{2\pi i/n}$, è una simmetria, anche $\zeta$ appartiene al reticolo, e con lui la differenza $1-\zeta$, perché la differenza di due punti del reticolo è un punto del reticolo. Il modulo di questa differenza è la corda di un arco di $2\pi/n$ sulla circonferenza di raggio 1:
$$|1-\zeta|=2\sin\frac{\pi}{n}.$$
Per $n=6$ vale esattamente 1; per $n\ge7$ è minore di 1, e si avrebbe un punto del reticolo più vicino all'origine di quello scelto, una contraddizione. Restano da escludere i casi fino a 6 che non compaiono nell'elenco, cioè soltanto $n=5$. Qui si usa $\zeta^2$, la rotazione di 144°: il punto $1+\zeta^2$ appartiene al reticolo e ha modulo
$$|1+\zeta^2|=2\cos72^\circ\approx0{,}618,$$
ancora minore di 1. Anche la simmetria di ordine 5 porta a una contraddizione.

## Una seconda strada: la traccia {#traccia}

Dalila, come sempre, vuole una seconda dimostrazione. Smeralda la costruisce con le matrici. Una rotazione che manda il reticolo in sé stesso manda $a$ e $b$ in combinazioni intere di $a$ e $b$, e nella base $a$, $b$ è descritta da una matrice a coefficienti interi. La somma degli elementi sulla diagonale, la traccia, è quindi un intero. La traccia, però, resta la stessa in ogni base, e nella base solita di due vettori perpendicolari di lunghezza 1 la rotazione di angolo $\theta$ ha matrice
$$\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix},$$
la stessa che descrive la moltiplicazione per $e^{i\theta}$, con traccia $2\cos\theta$. Deve dunque essere $2\cos\theta\in\{-2,-1,0,1,2\}$, cioè $\theta$ uguale a 180°, 120°, 90°, 60° o 0°: ordini 2, 3, 4, 6 e 1. Per il pentagono $2\cos72^\circ\approx0{,}618$ e per l'ottagono $2\cos45^\circ=\sqrt2$, due numeri che cadono fra gli interi. Le due prove usano due proprietà diverse dei reticoli, la distanza minima fra i punti e le coordinate intere, e arrivano allo stesso elenco.

Ottavina osserva che i cristalli sono oggetti a tre dimensioni. Smeralda spiega che il teorema vale anche nello spazio: una rotazione attorno a un asse che manda un reticolo tridimensionale in sé stesso ha una matrice a coefficienti interi in una base del reticolo, con traccia $1+2\cos\theta$, e la traccia deve ancora essere un intero. Le possibilità sono di nuovo gli ordini 1, 2, 3, 4 e 6. I cristallografi classificano infatti le forme dei cristalli in famiglie costruite soltanto con questi assi di rotazione.

## Il gesso e la sua simmetria {#gesso}

Ottavina mostra un frammento caduto da uno dei cristalli. Il gesso appartiene al sistema monoclino: la sua cella elementare ha due spigoli perpendicolari a un terzo e un angolo obliquo fra gli altri due. La sua simmetria, indicata con $2/m$, comprende una rotazione di mezzo giro attorno a un asse e un piano di riflessione perpendicolare all'asse. Ruotando il frammento di 180° attorno a quell'asse, le facce ritornano nella stessa disposizione. L'ordine 2 è il più modesto fra quelli permessi, e il teorema lo include. Dalila osserva che la riflessione si descrive con il coniugato, che inverte l'orientamento, e che nessuna moltiplicazione per un complesso la produce: per descrivere tutte le simmetrie dei cristalli servono anche le riflessioni.

## Cristalli impossibili {#quasicristalli}

Smeralda racconta che l'8 aprile 1982 Dan Shechtman, studiando una lega di alluminio e manganese raffreddata molto rapidamente, osservò al microscopio elettronico una figura di diffrazione con simmetria di ordine 10, che rivelava una struttura con assi di ordine 5. Secondo il teorema era impossibile per un cristallo. Shechtman faticò a convincere i colleghi, e l'articolo che descriveva la scoperta fu pubblicato soltanto nel novembre 1984. La spiegazione arrivò dai quasicristalli: solidi ordinati in cui gli atomi seguono regole precise senza ripetersi periodicamente. Il teorema resta vero, perché vale per i reticoli, cioè per strutture che si ripetono uguali con una traslazione; i quasicristalli sfuggono proprio a questa ipotesi. Nel 2011 Shechtman ricevette il premio Nobel per la chimica.

## Che cosa resta {#bilancio}

Un reticolo del piano, scritto come insieme di numeri complessi, ammette come simmetrie soltanto le moltiplicazioni per radici dell'unità di ordine 1, 2, 3, 4 o 6. Lo dimostrano la distanza minima fra i punti, con la corda $|1-\zeta|=2\sin(\pi/n)$, e l'interezza della traccia, $2\cos\theta$. I cristalli periodici, come il gesso, rispettano questo elenco; i quasicristalli mostrano simmetrie di ordine 5 perché rinunciano alla periodicità.

## Domande di controllo {#controllo}

::: esercizio Il reticolo quadrato [base]
Verifica che la moltiplicazione per $i$ manda il punto $3+2i$ in un punto del reticolo quadrato, e che quattro moltiplicazioni lo riportano al suo posto.
>>> soluzione
$i(3+2i)=-2+3i$, $i(-2+3i)=-3-2i$, $i(-3-2i)=2-3i$, $i(2-3i)=3+2i$: tutti con coordinate intere, e dopo quattro passi si torna al punto iniziale.
:::

::: esercizio La corda dell'ottagono [medio]
Calcola $|1-\zeta|$ per $\zeta=e^{2\pi i/8}$ e spiega perché esclude la simmetria di ordine 8.
>>> soluzione
$|1-\zeta|=2\sin(\pi/8)=2\sin22{,}5^\circ\approx0{,}765$, minore di 1: il reticolo conterrebbe un punto più vicino all'origine del punto più vicino scelto, una contraddizione.
:::

::: esercizio La traccia del reticolo esagonale [medio]
Nella base $1$, $\omega$ del reticolo esagonale, la moltiplicazione per $1+\omega$ manda $1$ in $1+\omega$ e $\omega$ in $\omega+\omega^2=-1$. Scrivi la matrice e calcola la traccia.
>>> soluzione
Le colonne sono le coordinate delle immagini: $(1;1)$ e $(-1;0)$. La matrice è $\begin{pmatrix}1&-1\\1&0\end{pmatrix}$, con traccia 1, uguale a $2\cos60^\circ$.
:::
