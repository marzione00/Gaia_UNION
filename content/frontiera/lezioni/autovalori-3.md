---
unit: autovalori-3
titolo: Procedimento di diagonalizzazione
sottotitolo: Cambiare base per rendere facile una matrice
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Potenza generica di una matrice
Un sistema cambia a ogni passo secondo la matrice $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$. Per conoscerne lo stato dopo $n$ passi serve la potenza $M^n$. Calcolarla per $n=2$ richiede otto moltiplicazioni; per $n=50$ il conto diretto è lungo e nasconde l'andamento. Esiste una formula che dia $M^n$ per qualunque $n$?
:::

Per una matrice **diagonale** la formula c'è, ed è immediata. Se fuori dalla diagonale ci sono solo zeri, ogni coordinata evolve per conto suo e la potenza agisce numero per numero:

$$\begin{pmatrix}3&0\\0&2\end{pmatrix}^{\!n}=\begin{pmatrix}3^n&0\\0&2^n\end{pmatrix}.$$

La matrice $M$ mescola le due coordinate, e nelle sue potenze i quattro numeri si intrecciano. La lezione mostra come sciogliere l'intreccio: si cambiano le coordinate, scegliendo come assi le direzioni proprie, e in quelle coordinate $M$ diventa diagonale.

## L'idea in parole {#idea}

::: idea Tradurre, calcolare, ritradurre
Lungo un autovettore la matrice si comporta come un numero. Se ogni vettore si può scrivere come somma di pezzi lungo gli autovettori, conviene lavorare sui pezzi: si scompone il vettore, si moltiplica ogni pezzo per il suo autovalore, si ricompone. **Diagonalizzare** una matrice significa scrivere queste tre operazioni come prodotto di tre matrici.
:::

Il procedimento somiglia al lavoro di chi risolve un problema in una lingua straniera passando per la propria. Si traduce la domanda nella lingua in cui il ragionamento è semplice, si ragiona, si traduce la risposta nella lingua di partenza. La lingua comoda, qui, è quella delle direzioni proprie.

L'analogia ha due limiti.

- Una traduzione fra lingue perde sfumature. Un cambio di base è esatto: tradurre e ritradurre restituisce lo stesso vettore.
- Ogni problema si può raccontare in un'altra lingua. La lingua degli autovettori, invece, esiste solo se gli autovettori bastano a formare una base. Per lo scorrimento, che ha una direzione sola, manca.

## L'esperimento guidato {#esperimento}

Prima del calcolo conviene osservare che cosa accade quando la stessa matrice si applica molte volte. Nel laboratorio il pulsante «Metti v dove sta Av» sposta $\vect{v}$ nella direzione della sua immagine, riportando la lunghezza a $1$. I punti verdi segnano le posizioni attraversate.

::: previsione Direzione limite di un'orbita
La matrice $M$ ha autovettori $(2,1)$, con autovalore $3$, e $(1,1)$, con autovalore $2$. Si parte da $\vect{v}$ a $100°$ e si applica $M$ molte volte. Verso quale retta si dirige $\vect{v}$?
( ) Quella di $(1,1)$, perché è la più vicina.
(x) Quella di $(2,1)$.
( ) Nessuna: continua a girare.
( ) Dipende dal punto di partenza.
>>> esito
La retta è quella di $(2,1)$, percorsa qui nel verso opposto, a circa $207°$. A ogni applicazione il pezzo lungo $(2,1)$ si moltiplica per $3$ e quello lungo $(1,1)$ per $2$. Dopo $n$ passi il rapporto fra i due pezzi è cresciuto di $\left(\tfrac32\right)^n$ volte, e il primo prevale. Si comportano così tutti i punti di partenza, tranne quelli che stanno esattamente sulla retta di $(1,1)$, dove il pezzo lungo $(2,1)$ è assente.
:::

::: laboratorio autovettori
{"matrice":[[4,-2],[1,1]],"angolo":100,"direzioni":true}
---
Premi «Metti v dove sta Av» una decina di volte e guarda come i punti si addensano. Prova poi con lo scorrimento: anche lì $\vect{v}$ si avvicina a una retta, molto più lentamente.
:::

