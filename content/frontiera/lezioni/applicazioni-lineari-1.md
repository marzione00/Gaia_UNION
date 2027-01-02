---
unit: applicazioni-lineari-1
titolo: Applicazioni lineari e matrici
sottotitolo: Dalla tabella di numeri al movimento del piano
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Trasformazione di un carattere tipografico
Un programma di grafica trasforma una lettera dritta in una lettera inclinata, poi la allarga, la ruota, la proietta come un'ombra. Il disegno contiene migliaia di punti. Occorre una regola diversa per ciascuno, oppure basta sapere dove finiscono pochissimi punti per conoscere la sorte di tutti gli altri?
:::

Ne bastano due, nel piano. La ragione è che queste trasformazioni rispettano le somme e i multipli: se un punto è due passi in una direzione e uno in un'altra, la sua immagine è due volte l'immagine del primo passo più l'immagine del secondo. Una matrice è l'elenco delle immagini dei passi fondamentali, e il resto segue.

## L'idea in parole {#idea}

::: idea Le colonne dicono dove vanno le frecce della base
La prima colonna di una matrice è il punto in cui finisce la freccia $(1,0)$, la seconda quello in cui finisce $(0,1)$. Ogni altro punto è fatto di copie di queste due frecce, e la sua immagine è fatta delle stesse copie delle frecce trasformate. Per leggere una matrice conviene quindi guardare le colonne e immaginare la griglia che si deforma insieme a loro.
:::

Si può pensare a una rete da pesca stesa per terra. Spostando due soli nodi vicini all'origine, e chiedendo che le maglie restino tutte uguali fra loro, la posizione di ogni altro nodo è decisa.

L'analogia ha due limiti.

- Una rete vera si può strappare o incurvare. Le trasformazioni lineari mandano rette in rette, oppure in un punto, e conservano il parallelismo.
- Una rete si può trascinare altrove. Una trasformazione lineare tiene sempre ferma l'origine, e una traslazione richiede un accorgimento in più.

## L'esperimento guidato {#esperimento}

::: previsione Matrice dalle immagini delle frecce
Si vuole una trasformazione che lasci ferma la freccia $(1,0)$ e porti $(0,1)$ in $(1,1)$. Che cosa succede al punto $(2,3)$?
( ) Resta in $(2,3)$.
( ) Va in $(3,4)$, perché si aggiunge $(1,1)$.
(x) Va in $(5,3)$.
( ) Va in $(2,5)$.
>>> esito
$(2,3)=2(1,0)+3(0,1)$, quindi l'immagine è $2(1,0)+3(1,1)=(5,3)$. La matrice è $\begin{pmatrix}1&1\\0&1\end{pmatrix}$, uno scorrimento: ogni punto si sposta in orizzontale di una quantità uguale alla propria altezza. È la trasformazione che produce il corsivo.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[1,1],[0,1]]}
---
Muovi il cursore da zero a uno per vedere la deformazione nascere. Scegli poi gli esempi pronti, uno alla volta, e prima di guardare il disegno leggi le colonne e prevedi dove andrà la F.
:::

Alcune regolarità valgono per tutte le matrici. L'origine resta ferma. Le linee della griglia restano dritte, parallele e a distanze uguali. I quadratini diventano parallelogrammi tutti uguali, e il rapporto fra le aree è lo stesso ovunque: è il valore assoluto del determinante. Quando le due colonne stanno sulla stessa retta la griglia si riduce a una linea, e la F diventa irriconoscibile, perché punti diversi hanno finito per sovrapporsi.

## Il formalismo {#formalismo}

::: definizione Applicazione lineare
Una funzione $T:V\to W$ fra spazi vettoriali è **lineare** se per ogni $\vect{u},\vect{v}$ in $V$ e ogni numero $c$ vale $T(\vect{u}+\vect{v})=T(\vect{u})+T(\vect{v})$ e $T(c\,\vect{v})=c\,T(\vect{v})$.
:::

In parole: trasformare e poi sommare dà lo stesso risultato di sommare e poi trasformare. Con $c=0$ si trova $T(\vect{0})=\vect{0}$, che è un controllo rapido: una funzione che sposta l'origine non può essere lineare.

