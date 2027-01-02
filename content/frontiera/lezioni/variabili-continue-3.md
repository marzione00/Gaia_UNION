---
unit: variabili-continue-3
titolo: Trasformazione e generazione di variabili
sottotitolo: Come cambia una densità quando si cambia variabile, e come ottenere qualunque legge da un numero a caso
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Generazione di variabili con legge assegnata
Un calcolatore produce numeri a caso uniformi fra zero e uno, e nient'altro. Un simulatore di traffico ha bisogno di attese esponenziali, un videogioco di altezze normali, un fisico di direzioni nello spazio. Come si ottengono da quell'unica sorgente?
:::

La via è trasformare: si applica una funzione al numero uniforme e si ottiene un numero con un'altra legge. Per scegliere la funzione giusta bisogna sapere come si deforma una densità quando la variabile viene allungata, compressa o piegata. La stessa domanda si presenta ogni volta che si cambia unità, che si passa dalla velocità al tempo di percorrenza, o dal raggio al volume.

## L'idea in parole {#idea}

::: idea Un elastico con della vernice
Dipingiamo un elastico in modo uniforme e tiriamolo in modo disuguale. Dove si allunga molto la vernice si dirada, dove resta corto rimane fitta. La quantità di vernice fra due segni è sempre la stessa, perché i segni si muovono insieme alla vernice. La probabilità si comporta così: il peso fra due punti si conserva, e la densità cambia per compensare l'allungamento.
:::

Per ottenere una forma voluta basta tirare l'elastico nel modo giusto. La ripartizione della legge desiderata dice esattamente come.

L'analogia ha due limiti.

- Un elastico si tira senza sovrapporsi. Una funzione come il quadrato manda due punti nello stesso, e lì le due quantità di vernice si sommano.
- La vernice si vede. Della trasformazione conta soltanto il risultato numerico, e funzioni diverse possono produrre la stessa legge.

## L'esperimento guidato {#esperimento}

::: previsione Distribuzione del quadrato di un'uniforme
$U$ è uniforme fra $0$ e $1$. Quanto è probabile che $U^2$ sia minore di $0{,}25$?
( ) $0{,}25$, perché anche $U^2$ sta fra $0$ e $1$.
(x) $0{,}5$.
( ) $0{,}0625$.
( ) $0{,}75$.
>>> esito
$U^2<0{,}25$ accade quando $U<0{,}5$. Il quadrato schiaccia verso lo zero, e metà della vernice finisce nel primo quarto. Stare fra zero e uno descrive l'intervallo dei valori, e lascia aperto come sono distribuiti.
:::

::: laboratorio leggi
{"legge":"esponenziale","m":2,"cumulata":true,"intervallo":[0,1.39]}
---
La curva è la ripartizione di un'attesa di media $2$. Leggila al contrario: scegli un'altezza sull'asse verticale, segui il tratteggio fino alla curva e scendi. All'altezza $0{,}5$ corrisponde circa $1{,}39$. Che cosa corrisponde a $0{,}9$?
:::

All'altezza $0{,}9$ si trova $4{,}61$, perché $1-e^{-t/2}=0{,}9$ dà $t=2\ln 10$. Scegliendo le altezze a caso, uniformemente, le ascisse che si trovano seguono proprio la legge disegnata. Dove la curva è ripida molte altezze cadono in un tratto breve, e i valori si addensano; dove è quasi piatta poche altezze coprono un tratto lungo. Il problema di partenza è risolto: basta leggere la ripartizione dall'asse verticale a quello orizzontale.

## Il formalismo {#formalismo}

::: legge Cambio di variabile
Sia $X$ con densità $f_X$ e sia $Y=g(X)$, con $g$ crescente oppure decrescente e derivabile. Se $x=g^{-1}(y)$, allora $f_Y(y)=f_X(x)\,\left|\dfrac{dx}{dy}\right|$.
:::

La regola pratica passa sempre dalla ripartizione: si scrive $P(Y\le y)$, si traduce in una condizione su $X$, si deriva. Funziona anche quando $g$ sale e scende.

::: legge Metodo dell'inversa
Se $F$ è una ripartizione continua e strettamente crescente e $U$ è uniforme fra $0$ e $1$, allora $X=F^{-1}(U)$ ha ripartizione $F$.
:::

