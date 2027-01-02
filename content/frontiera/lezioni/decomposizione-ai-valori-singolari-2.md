---
unit: decomposizione-ai-valori-singolari-2
titolo: Fattorizzazione e approssimazione di rango ridotto
sottotitolo: Tre fattori, molti strati, e la migliore approssimazione con pochi pezzi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Sintesi di una tabella di vendite
Una tabella contiene le vendite di cento prodotti in cinquanta negozi: cinquemila numeri. Chi la guarda intuisce che gran parte si spiega così: ci sono negozi grandi e piccoli, e prodotti richiesti e poco richiesti. Bastano allora cinquanta numeri per i negozi e cento per i prodotti. Come si trova la migliore descrizione di questo tipo, e quanto si perde accontentandosi?
:::

Una tabella fatta di prodotti «numero del negozio per numero del prodotto» è una matrice di rango $1$. La domanda chiede la matrice di rango $1$ più vicina a quella data; se non basta, si aggiunge una seconda correzione dello stesso tipo, poi una terza. La decomposizione ai valori singolari fornisce tutte queste correzioni in ordine di importanza, e un teorema assicura che nessun altro metodo può fare meglio.

## L'idea in parole {#idea}

::: idea Una matrice è una somma di strati, dal più importante al meno
Ogni coppia di vettori singolari, con il suo valore, produce uno strato semplicissimo: una riga di numeri ripetuta con intensità diverse. Sovrapponendo tutti gli strati si ritrova la matrice esatta. Fermandosi ai primi si ottiene una versione semplificata, e i valori singolari rimasti fuori dicono con precisione quanto si è perso.
:::

Un ritrattista procede così. Con pochi tratti fissa la forma del viso, poi le ombre principali, poi i dettagli. A ogni passo il ritratto è già riconoscibile, e si può smettere quando basta.

L'analogia ha due limiti.

- Il ritrattista sceglie i tratti con il gusto. Qui la scelta è obbligata: ogni strato è quello che riduce di più l'errore rimasto.
- I tratti di un ritratto si possono sovrapporre e correggere a vicenda. Gli strati della decomposizione sono perpendicolari: aggiungerne uno lascia intatti quelli già tracciati.

## L'esperimento guidato {#esperimento}

::: previsione Migliore approssimazione di rango uno
Si vuole approssimare $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ con una matrice di rango $1$. Quale strato è il migliore?
( ) $\begin{pmatrix}0&0\\4&5\end{pmatrix}$, la riga con i numeri più grandi.
( ) $\begin{pmatrix}3&0\\4&0\end{pmatrix}$, la prima colonna.
(x) $\begin{pmatrix}1{,}5&1{,}5\\4{,}5&4{,}5\end{pmatrix}$
( ) Tutte equivalenti, perché hanno lo stesso rango.
>>> esito
Gli errori, misurati con la somma dei quadrati degli elementi, sono $9$ per la prima, $25$ per la seconda, $2{,}25+2{,}25+0{,}25+0{,}25=5$ per la terza. Il valore $5$ è $\sigma_2^2$, e nessuna matrice di rango $1$ può scendere sotto.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[3,0],[2,2]],"angolo":15}
---
Trova la coppia di frecce con immagini perpendicolari. Immagina poi di cancellare l'asse corto dell'ellisse: ciò che resta, un segmento, è l'azione della migliore matrice di rango $1$.
:::

La matrice del laboratorio ha $A^{\mathsf T}A=\begin{pmatrix}13&4\\4&4\end{pmatrix}$ e valori singolari vicini a $3{,}81$ e $1{,}57$. Cancellare l'asse corto produce un errore pari alla sua lunghezza: per ogni vettore di lunghezza uno il risultato si sposta al massimo di $1{,}57$. Se l'asse corto fosse lungo un centesimo, la matrice semplificata sarebbe quasi indistinguibile dall'originale, benché sia priva di inversa. Il rango esatto è un'informazione fragile; i valori singolari raccontano quanto manca a perderne uno.

