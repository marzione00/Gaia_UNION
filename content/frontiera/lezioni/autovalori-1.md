---
unit: autovalori-1
titolo: Autovettori e autovalori
sottotitolo: Le direzioni che una trasformazione conserva, prima delle formule
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Applicazione ripetuta di una matrice
Un programma di grafica deforma un disegno spostando ogni punto secondo una regola fissa: il punto $(x,y)$ finisce in $(2x+y,\;x+2y)$. Il punto $(1,0)$ va quindi in $(2,1)$. Applicando di nuovo la regola si arriva a $(5,4)$, poi a $(14,13)$, poi a $(41,40)$.

Dove si trova il punto dopo dieci applicazioni? E perché le due coordinate diventano quasi uguali, anche se all'inizio una valeva $1$ e l'altra $0$?
:::

Alla prima domanda si può rispondere con dieci moltiplicazioni. Con mille applicazioni la stessa strada diventa impraticabile a mano, e comunque lascia senza risposta la seconda domanda, che chiede una ragione. Serve un modo di guardare la trasformazione che renda evidente ciò che fa.

Scriviamo la regola come una matrice. I quattro coefficienti occupano una tabella, e applicare la regola significa moltiplicare la tabella per il vettore:

$$A=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x+y\\x+2y\end{pmatrix}.$$

Il problema diventa: che cosa succede quando si moltiplica molte volte per $A$? La risposta sta in poche direzioni speciali del piano, e questa lezione insegna a riconoscerle con gli occhi. Il calcolo sistematico arriva nella lezione seguente.

## L'idea in parole {#idea}

::: idea Quasi tutti girano, qualcuno resta
Una matrice prende un vettore e ne restituisce un altro. Di solito il nuovo vettore è cambiato in due modi insieme: ha un'altra lunghezza e punta in un'altra direzione. Esistono però vettori che la matrice si limita ad allungare, ad accorciare o a ribaltare, lasciandoli sulla retta dove si trovavano. Questi vettori si chiamano **autovettori**, e il fattore che li allunga o li accorcia è il loro **autovalore**.
:::

L'interesse di queste direzioni sta nella semplicità. Lungo un autovettore l'effetto della matrice, con i suoi quattro coefficienti, equivale alla moltiplicazione per un numero solo. Applicare dieci volte la trasformazione significa allora moltiplicare dieci volte per lo stesso numero, cioè elevarlo alla decima.

Un'analogia aiuta a fissare l'immagine. La Terra ruota, e in un'ora quasi ogni punto si sposta. I punti dell'asse, dal Polo Nord al Polo Sud, restano dove sono. Se si conosce l'asse, la rotazione è quasi tutta descritta: manca soltanto l'angolo. Allo stesso modo le direzioni che una matrice conserva ne riassumono il comportamento.

L'analogia ha due limiti, che conviene tenere presenti.

- I punti dell'asse terrestre stanno fermi. Un autovettore può invece allungarsi, accorciarsi o invertire il verso: a restare è la retta su cui giace.
- La Terra ha un asse solo. Una matrice del piano può conservare due direzioni, una, nessuna, oppure tutte.

## L'esperimento guidato {#esperimento}

Il laboratorio mostra un vettore $\vect{v}$ di lunghezza $1$, in azzurro, e la sua immagine $A\vect{v}$, in arancio. Il cerchio tratteggiato contiene tutte le posizioni possibili di $\vect{v}$; la curva arancione contiene tutte le immagini corrispondenti. Prima di toccare qualcosa, formula una previsione.

::: previsione Direzioni invarianti di una matrice
Fai ruotare $\vect{v}$ di un giro intero, con la matrice $A$ del problema. Quante volte $\vect{v}$ e $A\vect{v}$ si troveranno sulla stessa retta?
( ) Mai: una matrice con quattro coefficienti diversi da zero sposta ogni direzione.
( ) Due volte.
(x) Quattro volte.
( ) Sempre, perché la matrice è simmetrica.
>>> esito
Succede quattro volte, a $45°$, $135°$, $225°$ e $315°$. Le direzioni sono però due, perché ogni retta si incontra due volte in un giro: una volta in un verso e una volta nel verso opposto. La prima è la bisettrice $y=x$, dove $A\vect{v}$ è lungo il triplo di $\vect{v}$. La seconda è la bisettrice $y=-x$, dove $A\vect{v}$ coincide con $\vect{v}$.
:::

