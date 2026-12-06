---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un sistema di due equazioni a una retta dei minimi quadrati, con le norme di uno spostamento, un piano protetto dall'incertezza, gli strati di un'immagine, una nuvola di punti, un prodotto massimo e un sistema quasi singolare
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: eliminazione e matrici; determinante come fattore di area; nucleo e insieme delle soluzioni; rango; autovettori e autovalori; regioni ammissibili e convessità; programmazione lineare e certificati; disuguaglianza fra media aritmetica e media geometrica; norme e distanze; mediana e media come scelte ottime; minimi quadrati e proiezione ortogonale; decomposizione ai valori singolari; componenti principali; aritmetica degli intervalli e scelte robuste
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafo «Problemi del percorso» e problemi AV-P02.01–AV-P02.08; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Una parte dei problemi riguarda la colonia {{colonia}} e i luoghi vicini, con dati semplificati. Le grandezze sono indicate con le loro unità quando servono; nei problemi astratti i numeri sono puri. Le misure, le risorse e le immagini dei problemi sono inventate per gli esercizi.

## Come verificare un risultato {#verifica}

La soluzione di un sistema si sostituisce nelle equazioni di partenza. Un autovettore si verifica moltiplicandolo per la matrice. Un ottimo di programmazione lineare si verifica con un certificato: una combinazione dei vincoli con moltiplicatori non negativi che dia lo stesso valore. Una retta dei minimi quadrati si verifica controllando che il residuo sia perpendicolare alle colonne del modello, cioè che i suoi prodotti scalari con esse siano nulli. Un intervallo si confronta con qualche valore calcolato in punti scelti, per vedere se è troppo largo.

## Livello base {#base}

::: esercizio Due equazioni [base]
Risolvi per eliminazione $x+y=7$, $2x-y=2$ e verifica la soluzione.
>>> soluzione
Sommando: $3x=9$, $x=3$, $y=4$. Verifica: $3+4=7$, $6-4=2$.
:::

::: esercizio Un parallelogramma [base]
Calcola l'area del parallelogramma costruito sui vettori $(3;1)$ e $(1;2)$, e dì se i due vettori formano una base del piano.
>>> soluzione
Il determinante vale $3\cdot2-1\cdot1=5$: area 5. Essendo diverso da zero, i vettori sono indipendenti e formano una base.
:::

::: esercizio Tre norme [base]
Calcola la norma euclidea, quella della somma dei valori assoluti e quella del massimo per lo spostamento $(-6;8)$.
>>> soluzione
$\sqrt{36+64}=10$, $6+8=14$, $\max(6;8)=8$.
:::

::: esercizio Mediana e media [base]
Cinque campioni di ghiaccio hanno masse 2, 3, 3, 4 e 18 kg. Calcola mediana e media, e spiega quale delle due descrive meglio un campione tipico.
>>> soluzione
Mediana 3 kg, media 6 kg. La mediana resiste al campione di 18 kg, che la media segue: per un campione tipico la mediana è più rappresentativa.
:::

::: esercizio L'area di una lastra [base]
Una lastra di ghiaccio ha lati fra 4,9 e 5,1 m e fra 2,9 e 3,1 m. Fra quali valori sta la sua area?
>>> soluzione
Fra $4{,}9\cdot2{,}9=14{,}21$ e $5{,}1\cdot3{,}1=15{,}81$ m².
:::

## Livello medio {#medio}

::: esercizio Un piano di soluzioni [medio]
Descrivi tutte le soluzioni di $x+2y-z=4$, $2x+4y-2z=8$. Qual è il rango della matrice dei coefficienti? Quante direzioni libere ha l'insieme delle soluzioni?
>>> soluzione
La seconda equazione è il doppio della prima: rango 1. Con $y=s$ e $z=t$ liberi, $x=4-2s+t$: le soluzioni sono $(4;0;0)+s\,(-2;1;0)+t\,(1;0;1)$, con $3-1=2$ direzioni libere.
:::

::: esercizio Due autovettori [medio]
Verifica che $(1;1)$ e $(1;-2)$ sono autovettori di $\begin{pmatrix}4&1\\2&3\end{pmatrix}$ e trova gli autovalori.
>>> soluzione
$(4+1;\,2+3)=(5;5)=5\,(1;1)$, autovalore 5. $(4-2;\,2-6)=(2;-4)=2\,(1;-2)$, autovalore 2.
:::