## Il formalismo {#formalismo}

::: legge Decomposizione ai valori singolari
Ogni matrice reale $A$ di dimensione $m\times n$ si scrive $A=U\Sigma V^{\mathsf T}$, con $U$ ortogonale $m\times m$, $V$ ortogonale $n\times n$ e $\Sigma$ della stessa forma di $A$, con i valori singolari $\sigma_1\ge\sigma_2\ge\dots\ge 0$ sulla diagonale e zeri altrove.
:::

Le colonne di $V$ sono i vettori singolari destri, quelle di $U$ i sinistri. Letta da destra, la formula ripete l'idea della lezione precedente: $V^{\mathsf T}$ porta le frecce speciali sugli assi, $\Sigma$ allunga, $U$ porta gli assi al loro posto finale.

::: lettura La somma degli strati
{"w":470,"h":186,"items":[{"t":"rect","vuoto":true,"p":[20,52,72,96],"c":"accent","r":3},{"t":"line","p":[44,52,44,148],"c":"accent","w":1},{"t":"line","p":[68,52,68,148],"c":"accent","w":1},{"t":"line","p":[20,76,92,76],"c":"accent","w":1},{"t":"line","p":[20,100,92,100],"c":"accent","w":1},{"t":"line","p":[20,124,92,124],"c":"accent","w":1},{"t":"text","p":[56,38],"s":"A","size":19,"i":true,"c":"accent"},{"t":"text","p":[108,105],"s":"=","size":20,"c":"ax"},{"t":"text","p":[136,105],"s":"σ₁","size":18,"i":true,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[160,52,24,96],"c":"force2","r":3,"parte":"u"},{"t":"line","p":[160,76,184,76],"c":"force2","w":1},{"t":"line","p":[160,100,184,100],"c":"force2","w":1},{"t":"line","p":[160,124,184,124],"c":"force2","w":1},{"t":"rect","vuoto":true,"p":[192,52,72,24],"c":"force3","r":3,"parte":"v"},{"t":"line","p":[216,52,216,76],"c":"force3","w":1},{"t":"line","p":[240,52,240,76],"c":"force3","w":1},{"t":"text","p":[172,170],"s":"u₁","size":17,"i":true,"c":"force2","parte":"u"},{"t":"text","p":[228,98],"s":"v₁ᵀ","size":17,"i":true,"c":"force3","parte":"v"},{"t":"text","p":[296,105],"s":"+ σ₂","size":18,"i":true,"c":"muted"},{"t":"rect","vuoto":true,"p":[320,52,24,96],"c":"muted","r":3},{"t":"line","p":[320,76,344,76],"c":"muted","w":1},{"t":"line","p":[320,100,344,100],"c":"muted","w":1},{"t":"line","p":[320,124,344,124],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[352,52,72,24],"c":"muted","r":3},{"t":"line","p":[376,52,376,76],"c":"muted","w":1},{"t":"line","p":[400,52,400,76],"c":"muted","w":1},{"t":"text","p":[332,170],"s":"u₂","size":17,"i":true,"c":"muted"},{"t":"text","p":[388,98],"s":"v₂ᵀ","size":17,"i":true,"c":"muted"},{"t":"text","p":[444,105],"s":"+ …","size":18,"c":"muted"}]}
---
$$A=\parte{s}{\sigma_1}\,\parte{u}{\vect{u}_1}\parte{v}{\vect{v}_1^{\mathsf T}}+\sigma_2\,\vect{u}_2\vect{v}_2^{\mathsf T}+\dots+\sigma_r\,\vect{u}_r\vect{v}_r^{\mathsf T}$$

[u] $\vect{u}_1$ : una colonna: quanto conta ogni riga in questo strato (i negozi)
[v] $\vect{v}_1^{\mathsf T}$ : una riga: quanto conta ogni colonna (i prodotti)
[s] $\sigma_1$ : l'intensità dello strato
:::