::: laboratorio autovettori
{"matrice":[[2,1],[1,2]],"angolo":15}
---
Verifica la previsione trascinando la punta di $\vect{v}$, oppure con le frecce della tastiera. Quando i due vettori si allineano, la direzione si accende e compare il valore di $\lambda$.
:::

Tre osservazioni meritano una pausa.

1. Fuori dalle due direzioni speciali l'immagine è ruotata. Sposta $\vect{v}$ a $30°$: l'immagine si avvicina alla bisettrice $y=x$. Accade per qualunque posizione fuori dalle due direzioni speciali, ed è l'indizio che spiega il problema iniziale.
2. Le due direzioni trovate sono perpendicolari. Dipende dal fatto che questa matrice è simmetrica, cioè ha lo stesso numero nei due posti fuori dalla diagonale. Con altre matrici l'angolo cambia.
3. La curva arancione è un'ellisse, e le direzioni speciali sono i suoi assi. Anche questo vale per le matrici simmetriche.

Passiamo allo *scorrimento*, la trasformazione che inclina un quadrato in un parallelogramma, come una pila di fogli spinta di lato.

::: previsione Autovettori di uno scorrimento
Lo scorrimento ha matrice $\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Quante direzioni conserva?
( ) Nessuna.
(x) Una.
( ) Due.
>>> esito
Una sola: quella orizzontale, con autovalore $1$. Ogni foglio scivola lungo sé stesso, quindi un vettore orizzontale resta uguale. Un vettore con una componente verticale viene inclinato, qualunque sia la sua direzione. Una matrice può dunque avere meno direzioni proprie delle due che ci si aspetterebbe nel piano.
:::

::: laboratorio autovettori
{"matrice":[[1,1],[0,1]],"angolo":40}
---
Controlla con la matrice dello scorrimento. Dal menu scegli poi «Rotazione di 90°», che cambia tutte le direzioni, e «Ingrandimento», che le conserva tutte.
:::

## Il formalismo {#formalismo}

::: definizione Autovettore e autovalore
Sia $A$ una matrice quadrata. Un vettore $\vect{v}\neq\vect{0}$ è un **autovettore** di $A$ se esiste un numero $\lambda$ tale che $A\vect{v}=\lambda\vect{v}$. Il numero $\lambda$ è l'**autovalore** associato a $\vect{v}$.
:::

::: lettura L'equazione che definisce tutto
{"w":380,"h":250,"items":[{"t":"line","p":[20,222,364,50],"c":"muted","dash":true},{"t":"arrow","p":[60,202,140,162],"c":"force2","s":"v","off":[-14,-12],"parte":"v"},{"t":"arrow","p":[66,214,306,94],"c":"force","s":"Av","off":[22,16],"parte":"m"},{"t":"poly","pts":[[136,146],[150,112],[176,82],[210,64],[246,58],[278,64]],"c":"accent","parte":"A"},{"t":"arrow","p":[278,64,298,76],"c":"accent","parte":"A"},{"t":"text","p":[196,48],"s":"A","size":18,"c":"accent","i":true,"parte":"A"},{"t":"line","p":[136,154,144,170],"c":"ax","w":2.4,"parte":"l"},{"t":"line","p":[216,114,224,130],"c":"ax","w":2.4,"parte":"l"},{"t":"line","p":[296,74,304,90],"c":"ax","w":2.4,"parte":"l"},{"t":"text","p":[226,176],"s":"λ = 3","size":16,"c":"ax","parte":"l"},{"t":"circle","p":[60,202,3.5],"c":"ax"}]}
---
$$\parte{m}{\parte{A}{A}\,\parte{v}{\vect{v}}}=\parte{l}{\lambda}\,\parte{v}{\vect{v}}$$

Tocca un simbolo, una riga dell'elenco o una parte della figura: si accende ciò che le corrisponde.
[A] $A$ : la matrice, cioè la trasformazione che porta ogni vettore nella sua immagine
[v] $\vect{v}$ : il vettore di partenza, diverso dal vettore nullo
[m] $A\vect{v}$ : l'immagine di $\vect{v}$, che qui cade sulla stessa retta
[l] $\lambda$ : il numero che dice quante volte $\vect{v}$ sta dentro $A\vect{v}$; nella figura tre
:::

