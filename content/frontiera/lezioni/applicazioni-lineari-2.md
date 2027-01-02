---
unit: applicazioni-lineari-2
titolo: Nucleo, immagine e teorema del rango
sottotitolo: Il teorema che bilancia informazione conservata e informazione perduta
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Informazione perduta in una proiezione
Una radiografia schiaccia un corpo a tre dimensioni su una lastra piatta. Due oggetti messi uno davanti all'altro si confondono in un'unica macchia. Quanta informazione si perde, esattamente? E quante lastre, prese da direzioni diverse, servono per recuperarla tutta?
:::

La domanda riguarda ogni strumento che misura meno di quanto esista: una fotografia, un sondaggio, un sensore che somma due segnali. Se lo strumento è lineare la risposta è un bilancio esatto. Le dimensioni di partenza si dividono in due parti, quelle che arrivano al risultato e quelle che vengono azzerate, e la somma torna sempre.

## L'idea in parole {#idea}

::: idea Ciò che sparisce e ciò che arriva
Il nucleo di una trasformazione raccoglie i vettori mandati in zero, cioè le direzioni invisibili allo strumento. L'immagine raccoglie tutti i risultati possibili. Se due oggetti differiscono per un elemento del nucleo, lo strumento non li distingue. Più grande è il nucleo, più piccola è l'immagine: ogni dimensione di partenza finisce nell'una o nell'altro.
:::

Un'ombra dà il quadro. Tutti i punti di un raggio di sole cadono nello stesso posto: la direzione del raggio è il nucleo, il pavimento è l'immagine. Lo spazio ha tre dimensioni, il raggio ne occupa una, il pavimento due.

L'analogia ha due limiti.

- Un'ombra vera è bordata e finita. Il nucleo e l'immagine sono sottospazi, estesi senza confini.
- Nell'esempio il pavimento sta dentro lo spazio di partenza. In generale partenza e arrivo sono spazi diversi, e nucleo e immagine vivono in posti separati.

## L'esperimento guidato {#esperimento}

::: previsione Dimensione del nucleo di due misure
Uno strumento riceve tre grandezze $(x,y,z)$ e ne restituisce due: $x+y$ e $y+z$. Quali terne danno lettura $(0,0)$?
( ) Soltanto $(0,0,0)$.
( ) Un numero finito di terne.
(x) Tutti i multipli di $(1,-1,1)$.
( ) Un piano intero di terne.
>>> esito
Dalle due condizioni $x=-y$ e $z=-y$: con $y=-t$ si ha $(t,-t,t)$. È una retta, e il bilancio torna: tre dimensioni in ingresso, due in uscita, una perduta. Aggiungendo a una terna qualsiasi un multiplo di $(1,-1,1)$ le due letture restano identiche.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[2,-1],[-2,1]],"esempi":false}
---
Questa matrice ha le colonne sulla stessa retta. Muovi il cursore e guarda il piano chiudersi. Cerca la direzione che finisce nell'origine: è quella di $(1,2)$. Poi cambia un elemento e osserva il piano riaprirsi.
:::

Tutto il piano si raccoglie sulla retta di $(1,-1)$, che è l'immagine. Il vettore $(1,2)$ va in $(2-2,\,-2+2)=(0,0)$, e con lui tutta la sua retta, che è il nucleo. Se da un punto ci si sposta nella direzione di $(1,2)$, la F di arrivo resta immobile: per la trasformazione quello spostamento non esiste. Una dimensione arriva, una sparisce, e insieme fanno due.

## Il formalismo {#formalismo}

::: definizione Nucleo e immagine
Sia $T:V\to W$ lineare. Il **nucleo** è $\operatorname{Ker}T=\{\vect{v}\in V:\;T(\vect{v})=\vect{0}\}$, sottospazio di $V$. L'**immagine** è $\operatorname{Im}T=\{T(\vect{v}):\;\vect{v}\in V\}$, sottospazio di $W$.
:::

Quando $T$ è il prodotto per una matrice $A$, il nucleo è l'insieme delle soluzioni di $A\vect{x}=\vect{0}$ e l'immagine è lo spazio generato dalle colonne.

::: legge Teorema del rango
Se $V$ ha dimensione finita e $T:V\to W$ è lineare, allora $\dim\operatorname{Ker}T+\dim\operatorname{Im}T=\dim V$.
:::