Il numero $r$ di valori singolari diversi da zero è il rango. La decomposizione contiene anche i quattro sottospazi legati alla matrice, ognuno con una base ortonormale pronta.

| Vettori | Generano | Dimensione |
|---|---|---|
| $\vect{u}_1,\dots,\vect{u}_r$ | lo spazio colonna di $A$ | $r$ |
| $\vect{u}_{r+1},\dots,\vect{u}_m$ | il nucleo di $A^{\mathsf T}$, cioè ciò che $A$ non raggiunge mai | $m-r$ |
| $\vect{v}_1,\dots,\vect{v}_r$ | lo spazio riga di $A$ | $r$ |
| $\vect{v}_{r+1},\dots,\vect{v}_n$ | il nucleo di $A$ | $n-r$ |

Per misurare la distanza fra due matrici si usa la **norma di Frobenius**, la radice della somma dei quadrati degli elementi: $\lVert A\rVert_F=\sqrt{\sum a_{ij}^2}=\sqrt{\sigma_1^2+\dots+\sigma_r^2}$.

::: legge Teorema di Eckart e Young
Sia $A_k=\sum_{i=1}^{k}\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}$ la somma dei primi $k$ strati. Fra tutte le matrici $B$ di rango al massimo $k$, $A_k$ è la più vicina ad $A$, sia con la norma del massimo allungamento sia con quella di Frobenius: $\lVert A-A_k\rVert=\sigma_{k+1}$ e $\lVert A-A_k\rVert_F=\sqrt{\sigma_{k+1}^2+\dots+\sigma_r^2}$.
:::

La quota $\tfrac{\sigma_1^2+\dots+\sigma_k^2}{\sigma_1^2+\dots+\sigma_r^2}$ dice quanta parte della matrice, in somma di quadrati, è spiegata dai primi $k$ strati.

::: approfondimento Storia della decomposizione
La decomposizione fu scoperta separatamente da Beltrami nel 1873, da Jordan nel 1874, e poi da Sylvester, Schmidt e Weyl, ognuno partendo da un problema diverso: forme bilineari, equazioni integrali, disuguaglianze fra autovalori. Eckart e Young, nel 1936, la usarono per la psicologia, cercando di riassumere tabelle di punteggi. Restò uno strumento teorico finché negli anni Sessanta Golub, Kahan e Reinsch trovarono un modo stabile di calcolarla. Da allora compare nella compressione delle immagini, nei motori di ricerca, nella genetica, nella visione dei robot. È un caso frequente in matematica: un'idea è pronta da un secolo quando arriva il calcolatore capace di usarla.
:::

## Le dimostrazioni {#dimostrazione}

**Esistenza.** Dalla lezione precedente abbiamo una base ortonormale $\vect{v}_1,\dots,\vect{v}_n$ di autovettori di $A^{\mathsf T}A$ e, per i primi $r$ con $\sigma_i>0$, i vettori ortonormali $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$. Se $r<m$ li completiamo a una base ortonormale di $\mathbb{R}^m$. Per costruzione $A\vect{v}_i=\sigma_i\vect{u}_i$ per $i\le r$, e $A\vect{v}_i=\vect{0}$ per $i>r$, perché $\lVert A\vect{v}_i\rVert^2=\lambda_i=0$. Le due affermazioni insieme sono $AV=U\Sigma$, e moltiplicando a destra per $V^{\mathsf T}$ si ha $A=U\Sigma V^{\mathsf T}$. $\square$

**La migliore approssimazione, con la norma del massimo allungamento.** L'errore $A-A_k$ ha valori singolari $\sigma_{k+1},\sigma_{k+2},\dots$, quindi norma $\sigma_{k+1}$. Sia ora $B$ una matrice qualsiasi di rango al massimo $k$. Il suo nucleo ha dimensione almeno $n-k$. Lo spazio generato da $\vect{v}_1,\dots,\vect{v}_{k+1}$ ha dimensione $k+1$. La somma delle dimensioni è almeno $n+1$, quindi i due spazi hanno in comune un vettore $\vect{x}$ di lunghezza uno, $\vect{x}=\sum_{i\le k+1}c_i\vect{v}_i$ con $\sum c_i^2=1$. Per esso

