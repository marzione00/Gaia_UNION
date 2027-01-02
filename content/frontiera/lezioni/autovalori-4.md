---
unit: autovalori-4
titolo: Sistemi dinamici e matrici stocastiche
sottotitolo: Popolazioni, pagine web, successioni, oscillazioni
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Migrazione fra città e campagna
In una regione di un milione e mezzo di abitanti, ogni anno il $10\%$ di chi vive in città si trasferisce in campagna e il $20\%$ di chi vive in campagna si trasferisce in città. All'inizio ci sono $600$ mila persone in città e $900$ mila in campagna.

Le due popolazioni si stabilizzano? Su quali valori? E in quanto tempo?
:::

Il primo anno la città perde $60$ mila abitanti e ne guadagna $180$ mila. Il secondo anno i numeri sono già diversi, perché le percentuali si applicano a popolazioni nuove. Procedendo anno per anno si ottiene una tabella; per capire dove porta serve qualcosa di più.

Se $x$ e $y$ sono gli abitanti di città e campagna, in migliaia, l'anno dopo diventano

$$\begin{pmatrix}x'\\y'\end{pmatrix}=\begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}.$$

Lo stato dopo $n$ anni si ottiene applicando $n$ volte la stessa matrice $T$, e le lezioni precedenti hanno mostrato chi governa le potenze di una matrice: i suoi autovalori.

## L'idea in parole {#idea}

::: idea Ogni pezzo ha il suo destino
Quando lo stesso cambiamento si ripete a ogni passo, lo stato iniziale si scompone lungo gli autovettori e ciascun pezzo evolve per conto proprio. L'autovalore ne decide il destino: un pezzo con autovalore di modulo minore di $1$ si spegne, uno con autovalore $1$ resta, uno con autovalore di modulo maggiore di $1$ cresce. A lungo andare si vede soltanto il pezzo più resistente.
:::

Si può pensare a un accordo suonato al pianoforte e lasciato risuonare. Le note partono insieme, si smorzano a velocità diverse, e dopo qualche secondo se ne sente una sola, quella che dura di più. Gli autovettori sono le note, gli autovalori la rapidità con cui ciascuna si spegne.

L'analogia ha due limiti.

- Le corde di un pianoforte si smorzano tutte. In un sistema matematico un pezzo può restare uguale per sempre o crescere senza limite.
- La nota che dura di più dipende dal pianoforte e da quali tasti si premono. Anche qui, se lo stato iniziale manca di un pezzo lungo la direzione più resistente, quella direzione resta muta.

## L'esperimento guidato {#esperimento}

::: previsione Autovalore che regola la convergenza
La matrice $T$ ha due autovalori, $1$ e $0{,}7$. Quale numero stabilisce in quanto tempo le popolazioni si assestano?
( ) L'autovalore $1$, perché è il più grande.
(x) L'autovalore $0{,}7$.
( ) Il numero $0{,}9$, cioè la quota di chi resta in città.
( ) La popolazione totale.
>>> esito
L'autovalore $1$ descrive la parte che resta, quindi dice *dove* si arriva. La distanza dall'equilibrio sta nell'altro pezzo, che ogni anno si riduce al $70\%$ di quello che era. Dopo $5$ anni ne rimane il $17\%$, dopo $10$ il $3\%$. Con un autovalore $0{,}95$ al posto di $0{,}7$ per arrivare al $3\%$ servirebbero circa $68$ anni.
:::

::: laboratorio autovettori
{"matrice":[[0.9,0.2],[0.1,0.8]],"angolo":85,"direzioni":true,"esempi":false}
---
Il vettore $\vect{v}$ indica come si divide la popolazione: verso destra la città, verso l'alto la campagna. Parti da $85°$, quasi tutti in campagna, e premi più volte «Metti v dove sta Av». I passi si accorciano sempre di più, e i punti si addensano attorno a una direzione.
:::

La direzione raggiunta è quella di $(2,1)$: due abitanti in città per ognuno in campagna. Ripetendo la prova da angoli diversi, purché fra $0°$ e $90°$, si arriva sempre lì. L'equilibrio appartiene alla matrice; il punto di partenza influisce soltanto sul percorso.

## Il formalismo {#formalismo}

::: definizione Sistema dinamico lineare
Un **sistema dinamico lineare** a tempo discreto è una successione di stati $\vect{x}_0,\vect{x}_1,\vect{x}_2,\dots$ con $\vect{x}_{n+1}=A\vect{x}_n$. Lo stato dopo $n$ passi è $\vect{x}_n=A^n\vect{x}_0$.
:::