::: lettura Il bilancio delle dimensioni
{"w":474,"h":206,"items":[{"t":"rect","vuoto":true,"p":[24,40,150,150],"c":"accent","r":14,"parte":"v"},{"t":"rect","vuoto":true,"p":[40,138,118,38],"c":"force3","r":9,"parte":"k"},{"t":"rect","vuoto":true,"p":[40,56,118,70],"c":"force","r":9},{"t":"rect","vuoto":true,"p":[300,40,150,150],"c":"muted","r":14},{"t":"rect","vuoto":true,"p":[316,56,118,70],"c":"force","r":9,"parte":"i"},{"t":"text","p":[99,28],"s":"V","size":20,"i":true,"c":"accent","parte":"v"},{"t":"text","p":[375,28],"s":"W","size":20,"i":true,"c":"muted"},{"t":"text","p":[99,162],"s":"Ker T","size":16,"i":true,"c":"force3","parte":"k"},{"t":"text","p":[375,96],"s":"Im T","size":17,"i":true,"c":"force","parte":"i"},{"t":"text","p":[99,87],"s":"il resto","size":14,"c":"ax"},{"t":"text","p":[99,106],"s":"della base","size":14,"c":"ax"},{"t":"arrow","p":[164,90,308,90],"c":"force","w":3,"parte":"i"},{"t":"arrow","p":[164,157,340,157],"c":"force3","w":3,"parte":"k"},{"t":"circle","p":[352,157,5.5],"c":"force3","parte":"k"},{"t":"text","p":[372,163],"s":"0","size":17,"c":"force3","parte":"k"},{"t":"text","p":[237,80],"s":"T","size":18,"i":true,"c":"force","parte":"i"},{"t":"text","p":[237,147],"s":"T","size":18,"i":true,"c":"force3","parte":"k"}]}
---
$$\parte{k}{\dim\operatorname{Ker}T}+\parte{i}{\dim\operatorname{Im}T}=\parte{v}{\dim V}$$

[v] $\dim V$ : le direzioni indipendenti in ingresso
[k] $\dim\operatorname{Ker}T$ : le direzioni che la trasformazione azzera
[i] $\dim\operatorname{Im}T$ : le direzioni indipendenti che si vedono in uscita, cioè il rango
:::

Una funzione è **iniettiva** quando elementi diversi hanno immagini diverse, **suriettiva** quando ogni elemento dell'arrivo viene raggiunto, **biunivoca** quando è entrambe le cose.

| Proprietà di $T:V\to W$ | Condizione | Che cosa significa per $A\vect{x}=\vect{b}$ |
|---|---|---|
| iniettiva | $\operatorname{Ker}T=\{\vect{0}\}$ | al massimo una soluzione |
| suriettiva | $\dim\operatorname{Im}T=\dim W$ | almeno una soluzione per ogni $\vect{b}$ |
| biunivoca | entrambe, quindi $\dim V=\dim W$ | esattamente una soluzione per ogni $\vect{b}$ |

::: legge Iniettività e suriettività a pari dimensione
Se $\dim V=\dim W$ è finita, un'applicazione lineare è iniettiva esattamente quando è suriettiva.
:::

È una scorciatoia preziosa: per una matrice quadrata, sapere che $A\vect{x}=\vect{0}$ ha la sola soluzione nulla basta a garantire che $A\vect{x}=\vect{b}$ si risolva sempre.

Conviene leggere la tabella anche al contrario. Un sistema con più incognite che equazioni ha sempre un nucleo diverso da zero, quindi le soluzioni, se esistono, sono infinite. Uno con più equazioni che incognite lascia sempre qualche $\vect{b}$ senza soluzione. Bastano le dimensioni della matrice, prima di qualunque calcolo, per sapere quale dei due inconvenienti è inevitabile.

Quando il nucleo è più grande, le soluzioni di $A\vect{x}=\vect{b}$ formano un pacchetto: trovata una soluzione $\vect{p}$, tutte le altre sono $\vect{p}+\vect{k}$, con $\vect{k}$ nel nucleo. Geometricamente è il nucleo stesso, spostato in $\vect{p}$.