Il calcolatore usa proprio questo procedimento, chiamato **metodo delle potenze**, per trovare l'autovettore principale di matrici enormi. La velocità dipende dal rapporto fra i due autovalori più grandi in valore assoluto: più sono lontani, meno passi servono.

## Il formalismo {#formalismo}

::: definizione Matrice diagonalizzabile
Una matrice $A$ di dimensione $n\times n$ è **diagonalizzabile** se esistono una matrice diagonale $D$ e una matrice invertibile $P$ tali che $A=PDP^{-1}$.
:::

::: lettura Tre matrici, tre operazioni
{"w":440,"h":262,"items":[{"t":"text","p":[62,62],"s":"x","size":22,"i":true,"c":"ax"},{"t":"text","p":[372,62],"s":"Ax","size":22,"i":true,"c":"ax"},{"t":"text","p":[62,212],"s":"c","size":22,"i":true,"c":"ax"},{"t":"text","p":[372,212],"s":"Dc","size":22,"i":true,"c":"ax"},{"t":"arrow","p":[88,55,344,55],"c":"force","parte":"A"},{"t":"text","p":[216,44],"s":"A","size":19,"i":true,"c":"force","parte":"A"},{"t":"arrow","p":[62,78,62,186],"c":"force2","parte":"Q"},{"t":"text","p":[36,138],"s":"P⁻¹","size":18,"i":true,"c":"force2","parte":"Q"},{"t":"arrow","p":[88,205,344,205],"c":"force3","parte":"D"},{"t":"text","p":[216,196],"s":"D","size":19,"i":true,"c":"force3","parte":"D"},{"t":"arrow","p":[372,186,372,78],"c":"accent","parte":"P"},{"t":"text","p":[394,138],"s":"P","size":19,"i":true,"c":"accent","parte":"P"},{"t":"text","p":[216,24],"s":"coordinate di partenza","size":13,"c":"muted"},{"t":"text","p":[216,246],"s":"coordinate lungo gli autovettori","size":13,"c":"muted"}]}
---
$$\parte{A}{A}\,\vect{x}=\parte{P}{P}\;\parte{D}{D}\;\parte{Q}{P^{-1}}\,\vect{x}$$

Il prodotto si legge da destra: il primo a incontrare $\vect{x}$ è $P^{-1}$.
[Q] $P^{-1}$ : la traduzione nella nuova lingua; dalle coordinate di $\vect{x}$ ricava i coefficienti $c$ lungo gli autovettori
[D] $D$ : il calcolo facile; moltiplica ogni coefficiente per il suo autovalore
[P] $P$ : la traduzione di ritorno; somma gli autovettori con i coefficienti trovati
[A] $A$ : la trasformazione diretta, che arriva nello stesso punto con un passaggio solo
:::

Seguiamo un vettore nei tre passaggi, con la matrice $M$ del problema. Le sue tre matrici si ricavano fra poco, negli esempi; per ora basta sapere che gli autovettori sono $\vect{v}_1=(2,1)$ e $\vect{v}_2=(1,1)$, con autovalori $3$ e $2$. Prendiamo $\vect{x}=(5,3)$.

1. **Tradurre.** Si cercano i coefficienti: $(5,3)=2\,(2,1)+1\,(1,1)$, quindi $c=(2,1)$.
2. **Calcolare.** Ogni coefficiente si moltiplica per il suo autovalore: $2$ diventa $6$ e $1$ diventa $2$.
3. **Ritradurre.** Si ricompone il vettore: $6\,(2,1)+2\,(1,1)=(14,8)$.

Il prodotto diretto dà lo stesso risultato: $M\vect{x}=(20-6,\;5+3)=(14,8)$. Per un solo passo la strada diretta è più breve. Per cinquanta passi basta sostituire, nel secondo passaggio, $3$ e $2$ con $3^{50}$ e $2^{50}$.

Le tre matrici hanno una composizione precisa.

- Le **colonne di $P$** sono autovettori linearmente indipendenti. Moltiplicare $P$ per i coefficienti $c_1,\dots,c_n$ dà infatti $c_1\vect{v}_1+\dots+c_n\vect{v}_n$.
- La **diagonale di $D$** contiene gli autovalori, nello stesso ordine: il primo autovalore è quello della prima colonna di $P$, e così via.
- La matrice $P^{-1}$ è l'inversa di $P$, e si calcola dopo aver scelto $P$.