::: lettura Dall'asse verticale a quello orizzontale
{"w":440,"h":250,"items":[{"t":"axes","o":[52,206],"x":[362,"x"],"y":[190,"u"],"sx":44,"sy":170,"xt":[[2,"2"],[4,"4"],[6,"6"]],"yt":[[0.5,"0,5"],[1,"1"]]},{"t":"poly","pts":[[52.0,206.0],[60.8,189.8],[69.6,175.2],[78.4,161.9],[87.2,150.0],[96.0,139.1],[104.8,129.3],[113.6,120.4],[122.4,112.4],[131.2,105.1],[140.0,98.5],[148.8,92.6],[157.6,87.2],[166.4,82.3],[175.2,77.9],[184.0,73.9],[192.8,70.3],[201.6,67.1],[210.4,64.1],[219.2,61.4],[228.0,59.0],[236.8,56.8],[245.6,54.8],[254.4,53.0],[263.2,51.4],[272.0,50.0],[280.8,48.6],[289.6,47.4],[298.4,46.3],[307.2,45.4],[316.0,44.5],[324.8,43.7],[333.6,42.9],[342.4,42.3],[351.2,41.7],[360.0,41.1],[368.8,40.6],[377.6,40.2],[386.4,39.8],[395.2,39.4],[404.0,39.1]],"c":"ax","w":3},{"t":"arrow","p":[52,155.0,81.4,155.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[83.4,155.0,83.4,204],"c":"force3","w":2.4,"parte":"x"},{"t":"arrow","p":[52,121.0,111.0,121.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[113.0,121.0,113.0,204],"c":"force3","w":2.4,"parte":"x"},{"t":"arrow","p":[52,70.0,191.6,70.0],"c":"force","w":2.4,"parte":"u"},{"t":"arrow","p":[193.6,70.0,193.6,204],"c":"force3","w":2.4,"parte":"x"},{"t":"text","p":[254.4,100.6],"s":"media 2","size":15,"c":"accent","a":"start","parte":"m"}]}
---
$$\parte{x}{x}=F^{-1}(\parte{u}{u})=-\parte{m}{m}\,\ln(1-\parte{u}{u})$$

[u] $u$ : il numero uniforme fornito dal calcolatore, un'altezza fra $0$ e $1$
[x] $x$ : l'attesa ottenuta scendendo dalla curva
[m] $m$ : la media dell'esponenziale: allunga tutto in proporzione
:::

| Si vuole | Ricetta da $U$ uniforme | Motivo |
|---|---|---|
| uniforme su $[a,b]$ | $a+(b-a)U$ | allungare e spostare |
| evento di probabilità $p$ | $U<p$ | la lunghezza del tratto è $p$ |
| dado a sei facce | parte intera di $6U$, più $1$ | sei tratti uguali |
| esponenziale di media $m$ | $-m\ln(1-U)$ | inversa della ripartizione |
| normale $\mu,\sigma$ | $\mu+\sigma Z$, con $Z$ standard | standardizzazione al contrario |

I numeri «a caso» del calcolatore vengono in realtà da una formula deterministica: partendo da un valore iniziale, il seme, ogni numero si ricava dal precedente. Lo stesso seme ridà la stessa sequenza, e questo permette di ripetere un esperimento e di cercare un errore. Per simulazioni e giochi basta che la sequenza superi molti test statistici. Per le chiavi crittografiche serve di più: chi osserva alcuni numeri deve essere incapace di prevedere i successivi, e si usano generatori diversi.

::: approfondimento Metodo di Box e Muller
La ripartizione normale è priva di un'inversa semplice, e nel 1958 George Box e Mervin Muller trovarono una scorciatoia. Due normali indipendenti, viste come coordinate di un punto del piano, hanno una densità che dipende soltanto dalla distanza dal centro. La direzione è quindi uniforme, e il quadrato della distanza è esponenziale di media $2$. Da due numeri uniformi si costruiscono la distanza, $\sqrt{-2\ln(1-U_1)}$, e l'angolo, $2\pi U_2$; tornando alle coordinate cartesiane si ottengono due normali standard indipendenti. È uno dei casi in cui il problema a due dimensioni è più facile di quello a una. Il laboratorio delle variabili congiunte disegna le sue nuvole in questo modo.
:::

## Le dimostrazioni {#dimostrazione}

**Il cambio di variabile.** Se $g$ è crescente, $F_Y(y)=P(g(X)\le y)=P(X\le g^{-1}(y))=F_X(g^{-1}(y))$. Derivando con la regola della catena, $f_Y(y)=f_X(g^{-1}(y))\,\tfrac{d}{dy}g^{-1}(y)$. Se $g$ è decrescente la disuguaglianza si rovescia, $F_Y(y)=1-F_X(g^{-1}(y))$, e la derivata cambia segno come quella di $g^{-1}$: il valore assoluto copre i due casi. $\square$

**Il metodo dell'inversa.** $P(F^{-1}(U)\le x)=P(U\le F(x))=F(x)$, perché per una variabile uniforme fra $0$ e $1$ la probabilità di stare sotto $c$ è $c$. $\square$

**Al contrario.** Se $X$ ha ripartizione $F$ continua e strettamente crescente, $F(X)$ è uniforme: $P(F(X)\le u)=P(X\le F^{-1}(u))=u$. Applicare la ripartizione ipotizzata ai dati e controllare che i risultati siano uniformi è un buon modo di mettere alla prova un modello. $\square$

## Esempi svolti {#esempi}

::: esempio Densità di $U^2$
$U$ è uniforme fra $0$ e $1$ e $Y=U^2$. Trovare densità e media di $Y$.

**La ripartizione.** $P(U^2\le y)=P(U\le\sqrt y)=\sqrt y$.

**La densità.** $f_Y(y)=\tfrac1{2\sqrt y}$, altissima vicino a zero e uguale a $\tfrac12$ in $1$.

**La media.** Senza passare dalla densità: $E(U^2)=\int_0^1u^2du=\tfrac13$. Per una media basta integrare $g(u)$ con la densità di partenza.
:::

::: esempio Tempo medio a velocità casuale
Un percorso di $120$ km si fa a una velocità uniforme fra $60$ e $120$ km all'ora. Quanto dura in media il viaggio?

**La tentazione.** Velocità media $90$, tempo $\tfrac{120}{90}\approx 1{,}33$ ore.

**Il conto.** $E\!\left(\tfrac{120}{V}\right)=\int_{60}^{120}\tfrac{120}{v}\cdot\tfrac1{60}\,dv=2\ln 2\approx 1{,}386$ ore.

**La lettura.** Tre minuti in più: i viaggi lenti pesano più di quanto i veloci recuperino. Per una funzione curva la media della funzione e la funzione della media sono diverse.
:::

::: esempio Punti uniformi in un cerchio
Si vogliono punti uniformi in un cerchio di raggio $1$. Come si genera la distanza dal centro?

**La ripartizione.** In proporzione all'area, $F(r)=r^2$.

**L'inversa.** $R=\sqrt U$. L'angolo è $2\pi U'$, con un secondo numero.

**L'errore tipico.** Con $R=U$ metà dei punti cadrebbe entro mezzo raggio, cioè in un quarto dell'area: si vedrebbe un addensamento al centro.
:::

Il programma genera centomila attese con il metodo dell'inversa e le confronta con la teoria.

```python Attese esponenziali da numeri uniformi
import random
from math import exp, log

random.seed(3)
m, N = 2.0, 100_000
attese = [-m * log(1 - random.random()) for _ in range(N)]

media = sum(attese) / N
print("media:", round(media, 1))
for t in (1, 2, 5):
    quota = sum(x > t for x in attese) / N
    print(f"P(T > {t}) = {quota:.2f}   teoria {exp(-t / m):.2f}")
>>> uscita
media: 2.0
P(T > 1) = 0.61   teoria 0.61
P(T > 2) = 0.37   teoria 0.37
P(T > 5) = 0.08   teoria 0.08
```

Si usa $1-U$ al posto di $U$ perché molti generatori possono restituire zero, e il logaritmo di zero fermerebbe il programma.

## Gli errori tipici {#errori}

::: errore Fattore di trasformazione omesso
Sostituire $x=g^{-1}(y)$ in $f_X$ lasciando fuori $\left|\tfrac{dx}{dy}\right|$ dà una curva la cui area è diversa da uno. L'area è il controllo più rapido.
:::

::: errore Scambio fra media e funzione
$E(g(X))=g(E(X))$ vale per le funzioni lineari. Per l'inverso, il quadrato, il logaritmo la differenza può essere grande.
:::

::: errore Ramo omesso in una trasformazione
Con $Y=X^2$ e $X$ anche negativa, $P(Y\le y)=P(-\sqrt y\le X\le\sqrt y)$. I due rami contribuiscono entrambi alla densità.
:::

::: errore Riuso dello stesso numero casuale
Distanza e angolo di un punto a caso richiedono due numeri diversi. Con lo stesso $U$ per entrambi i punti si dispongono su una spirale.
:::

## Esercizi {#esercizi}

::: esercizio Trasformazioni di un'uniforme [base]
Da $U$ uniforme fra $0$ e $1$ costruisci un numero uniforme fra $5$ e $8$ e un evento di probabilità $0{,}35$. Che cosa danno per $U=0{,}2$?
>>> soluzione
**Il numero.** $5+3U$, che per $U=0{,}2$ vale $5{,}6$.
---
**L'evento.** $U<0{,}35$: con $0{,}2$ accade.
:::

::: esercizio Metodo dell'inversione [base]
$X$ ha ripartizione $F(x)=\tfrac{x^2}{16}$ fra $0$ e $4$. Scrivi la ricetta per generarla e il valore che si ottiene da $U=0{,}25$.
>>> soluzione
**L'inversa.** $u=\tfrac{x^2}{16}$ dà $x=4\sqrt u$.
---
**Il valore.** $4\cdot 0{,}5=2$, il punto sotto il quale sta un quarto dell'area.
:::

::: esercizio Esponenziale di una variabile esponenziale [medio]
$X$ è esponenziale di tasso $1$. Trova la densità di $Y=e^X$. Il suo valore atteso esiste?
>>> soluzione
**La coda.** Per $y\ge 1$, $P(Y>y)=P(X>\ln y)=e^{-\ln y}=\tfrac1y$.
---
**La densità.** $f_Y(y)=\tfrac1{y^2}$ per $y\ge 1$.
---
**La media.** $\int_1^\infty y\cdot\tfrac1{y^2}dy=\int_1^\infty\tfrac{dy}y$ diverge: manca un valore atteso. L'esponenziale di un'attesa ordinaria produce già una coda pesante.
:::

::: esercizio Legge chi quadro con un grado di libertà [medio]
$Z$ è normale standard e $Y=Z^2$. Calcola $P(Y\le 1)$, $P(Y\le 4)$ ed $E(Y)$.
>>> soluzione
**Le probabilità.** $P(-1\le Z\le 1)\approx 0{,}683$ e $P(-2\le Z\le 2)\approx 0{,}954$.
---
**La media.** $E(Z^2)=\operatorname{Var}(Z)+E(Z)^2=1$.
---
**Il nome.** È la legge chi quadrato con un grado di libertà, molto usata nei test statistici.
:::

::: esercizio Metodo del rifiuto [avanzato]
Si vuole la densità $f(x)=6x(1-x)$ fra $0$ e $1$, che vale al massimo $\tfrac32$. Si estraggono $x$ uniforme fra $0$ e $1$ e un'altezza $h$ uniforme fra $0$ e $\tfrac32$; se $h\le f(x)$ si tiene $x$, altrimenti si ricomincia. Perché funziona? Quanti tentativi servono in media?
>>> soluzione
**La figura.** $(x,h)$ è un punto a caso in un rettangolo di area $\tfrac32$, e si tengono i punti sotto la curva.
---
**La legge.** Fra i punti tenuti, quelli con ascissa in un tratto sono in proporzione all'area sotto la curva in quel tratto: è la definizione di densità $f$.
---
**I tentativi.** Si accetta con probabilità $\tfrac{1}{3/2}=\tfrac23$. L'attesa è geometrica: in media $1{,}5$ tentativi.
---
**Quando conviene.** Serve soltanto saper calcolare $f$, anche quando la ripartizione è priva di un'inversa. Diventa lento se la curva è stretta e il rettangolo grande.
:::

## Hai capito? {#domande}

::: domanda Densità dopo un cambio di unità
$X$ in metri ha densità $f$. In centimetri, $Y=100X$, la densità in $y$ è:
( ) $f\!\left(\tfrac y{100}\right)$. | Manca il fattore: l'area diventerebbe $100$.
( ) $100\,f(100y)$. | È il cambio opposto, dai centimetri ai metri.
(x) $\tfrac1{100}f\!\left(\tfrac y{100}\right)$. | Il tratto è cento volte più lungo, l'altezza cento volte più bassa.
:::

::: domanda Valori che generano attese lunghe
Applicando $-m\ln(1-U)$, da quali valori di $U$ nascono le attese più lunghe?
(x) Dai valori vicini a $1$. | Lì $1-U$ è piccolissimo e il logaritmo molto negativo.
( ) Dai valori vicini a $0$. | Con $U=0$ l'attesa è zero.
( ) Da tutti allo stesso modo. | La funzione è crescente: ogni $U$ più grande dà un'attesa più lunga.
:::

::: domanda Disuguaglianza di Jensen per l'inverso
$X$ è positiva e varia. Rispetto a $\tfrac1{E(X)}$, il valore di $E\!\left(\tfrac1X\right)$ è:
( ) Uguale. | Vale soltanto se $X$ è costante.
(x) Maggiore. | La curva $\tfrac1x$ è convessa: i valori piccoli di $X$ alzano la media più di quanto i grandi la abbassino.
( ) Minore. | Accade con funzioni concave, come il logaritmo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In una trasformazione il peso fra due punti si conserva, e la densità si corregge con $\left|\tfrac{dx}{dy}\right|$.
- Nei casi dubbi si passa dalla ripartizione e si deriva.
- $F^{-1}(U)$ genera qualunque legge di cui si sappia invertire la ripartizione.
- La media di una funzione curva è diversa dalla funzione della media.
:::

**Prima di questa lezione**: [Legge esponenziale e legge normale](unit:variabili-continue-2).

**Dopo questa lezione**: [Misure, affidabilità, code](unit:variabili-continue-4).

**Per approfondire**: L. Devroye, *Non-Uniform Random Variate Generation*, il capitolo 2; J. K. Blitzstein e J. Hwang, *Introduction to Probability*, il capitolo 8.