::: approfondimento Tomografia
La tomografia risponde alla domanda iniziale mettendo in fila le equazioni. Ogni raggio che attraversa il corpo misura una somma di densità lungo il suo cammino, cioè una riga di una grande matrice $A$. Con una sola direzione il nucleo è enorme: si può spostare materia lungo il raggio senza cambiare la lastra. Ogni nuova direzione aggiunge righe, e il nucleo si restringe. Quando le direzioni sono abbastanza varie il rango raggiunge il numero di celle in cui si è diviso il corpo, e il nucleo si riduce a zero. In pratica se ne prendono centinaia, più del necessario, per attenuare l'effetto degli errori di misura.
:::

## Le dimostrazioni {#dimostrazione}

**Nucleo e immagine sono sottospazi.** Se $T(\vect{u})=T(\vect{v})=\vect{0}$, allora $T(\vect{u}+\vect{v})=\vect{0}$ e $T(c\vect{u})=c\vect{0}=\vect{0}$: le combinazioni restano nel nucleo. Per l'immagine, $T(\vect{u})+T(\vect{v})=T(\vect{u}+\vect{v})$ e $cT(\vect{u})=T(c\vect{u})$ sono ancora immagini di qualcosa. $\square$

**Iniettiva equivale a nucleo nullo.** Se $T$ è iniettiva, soltanto $\vect{0}$ può andare in $\vect{0}$. Viceversa, se $T(\vect{u})=T(\vect{v})$ allora $T(\vect{u}-\vect{v})=\vect{0}$, quindi $\vect{u}-\vect{v}$ sta nel nucleo, che contiene solo $\vect{0}$, e $\vect{u}=\vect{v}$. $\square$

**Il teorema del rango.** Sia $\vect{k}_1,\dots,\vect{k}_p$ una base del nucleo. La si completa a una base di $V$ aggiungendo $\vect{v}_1,\dots,\vect{v}_q$, con $p+q=\dim V$. Mostriamo che $T(\vect{v}_1),\dots,T(\vect{v}_q)$ è una base dell'immagine.

*Generano.* Ogni $\vect{v}$ è $\sum a_i\vect{k}_i+\sum b_j\vect{v}_j$, e la sua immagine è $\sum b_jT(\vect{v}_j)$, perché i termini del nucleo spariscono.

*Sono indipendenti.* Se $\sum b_jT(\vect{v}_j)=\vect{0}$, il vettore $\sum b_j\vect{v}_j$ sta nel nucleo, quindi si scrive $\sum a_i\vect{k}_i$. La differenza $\sum b_j\vect{v}_j-\sum a_i\vect{k}_i=\vect{0}$ è una combinazione nulla di vettori di una base: tutti i coefficienti sono zero, e in particolare i $b_j$. L'immagine ha dunque dimensione $q=\dim V-p$. $\square$

**La scorciatoia.** Con $\dim V=\dim W$: il nucleo è nullo esattamente quando $\dim\operatorname{Im}T=\dim V=\dim W$, cioè quando l'immagine è tutto $W$. $\square$

## Esempi svolti {#esempi}

::: esempio Nucleo e immagine di un'applicazione
Studiare $T(x,y,z)=(x+y,\;y+z,\;x-z)$.

**La riduzione.** $\begin{pmatrix}1&1&0\\0&1&1\\1&0&-1\end{pmatrix}$: con $R_3\leftarrow R_3-R_1$ e poi $R_3\leftarrow R_3+R_2$ l'ultima riga si azzera. Rango $2$.

**Il nucleo.** $y=-z$ e $x=z$: i multipli di $(1,-1,1)$. Dimensione $1$, e $1+2=3$.

**L'immagine.** È generata da $(1,0,1)$ e $(1,1,0)$, ed è il piano $u-v-w=0$: infatti $(x+y)-(y+z)-(x-z)=0$ per ogni ingresso. La terza uscita si ricava dalle prime due.
:::

::: esempio Insieme delle preimmagini
Lo strumento della previsione, $(x+y,\;y+z)$, segna $(5,7)$. Quali ingressi lo hanno prodotto? E quale di loro ha tutte le componenti positive e intere?

**Una soluzione.** Con $y=0$: $(5,0,7)$.

**Tutte.** Si aggiunge il nucleo: $(5+t,\;-t,\;7+t)$.