$$\lVert(A-B)\vect{x}\rVert^2=\lVert A\vect{x}\rVert^2=\sum_{i\le k+1}\sigma_i^2c_i^2\ge\sigma_{k+1}^2.$$

Quindi $\lVert A-B\rVert\ge\sigma_{k+1}$, e $A_k$ raggiunge il minimo. Il caso della norma di Frobenius richiede un passaggio in più, dovuto a Weyl, e porta alla stessa matrice. $\square$

## Esempi svolti {#esempi}

::: esempio Decomposizione di una matrice di ordine due
Scrivere $U$, $\Sigma$, $V$ e gli strati di $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.

**Gli ingredienti.** $\sigma_1=3\sqrt5$, $\sigma_2=\sqrt5$; $\vect{v}_1=\tfrac1{\sqrt2}(1,1)$, $\vect{v}_2=\tfrac1{\sqrt2}(1,-1)$; $\vect{u}_1=\tfrac1{\sqrt{10}}(1,3)$, $\vect{u}_2=\tfrac1{\sqrt{10}}(3,-1)$.

**Gli strati.** $\sigma_1\vect{u}_1\vect{v}_1^{\mathsf T}=\tfrac32\begin{pmatrix}1&1\\3&3\end{pmatrix}$ e $\sigma_2\vect{u}_2\vect{v}_2^{\mathsf T}=\tfrac12\begin{pmatrix}3&-3\\-1&1\end{pmatrix}$, perché $\tfrac{3\sqrt5}{\sqrt{20}}=\tfrac32$ e $\tfrac{\sqrt5}{\sqrt{20}}=\tfrac12$.

**La somma.** $\begin{pmatrix}1{,}5+1{,}5&1{,}5-1{,}5\\4{,}5-0{,}5&4{,}5+0{,}5\end{pmatrix}=\begin{pmatrix}3&0\\4&5\end{pmatrix}$. Il primo strato spiega $\tfrac{45}{50}=90\%$ della somma dei quadrati.
:::

::: esempio Matrice di rango uno
Le vendite sono $A=\begin{pmatrix}2&4\\1&2\\3&6\end{pmatrix}$, negozi in riga e prodotti in colonna. Trovare la decomposizione.

**L'osservazione.** La seconda colonna è il doppio della prima: rango $1$, un solo strato. $A=(2,1,3)^{\mathsf T}(1,2)$.

**La forma normale.** Le lunghezze sono $\sqrt{14}$ e $\sqrt5$: $\sigma_1=\sqrt{70}\approx 8{,}37$, $\vect{u}_1=\tfrac1{\sqrt{14}}(2,1,3)$, $\vect{v}_1=\tfrac1{\sqrt5}(1,2)$.

**Il controllo.** La somma dei quadrati di $A$ è $4+16+1+4+9+36=70$. I negozi stanno come $2:1:3$, i prodotti come $1:2$, e sei numeri si riducono a cinque. Con tabelle grandi il risparmio diventa enorme.
:::

::: esempio Errore di un troncamento
Una matrice $100\times 50$ ha valori singolari $80,\,20,\,5,\,2$ e poi soltanto valori minori di $0{,}1$. Quanti strati servono per spiegare il $99\%$ della somma dei quadrati, e quanti numeri occorre conservare?

**La somma.** $6400+400+25+4=6829$; i restanti $46$ valori aggiungono meno di $0{,}5$.

**Le quote.** Uno strato: $93{,}7\%$. Due: $\tfrac{6800}{6829}\approx 99{,}6\%$. Ne bastano due.