A sinistra dell'uguale c'è un prodotto fra una matrice e un vettore, a destra un prodotto fra un numero e un vettore. Sono due operazioni diverse che in generale danno risultati diversi. L'equazione dice che per quel particolare $\vect{v}$ i risultati coincidono.

Il segno e la grandezza di $\lambda$ descrivono che cosa accade lungo la direzione conservata.

| Autovalore | Effetto lungo la direzione |
|---|---|
| $\lambda>1$ | il vettore si allunga |
| $\lambda=1$ | il vettore resta identico |
| $0<\lambda<1$ | il vettore si accorcia |
| $\lambda=0$ | il vettore è schiacciato sull'origine |
| $\lambda<0$ | il vettore inverte il verso, e la sua lunghezza si moltiplica per $\lvert\lambda\rvert$ |

::: nota Perché si esclude il vettore nullo
Per $\vect{v}=\vect{0}$ l'uguaglianza $A\vect{0}=\lambda\vect{0}$ è vera con qualunque $\lambda$. Se il vettore nullo fosse ammesso, ogni numero sarebbe autovalore di ogni matrice e la definizione perderebbe significato. Un autovalore può invece valere zero.
:::

Se $\vect{v}$ è un autovettore, lo è anche ogni suo multiplo $c\vect{v}$ con $c\neq 0$, e l'autovalore resta lo stesso:

$$A(c\vect{v})=c\,A\vect{v}=c\,\lambda\vect{v}=\lambda(c\vect{v}).$$

Il primo passaggio usa la linearità del prodotto, il secondo la definizione, il terzo l'ordine libero nella moltiplicazione fra numeri. Per questo si parla di *direzione* propria: scegliere $(1,1)$ oppure $(5,5)$ per rappresentarla è indifferente.

## La dimostrazione {#dimostrazione}

Il laboratorio ha mostrato matrici che conservano nessuna, una, due oppure tutte le direzioni. Manca il caso di tre, e l'assenza ha una ragione precisa.

::: legge Autovettori nel piano
Sia $A$ una matrice $2\times 2$. Se $A$ conserva tre direzioni diverse, allora $A=\lambda I$ e le conserva tutte.
:::

**Primo passo: due autovettori con direzioni diverse formano una base.** Siano $\vect{v}$ e $\vect{w}$ autovettori con autovalori $\lambda$ e $\mu$, su rette diverse. Due vettori del piano che stanno su rette diverse sono linearmente indipendenti, quindi ogni vettore $\vect{u}$ si scrive in un solo modo come $\vect{u}=a\vect{v}+b\vect{w}$.

**Secondo passo: la terza direzione.** Sia $\vect{u}$ un autovettore, con autovalore $\nu$, su una terza retta. Poiché $\vect{u}$ sta fuori dalle rette di $\vect{v}$ e di $\vect{w}$, i coefficienti $a$ e $b$ sono entrambi diversi da zero. Calcoliamo $A\vect{u}$ in due modi. Per linearità

$$A\vect{u}=a\,A\vect{v}+b\,A\vect{w}=a\lambda\vect{v}+b\mu\vect{w},$$

mentre per la definizione di autovettore

$$A\vect{u}=\nu\vect{u}=a\nu\vect{v}+b\nu\vect{w}.$$

**Terzo passo: il confronto.** La scrittura nella base è unica, perciò i coefficienti coincidono: $a\lambda=a\nu$ e $b\mu=b\nu$. Dividendo per $a$ e per $b$, che sono diversi da zero, si ottiene $\lambda=\nu=\mu$. I due autovettori della base hanno lo stesso autovalore, e allora per ogni vettore $x\vect{v}+y\vect{w}$ vale

$$A(x\vect{v}+y\vect{w})=\lambda x\vect{v}+\lambda y\vect{w}=\lambda(x\vect{v}+y\vect{w}).$$

Dunque $A$ moltiplica ogni vettore per $\lambda$, cioè $A=\lambda I$. $\square$

La stessa tecnica, che consiste nel calcolare una quantità in due modi e confrontare i coefficienti, tornerà nella lezione sul metodo, dove servirà a diagonalizzare una matrice.

## Esempi svolti {#esempi}

::: esempio Autovettori di una proiezione
Trovare autovettori e autovalori della matrice $P$ che proietta ogni vettore, perpendicolarmente, sulla bisettrice $y=x$.