Se $A$ è diagonalizzabile e $\vect{x}_0=c_1\vect{v}_1+\dots+c_k\vect{v}_k$ è la scomposizione lungo gli autovettori, allora

$$\vect{x}_n=c_1\lambda_1^{\,n}\vect{v}_1+c_2\lambda_2^{\,n}\vect{v}_2+\dots+c_k\lambda_k^{\,n}\vect{v}_k.$$

| Autovalore | Che cosa fa il suo pezzo |
|---|---|
| $\lvert\lambda\rvert<1$ | si spegne, tanto più in fretta quanto più $\lvert\lambda\rvert$ è vicino a $0$ |
| $\lambda=1$ | resta uguale |
| $\lambda=-1$ | si ribalta a ogni passo, senza spegnersi |
| $\lvert\lambda\rvert>1$ | cresce |
| $\lambda$ complesso | ruota, e intanto si smorza o cresce secondo il modulo |

Per la matrice $T$ la traccia è $1{,}7$ e il determinante $0{,}72-0{,}02=0{,}7$, quindi gli autovalori sono $1$ e $0{,}7$. Gli autovettori sono $(2,1)$ e $(1,-1)$.

::: lettura L'equilibrio e la distanza che si accorcia
{"w":390,"h":270,"items":[{"t":"axes","o":[56,236],"x":[290,"città"],"y":[212,"campagna"],"sx":0.205,"sy":0.205,"xt":[[500,"500"],[1000,"1000"]],"yt":[[500,"500"],[1000,"1000"]]},{"t":"line","p":[158.5,31.0,322.5,195.0],"c":"muted","dash":true},{"t":"arrow","p":[56,236,261.0,133.5],"c":"force3","parte":"e"},{"t":"text","p":[199.0,199.5],"s":"e","size":20,"i":true,"c":"force3","parte":"e"},{"t":"arrow","p":[270.0,124.5,188.0,42.5],"c":"accent","parte":"d"},{"t":"text","p":[246.0,82.5],"s":"d","size":20,"i":true,"c":"accent","parte":"d"},{"t":"circle","p":[179.0,51.5,4.6],"c":"force","parte":"x"},{"t":"circle","p":[203.6,76.1,4.6],"c":"force","parte":"x"},{"t":"circle","p":[220.8,93.3,4.6],"c":"force","parte":"x"},{"t":"circle","p":[232.9,105.4,4.6],"c":"force","parte":"x"},{"t":"circle","p":[241.3,113.8,4.6],"c":"force","parte":"x"},{"t":"circle","p":[247.2,119.7,4.6],"c":"force","parte":"x"},{"t":"circle","p":[251.4,123.9,4.6],"c":"force","parte":"x"},{"t":"text","p":[159.0,57.5],"s":"x₀","size":15,"i":true,"c":"force","parte":"x"},{"t":"text","p":[183.6,84.1],"s":"x₁","size":15,"i":true,"c":"force","parte":"x"},{"t":"text","p":[323.0,99.5],"s":"× 0,7","size":16,"c":"force4","parte":"l"},{"t":"text","p":[323.0,117.5],"s":"ogni anno","size":13,"c":"force4","parte":"l"}]}
---
$$\parte{x}{\vect{x}_n}=\parte{e}{\vect{e}}+\parte{l}{0{,}7^{\,n}}\;\parte{d}{\vect{d}}$$

Qui $\vect{e}=(1000,500)$ e $\vect{d}=(-400,400)$, in migliaia di abitanti.
[x] $\vect{x}_n$ : lo stato dopo $n$ anni; nella figura i punti sono gli stati successivi
[e] $\vect{e}$ : l'equilibrio, il pezzo con autovalore $1$, che resta uguale
[d] $\vect{d}$ : la distanza iniziale dall'equilibrio, lungo l'altro autovettore
[l] $0{,}7^{\,n}$ : il fattore che accorcia la distanza a ogni anno
:::

## La dimostrazione {#dimostrazione}

La matrice $T$ ha una proprietà che ne spiega l'equilibrio: i numeri di ogni colonna sono maggiori o uguali a zero e hanno somma $1$, perché ogni abitante finisce da qualche parte. Una matrice così si chiama **stocastica**.