::: legge Rappresentazione matriciale
Ogni applicazione lineare $T:\mathbb{R}^n\to\mathbb{R}^m$ è il prodotto per una e una sola matrice $A$ di dimensione $m\times n$: $T(\vect{x})=A\vect{x}$. La colonna $j$ di $A$ è $T(\vect{e}_j)$.
:::

::: lettura Dove finiscono le frecce della base
{"w":480,"h":240,"items":[{"t":"line","p":[40,176,40,50],"c":"muted","w":1},{"t":"line","p":[40,176,166,176],"c":"muted","w":1},{"t":"line","p":[82,176,82,50],"c":"muted","w":1},{"t":"line","p":[40,134,166,134],"c":"muted","w":1},{"t":"line","p":[124,176,124,50],"c":"muted","w":1},{"t":"line","p":[40,92,166,92],"c":"muted","w":1},{"t":"line","p":[166,176,166,50],"c":"muted","w":1},{"t":"line","p":[40,50,166,50],"c":"muted","w":1},{"t":"line","p":[250,176,334,92],"c":"muted","w":1},{"t":"line","p":[250,176,376,176],"c":"muted","w":1},{"t":"line","p":[292,176,376,92],"c":"muted","w":1},{"t":"line","p":[292,134,418,134],"c":"muted","w":1},{"t":"line","p":[334,176,418,92],"c":"muted","w":1},{"t":"line","p":[334,92,460,92],"c":"muted","w":1},{"t":"line","p":[376,176,460,92],"c":"muted","w":1},{"t":"arrow","p":[40,176,82,176],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[40,176,40,134],"c":"force2","w":3.4,"parte":"b"},{"t":"circle","p":[124,134,6],"c":"accent","parte":"x"},{"t":"text","p":[61.0,198],"s":"e₁","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[22,159.0],"s":"e₂","size":17,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[128,122],"s":"x","size":18,"i":true,"c":"accent","parte":"x"},{"t":"arrow","p":[178,112,232,112],"c":"ax","w":2.6},{"t":"text","p":[205,100],"s":"T","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[250,176,292,176],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[250,176,292,134],"c":"force2","w":3.4,"parte":"b"},{"t":"circle","p":[376,134,6],"c":"accent","parte":"x"},{"t":"text","p":[275.0,198],"s":"T(e₁)","size":16,"i":true,"c":"force","parte":"a"},{"t":"text","p":[251.0,141.0],"s":"T(e₂)","size":16,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[388,122],"s":"T(x)","size":17,"i":true,"c":"accent","parte":"x"},{"t":"text","p":[104,226],"s":"x = 2 e₁ + 1 e₂","size":15,"i":true,"c":"accent","parte":"x"},{"t":"text","p":[344,226],"s":"T(x) = 2 T(e₁) + 1 T(e₂)","size":15,"i":true,"c":"accent","parte":"x"}]}
---
$$T(\parte{x}{x_1},\parte{x}{x_2})=\parte{x}{x_1}\,\parte{a}{T(\vect{e}_1)}+\parte{x}{x_2}\,\parte{b}{T(\vect{e}_2)}$$

[a] $T(\vect{e}_1)$ : la prima colonna: l'immagine di $(1,0)$
[b] $T(\vect{e}_2)$ : la seconda colonna: l'immagine di $(0,1)$
[x] $x_1,\;x_2$ : le coordinate del punto, che restano le stesse nella ricetta
:::

Le trasformazioni del piano più usate si riconoscono dalle colonne.

| Trasformazione | Matrice | Determinante |
|---|---|---|
| rotazione di $\theta$ in senso antiorario | $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ | $1$ |
| riflessione rispetto all'asse $x$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | $-1$ |
| ingrandimento di fattori $a$ e $b$ lungo gli assi | $\begin{pmatrix}a&0\\0&b\end{pmatrix}$ | $ab$ |
| scorrimento orizzontale | $\begin{pmatrix}1&k\\0&1\end{pmatrix}$ | $1$ |
| proiezione sull'asse $x$ | $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ | $0$ |

Combinando queste cinque azioni se ne ottengono molte altre, e il prodotto fra matrici è costruito apposta per descrivere «prima una, poi l'altra». Una rotazione seguita da una riflessione, per esempio, è di nuovo una riflessione, rispetto a un'altra retta. Vale la pena di verificarlo nel laboratorio, dove il segno del determinante racconta il resto: $1\cdot(-1)=-1$, quindi la F deve apparire allo specchio.