**Quelle accettabili.** Con $y=-t$ intero positivo e $x=5-y>0$: $y=1,2,3,4$. Si trovano $(4,1,6)$, $(3,2,5)$, $(2,3,4)$, $(1,4,3)$. Qui lo strumento si ferma, e per scegliere serve un'informazione esterna o una terza misura.
:::

::: esempio Derivata come applicazione lineare
La derivata $D:\mathcal P_3\to\mathcal P_3$ è lineare. Quali sono nucleo e immagine?

**Il nucleo.** I polinomi con derivata nulla sono le costanti: dimensione $1$.

**L'immagine.** $D(a+bx+cx^2+dx^3)=b+2cx+3dx^2$: tutti i polinomi di grado al massimo $2$. Dimensione $3$, e $1+3=4=\dim\mathcal P_3$.

**La lettura.** È il motivo della costante $C$ negli integrali indefiniti: le primitive di una funzione sono una soluzione più il nucleo della derivata.
:::

::: esempio Differenza dei canali stereo
Una registrazione stereo ha due segnali, sinistro e destro. Un vecchio altoparlante li riceve sommati: $T(s,d)=\tfrac12(s+d)$, con $s$ e $d$ i valori nello stesso istante. Che cosa può andare perduto?

**Il nucleo.** $s+d=0$: i segnali uguali e opposti, cioè i multipli di $(1,-1)$. Uno strumento registrato con i due canali in opposizione, per dare un effetto di spazio, in cuffia si sente benissimo e nell'altoparlante tace.

**Un uso voluto.** La differenza $s-d$ ha per nucleo i multipli di $(1,1)$, cioè tutto ciò che è identico nei due canali. Di solito al centro c'è la voce: sottraendo i canali si ottiene una base quasi priva di canto.

**Il bilancio.** Ogni operazione conserva una dimensione e ne perde una. Trasmettendo sia la somma sia la differenza si conserva tutto, e chi ha un solo altoparlante ascolta la prima. La radio stereofonica funziona così.
:::

## Gli errori tipici {#errori}

::: errore Nucleo cercato nello spazio di arrivo
Per $T:\mathbb{R}^5\to\mathbb{R}^2$ il nucleo contiene vettori con cinque componenti, l'immagine vettori con due. Confonderli porta a sommare oggetti di natura diversa.
:::

::: errore Teorema del rango con la dimensione di arrivo
La somma delle due dimensioni è quella dello spazio di partenza. Una matrice $2\times 5$ ha nucleo di dimensione almeno $3$, qualunque siano i suoi numeri.
:::

::: errore Iniettività e suriettività in dimensione infinita
Fra tutti i polinomi la derivata è suriettiva, perché ognuno ha una primitiva, e tuttavia manda le costanti in zero. L'equivalenza fra iniettiva e suriettiva richiede dimensione finita.
:::

## Esercizi {#esercizi}

::: esercizio Dimensione del nucleo dal rango [base]
$T:\mathbb{R}^6\to\mathbb{R}^4$ ha immagine di dimensione $3$. Quanto misura il nucleo? $T$ è suriettiva?
>>> soluzione
**Il nucleo.** $6-3=3$.
---
**La suriettività.** L'immagine ha dimensione $3$ dentro $\mathbb{R}^4$: qualche vettore resta irraggiungibile, quindi no.
:::

::: esercizio Nucleo e immagine nel piano [base]
Trova nucleo e immagine di $A=\begin{pmatrix}3&-6\\-1&2\end{pmatrix}$.
>>> soluzione
**Il nucleo.** $3x-6y=0$ dà $x=2y$: la retta di $(2,1)$.
---
**L'immagine.** Le colonne sono $(3,-1)$ e il suo multiplo $-2(3,-1)$: la retta di $(3,-1)$.
---
**Il bilancio.** $1+1=2$.
:::

::: esercizio Applicazione su uno spazio di matrici [medio]
Sulle matrici $2\times 2$ considera $T(M)=M-M^{\mathsf T}$. Trova nucleo, immagine e dimensioni.
>>> soluzione
**Il calcolo.** Per $M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ si ha $T(M)=\begin{pmatrix}0&b-c\\c-b&0\end{pmatrix}$.
---
**Il nucleo.** $b=c$: le matrici simmetriche, dimensione $3$.
---
**L'immagine.** I multipli di $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, dimensione $1$. Il bilancio è $3+1=4$.
:::