::: legge Autovalori di una matrice stocastica
Una matrice stocastica ha sempre l'autovalore $1$, e tutti i suoi autovalori hanno modulo minore o uguale a $1$.
:::

**L'autovalore $1$ esiste sempre.** Sia $\vect{u}=(1,1,\dots,1)$. Il prodotto $S^{\mathsf T}\vect{u}$ contiene le somme delle righe di $S^{\mathsf T}$, cioè delle colonne di $S$, che valgono tutte $1$. Quindi $S^{\mathsf T}\vect{u}=\vect{u}$, e $1$ è autovalore della trasposta. Una matrice e la sua trasposta hanno lo stesso polinomio caratteristico, perché $\det(S^{\mathsf T}-\lambda I)=\det\big((S-\lambda I)^{\mathsf T}\big)=\det(S-\lambda I)$. Dunque $1$ è autovalore anche di $S$.

**Nessun autovalore supera $1$ in modulo.** Per un vettore $\vect{v}$ poniamo $\lVert\vect{v}\rVert=\sum_j\lvert v_j\rvert$. Allora

$$\lVert S\vect{v}\rVert=\sum_i\Big|\sum_j S_{ij}v_j\Big|\le\sum_j\Big(\sum_i S_{ij}\Big)\lvert v_j\rvert=\sum_j\lvert v_j\rvert=\lVert\vect{v}\rVert.$$

Se $S\vect{v}=\lambda\vect{v}$ con $\vect{v}\neq\vect{0}$, il primo membro vale $\lvert\lambda\rvert\,\lVert\vect{v}\rVert$. Ne segue $\lvert\lambda\rvert\,\lVert\vect{v}\rVert\le\lVert\vect{v}\rVert$, da cui $\lvert\lambda\rvert\le 1$. $\square$

Il teorema garantisce che nessun pezzo esploda e che almeno uno resti. Perché l'equilibrio sia unico e venga raggiunto da ogni partenza serve un'ipotesi in più: che da ogni stato si possa arrivare a ogni altro, e che esista un numero di passi dopo il quale tutti i passaggi sono possibili insieme. Nella matrice $T$ tutti i numeri sono positivi, e un passo solo basta.

## Esempi svolti {#esempi}

::: esempio Evoluzione ed equilibrio di una popolazione
Trovare la popolazione dopo $n$ anni e quella di equilibrio.

**L'equilibrio.** L'autospazio di $1$ è la retta di $(2,1)$. La popolazione totale resta $1500$, quindi l'equilibrio è il multiplo di $(2,1)$ con somma $1500$: $\vect{e}=(1000,500)$.

**La distanza iniziale.** $\vect{d}=\vect{x}_0-\vect{e}=(600,900)-(1000,500)=(-400,400)$. È un multiplo di $(1,-1)$, l'altro autovettore, come deve essere: la somma delle due coordinate è zero perché il totale coincide.

**La formula.** $x_n=1000-400\cdot 0{,}7^n$ e $y_n=500+400\cdot 0{,}7^n$.

**Il controllo.** Per $n=1$: $x_1=1000-280=720$. Il conto diretto dà $0{,}9\cdot 600+0{,}2\cdot 900=540+180=720$.

**Quanto tempo serve.** Dopo $10$ anni $0{,}7^{10}\approx 0{,}0282$, e la città ha circa $989$ mila abitanti: a $11$ mila dall'equilibrio.
:::

::: esempio Importanza di tre pagine web
Tre pagine web si citano così: A rimanda a B e a C, B rimanda a C, C rimanda ad A. Un visitatore segue ogni volta un collegamento a caso. In quale pagina passa più tempo?

**La matrice.** Ogni pagina divide la propria importanza in parti uguali fra quelle che cita. Le colonne sono le pagine di partenza, nell'ordine A, B, C:

$$S=\begin{pmatrix}0&0&1\\\tfrac12&0&0\\\tfrac12&1&0\end{pmatrix}.$$

**L'equilibrio.** L'importanza è un vettore che la matrice lascia uguale, cioè un autovettore con autovalore $1$. Le equazioni sono $a=c$, $b=\tfrac12 a$, $c=\tfrac12 a+b$. Con $a=2$ si ha $b=1$ e $c=2$. Dividendo per la somma, i pesi sono $\tfrac25$, $\tfrac15$, $\tfrac25$.

**Il commento.** B è citata da una pagina importante, che però divide la sua citazione in due. C riceve due citazioni e passa tutto il suo peso ad A.