**La memoria.** Ogni strato chiede $100+50+1=151$ numeri: in tutto $302$ al posto di $5000$.
:::

## Gli errori tipici {#errori}

::: errore Omissione della trasposizione di $V$
Nel prodotto compare $V^{\mathsf T}$, con i vettori singolari destri in riga. Molti programmi restituiscono direttamente la trasposta: conviene controllare moltiplicando i tre fattori.
:::

::: errore Segni indipendenti dei vettori singolari
Cambiando segno a entrambi lo strato resta uguale; cambiandolo a uno solo lo strato si rovescia. Per questo si calcola $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$, senza cercarlo a parte.
:::

::: errore Significato attribuito a ogni componente
Gli strati sono i migliori per ridurre l'errore, e la perpendicolarità li obbliga a contenere segni misti. Il primo ha spesso un'interpretazione chiara, i successivi sono correzioni, che possono mescolare più cause.
:::

## Esercizi {#esercizi}

::: esercizio Decomposizione di una matrice singolare [base]
Trova la decomposizione di $\begin{pmatrix}2&2\\1&1\end{pmatrix}$.
>>> soluzione
**Il prodotto.** $(2,1)^{\mathsf T}(1,1)$: rango $1$.
---
**Il valore.** $\sigma_1=\sqrt5\cdot\sqrt2=\sqrt{10}$, e la somma dei quadrati è $4+4+1+1=10$.
---
**I vettori.** $\vect{u}_1=\tfrac1{\sqrt5}(2,1)$, $\vect{v}_1=\tfrac1{\sqrt2}(1,1)$; $\sigma_2=0$.
:::

::: esercizio Quota conservata dalle prime componenti [base]
I valori singolari sono $12,\,5,\,1$. Quanta parte della somma dei quadrati spiegano i primi due strati, e quanto vale $\lVert A-A_2\rVert_F$?
>>> soluzione
**La quota.** $\tfrac{144+25}{170}\approx 99{,}4\%$.
---
**L'errore.** Resta soltanto $\sigma_3$: vale $1$.
:::

::: esercizio Decomposizione completa [medio]
Scrivi la decomposizione di $A=\begin{pmatrix}2&2\\-1&1\end{pmatrix}$ e la migliore approssimazione di rango $1$.
>>> soluzione
**A destra.** $A^{\mathsf T}A=\begin{pmatrix}5&3\\3&5\end{pmatrix}$: $\sigma_1=2\sqrt2$ con $\tfrac1{\sqrt2}(1,1)$, $\sigma_2=\sqrt2$ con $\tfrac1{\sqrt2}(1,-1)$.
---
**A sinistra.** $\vect{u}_1=\tfrac1{2\sqrt2}\cdot\tfrac1{\sqrt2}(4,0)=(1,0)$ e $\vect{u}_2=\tfrac1{\sqrt2}\cdot\tfrac1{\sqrt2}(0,-2)=(0,-1)$.
---
**Il primo strato.** $2\sqrt2\,(1,0)^{\mathsf T}\tfrac1{\sqrt2}(1,1)=\begin{pmatrix}2&2\\0&0\end{pmatrix}$. Qui il migliore strato è proprio la prima riga, perché le due righe sono perpendicolari.
:::

::: esercizio Casi ortogonale e simmetrico [medio]
Descrivi la decomposizione ai valori singolari di una matrice ortogonale $Q$ e di una simmetrica con autovalori $5$ e $-2$.
>>> soluzione
**L'ortogonale.** $Q=Q\,I\,I^{\mathsf T}$: tutti i valori singolari sono $1$. Nessuno strato è più importante degli altri.
---
**La simmetrica.** $A=5\vect{q}_1\vect{q}_1^{\mathsf T}-2\vect{q}_2\vect{q}_2^{\mathsf T}$. I valori singolari devono essere positivi: $5$ e $2$, con $\vect{u}_2=-\vect{q}_2$ e $\vect{v}_2=\vect{q}_2$.
:::

