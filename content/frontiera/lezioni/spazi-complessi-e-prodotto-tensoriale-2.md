---
unit: spazi-complessi-e-prodotto-tensoriale-2
titolo: Prodotto hermitiano e matrici unitarie
sottotitolo: Angoli negli spazi complessi, e azioni separate su due sistemi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Lunghezza di un vettore complesso
Nel piano la lunghezza di $(x,y)$ è $\sqrt{x^2+y^2}$. Con numeri complessi la stessa formula applicata a $(1,i)$ dà $\sqrt{1+i^2}=0$: un vettore diverso da zero avrebbe lunghezza nulla, e sarebbe perpendicolare a se stesso. Come vanno misurati lunghezze e angoli perché abbiano di nuovo senso?
:::

La correzione è piccola e si porta dietro molte conseguenze: uno dei due vettori va coniugato. Così ogni componente contribuisce con $\bar z z=|z|^2$, che è reale e mai negativo. Al posto delle matrici simmetriche e ortogonali compaiono le loro versioni complesse, e il teorema spettrale resta vero. Rimane poi da capire come agiscono due trasformazioni su due sistemi uniti: anche per le matrici serve un prodotto tensoriale.

## L'idea in parole {#idea}

::: idea Coniugare per misurare, ignorarsi per comporre
Per misurare la lunghezza di una freccia complessa si moltiplica il numero per la sua immagine allo specchio, e l'angolo sparisce. Le trasformazioni che conservano queste lunghezze sono le unitarie: ruotano senza perdere nulla, e si annullano con la trasposta coniugata. Quando due sistemi si uniscono e una trasformazione tocca solo il primo, ogni gruppo di numeri del secondo viene trasportato intatto, come i passeggeri di un treno che curva.
:::

Un proiettore mostra un film mentre qualcuno, in sala, abbassa le luci. Le due azioni riguardano cose diverse, si possono compiere in qualunque ordine, e il risultato è lo stesso. Il prodotto tensoriale di due matrici descrive esattamente due azioni che si ignorano.

L'analogia ha due limiti.

- La proiezione e le luci si vedono separatamente. In un sistema composto con stati intrecciati un'azione su una parte cambia la descrizione dell'intera coppia.
- Nella sala ogni azione possibile riguarda il film oppure le luci. Per due sistemi uniti esistono trasformazioni che li coinvolgono insieme, e sono le più interessanti.

## L'esperimento guidato {#esperimento}

::: previsione Operazione su uno solo di due sistemi
Due sistemi a due stati partono da $(1,0)\otimes(1,0)=(1,0,0,0)$. Sul primo agisce $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, sul secondo niente. Quale lista si ottiene?
( ) $\tfrac1{\sqrt2}(1,1,0,0)$
(x) $\tfrac1{\sqrt2}(1,0,1,0)$
( ) $\tfrac12(1,1,1,1)$
( ) $(1,0,0,0)$, perché metà del sistema è ferma.
>>> esito
$H(1,0)=\tfrac1{\sqrt2}(1,1)$, quindi il risultato è $\tfrac1{\sqrt2}(1,1)\otimes(1,0)=\tfrac1{\sqrt2}(1,0,1,0)$. Il secondo sistema resta in $(1,0)$: le caselle diverse da zero sono la prima e la terza, quelle in cui il secondo è nel suo primo stato. La prima risposta sarebbe quella giusta se $H$ agisse sul secondo.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; H 0","esempi":false,"strumenti":["ampiezze"]}
---
Il filo in alto è il primo fattore. Avanza una porta alla volta e controlla la previsione. Poi togli le due porte, rimettile nell'ordine opposto e verifica che il risultato finale sia lo stesso.
:::

L'ordine è indifferente perché le due porte toccano sistemi diversi: $(H\otimes I)(I\otimes H)$ e $(I\otimes H)(H\otimes I)$ sono entrambe uguali a $H\otimes H$. Il fatto sembra ovvio e ha un peso notevole: in un calcolatore quantistico le porte che agiscono su fili diversi si possono eseguire nello stesso istante. La lunghezza della lista, invece, resta $1$ a ogni passo. Le quattro barre cambiano, la somma dei loro quadrati no, ed è il segno che ogni porta è unitaria.

## Il formalismo {#formalismo}