::: metodo Diagonalizzazione di una matrice $n\times n$
1. Scrivi il polinomio caratteristico e trova gli autovalori con le loro molteplicità algebriche.
2. Per ogni autovalore risolvi $(A-\lambda I)\vect{v}=\vect{0}$ e scegli una base dell'autospazio.
3. Conta gli autovettori trovati. Se sono meno di $n$ la matrice è priva di una base di autovettori e il procedimento si ferma.
4. Metti gli autovettori nelle colonne di $P$ e gli autovalori, nello stesso ordine, sulla diagonale di $D$.
5. Calcola $P^{-1}$ e verifica. Il controllo più rapido è $AP=PD$, che evita l'inversa.
:::

Il vantaggio compare subito nelle potenze. Nel prodotto $A^2=PDP^{-1}\,PDP^{-1}$ i due fattori centrali si cancellano, perché $P^{-1}P=I$. Ripetendo,

$$A^n=P\,D^n\,P^{-1}.$$

La potenza di una matrice diagonalizzabile si è ridotta alla potenza di alcuni numeri.

## La dimostrazione {#dimostrazione}

::: legge Criterio di diagonalizzabilità
Una matrice $A$ di dimensione $n\times n$ è diagonalizzabile se e solo se possiede $n$ autovettori linearmente indipendenti.
:::

**Dagli autovettori alla fattorizzazione.** Siano $\vect{v}_1,\dots,\vect{v}_n$ autovettori indipendenti, con $A\vect{v}_i=\lambda_i\vect{v}_i$. Costruiamo $P$ con questi vettori come colonne e $D$ con gli autovalori sulla diagonale. Il prodotto di $A$ per $P$ si fa colonna per colonna:

$$AP=\big(A\vect{v}_1\;\cdots\;A\vect{v}_n\big)=\big(\lambda_1\vect{v}_1\;\cdots\;\lambda_n\vect{v}_n\big).$$

Anche $PD$ si legge per colonne: moltiplicare a destra per una matrice diagonale moltiplica ogni colonna di $P$ per il numero corrispondente, quindi $PD=(\lambda_1\vect{v}_1\;\cdots\;\lambda_n\vect{v}_n)$. I due prodotti coincidono: $AP=PD$. Le colonne di $P$ sono indipendenti, perciò $P$ è invertibile, e moltiplicando a destra per $P^{-1}$ si ottiene $A=PDP^{-1}$.

**Dalla fattorizzazione agli autovettori.** Sia $A=PDP^{-1}$. Allora $AP=PD$. La $i$-esima colonna di questa uguaglianza dice $A\vect{p}_i=d_i\vect{p}_i$, dove $\vect{p}_i$ è la $i$-esima colonna di $P$. Le colonne di una matrice invertibile sono indipendenti e quindi diverse da zero: sono $n$ autovettori indipendenti. $\square$

::: approfondimento Diagonalizzabilità e autovettori indipendenti
Autospazi di autovalori diversi hanno in comune soltanto il vettore nullo, e l'unione delle loro basi è un insieme indipendente. Gli autovettori indipendenti sono quindi tanti quanti la somma delle molteplicità geometriche. Sui numeri complessi la somma delle molteplicità algebriche è $n$. La matrice è diagonalizzabile esattamente quando, per ogni autovalore, le due molteplicità coincidono.
:::

## Esempi svolti {#esempi}

::: esempio Formula chiusa per $M^n$
Diagonalizzare $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ e ricavare $M^n$.

**Autovalori e autovettori.** La lezione precedente ha trovato $\lambda=3$ con $(2,1)$ e $\lambda=2$ con $(1,1)$. Gli autovalori sono distinti, quindi gli autovettori sono indipendenti e il procedimento arriva in fondo.

**Le matrici.** Mettiamo gli autovettori in colonna:

$$P=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad D=\begin{pmatrix}3&0\\0&2\end{pmatrix},\qquad P^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}.$$

L'inversa si trova subito perché $\det P=2\cdot 1-1\cdot 1=1$: si scambiano i numeri della diagonale e si cambia segno agli altri due.