**Da dove partire.** La matrice si può scrivere, ma conviene ragionare sulla figura: cerchiamo i vettori che la proiezione lascia sulla loro retta.

**Vettori già sulla bisettrice.** Proiettare un vettore sulla retta dove si trova lo lascia invariato. Quindi $\vect{v}=(1,1)$ è un autovettore con $\lambda=1$.

**Vettori perpendicolari alla bisettrice.** La loro ombra sulla retta si riduce a un punto, l'origine. Per $\vect{w}=(1,-1)$ vale $P\vect{w}=\vect{0}=0\cdot\vect{w}$, perciò $\vect{w}$ è un autovettore con $\lambda=0$.

**Tutti gli altri.** Un vettore obliquo finisce sulla bisettrice e quindi cambia direzione. Le direzioni proprie sono due.

**Controllo.** La matrice è $P=\begin{pmatrix}1/2&1/2\\1/2&1/2\end{pmatrix}$. Infatti $P(1,1)=(1,1)$ e $P(1,-1)=(0,0)$, come previsto. Nel laboratorio si trova sotto il nome «Proiezione».
:::

::: esempio Decima potenza applicata a un punto
Calcolare la posizione del punto $(1,0)$ dopo dieci applicazioni di $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

**Che cosa sappiamo.** Il laboratorio ha indicato due autovettori: $\vect{v}=(1,1)$ con $\lambda=3$ e $\vect{w}=(1,-1)$ con $\lambda=1$. Verifichiamo: $A(1,1)=(2+1,\;1+2)=(3,3)$ e $A(1,-1)=(2-1,\;1-2)=(1,-1)$.

**L'idea.** Il vettore $(1,0)$ sta fuori dalle due direzioni proprie, però si può scomporre in due pezzi che ci stanno. Cerchiamo $a$ e $b$ con $a(1,1)+b(1,-1)=(1,0)$. Le due coordinate danno $a+b=1$ e $a-b=0$, da cui $a=b=\tfrac12$.

**Dieci applicazioni.** Ogni applicazione moltiplica il primo pezzo per $3$ e il secondo per $1$. Dopo dieci,

$$A^{10}\begin{pmatrix}1\\0\end{pmatrix}=\tfrac12\,3^{10}\begin{pmatrix}1\\1\end{pmatrix}+\tfrac12\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}\frac{59049+1}{2}\\[2pt]\frac{59049-1}{2}\end{pmatrix}=\begin{pmatrix}29525\\29524\end{pmatrix}.$$

**Perché le coordinate si somigliano.** Il pezzo lungo $(1,1)$ si è moltiplicato per $59\,049$, quello lungo $(1,-1)$ è rimasto com'era. La differenza fra le coordinate vale sempre $1$, mentre le coordinate crescono: in proporzione la differenza sparisce, e il punto si avvicina alla direzione con l'autovalore più grande.
:::

## Gli errori tipici {#errori}

::: errore Autovettore inteso come vettore fisso
La frase convince perché l'analogia dell'asse terrestre parla di punti fermi, e perché con $\lambda=1$ è vera. Cede appena l'autovalore cambia: con $\lambda=3$ il vettore $(1,1)$ diventa $(3,3)$ e si sposta parecchio. A restare è la retta. Con $\lambda<0$ il vettore passa addirittura dalla parte opposta dell'origine, sempre sulla stessa retta.
:::

::: errore Autovalore nullo e vettore nullo
Qui si confondono due zeri. Il vettore nullo è escluso dalla definizione; il numero zero è ammesso come autovalore. Dire $\lambda=0$ significa che esiste un vettore diverso da zero mandato nell'origine, come accade nella proiezione. È un'informazione importante: una matrice con autovalore zero schiaccia una direzione intera, e per questo è impossibile tornare indietro.
:::