Le dimensioni possono anche cambiare. Una matrice $2\times 3$ porta lo spazio nel piano, come fa una macchina fotografica; una $3\times 2$ porta il piano nello spazio, come un foglio appoggiato di traverso in una stanza.

::: approfondimento Linearizzazione
La gittata di un proiettile, la crescita di una popolazione, il riscaldamento di un filo sono descritti da funzioni curve, prive delle due proprietà della definizione. Se però ci si limita a piccole variazioni attorno a un punto, ogni funzione regolare si comporta quasi come un'applicazione lineare, e la matrice che la descrive raccoglie le derivate. È lo stesso motivo per cui la Terra appare piatta in un campo di calcio. L'algebra lineare serve quindi anche dove le leggi sono curve: si lavora su un tratto piccolo, si risolve il problema lineare, si avanza, e si ricomincia.
:::

## Le dimostrazioni {#dimostrazione}

**Esiste una matrice.** Sia $T$ lineare e $\vect{x}=x_1\vect{e}_1+\dots+x_n\vect{e}_n$. Applicando le due proprietà della definizione un addendo alla volta,

$$T(\vect{x})=x_1T(\vect{e}_1)+\dots+x_nT(\vect{e}_n).$$

Il secondo membro è il prodotto della matrice con colonne $T(\vect{e}_1),\dots,T(\vect{e}_n)$ per il vettore $\vect{x}$, per la definizione stessa di prodotto matrice per vettore.

**È unica.** Se $A\vect{x}=B\vect{x}$ per ogni $\vect{x}$, scegliendo $\vect{x}=\vect{e}_j$ si trova che la colonna $j$ di $A$ è uguale alla colonna $j$ di $B$. Quindi $A=B$. $\square$

**Le rette vanno in rette.** Una retta è l'insieme dei punti $\vect{p}+t\vect{v}$, con $\vect{v}\neq\vect{0}$ e $t$ reale. La sua immagine è $T(\vect{p})+tT(\vect{v})$: una retta se $T(\vect{v})\neq\vect{0}$, un punto altrimenti. Due rette parallele hanno la stessa $\vect{v}$, quindi anche le immagini hanno la stessa direzione. $\square$

## Esempi svolti {#esempi}

::: esempio Matrice di una rotazione di 90 gradi
Trovare la matrice della rotazione di $90°$ in senso antiorario, e quella di $30°$.

**Novanta gradi.** $(1,0)$ va in $(0,1)$, e $(0,1)$ va in $(-1,0)$. In colonna: $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

**Trenta gradi.** $(1,0)$ va in $(\cos 30°,\sin 30°)=\left(\tfrac{\sqrt3}{2},\tfrac12\right)$. La freccia $(0,1)$ sta sempre un quarto di giro più avanti, quindi va in $\left(-\tfrac12,\tfrac{\sqrt3}{2}\right)$.

**Un punto.** $(2,0)$ ruotato di $30°$ diventa $(\sqrt3,1)$: la distanza dall'origine è $\sqrt{3+1}=2$, come prima.
:::

::: esempio Verifica di linearità
Quali sono lineari: $f(x,y)=(x+2y,\;3x)$; $g(x,y)=(x+1,\;y)$; $h(x,y)=(xy,\;y)$?

**La prima.** Ogni componente è una somma di multipli delle coordinate: $f$ è il prodotto per $\begin{pmatrix}1&2\\3&0\end{pmatrix}$, quindi è lineare.

**La seconda.** $g(0,0)=(1,0)$: l'origine si sposta, e $g$ è una traslazione.

**La terza.** Tiene ferma l'origine, e però $h(2,2)=(4,2)$ mentre $2h(1,1)=(2,2)$. Il controllo sull'origine può scartare, e per confermare serve la definizione.
:::

::: esempio Matrice di una produzione
Una sartoria usa $2$ metri di stoffa e $3$ ore per una giacca, $1$ metro e $1$ ora per una camicia. L'ordine $(g,c)$ diventa materiale e lavoro.

**La matrice.** Le colonne sono i fabbisogni di un capo: $\begin{pmatrix}2&1\\3&1\end{pmatrix}$.