**Il controllo.** $MP=\begin{pmatrix}6&2\\3&2\end{pmatrix}$ e $PD=\begin{pmatrix}6&2\\3&2\end{pmatrix}$. Coincidono.

**La potenza.** Sostituendo $D^n$ e moltiplicando,

$$M^n=P\begin{pmatrix}3^n&0\\0&2^n\end{pmatrix}P^{-1}=\begin{pmatrix}2\cdot 3^n-2^n&-2\cdot 3^n+2\cdot 2^n\\3^n-2^n&-3^n+2\cdot 2^n\end{pmatrix}.$$

**La verifica con un caso.** Per $n=1$ si ritrova $M$: $6-2=4$, $-6+4=-2$, $3-2=1$, $-3+4=1$. Per $n=5$, con $3^5=243$ e $2^5=32$, si ottiene $M^5=\begin{pmatrix}454&-422\\211&-179\end{pmatrix}$.

**Che cosa si legge.** Per $n$ grande i termini con $3^n$ dominano. Le due colonne diventano quasi multiple di $(2,1)$, l'autovettore dell'autovalore maggiore: è ciò che il laboratorio ha mostrato.
:::

::: esempio Matrice diagonalizzabile con autovalore doppio
Diagonalizzare $A=\begin{pmatrix}2&0&0\\1&2&1\\-1&0&1\end{pmatrix}$.

**Il polinomio.** Sviluppando lungo la prima riga, che contiene due zeri, $p(\lambda)=(2-\lambda)\big[(2-\lambda)(1-\lambda)-0\big]=(2-\lambda)^2(1-\lambda)$. L'autovalore $2$ è doppio, quindi bisogna contare le sue direzioni.

**L'autospazio di $2$.** La matrice $A-2I=\begin{pmatrix}0&0&0\\1&0&1\\-1&0&-1\end{pmatrix}$ dà una condizione sola, $x+z=0$. Restano libere due incognite, $y$ e $z$: l'autospazio è un piano, e una sua base è $(0,1,0)$, $(1,0,-1)$. La molteplicità geometrica è $2$, come quella algebrica.

**L'autospazio di $1$.** Da $A-I=\begin{pmatrix}1&0&0\\1&1&1\\-1&0&0\end{pmatrix}$ si ha $x=0$ e $y+z=0$: la retta di $(0,1,-1)$.

**Le matrici.** Tre autovettori indipendenti bastano:

$$P=\begin{pmatrix}0&1&0\\1&0&1\\0&-1&-1\end{pmatrix},\qquad D=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}.$$

**Il confronto.** La matrice $T$ della lezione precedente aveva anch'essa un autovalore doppio uguale a $2$, e la sua direzione era una sola. Il polinomio da solo è insufficiente per decidere: occorre guardare gli autospazi.
:::

## Gli errori tipici {#errori}

::: errore Ordini diversi in $P$ e in $D$
Se la prima colonna di $P$ è l'autovettore di $3$ e il primo numero di $D$ è $2$, il prodotto $PDP^{-1}$ dà un'altra matrice. L'ordine si può scegliere liberamente, purché sia lo stesso nelle due matrici. Il controllo $AP=PD$ scopre subito lo scambio.
:::

::: errore Scambio fra $PDP^{-1}$ e $P^{-1}DP$
Le due scritture sembrano equivalenti e danno risultati diversi. Per ricordare l'ordine giusto basta seguire il vettore: per primo incontra $P^{-1}$, che lo porta nelle coordinate degli autovettori, e quindi $P^{-1}$ sta a destra.
:::

::: errore Diagonalizzabilità confusa con invertibilità
Sono proprietà indipendenti. Lo scorrimento $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ è invertibile e resiste alla diagonalizzazione. La proiezione $\begin{pmatrix}1/2&1/2\\1/2&1/2\end{pmatrix}$ si diagonalizza e manca di inversa, perché ha autovalore $0$. L'invertibilità dipende dall'assenza dell'autovalore zero; la diagonalizzabilità dal numero degli autovettori.
:::

## Esercizi {#esercizi}