::: errore Matrice determinata dai soli autovalori
L'ingrandimento di fattore $1$, cioè la matrice identica, e lo scorrimento hanno lo stesso autovalore $1$. La prima conserva tutte le direzioni, il secondo una sola. Gli autovalori vanno sempre letti insieme alle direzioni a cui appartengono.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di autovettori [base]
La matrice $D=\begin{pmatrix}3&0\\0&2\end{pmatrix}$ allunga di tre volte lungo l'asse $x$ e di due lungo l'asse $y$. Quali fra $(1,0)$, $(0,1)$ e $(1,1)$ sono autovettori? Con quale autovalore?
>>> soluzione
**Il criterio.** Per ogni candidato si calcola $D\vect{v}$ e si guarda se il risultato è un multiplo di $\vect{v}$.
---
**Primo.** $D(1,0)=(3,0)=3\,(1,0)$. È un autovettore con $\lambda=3$.
---
**Secondo.** $D(0,1)=(0,2)=2\,(0,1)$. È un autovettore con $\lambda=2$.
---
**Terzo.** $D(1,1)=(3,2)$. Un multiplo di $(1,1)$ ha le due coordinate uguali, mentre $3$ e $2$ sono diversi. Il vettore $(1,1)$ cambia direzione, quindi si esclude.
:::

::: esercizio Verifica di due direzioni [base]
Sia $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Verifica che $(1,1)$ e $(1,-2)$ sono autovettori e trova gli autovalori. Le due direzioni sono perpendicolari?
>>> soluzione
**Primo vettore.** $B(1,1)=(4+1,\;2+3)=(5,5)=5\,(1,1)$, quindi $\lambda=5$.
---
**Secondo vettore.** $B(1,-2)=(4-2,\;2-6)=(2,-4)=2\,(1,-2)$, quindi $\lambda=2$.
---
**L'angolo.** Il prodotto scalare è $1\cdot 1+1\cdot(-2)=-1$. È diverso da zero, perciò le direzioni sono oblique. La matrice infatti manca di simmetria: fuori dalla diagonale compaiono $1$ e $2$.
:::

::: esercizio Autovettori per via geometrica [medio]
Senza scrivere matrici, trova direzioni proprie e autovalori di queste trasformazioni del piano: la riflessione rispetto alla retta $y=x$; la rotazione di $90°$; la rotazione di $180°$.
>>> soluzione
**Riflessione.** Un vettore sullo specchio resta identico: la direzione $(1,1)$ ha $\lambda=1$. Un vettore perpendicolare allo specchio si ribalta: la direzione $(1,-1)$ ha $\lambda=-1$. Ogni altro vettore passa dall'altra parte dello specchio e cambia retta.
---
**Rotazione di 90°.** Ogni vettore finisce perpendicolare a sé stesso. Nessuna direzione si conserva, e gli autovettori reali mancano.
---
**Rotazione di 180°.** Ogni vettore finisce nel suo opposto, che sta sulla stessa retta. Tutte le direzioni sono proprie, con $\lambda=-1$.
:::

::: esercizio Potenza cubica con gli autovettori [medio]
Con $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ e $\vect{u}=(5,1)$, calcola $A\vect{u}$ e $A^3\vect{u}$ usando gli autovettori $(1,1)$ e $(1,-1)$.
>>> soluzione
**Scomposizione.** Cerchiamo $a(1,1)+b(1,-1)=(5,1)$. Le condizioni sono $a+b=5$ e $a-b=1$. Sommandole si ha $2a=6$, quindi $a=3$ e $b=2$.
---
**Una applicazione.** Il primo pezzo si moltiplica per $3$, il secondo per $1$: $A\vect{u}=9\,(1,1)+2\,(1,-1)=(11,7)$. Il conto diretto conferma: $2\cdot 5+1=11$ e $5+2\cdot 1=7$.
---
**Tre applicazioni.** Il primo pezzo si moltiplica per $3^3=27$: $A^3\vect{u}=81\,(1,1)+2\,(1,-1)=(83,79)$.
:::

::: esercizio Autovalori di un polinomio in $A$ [avanzato]
Sia $\vect{v}$ un autovettore di $A$ con autovalore $\lambda$. Dimostra che $\vect{v}$ è autovettore di $A^2$ e di $A+3I$, e trova gli autovalori. Usa il risultato per calcolare $C=A^2-4A+5I$ quando $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, senza moltiplicare matrici.
>>> soluzione
**Il quadrato.** $A^2\vect{v}=A(A\vect{v})=A(\lambda\vect{v})=\lambda A\vect{v}=\lambda^2\vect{v}$. L'autovalore è $\lambda^2$.
---
**La somma.** $(A+3I)\vect{v}=A\vect{v}+3\vect{v}=(\lambda+3)\vect{v}$. L'autovalore è $\lambda+3$.
---
**L'espressione.** Con lo stesso ragionamento $\vect{v}$ è autovettore di $C$ con autovalore $\lambda^2-4\lambda+5$. Per $\lambda=3$ si ottiene $9-12+5=2$. Per $\lambda=1$ si ottiene $1-4+5=2$.
---
**La conclusione.** $C$ moltiplica per $2$ sia $(1,1)$ sia $(1,-1)$, che formano una base. Moltiplica quindi per $2$ ogni vettore, e $C=2I=\begin{pmatrix}2&0\\0&2\end{pmatrix}$.
:::