**Un ordine.** Per $5$ giacche e $8$ camicie: $5(2,3)+8(1,1)=(18,23)$, cioè $18$ metri e $23$ ore.

**L'ipotesi nascosta.** Dire che la funzione è lineare significa che due ordini insieme costano la somma dei costi. Uno sconto sulla quantità, o un'ora fissa per preparare la macchina, romperebbe questa proprietà.
:::

::: esempio Proiezione obliqua
Il sole è inclinato, e l'ombra di un punto a quota $z$ si sposta di $\tfrac12z$ verso est rispetto alla verticale. Dove cade l'ombra di $(x,y,z)$, e con quale matrice?

**Le tre frecce.** I punti sul pavimento coincidono con la propria ombra, quindi $(1,0,0)$ va in $(1,0)$ e $(0,1,0)$ in $(0,1)$. Il punto $(0,0,1)$, a un metro di altezza, proietta l'ombra in $\left(\tfrac12,0\right)$.

**La matrice.** $\begin{pmatrix}1&0&\tfrac12\\0&1&0\end{pmatrix}$, due righe e tre colonne: dallo spazio al pavimento.

**Che cosa si perde.** La cima di un palo in $(0,0,2)$ e un sasso in $(1,0,0)$ hanno la stessa ombra, $(1,0)$. Tutti i punti di uno stesso raggio di sole si sovrappongono. La prossima lezione studia proprio questa perdita: quali vettori spariscono, e quanto resta dopo la trasformazione.
:::

## Gli errori tipici {#errori}

::: errore Retta non passante per l'origine
La funzione $y=3x+2$ ha per grafico una retta, e però $f(0)=2$. Nel senso di questa lezione è lineare soltanto $y=mx$; con un termine costante si parla di funzione **affine**.
:::

::: errore Immagini disposte per righe
Se $T(\vect{e}_1)=(1,3)$ e $T(\vect{e}_2)=(2,0)$, la matrice è $\begin{pmatrix}1&2\\3&0\end{pmatrix}$. Scrivendo le immagini in riga si ottiene la trasposta, che descrive un'altra trasformazione.
:::

::: errore Conservazione di angoli e lunghezze
Rotazioni e riflessioni li conservano. Una matrice generica conserva il parallelismo e i rapporti fra lunghezze sulla stessa retta, e deforma tutto il resto.
:::

## Esercizi {#esercizi}

::: esercizio Matrice dalle immagini della base canonica [base]
$T$ è lineare, con $T(1,0)=(2,-1)$ e $T(0,1)=(0,3)$. Scrivi la matrice e calcola $T(4,2)$.
>>> soluzione
**La matrice.** $\begin{pmatrix}2&0\\-1&3\end{pmatrix}$.
---
**L'immagine.** $4(2,-1)+2(0,3)=(8,2)$.
:::

::: esercizio Descrizione geometrica di tre matrici [base]
Descrivi a parole l'effetto di $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$, $\begin{pmatrix}0&0\\0&1\end{pmatrix}$.
>>> soluzione
**La prima.** Scambia le due frecce: è la riflessione rispetto alla retta $y=x$.
---
**La seconda.** Rovescia entrambe: è la rotazione di $180°$.
---
**La terza.** Annulla la prima e conserva la seconda: è la proiezione sull'asse $y$.
:::

::: esercizio Matrice da due immagini generiche [medio]
$T$ è lineare, $T(1,1)=(3,1)$ e $T(1,-1)=(1,5)$. Trova la matrice.
>>> soluzione
**La prima freccia.** $(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)$, quindi $T(1,0)=\tfrac12(3,1)+\tfrac12(1,5)=(2,3)$.
---
**La seconda.** $(0,1)=\tfrac12(1,1)-\tfrac12(1,-1)$, quindi $T(0,1)=(1,-2)$.
---
**La matrice.** $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$. Controllo: applicata a $(1,1)$ dà $(3,1)$.
:::