::: esercizio Matrice da una diagonalizzazione assegnata [base]
Calcola $A=PDP^{-1}$ con $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ e $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.
>>> soluzione
**L'inversa.** $\det P=-1-1=-2$, quindi $P^{-1}=-\tfrac12\begin{pmatrix}-1&-1\\-1&1\end{pmatrix}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
---
**Il primo prodotto.** $PD=\begin{pmatrix}3&1\\3&-1\end{pmatrix}$: la prima colonna di $P$ si è moltiplicata per $3$, la seconda per $1$.
---
**Il secondo prodotto.** $PDP^{-1}=\tfrac12\begin{pmatrix}3+1&3-1\\3-1&3+1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. È la matrice con cui la stazione è cominciata.
:::

::: esercizio Diagonalizzazione completa [base]
Diagonalizza $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, scrivendo $P$, $D$ e $P^{-1}$.
>>> soluzione
**Gli autovalori.** Traccia $7$, determinante $10$: $\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$, quindi $5$ e $2$.
---
**Gli autovettori.** Per $5$: $B-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$ dà $(1,1)$. Per $2$: $B-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$ dà $(1,-2)$.
---
**Le matrici.** $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ e $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$. Il controllo: $BP=\begin{pmatrix}5&2\\5&-4\end{pmatrix}=PD$.
---
**L'inversa.** $\det P=-3$, quindi $P^{-1}=-\tfrac13\begin{pmatrix}-2&-1\\-1&1\end{pmatrix}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.
:::

::: esercizio Terza potenza con la diagonalizzazione [medio]
Usa la diagonalizzazione precedente per calcolare $B^3$. Confronta con il calcolo diretto.
>>> soluzione
**Le potenze dei numeri.** $D^3$ ha sulla diagonale $5^3=125$ e $2^3=8$.
---
**Il primo prodotto.** $PD^3=\begin{pmatrix}125&8\\125&-16\end{pmatrix}$.
---
**Il secondo prodotto.** $B^3=\tfrac13\begin{pmatrix}250+8&125-8\\250-16&125+16\end{pmatrix}=\begin{pmatrix}86&39\\78&47\end{pmatrix}$.
---
**Il confronto.** $B^2=\begin{pmatrix}18&7\\14&11\end{pmatrix}$ e $B^2B=\begin{pmatrix}72+14&18+21\\56+22&14+33\end{pmatrix}=\begin{pmatrix}86&39\\78&47\end{pmatrix}$. I risultati coincidono.
:::

::: esercizio Radice quadrata di una matrice [medio]
Trova una matrice $R$ tale che $R^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.
>>> soluzione
**L'idea.** Se $A=PDP^{-1}$ e $E$ è una matrice diagonale con $E^2=D$, allora $R=PEP^{-1}$ soddisfa $R^2=PE^2P^{-1}=A$. Basta estrarre la radice degli autovalori.
---
**Gli autovalori.** Traccia $10$, determinante $9$: $\lambda=9$ e $\lambda=1$, con autovettori $(1,1)$ e $(1,-1)$.
---
**La scelta delle radici.** $E$ ha sulla diagonale $3$ e $1$.
---
**Il risultato.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ è la matrice del primo esercizio, e anche $E$ coincide con la sua $D$. Quindi $R=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Infatti $R^2=\begin{pmatrix}4+1&2+2\\2+2&1+4\end{pmatrix}$. Scegliendo $-3$ o $-1$ si ottengono altre tre radici.
:::

::: esercizio Teorema di Cayley-Hamilton [avanzato]
Sia $A$ diagonalizzabile con polinomio caratteristico $p$. Dimostra che $p(A)$ è la matrice nulla, dove in $p(A)$ il termine noto si moltiplica per $I$. Usa il risultato per calcolare $M^{-1}$ quando $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$.
>>> soluzione
**Il polinomio e la diagonalizzazione.** Poiché $A^k=PD^kP^{-1}$, sommando i termini si ha $p(A)=P\,p(D)\,P^{-1}$.
---
**Il polinomio di una diagonale.** $p(D)$ è diagonale, con $p(\lambda_1),\dots,p(\lambda_n)$ sulla diagonale. Ogni $\lambda_i$ è una radice di $p$, quindi tutti questi numeri sono zero. Dunque $p(A)=P\cdot 0\cdot P^{-1}=0$.
---
**L'applicazione.** Per $M$ si ha $p(\lambda)=\lambda^2-5\lambda+6$, quindi $M^2-5M+6I=0$. Portando i primi termini a destra, $6I=5M-M^2=M(5I-M)$.
---
**L'inversa.** Dunque $M^{-1}=\tfrac16(5I-M)=\tfrac16\begin{pmatrix}1&2\\-1&4\end{pmatrix}$. La verifica: $M\begin{pmatrix}1&2\\-1&4\end{pmatrix}=\begin{pmatrix}4+2&8-8\\1-1&2+4\end{pmatrix}=6I$. Il risultato si estende a ogni matrice quadrata: è il teorema di Cayley-Hamilton.
:::