## Hai capito? {#domande}

::: domanda Multipli di un autovettore
Il vettore $\vect{v}$ è un autovettore di $A$ con autovalore $-2$. Che cosa si può dire di $-3\vect{v}$?
( ) È un autovettore con autovalore $6$. | Il fattore $-3$ moltiplica il vettore, mentre l'autovalore appartiene alla direzione. $A(-3\vect{v})=-3A\vect{v}=6\vect{v}$, che è $-2$ volte $-3\vect{v}$.
(x) È un autovettore con autovalore $-2$. | $A(-3\vect{v})=-3(-2\vect{v})=-2(-3\vect{v})$. Ogni multiplo diverso da zero di un autovettore ha lo stesso autovalore.
( ) Punta nel verso opposto, quindi smette di essere un autovettore. | Il verso opposto sta sulla stessa retta, e la definizione chiede soltanto che la retta si conservi.
:::

::: domanda Autovalore nullo e singolarità
Una matrice $2\times 2$ ha autovalore $0$. Quale affermazione è vera?
( ) Tutti i vettori finiscono nell'origine. | Succede solo alla matrice nulla. La proiezione ha autovalore $0$ e lascia invariati i vettori della bisettrice.
(x) Almeno una direzione intera finisce nell'origine. | Esiste $\vect{v}\neq\vect{0}$ con $A\vect{v}=0\cdot\vect{v}=\vect{0}$, e lo stesso vale per tutti i suoi multipli.
( ) L'autovettore corrispondente è il vettore nullo. | Il vettore nullo è escluso dalla definizione. L'autovettore esiste, è diverso da zero, e a essere nulla è la sua immagine.
:::

::: domanda Direzione dominante dopo molte applicazioni
Una matrice ha autovettori $\vect{v}$ e $\vect{w}$ con autovalori $2$ e $\tfrac12$. Si parte da $\vect{u}=\vect{v}+\vect{w}$ e si applica la matrice molte volte. Verso quale direzione tende il risultato?
(x) Quella di $\vect{v}$. | Dopo $n$ applicazioni si ha $2^n\vect{v}+\left(\tfrac12\right)^n\vect{w}$: il primo pezzo cresce, il secondo svanisce.
( ) Quella di $\vect{w}$. | Il pezzo lungo $\vect{w}$ si dimezza a ogni applicazione, e presto diventa trascurabile.
( ) Resta quella di $\vect{u}$, perché i due pezzi partono uguali. | I due pezzi partono uguali e poi si moltiplicano per numeri diversi, quindi le proporzioni cambiano subito.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un autovettore è un vettore diverso da zero che la matrice lascia sulla sua retta; l'autovalore è il fattore di allungamento.
- La condizione è $A\vect{v}=\lambda\vect{v}$: per quel vettore la matrice si comporta come un numero.
- Nel piano le direzioni proprie sono nessuna, una, due o tutte.
- Scomporre un vettore lungo gli autovettori rende facile applicare la matrice molte volte, e il risultato si avvicina alla direzione con l'autovalore più grande in valore assoluto, purché il vettore di partenza abbia una componente lungo quella direzione.
:::

**Prima di questa lezione** servono il prodotto fra matrice e vettore e l'idea di base, spiegati nelle stazioni *Matrici e determinanti* e *Spazi, basi e dimensione*.

**Dopo questa lezione** si impara a trovare gli autovalori con il calcolo, attraverso l'equazione caratteristica $\det(A-\lambda I)=0$. Il pannello «Il conto degli autovalori» del laboratorio ne dà un'anticipazione.

**Altrove nell'ammasso** la stessa idea regge l'analisi delle componenti principali, dove gli autovettori indicano le direzioni in cui i dati variano di più, e la meccanica quantistica, dove gli autovalori sono i risultati possibili di una misura.