::: esercizio Aggiunta di una terza misura [medio]
Allo strumento che misura $x+y$ e $y+z$ si aggiunge un terzo sensore. Quali di queste letture tolgono ogni ambiguità: $x-z$; $x+z$; $x+2y+z$?
>>> soluzione
**Il criterio.** L'ambiguità sta nella direzione $(1,-1,1)$. Il nuovo sensore serve se su di essa dà un valore diverso da zero.
---
**Le prove.** $x-z$ dà $1-1=0$; $x+z$ dà $2$; $x+2y+z$ dà $1-2+1=0$.
---
**La conclusione.** Va bene soltanto $x+z$. Le altre due sono combinazioni delle misure già presenti: la differenza e la somma.
:::

::: esercizio Applicazione di quadrato nullo [avanzato]
$A$ è una matrice $n\times n$ con $A^2=0$. Dimostra che $\operatorname{rg}A\le\tfrac n2$ e trova un esempio in cui vale l'uguaglianza.
>>> soluzione
**L'inclusione.** Se $\vect{y}=A\vect{x}$ sta nell'immagine, $A\vect{y}=A^2\vect{x}=\vect{0}$: quindi $\operatorname{Im}A\subseteq\operatorname{Ker}A$.
---
**Il bilancio.** Con $r=\operatorname{rg}A$ si ha $r\le\dim\operatorname{Ker}A=n-r$, cioè $2r\le n$.
---
**L'esempio.** $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ ha quadrato nullo, $n=2$ e rango $1$.
:::

## Hai capito? {#domande}

::: domanda Compressione lineare e perdita di informazione
Un'applicazione lineare porta $\mathbb{R}^{100}$ in $\mathbb{R}^{30}$. Può essere iniettiva?
( ) Sì, se la matrice è scelta bene. | Il nucleo ha dimensione almeno $70$ per qualsiasi matrice.
(x) No, qualunque sia la matrice. | $\dim\operatorname{Ker}=100-\operatorname{rg}\ge 100-30$. Comprimere si può soltanto se i dati occupano una piccola parte di $\mathbb{R}^{100}$.
( ) Dipende dal determinante. | La matrice è $30\times 100$, e il determinante esiste per matrici quadrate.
:::

::: domanda Differenza di due soluzioni e nucleo
$\vect{p}$ e $\vect{q}$ risolvono entrambi $A\vect{x}=\vect{b}$. Dove sta $\vect{p}-\vect{q}$?
(x) Nel nucleo. | $A(\vect{p}-\vect{q})=\vect{b}-\vect{b}=\vect{0}$.
( ) Nell'immagine. | L'immagine sta nello spazio di arrivo; $\vect{p}-\vect{q}$ appartiene a quello di partenza.
( ) È ancora una soluzione. | Lo sarebbe soltanto se $\vect{b}=\vect{0}$.
:::

::: domanda Matrice quadrata suriettiva
$A$ è $4\times 4$ e $A\vect{x}=\vect{b}$ ha soluzione per ogni $\vect{b}$. Che cosa segue?
( ) Alcuni $\vect{b}$ hanno infinite soluzioni. | Il nucleo ha dimensione $4-4=0$, quindi manca lo spazio per altre soluzioni.
(x) La soluzione è unica per ogni $\vect{b}$. | Suriettiva fra spazi di uguale dimensione finita significa anche iniettiva.
( ) Niente sull'unicità. | Sarebbe così per una matrice con più colonne che righe.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il nucleo è ciò che la trasformazione azzera, l'immagine è ciò che può produrre.
- Le loro dimensioni sommate danno quella dello spazio di partenza.
- Nucleo ridotto a zero significa nessuna ambiguità.
- Tutte le soluzioni di $A\vect{x}=\vect{b}$ sono una di esse più il nucleo.
- Fra spazi di uguale dimensione finita, iniettiva e suriettiva coincidono.
:::

**Prima di questa lezione**: [Applicazioni lineari e matrici](unit:applicazioni-lineari-1) e [Costruzione e cambiamento di base](unit:spazi-basi-e-dimensione-3).

**Dopo questa lezione**: [Matrice associata e cambiamento di base](unit:applicazioni-lineari-3).

**Per approfondire**: S. Axler, *Linear Algebra Done Right*, il capitolo sulle applicazioni lineari; G. Strang, *Introduction to Linear Algebra*.