## Hai capito? {#domande}

::: domanda Non diagonalizzabilità dello scorrimento
Perché la matrice $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ manca di una diagonalizzazione?
( ) Perché il suo determinante vale $1$. | Il determinante è estraneo alla questione: la matrice identica ha determinante $1$ ed è già diagonale.
( ) Perché la simmetria è assente. | Anche $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ manca di simmetria, eppure si diagonalizza. La simmetria garantisce la diagonalizzazione, e molte altre matrici la ammettono.
(x) Perché gli autovettori stanno tutti su una retta sola. | L'unico autovalore è $1$, e il suo autospazio è la retta di $(1,0)$. Per una base del piano servono due direzioni.
:::

::: domanda Permutazione delle colonne di $P$
In una diagonalizzazione corretta $A=PDP^{-1}$ si scambiano la prima e la seconda colonna di $P$. Che cosa bisogna fare perché l'uguaglianza resti vera?
(x) Scambiare anche il primo e il secondo numero sulla diagonale di $D$. | Ogni autovalore deve occupare lo stesso posto del suo autovettore. Anche $P^{-1}$ va ricalcolata a partire dalla nuova $P$.
( ) Cambiare segno a $D$. | Lo scambio delle colonne cambia segno al determinante di $P$, e gli autovalori restano gli stessi.
( ) Niente: l'ordine delle colonne è indifferente. | L'ordine si sceglie liberamente, purché sia lo stesso in $P$ e in $D$. Cambiarlo solo in $P$ rompe la corrispondenza.
:::

::: domanda Comportamento asintotico delle potenze
Una matrice $2\times 2$ si scrive $PDP^{-1}$ con $D=\begin{pmatrix}1&0\\0&\tfrac12\end{pmatrix}$. Che cosa succede ad $A^n$ quando $n$ cresce?
( ) Tende alla matrice nulla. | Tende a zero soltanto la parte legata a $\tfrac12$. L'autovalore $1$ resta $1$ a ogni potenza.
(x) Tende a una matrice che conserva i vettori lungo la prima direzione propria e annulla quelli lungo la seconda. | $D^n$ tende a $\begin{pmatrix}1&0\\0&0\end{pmatrix}$, e $PD^nP^{-1}$ tende alla proiezione sulla prima direzione propria, parallela alla seconda.
( ) Cresce senza limite. | Per crescere serve un autovalore di modulo maggiore di $1$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Diagonalizzare significa scrivere $A=PDP^{-1}$, con gli autovettori nelle colonne di $P$ e gli autovalori, nello stesso ordine, in $D$.
- Il prodotto si legge da destra: tradurre, calcolare, ritradurre.
- La diagonalizzazione esiste quando gli autovettori indipendenti sono $n$. Con autovalori tutti distinti la condizione è automatica.
- Le potenze diventano facili: $A^n=PD^nP^{-1}$.
- Il controllo da fare sempre è $AP=PD$.
:::

**Prima di questa lezione**: [Polinomio caratteristico e autospazi](unit:autovalori-2).

**Dopo questa lezione**: [Sistemi dinamici e matrici stocastiche](unit:autovalori-4), con popolazioni, pagine web, successioni e oscillazioni.

**Altrove nell'ammasso**: quando la matrice è simmetrica gli autovettori si possono scegliere perpendicolari fra loro e lunghi $1$, e $P^{-1}$ si ottiene scambiando righe e colonne. È il teorema spettrale, che ha una stazione propria.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, le sezioni sulla diagonalizzazione e sulle potenze di una matrice.