::: esercizio Distanza dalla matrice singolare più vicina [avanzato]
$A$ è quadrata e invertibile. Quanto è grande, come minimo, una modifica $E$ che rende $A+E$ priva di inversa? Applica il risultato a $\begin{pmatrix}3&0\\4&5\end{pmatrix}$.
>>> soluzione
**La traduzione.** $A+E$ è priva di inversa quando ha rango al massimo $n-1$. Si cerca la distanza di $A$ dalle matrici di quel rango.
---
**Il teorema.** Eckart e Young con $k=n-1$: la distanza è $\sigma_n$, il valore singolare più piccolo.
---
**L'esempio.** $\sigma_2=\sqrt5\approx 2{,}24$. La modifica minima è $-\sigma_2\vect{u}_2\vect{v}_2^{\mathsf T}=\tfrac12\begin{pmatrix}-3&3\\1&-1\end{pmatrix}$.
---
**Il confronto con il determinante.** $\det A=15$ tace sulla distanza: $\begin{pmatrix}1000&0\\0&0{,}015\end{pmatrix}$ ha lo stesso determinante, e dista $0{,}015$ da una matrice senza inversa.
:::

## Hai capito? {#domande}

::: domanda Rango dai valori singolari
Una matrice $5\times 3$ ha valori singolari $7,\,2,\,0$. Qual è il rango, e quanto misura il nucleo?
(x) Rango $2$, nucleo di dimensione $1$. | Due valori diversi da zero, e $3-2=1$.
( ) Rango $3$, nucleo nullo. | Lo zero conta come una direzione perduta.
( ) Rango $2$, nucleo di dimensione $3$. | Il nucleo sta nello spazio di partenza, che ha dimensione $3$; $5-2=3$ è la dimensione del nucleo di $A^{\mathsf T}$.
:::

::: domanda Aumento del rango di un'approssimazione
Hai già calcolato $A_3$ e vuoi $A_4$. Che cosa devi fare?
( ) Ricalcolare i primi tre strati. | Gli strati sono perpendicolari e restano gli stessi.
(x) Sommare $\sigma_4\vect{u}_4\vect{v}_4^{\mathsf T}$. | Il quadrato dell'errore diminuisce esattamente di $\sigma_4^2$.
( ) Cercare la migliore matrice di rango $4$ provando molte combinazioni. | Il teorema dà la risposta senza tentativi.
:::

::: domanda Valori singolari quasi uguali
I valori singolari di una matrice sono $10{,}2;\;10{,}1;\;9{,}9;\;9{,}8$. Che cosa si può dire della compressione?
( ) Due strati bastano, perché i valori sono grandi. | Conta il confronto fra loro: due strati spiegano circa metà.
( ) Il rango è $1$. | Il rango è $4$, perché quattro valori sono diversi da zero.
(x) Con pochi strati si perde molto. | Ogni strato conta quanto gli altri, e toglierne uno costa un quarto della somma dei quadrati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni matrice si scrive $A=U\Sigma V^{\mathsf T}$: ruotare, allungare, ruotare.
- È anche una somma di strati di rango $1$, in ordine di importanza.
- I primi $k$ strati danno la migliore approssimazione di rango $k$, con errore $\sigma_{k+1}$.
- Il rango è il numero di valori singolari diversi da zero.
- Il più piccolo valore singolare misura la distanza dalle matrici senza inversa.
:::

**Prima di questa lezione**: [Valori e vettori singolari](unit:decomposizione-ai-valori-singolari-1).

**Dopo questa lezione**: [Calcolo della decomposizione e pseudoinversa](unit:decomposizione-ai-valori-singolari-3).

**Per approfondire**: G. W. Stewart, «On the Early History of the Singular Value Decomposition», *SIAM Review*, 1993; C. Eckart e G. Young, «The Approximation of One Matrix by Another of Lower Rank», *Psychometrika*, 1936.