**La versione al calcolatore.** Il metodo delle potenze parte da pesi uguali e applica la matrice molte volte.

```python I pesi di tre pagine
collegamenti = {"A": ["B", "C"], "B": ["C"], "C": ["A"]}
peso = {p: 1 / 3 for p in collegamenti}

for passo in range(40):
    nuovo = {p: 0 for p in collegamenti}
    for pagina, citate in collegamenti.items():
        for q in citate:
            nuovo[q] += peso[pagina] / len(citate)
    peso = nuovo

for p in peso:
    print(p, round(peso[p], 3))
>>> uscita
A 0.4
B 0.2
C 0.4
```

L'algoritmo PageRank, con cui nacque il motore di ricerca Google, applica questa idea a miliardi di pagine, con una correzione che si vede nell'ultimo esercizio.
:::

::: esempio Modi di vibrazione di due masse
Due masse uguali $m$ sono in fila fra due pareti, legate da tre molle di costante $k$. Se $x_1$ e $x_2$ sono gli spostamenti dalla posizione di riposo, le [leggi delle oscillazioni](unit:physics-16) danno $m\ddot{x}_1=-2kx_1+kx_2$ e $m\ddot{x}_2=kx_1-2kx_2$. Quali oscillazioni hanno una frequenza sola?

**In forma di matrice.** Con $K=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ il sistema è $m\ddot{\vect{x}}=-kK\vect{x}$.

**Lungo un autovettore.** Se $\vect{x}(t)=q(t)\,\vect{v}$ e $K\vect{v}=\lambda\vect{v}$, resta un'equazione sola, $m\ddot q=-k\lambda q$: è un oscillatore armonico di pulsazione $\omega=\sqrt{\lambda k/m}$.

**I due modi.** $K$ ha autovalori $1$ e $3$, con autovettori $(1,1)$ e $(1,-1)$. Nel primo modo le masse si muovono insieme, la molla centrale resta della stessa lunghezza e $\omega=\sqrt{k/m}$. Nel secondo si muovono in versi opposti, la molla centrale lavora di più e $\omega=\sqrt{3k/m}$.

**Il caso generale.** Ogni moto è la somma di questi due. Gli autovettori sono i modi di vibrare, gli autovalori ne fissano le frequenze: vale per due masse, per un ponte e per una molecola.
:::

## Gli errori tipici {#errori}

::: errore Equilibrio dipendente dallo stato iniziale
Se all'inizio quasi tutti vivono in campagna, sembra naturale che la campagna conservi un vantaggio. La formula lo smentisce: l'effetto della partenza sta nel termine con $0{,}7^n$, che si spegne. Del punto di partenza resta soltanto il totale degli abitanti.
:::

::: errore Segno considerato al posto del modulo
Fra $0{,}9$ e $-1{,}1$ il numero più grande è il primo, ma il pezzo che prevale è il secondo: $(-1{,}1)^n$ cresce in valore assoluto e cambia segno a ogni passo, mentre $0{,}9^n$ si spegne. Per il comportamento a lungo andare conta $\lvert\lambda\rvert$.
:::

::: errore Autovalori prossimi a uno
Dopo un passo la differenza è trascurabile. Dopo $100$ passi $0{,}99^{100}\approx 0{,}37$, dopo $1000$ passi rimane meno di un ventimillesimo. Nei sistemi che si ripetono molte volte la distanza da $1$ è l'informazione più importante, anche quando è piccola.
:::

## Esercizi {#esercizi}

::: esercizio Distribuzione stazionaria di due stazioni [base]
Un servizio ha due stazioni di biciclette. Ogni giorno metà delle biciclette di A va in B e un quarto di quelle di B va in A. Come si dividono a lungo andare $120$ biciclette?
>>> soluzione
**La matrice.** Con A per prima, le colonne sono $(0{,}5;\;0{,}5)$ e $(0{,}25;\;0{,}75)$: $T=\begin{pmatrix}0{,}5&0{,}25\\0{,}5&0{,}75\end{pmatrix}$.
---
**L'equazione.** L'equilibrio soddisfa $T\vect{e}=\vect{e}$. La prima riga dà $0{,}5\,a+0{,}25\,b=a$, cioè $b=2a$.
---
**Il totale.** Da $a+b=120$ si ha $a=40$ e $b=80$. Il controllo: da A partono $20$ biciclette, da B ne arrivano $20$.
---
**La velocità.** La traccia è $1{,}25$, quindi l'altro autovalore è $0{,}25$. La distanza dall'equilibrio si riduce a un quarto ogni giorno.
:::