::: definizione Prodotto hermitiano
Per $\vect{u},\vect{v}$ in $\mathbb{C}^n$ il **prodotto hermitiano** è $\langle\vect{u},\vect{v}\rangle=\bar u_1v_1+\dots+\bar u_nv_n$. La lunghezza è $\lVert\vect{v}\rVert=\sqrt{\langle\vect{v},\vect{v}\rangle}=\sqrt{|v_1|^2+\dots+|v_n|^2}$, e due vettori sono ortogonali se il loro prodotto è zero.
:::

L'ordine conta: $\langle\vect{v},\vect{u}\rangle=\overline{\langle\vect{u},\vect{v}\rangle}$. Qui si coniuga il primo vettore, come si fa in fisica; alcuni testi di matematica coniugano il secondo.

La **trasposta coniugata** di una matrice, scritta $A^\dagger$ e detta anche **aggiunta**, si ottiene scambiando righe e colonne e coniugando ogni elemento. Vale $\langle\vect{u},A\vect{v}\rangle=\langle A^\dagger\vect{u},\vect{v}\rangle$ e $(AB)^\dagger=B^\dagger A^\dagger$.

| Nei numeri reali | Nei numeri complessi | Che cosa garantisce |
|---|---|---|
| trasposta $A^{\mathsf T}$ | aggiunta $A^\dagger$ | sposta $A$ da un fattore all'altro |
| simmetrica, $A^{\mathsf T}=A$ | **hermitiana**, $A^\dagger=A$ | autovalori reali, base ortonormale di autovettori |
| ortogonale, $Q^{\mathsf T}Q=I$ | **unitaria**, $U^\dagger U=I$ | conserva lunghezze e prodotti |

In meccanica quantistica le hermitiane sono le grandezze misurabili, e i risultati possibili sono i loro autovalori, reali. Le unitarie sono i cambiamenti nel tempo, che conservano la somma delle probabilità.

::: definizione Prodotto tensoriale di matrici
Siano $A$ di dimensione $m\times n$ e $B$ di dimensione $p\times q$. Il **prodotto tensoriale** (o di Kronecker) $A\otimes B$ è la matrice $mp\times nq$ che si ottiene sostituendo ogni elemento $a_{ij}$ con il blocco $a_{ij}B$.
:::