::: esercizio Riflessione rispetto a una retta [medio]
Trova la matrice della riflessione rispetto alla retta che forma un angolo $\theta$ con l'asse $x$.
>>> soluzione
**La prima freccia.** $(1,0)$ sta a un angolo $-\theta$ dalla retta, e la sua immagine a un angolo $+\theta$: finisce nella direzione $2\theta$, in $(\cos2\theta,\sin2\theta)$.
---
**La seconda.** $(0,1)$ ha direzione $90°$, e va in $2\theta-90°$: $(\sin2\theta,-\cos2\theta)$.
---
**La matrice.** $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$, con determinante $-1$. Per $\theta=0$ si ritrova la riflessione rispetto all'asse $x$, per $\theta=45°$ quella rispetto a $y=x$.
:::

::: esercizio Additività e omogeneità [avanzato]
Una funzione $T$ soddisfa $T(\vect{u}+\vect{v})=T(\vect{u})+T(\vect{v})$ per ogni coppia. Dimostra che $T(q\vect{v})=qT(\vect{v})$ per ogni numero razionale $q$.
>>> soluzione
**Gli interi positivi.** $T(2\vect{v})=T(\vect{v}+\vect{v})=2T(\vect{v})$, e per induzione $T(n\vect{v})=nT(\vect{v})$.
---
**Zero e i negativi.** $T(\vect{0})=T(\vect{0}+\vect{0})=2T(\vect{0})$, quindi $T(\vect{0})=\vect{0}$. Da $T(\vect{v})+T(-\vect{v})=\vect{0}$ segue $T(-\vect{v})=-T(\vect{v})$.
---
**Le frazioni.** $nT\!\left(\tfrac1n\vect{v}\right)=T(\vect{v})$, quindi $T\!\left(\tfrac1n\vect{v}\right)=\tfrac1nT(\vect{v})$, e moltiplicando per $m$ si ha il caso $q=\tfrac mn$.
---
**I numeri reali.** Per loro serve un'ipotesi in più, per esempio che $T$ sia continua: ogni reale è limite di razionali.
:::

## Hai capito? {#domande}

::: domanda Significato di una colonna nulla
La prima colonna di una matrice $2\times 2$ è $(0,0)$. Che cosa fa la trasformazione?
( ) Lascia fermo l'asse $x$. | Un vettore fermo avrebbe se stesso come immagine; qui la freccia $(1,0)$ va nell'origine.
(x) Schiaccia l'asse $x$ sull'origine. | $T(x,0)=x\,T(\vect{e}_1)=\vect{0}$.
( ) Manda tutto nell'origine. | La seconda colonna può essere diversa da zero, e allora $(0,1)$ si salva.
:::

::: domanda Determinazione da due immagini
Di una trasformazione lineare del piano si conoscono le immagini di $(1,2)$ e di $(2,4)$. Si può ricostruire tutta la matrice?
(x) No, perché i due vettori sono sulla stessa retta. | La seconda immagine è il doppio della prima e non aggiunge nulla.
( ) Sì, due immagini bastano sempre nel piano. | Bastano quando i due vettori formano una base.
( ) No, perché servono le immagini di $(1,0)$ e $(0,1)$. | Vanno bene le immagini di qualunque base, da cui quelle si ricavano.
:::

::: domanda Dimensioni della matrice associata
Un'applicazione lineare porta vettori con cinque componenti in vettori con due. Che dimensioni ha la sua matrice?
( ) $5\times 2$ | Avrebbe due colonne, cioè le immagini di due soli vettori della base.
(x) $2\times 5$ | Cinque colonne, una per vettore della base di partenza, ciascuna con due componenti.
( ) $5\times 5$ | L'uscita avrebbe cinque componenti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un'applicazione lineare rispetta somme e multipli, e tiene ferma l'origine.
- Le colonne della matrice sono le immagini dei vettori della base.
- Conoscere le immagini di una base basta per conoscere tutto.
- Rette parallele restano parallele, le aree si moltiplicano per $|\det A|$.
- Una matrice $m\times n$ prende $n$ numeri e ne restituisce $m$.
:::

**Prima di questa lezione**: [Composizione di trasformazioni](unit:matrici-e-determinanti-1) e [Combinazioni lineari e indipendenza](unit:spazi-basi-e-dimensione-1).

**Dopo questa lezione**: [Nucleo, immagine e teorema del rango](unit:applicazioni-lineari-2).

**Per approfondire**: S. Lang, *Algebra lineare*, il capitolo sulle applicazioni lineari; T. Needham, *Visual Complex Analysis*, per lo sguardo geometrico sulle trasformazioni del piano.