::: esercizio Un ottimo con il suo certificato [medio]
Rendi massimo $5x+4y$ con $x+y\le5$, $2x+y\le8$, $x\ge0$, $y\ge0$, e certifica il risultato.
>>> soluzione
Vertici $(0;0)$, $(4;0)$, $(3;2)$, $(0;5)$, con valori 0, 20, 23, 20: l'ottimo è $(3;2)$. Con moltiplicatori 3 e 1: $3\,(x+y)+(2x+y)=5x+4y\le15+8=23$.
:::

::: esercizio Una retta per tre punti [medio]
Trova la retta $y=a+bx$ dei minimi quadrati per i punti $(0;1)$, $(1;3)$, $(2;4)$ e verifica che il residuo è perpendicolare alle colonne $(1;1;1)$ e $(0;1;2)$.
>>> soluzione
Equazioni normali: $3a+3b=8$, $3a+5b=11$, quindi $b=1{,}5$ e $a=\tfrac76$. Residui $-\tfrac16$, $\tfrac13$, $-\tfrac16$: la somma è 0, e la somma pesata con 0, 1, 2 è $\tfrac13-\tfrac13=0$.
:::

::: esercizio Un piano protetto [medio]
Con $x+y\le8$ e $ax+y\le12$, dove $a$ è noto soltanto fra 1 e 3, e $x$, $y$ positivi o nulli, trova il massimo di $3x+2y$ nel caso nominale $a=2$ e nel caso protetto per ogni $a$ ammesso.
>>> soluzione
Nominale: vertici $(6;0)$, $(4;4)$, $(0;8)$ con valori 18, 20, 16: ottimo 20. Protetto, con $3x+y\le12$: vertici $(4;0)$, $(2;6)$, $(0;8)$ con valori 12, 18, 16: ottimo 18. La protezione costa 2.
:::

## Livello avanzato {#avanzato}

::: esercizio Gli strati di un'immagine [avanzato]
Un'immagine di 60 righe per 80 colonne ha valori singolari non nulli 9, 3 e 1. Calcola, per i ranghi 1 e 2, la quota di energia conservata, l'errore di Frobenius e il numero di valori da memorizzare.
>>> soluzione
Energia totale $81+9+1=91$. Rango 1: $81/91\approx89\%$, errore $\sqrt{10}\approx3{,}16$, $1\cdot(60+80+1)=141$ valori. Rango 2: $90/91\approx98{,}9\%$, errore 1, 282 valori, contro 4800 dell'immagine intera.
:::

::: esercizio Una nuvola di sei punti [avanzato]
Per i punti $(3;3)$, $(1;1)$, $(-1;-1)$, $(-3;-3)$, $(1;-1)$, $(-1;1)$, già centrati, trova la prima direzione principale e la quota di dispersione che spiega.
>>> soluzione
$\sum x^2=\sum y^2=22$, $\sum xy=18$. Gli autovettori sono $(1;1)$, con autovalore 40, e $(1;-1)$, con autovalore 4. La prima direzione è a 45° e spiega $40/44\approx91\%$ della dispersione.
:::

::: esercizio Un prodotto massimo [avanzato]
Con $x$, $y$ positivi o nulli e $2x+3y=12$, trova il massimo di $xy$ con la disuguaglianza fra le medie.
>>> soluzione
Applicata a $2x$ e $3y$: $\tfrac{2x+3y}{2}\ge\sqrt{6xy}$, cioè $6\ge\sqrt{6xy}$ e $xy\le6$. L'uguaglianza richiede $2x=3y=6$: $x=3$, $y=2$.
:::

::: esercizio Un intervallo da restringere [avanzato]
Per $x$ in $[1;3]$, calcola $x^2-4x+5$ con le regole degli intervalli applicate termine per termine, e poi con la scrittura $(x-2)^2+1$.
>>> soluzione
Termine per termine: $x^2$ in $[1;9]$, $4x$ in $[4;12]$, quindi $[1-12+5;\,9-4+5]=[-6;10]$. Con il quadrato: $(x-2)^2$ in $[0;1]$, l'espressione in $[1;2]$, che è l'intervallo esatto.
:::

::: esercizio Un sistema quasi singolare [avanzato]
Risolvi $x+2y=3$, $1{,}001x+2y=3{,}001$, poi con il secondo termine noto uguale a 3,002. Calcola il determinante e spiega il risultato.
>>> soluzione
Sottraendo: $0{,}001x=0{,}001$, quindi $(1;1)$. Con 3,002: $0{,}001x=0{,}002$, quindi $(2;\,0{,}5)$. Il determinante vale $2-2{,}002=-0{,}002$: le colonne sono quasi parallele, e un errore di un millesimo nel termine noto sposta la soluzione di un'unità.
:::