::: esercizio Classificazione dei comportamenti asintotici [base]
Descrivi il comportamento a lungo andare di un sistema $2\times 2$ con autovalori: $0{,}5$ e $0{,}9$; $1$ e $-0{,}3$; $1{,}02$ e $0{,}4$; $0{,}6\pm 0{,}8i$.
>>> soluzione
**Primo.** Entrambi i moduli sono minori di $1$: lo stato tende a zero, e nell'ultimo tratto segue la direzione di $0{,}9$, che si spegne più lentamente.
---
**Secondo.** Il pezzo con autovalore $1$ resta, l'altro si spegne cambiando segno a ogni passo. Il sistema si avvicina all'equilibrio saltando da una parte all'altra.
---
**Terzo.** Il pezzo con $1{,}02$ cresce del $2\%$ a ogni passo e alla fine prevale.
---
**Quarto.** Il modulo è $\sqrt{0{,}36+0{,}64}=1$. Lo stato gira senza spegnersi e senza crescere.
:::

::: esercizio Formula chiusa per i numeri di Fibonacci [medio]
La successione $0,1,1,2,3,5,8,\dots$ soddisfa $F_{n+1}=F_n+F_{n-1}$. Scrivila con una matrice e trova una formula per $F_n$.
>>> soluzione
**La matrice.** Lo stato è la coppia $(F_{n+1},F_n)$. Il passo successivo è $(F_{n+1}+F_n,\;F_{n+1})$, quindi la matrice è $\begin{pmatrix}1&1\\1&0\end{pmatrix}$.
---
**Gli autovalori.** $\lambda^2-\lambda-1=0$ dà $\varphi=\frac{1+\sqrt5}{2}\approx 1{,}618$ e $\psi=\frac{1-\sqrt5}{2}\approx-0{,}618$. Gli autovettori sono $(\varphi,1)$ e $(\psi,1)$.
---
**La scomposizione.** Lo stato iniziale è $(1,0)$. Da $a(\varphi,1)+b(\psi,1)=(1,0)$ si ha $b=-a$ e $a(\varphi-\psi)=1$. Poiché $\varphi-\psi=\sqrt5$, $a=\tfrac{1}{\sqrt5}$.
---
**La formula.** Leggendo la seconda coordinata, $F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$. Il termine con $\psi$ si spegne, quindi $F_n$ è l'intero più vicino a $\varphi^n/\sqrt5$. Per $n=12$ si ottiene $144{,}001$, e infatti $F_{12}=144$.
:::

::: esercizio Popolazione strutturata per età [medio]
Ogni anno una giovane genera in media una figlia e un'adulta ne genera quattro; metà delle giovani diventa adulta, e le adulte vivono un anno. La matrice è $L=\begin{pmatrix}1&4\\\tfrac12&0\end{pmatrix}$. Come cresce la popolazione e con quale rapporto fra le età?
>>> soluzione
**Gli autovalori.** Traccia $1$, determinante $-2$: $\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)$, quindi $2$ e $-1$.
---
**Il pezzo dominante.** L'autovalore di modulo maggiore è $2$: a lungo andare la popolazione raddoppia ogni anno.
---
**Il rapporto fra le età.** $L-2I=\begin{pmatrix}-1&4\\\tfrac12&-2\end{pmatrix}$ dà $x=4y$: quattro giovani per ogni adulta.
---
**Il termine che oscilla.** L'autovalore $-1$ aggiunge una correzione che si ribalta ogni anno senza crescere. Rispetto a $2^n$ diventa presto trascurabile.
:::