::: lettura Una copia di $B$ in ogni casella di $A$
{"w":420,"h":218,"items":[{"t":"rect","vuoto":true,"p":[18,74,68,68],"c":"force","r":6,"parte":"a"},{"t":"text","p":[35.0,97.0],"s":"a","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[69.0,97.0],"s":"b","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[35.0,131.0],"s":"c","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[69.0,131.0],"s":"d","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[104,114],"s":"⊗","size":22,"c":"ax"},{"t":"rect","vuoto":true,"p":[122,86,44,44],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[144,115],"s":"B","size":21,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[190,115],"s":"=","size":22,"c":"ax"},{"t":"rect","vuoto":true,"p":[214,14,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[259,14,259,104],"c":"muted","w":1},{"t":"line","p":[214,59,304,59],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[238,43,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[251,65],"s":"a","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[267,65],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[310,14,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[355,14,355,104],"c":"muted","w":1},{"t":"line","p":[310,59,400,59],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[334,43,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[347,65],"s":"b","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[363,65],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[214,110,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[259,110,259,200],"c":"muted","w":1},{"t":"line","p":[214,155,304,155],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[238,139,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[251,161],"s":"c","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[267,161],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[310,110,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[355,110,355,200],"c":"muted","w":1},{"t":"line","p":[310,155,400,155],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[334,139,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[347,161],"s":"d","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[363,161],"s":"B","size":19,"i":true,"c":"force2","parte":"b"}]}
---
$$\begin{pmatrix}\parte{a}{a}&\parte{a}{b}\\\parte{a}{c}&\parte{a}{d}\end{pmatrix}\otimes\parte{b}{B}=\begin{pmatrix}\parte{a}{a}\,\parte{b}{B}&\parte{a}{b}\,\parte{b}{B}\\\parte{a}{c}\,\parte{b}{B}&\parte{a}{d}\,\parte{b}{B}\end{pmatrix}$$

[a] $a,b,c,d$ : la matrice che agisce sul primo sistema: decide come si mescolano i blocchi
[b] $B$ : quella che agisce sul secondo: lavora dentro ogni blocco
:::

::: legge Regola del prodotto misto
Quando le dimensioni permettono i prodotti, $(A\otimes B)(C\otimes D)=(AC)\otimes(BD)$. In particolare $(A\otimes B)(\vect{a}\otimes\vect{b})=(A\vect{a})\otimes(B\vect{b})$. Inoltre $(A\otimes B)^\dagger=A^\dagger\otimes B^\dagger$, e $\langle\vect{a}\otimes\vect{b},\,\vect{c}\otimes\vect{d}\rangle=\langle\vect{a},\vect{c}\rangle\langle\vect{b},\vect{d}\rangle$. La prima uguaglianza è la **regola del prodotto misto**.
:::

Ne segue che il prodotto tensoriale di due unitarie è unitario, quello di due hermitiane è hermitiano, e gli autovalori di $A\otimes B$ sono tutti i prodotti $\lambda_i\mu_j$.

::: approfondimento Reversibilità delle matrici unitarie
Da $U^\dagger U=I$ segue che ogni unitaria ha un'inversa, e che l'inversa si ottiene senza fatica. Un circuito quantistico prima della misura si può quindi eseguire all'indietro, porta per porta. I circuiti dei calcolatori ordinari hanno un comportamento diverso: la porta AND riceve due bit e ne restituisce uno, e dal risultato $0$ è impossibile risalire agli ingressi. Per eseguire un calcolo ordinario con porte unitarie si conservano gli ingressi accanto al risultato, usando qualche filo in più. Questa contabilità compare in ogni algoritmo quantistico, e nasce tutta da una proprietà di algebra lineare.
:::

## Le dimostrazioni {#dimostrazione}

**Le unitarie conservano il prodotto hermitiano.** $\langle U\vect{u},U\vect{v}\rangle=\langle U^\dagger U\vect{u},\vect{v}\rangle=\langle\vect{u},\vect{v}\rangle$. Con $\vect{u}=\vect{v}$ si conservano le lunghezze. $\square$

**Le hermitiane hanno autovalori reali.** Sia $A\vect{v}=\lambda\vect{v}$ con $\vect{v}\neq\vect{0}$. Allora $\lambda\lVert\vect{v}\rVert^2=\langle\vect{v},A\vect{v}\rangle=\langle A\vect{v},\vect{v}\rangle=\bar\lambda\lVert\vect{v}\rVert^2$, perché il primo fattore viene coniugato. Quindi $\lambda=\bar\lambda$. Per autovalori diversi, $\mu\langle\vect{u},\vect{v}\rangle=\langle\vect{u},A\vect{v}\rangle=\langle A\vect{u},\vect{v}\rangle=\lambda\langle\vect{u},\vect{v}\rangle$ dà $\langle\vect{u},\vect{v}\rangle=0$. L'esistenza della base si dimostra come nel caso reale, scendendo di una dimensione alla volta: il primo autovettore è garantito dal polinomio caratteristico, che nei numeri complessi ha sempre una radice. $\square$

**La regola del prodotto.** Il blocco $(i,j)$ di $(A\otimes B)(C\otimes D)$ è $\sum_k(a_{ik}B)(c_{kj}D)=\left(\sum_ka_{ik}c_{kj}\right)BD=(AC)_{ij}\,BD$, che è il blocco $(i,j)$ di $(AC)\otimes(BD)$. Le altre uguaglianze sono casi particolari, con i vettori visti come matrici a una colonna. $\square$

## Esempi svolti {#esempi}

::: esempio Lunghezze e prodotti di vettori complessi
Per $\vect{u}=(1,i)$ e $\vect{v}=(1,-i)$ calcolare lunghezze e prodotto.

**Le lunghezze.** $|1|^2+|i|^2=2$: entrambi sono lunghi $\sqrt2$.

**Il prodotto.** $\bar1\cdot1+\bar i\cdot(-i)=1+(-i)(-i)=1-1=0$: sono ortogonali.

**Il significato.** Divisi per $\sqrt2$ formano una base ortonormale di $\mathbb{C}^2$. Descrivono, per esempio, le due polarizzazioni circolari della luce.
:::

::: esempio Diagonalizzazione di una matrice hermitiana
Trovare autovalori e autovettori di $A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$.

**È hermitiana.** La diagonale è reale, e $\overline{1-i}=1+i$.

**Gli autovalori.** Traccia $5$, determinante $6-(1-i)(1+i)=6-2=4$: $\lambda^2-5\lambda+4=0$, cioè $1$ e $4$. Reali, come promesso.

**Gli autovettori.** Per $4$: $-2x+(1-i)y=0$, per esempio $(1-i,\;2)$. Per $1$: $x+(1-i)y=0$, per esempio $(1-i,\;-1)$. Il loro prodotto è $\overline{(1-i)}(1-i)+2\cdot(-1)=2-2=0$.
:::

::: esempio Prodotti di Kronecker con $X$
Scrivere $X\otimes I$, $I\otimes X$ e $X\otimes X$, con $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, e dire che cosa fanno alla lista $(a,b,c,d)$.

**Le matrici.** $\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$, $\begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$, $\begin{pmatrix}0&0&0&1\\0&0&1&0\\0&1&0&0\\1&0&0&0\end{pmatrix}$.

**Le azioni.** La prima scambia le due metà: $(c,d,a,b)$. La seconda scambia i vicini dentro ogni metà: $(b,a,d,c)$. La terza fa entrambe le cose: $(d,c,b,a)$, la lista rovesciata.

**La regola in azione.** $(X\otimes I)(I\otimes X)=X\otimes X$, e invertendo l'ordine dei due fattori il risultato è lo stesso.
:::

## Gli errori tipici {#errori}

::: errore Omissione del coniugato
Senza coniugare, $(1,i)$ risulterebbe perpendicolare a se stesso. Il segnale d'allarme è una lunghezza al quadrato nulla, negativa oppure complessa.
:::

::: errore Trasposizione senza coniugazione
Per $U=\begin{pmatrix}1&0\\0&i\end{pmatrix}$ la trasposta è $U$ stessa, e $UU=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\neq I$. L'inversa è $U^\dagger=\begin{pmatrix}1&0\\0&-i\end{pmatrix}$.
:::

::: errore Matrici composte non fattorizzabili
$\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$ è unitaria e ha blocchi $I$ e $X$ sulla diagonale. Se fosse $A\otimes B$, i due blocchi sarebbero multipli della stessa $B$, e $I$ e $X$ non lo sono. È una porta che mette in relazione i due sistemi.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di prodotti hermitiani [base]
Calcola $\langle\vect{u},\vect{v}\rangle$, $\langle\vect{v},\vect{u}\rangle$ e le lunghezze per $\vect{u}=(1+i,\;2)$ e $\vect{v}=(i,\;1-i)$.
>>> soluzione
**Il primo.** $(1-i)\,i+2(1-i)=i+1+2-2i=3-i$.
---
**Il secondo.** Il coniugato: $3+i$.
---
**Le lunghezze.** $\sqrt{2+4}=\sqrt6$ e $\sqrt{1+2}=\sqrt3$. Controllo con Cauchy e Schwarz: $\sqrt{10}\le\sqrt{18}$.
:::

::: esercizio Verifica di unitarietà [base]
Quali sono unitarie: $\tfrac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix}$; $\begin{pmatrix}1&i\\i&1\end{pmatrix}$; $\begin{pmatrix}0&-i\\i&0\end{pmatrix}$?
>>> soluzione
**La prima.** Colonne lunghe $1$, prodotto $\tfrac12(\bar1\cdot i+\bar i\cdot1)=\tfrac12(i-i)=0$: sì.
---
**La seconda.** Colonne ortogonali e lunghe $\sqrt2$: no.
---
**La terza.** Sì, ed è anche hermitiana. È la matrice $Y$ di Pauli, con autovalori $1$ e $-1$.
:::

::: esercizio Prodotto di Kronecker di due matrici [medio]
Calcola $\begin{pmatrix}1&2\\0&1\end{pmatrix}\otimes\begin{pmatrix}0&1\\1&1\end{pmatrix}$ e verifica la regola su $(1,1)\otimes(1,0)$.
>>> soluzione
**I blocchi.** $\begin{pmatrix}0&1&0&2\\1&1&2&2\\0&0&0&1\\0&0&1&1\end{pmatrix}$.
---
**Direttamente.** $(1,1)\otimes(1,0)=(1,0,1,0)$, e la matrice dà $(0,3,0,1)$.
---
**Con la regola.** $A(1,1)=(3,1)$ e $B(1,0)=(0,1)$: $(3,1)\otimes(0,1)=(0,3,0,1)$.
:::

::: esercizio Autovalori di un prodotto di Kronecker [medio]
$A$ ha autovalori $1$ e $-1$, $B$ ha autovalori $2$ e $3$. Trova quelli di $A\otimes B$ e quelli di $A\otimes I+I\otimes B$.
>>> soluzione
**Il prodotto.** Su $\vect{a}\otimes\vect{b}$, con $\vect{a}$ e $\vect{b}$ autovettori, si ha $\lambda\mu$: $2,\,3,\,-2,\,-3$.
---
**La somma.** Sugli stessi vettori $\lambda+\mu$: $3,\,4,\,1,\,2$.
---
**Il senso.** L'energia di due sistemi che si ignorano è la somma delle energie, e la matrice che la descrive è del secondo tipo.
:::

::: esercizio Autovalori delle matrici unitarie [avanzato]
Dimostra che gli autovalori di una matrice unitaria hanno modulo $1$, e trova tutte le matrici che sono insieme hermitiane e unitarie.
>>> soluzione
**Il modulo.** Se $U\vect{v}=\lambda\vect{v}$, allora $\lVert\vect{v}\rVert=\lVert U\vect{v}\rVert=|\lambda|\lVert\vect{v}\rVert$, quindi $|\lambda|=1$.
---
**Entrambe.** Gli autovalori sono reali e di modulo $1$: soltanto $1$ e $-1$.
---
**La forma.** Se $P$ è la proiezione sullo spazio dell'autovalore $1$, quella sull'altro è $I-P$, e la matrice è $P-(I-P)=2P-I$.
---
**Il senso.** Sono riflessioni: lasciano fermo un sottospazio e rovesciano il suo complemento. Applicarle due volte dà $I$. $X$, $Y$, $Z$ e $H$ sono di questo tipo, e così l'operazione chiave dell'algoritmo di Grover.
:::

## Hai capito? {#domande}

::: domanda Invarianza rispetto a una fase globale
Si sostituisce $\vect{v}$ con $e^{i\theta}\vect{v}$. Che cosa succede a $\lVert\vect{v}\rVert$ e a $\langle\vect{u},\vect{v}\rangle$?
( ) Cambiano entrambi. | La lunghezza usa $|e^{i\theta}|^2=1$, e resta uguale.
(x) La lunghezza resta uguale, il prodotto ruota di $\theta$. | $\langle\vect{u},e^{i\theta}\vect{v}\rangle=e^{i\theta}\langle\vect{u},\vect{v}\rangle$: il modulo resta lo stesso.
( ) Restano uguali entrambi. | Il prodotto è un numero complesso, e la sua fase cambia.
:::

::: domanda Operazione sul secondo sistema
Quale matrice applica $B$ al secondo di due sistemi e lascia fermo il primo?
( ) $B\otimes I$ | Agisce sul primo: il fattore di sinistra appartiene al primo sistema.
(x) $I\otimes B$ | Ha due copie di $B$ sulla diagonale, una per ogni stato del primo.
( ) $I+B$ | È una matrice dello spazio di un sistema solo, di dimensione troppo piccola.
:::

::: domanda Elementi diagonali di una matrice hermitiana
Sulla diagonale di una matrice compare $2+i$. Può essere hermitiana?
(x) No. | Un elemento sulla diagonale resta al suo posto nella trasposizione, quindi deve essere uguale al proprio coniugato.
( ) Sì, se altrove compare $2-i$. | Le coppie coniugate riguardano i posti $(i,j)$ e $(j,i)$; sulla diagonale i due posti coincidono.
( ) Sì, se gli autovalori sono reali. | La definizione guarda gli elementi, e qui è già violata.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il prodotto hermitiano coniuga il primo fattore, e le lunghezze tornano reali e positive.
- Hermitiana: $A^\dagger=A$, autovalori reali. Unitaria: $U^\dagger U=I$, conserva lunghezze e angoli.
- $A\otimes B$ si costruisce mettendo in ogni casella di $A$ una copia di $B$.
- $(A\otimes B)(C\otimes D)=(AC)\otimes(BD)$: azioni su sistemi diversi si ignorano.
- Alcune unitarie collegano i due sistemi e sfuggono alla forma $A\otimes B$.
:::

**Prima di questa lezione**: [Numeri complessi e prodotto tensoriale](unit:spazi-complessi-e-prodotto-tensoriale-1) e [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2).

**Dopo questa lezione**: [Fattorizzazione e decomposizione di Schmidt](unit:spazi-complessi-e-prodotto-tensoriale-3).

**Per approfondire**: P. Halmos, *Finite-Dimensional Vector Spaces*, le sezioni sui prodotti tensoriali; S. Axler, *Linear Algebra Done Right*, il capitolo sugli operatori autoaggiunti.