::: esercizio Matrice di Google [avanzato]
Sia $S$ una matrice stocastica $N\times N$ e sia $J$ la matrice con tutti i numeri uguali a $1$. PageRank usa $G=0{,}85\,S+\frac{0{,}15}{N}J$: ogni tanto il visitatore salta su una pagina a caso. Dimostra che ogni autovettore di $S$ con autovalore $\lambda\neq 1$ è autovettore di $G$ con autovalore $0{,}85\,\lambda$. Perché questo aiuta il calcolo?
>>> soluzione
**La somma delle coordinate.** Sia $S\vect{v}=\lambda\vect{v}$ e sia $s$ la somma delle coordinate di $\vect{v}$. Le colonne di $S$ hanno somma $1$, quindi anche $S\vect{v}$ ha somma $s$. D'altra parte $\lambda\vect{v}$ ha somma $\lambda s$.
---
**La conseguenza.** Da $s=\lambda s$ con $\lambda\neq 1$ segue $s=0$.
---
**Il termine con J.** Ogni coordinata di $J\vect{v}$ è la somma $s$, quindi $J\vect{v}=\vect{0}$. Dunque $G\vect{v}=0{,}85\,S\vect{v}=0{,}85\,\lambda\,\vect{v}$.
---
**Il vantaggio.** Tutti gli autovalori diversi da $1$ hanno modulo minore o uguale a $0{,}85$. La distanza dall'equilibrio si riduce almeno del $15\%$ a ogni passo, qualunque sia il numero di pagine: dopo $50$ passi ne resta al massimo lo $0{,}03\%$.
:::

## Hai capito? {#domande}

::: domanda Confronto fra velocità di convergenza
Due sistemi hanno un equilibrio. Il primo ha autovalori $1$ e $0{,}2$, il secondo $1$ e $0{,}95$. Quale lo raggiunge prima?
(x) Il primo. | La distanza dall'equilibrio si riduce al $20\%$ a ogni passo nel primo, al $95\%$ nel secondo.
( ) Il secondo, perché $0{,}95$ è più vicino a $1$. | Un autovalore vicino a $1$ significa che quel pezzo dura a lungo, quindi l'equilibrio tarda.
( ) Insieme, perché hanno in comune l'autovalore $1$. | L'autovalore $1$ dice che l'equilibrio esiste. La velocità dipende dall'altro.
:::

::: domanda Autovalore dominante negativo
Un sistema ha autovalori $0{,}9$ e $-0{,}95$, e lo stato iniziale ha un pezzo lungo ciascun autovettore. Che cosa accade dopo molti passi?
( ) Lo stato cresce, perché $0{,}9$ e $0{,}95$ sono vicini a $1$. | Vicini a $1$, e comunque minori: entrambi i pezzi si spengono.
( ) Lo stato si allinea al primo autovettore, perché $0{,}9$ è l'unico autovalore positivo. | A decidere è il modulo, e $0{,}95$ è maggiore di $0{,}9$.
(x) Lo stato si spegne, allineandosi al secondo autovettore e cambiando verso a ogni passo. | $(-0{,}95)^n$ si spegne più lentamente di $0{,}9^n$, e il suo segno si alterna.
:::

::: domanda Interpretazione dell'autovettore stazionario
Nell'esempio delle pagine web, che cosa rappresenta l'autovettore con autovalore $1$?
( ) Il numero di collegamenti che ogni pagina riceve. | B e A ricevono entrambe un collegamento solo, e hanno pesi diversi. Conta anche da chi arriva il collegamento.
(x) La divisione dei visitatori che si riproduce uguale a ogni passo. | L'uguaglianza $S\vect{e}=\vect{e}$ dice proprio questo: dopo un altro passo la divisione è la stessa.
( ) La pagina da cui conviene partire. | L'equilibrio è lo stesso da ogni partenza; il punto iniziale cambia soltanto il percorso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In un cambiamento che si ripete, ogni pezzo lungo un autovettore evolve da solo, moltiplicandosi per il suo autovalore.
- Il modulo dell'autovalore decide se il pezzo si spegne, resta o cresce. A lungo andare prevale il modulo più grande.
- L'equilibrio di una matrice stocastica è un autovettore con autovalore $1$; la velocità con cui ci si arriva dipende dal secondo autovalore.
- Nei sistemi che oscillano gli autovettori sono i modi di vibrare, gli autovalori danno le frequenze.
:::

**Prima di questa lezione**: [Procedimento di diagonalizzazione](unit:autovalori-3).

**Altrove nell'ammasso**: la stessa idea torna nell'analisi delle componenti principali, dove gli autovettori della matrice di covarianza indicano le direzioni in cui i dati variano di più; e in Quantumbra, dove gli autovalori di un'osservabile sono i risultati possibili della misura.

**Nella galassia di GAIA**: le [oscillazioni armoniche](unit:physics-16) e le [oscillazioni di molecole](unit:math-p12) riprendono i modi di vibrare.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, le sezioni sulle matrici di Markov e sulle equazioni alle differenze; A. Langville e C. Meyer, *Google's PageRank and Beyond*.
