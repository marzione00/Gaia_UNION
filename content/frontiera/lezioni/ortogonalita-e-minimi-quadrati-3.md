---
unit: ortogonalita-e-minimi-quadrati-3
titolo: Procedimento di Gram-Schmidt e minimi quadrati
sottotitolo: Raddrizzare una base, la fattorizzazione QR, le equazioni normali
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Retta ottimale per quattro punti
Quattro misure danno i punti $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$. La teoria prevede una retta $y=q+mx$. Nessuna retta passa per tutti e quattro. Quale scegliere, e con quale procedimento che funzioni anche con mille punti e dieci incognite?
:::

Il problema è il sistema $A\vect{x}=\vect{b}$ con quattro equazioni e due incognite, $q$ ed $m$. Al variare delle incognite $A\vect{x}$ percorre un piano dentro $\mathbb{R}^4$, e $\vect{b}$ ne sta fuori. Si cerca il punto del piano più vicino a $\vect{b}$, e le incognite che lo producono. Esistono due strade: scrivere che l'errore è ortogonale al piano, oppure costruire prima una base ortonormale del piano.

## L'idea in parole {#idea}

::: idea Togliere da ogni vettore ciò che è già stato detto
Per raddrizzare una base si procede un vettore alla volta. Il primo si tiene. Dal secondo si toglie la sua proiezione sul primo: resta la parte nuova, perpendicolare. Dal terzo si tolgono le proiezioni sui primi due, e così via. Lo spazio generato resta lo stesso, e alla fine le direzioni sono tutte ad angolo retto.
:::

Chi scrive il verbale di una riunione fa lo stesso: di ogni intervento annota soltanto ciò che aggiunge ai precedenti. Alla fine il verbale contiene tutto, senza ripetizioni.

L'analogia ha due limiti.

- Nel verbale conta l'ordine degli interventi, e così qui: partendo da un altro vettore si ottiene un'altra base ortonormale dello stesso spazio, ugualmente valida.
- Un intervento può essere quasi una ripetizione. Allora la parte nuova è minuscola, e gli arrotondamenti la rovinano: è il punto debole del metodo.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra rette candidate
Per i punti $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$, quale retta rende minima la somma dei quadrati degli scarti verticali?
( ) $y=\tfrac43x-\tfrac13$, che passa per il primo e l'ultimo punto.
(x) $y=1{,}1x$
( ) $y=x$
( ) $y=2{,}75$, la media dei valori.
>>> esito
Con $q=0$ e $m=1{,}1$ gli scarti sono $-0{,}1$; $0{,}8$; $-1{,}3$; $0{,}6$, e la somma dei quadrati è $2{,}7$. La retta per gli estremi dà circa $3{,}22$, $y=x$ dà $3$, la media dà $8{,}75$. La retta migliore manca tutti e quattro i punti, come accade quasi sempre, perché accontenta l'insieme.
:::

::: laboratorio minimi
{"punti":[[1,1],[2,3],[3,2],[4,5]],"retta":[2,0]}
---
Regola intercetta e pendenza per ridurre l'area dei quadrati. Tieni d'occhio le due somme degli scarti, semplice e pesata con $x$: si annullano insieme soltanto per la retta migliore.
:::

Quelle due somme nulle sono l'ortogonalità vista nei dati. La matrice del sistema ha per colonne $(1,1,1,1)$ e $(1,2,3,4)$. Dire che la somma degli scarti è zero significa che il vettore degli scarti è ortogonale alla prima colonna; dire che è zero la somma pesata con $x$ significa che è ortogonale alla seconda. Due condizioni, due incognite: un sistema quadrato, che ha soluzione.

C'è un secondo modo di vedere la stessa figura. Le due incognite sono i comandi con cui ci si muove su un piano dentro $\mathbb{R}^4$, e ogni retta provata nel laboratorio è un punto di quel piano. L'area totale dei quadrati è il quadrato della distanza fra quel punto e il vettore dei dati, $(1,3,2,5)$. Cercare la retta migliore e cercare il piede di una perpendicolare sono la stessa operazione, raccontata una volta nel piano del grafico e una volta nello spazio dei dati.

## Il formalismo {#formalismo}

::: definizione Soluzione ai minimi quadrati
Sia $A$ una matrice $m\times n$. Un vettore $\hat{\vect{x}}$ è una **soluzione ai minimi quadrati** di $A\vect{x}=\vect{b}$ se rende minima $\lVert\vect{b}-A\vect{x}\rVert$. Il vettore $\vect{r}=\vect{b}-A\hat{\vect{x}}$ contiene gli **scarti**, o residui.
:::

::: legge Equazioni normali
$\hat{\vect{x}}$ è soluzione ai minimi quadrati esattamente quando $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$. Se le colonne di $A$ sono indipendenti, $A^{\mathsf T}A$ è invertibile e la soluzione è unica.
:::

::: lettura Le equazioni normali per una retta
{"w":420,"h":250,"items":[{"t":"axes","o":[52,220],"x":[318,"x"],"y":[206,"y"],"sx":66,"sy":36,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[5,"5"]]},{"t":"line","p":[52,220,349.0,41.8],"c":"accent","w":2.6,"parte":"m"},{"t":"line","p":[118,184,118,180.4],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[118,184,5.5],"c":"force2","parte":"n"},{"t":"line","p":[184,112,184,140.8],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[184,112,5.5],"c":"force2","parte":"n"},{"t":"line","p":[250,148,250,101.2],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[250,148,5.5],"c":"force2","parte":"n"},{"t":"line","p":[316,40,316,61.6],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[316,40,5.5],"c":"force2","parte":"n"},{"t":"circle","p":[52,220,5],"c":"force","parte":"q"},{"t":"text","p":[32,238],"s":"q","size":18,"i":true,"c":"force","parte":"q"},{"t":"text","p":[272,130.4],"s":"r₃","size":17,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[164,124.8],"s":"r₂","size":17,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[343.0,94.0],"s":"y = q + m x","size":16,"i":true,"c":"accent","a":"middle","parte":"m"}]}
---
$$\begin{pmatrix}\parte{n}{n}&\sum x_i\\\sum x_i&\sum x_i^2\end{pmatrix}\begin{pmatrix}\parte{q}{q}\\\parte{m}{m}\end{pmatrix}=\begin{pmatrix}\sum y_i\\\sum x_iy_i\end{pmatrix}\;\Longleftrightarrow\;\sum\parte{r}{r_i}=0,\;\;\sum x_i\parte{r}{r_i}=0$$

[n] $n$ : il numero dei punti
[q] $q$ : l'intercetta, incognita
[m] $m$ : la pendenza, incognita
[r] $r_i=y_i-q-mx_i$ : lo scarto verticale del punto $i$
:::

**Gram e Schmidt.** Dati $\vect{a}_1,\dots,\vect{a}_n$ indipendenti, si pone $\vect{v}_1=\vect{a}_1$ e, per $k=2,\dots,n$,

$$\vect{v}_k=\vect{a}_k-\sum_{j<k}\frac{\vect{v}_j\cdot\vect{a}_k}{\vect{v}_j\cdot\vect{v}_j}\,\vect{v}_j,\qquad \vect{q}_k=\frac{\vect{v}_k}{\lVert\vect{v}_k\rVert}.$$

I vettori $\vect{q}_1,\dots,\vect{q}_n$ sono ortonormali, e per ogni $k$ i primi $k$ generano lo stesso spazio dei primi $k$ vettori di partenza.

Leggendo il procedimento al contrario, ogni $\vect{a}_k$ è una combinazione di $\vect{q}_1,\dots,\vect{q}_k$. In forma di matrici è la **fattorizzazione QR**: $A=QR$, con $Q$ a colonne ortonormali e $R$ triangolare superiore, $r_{jk}=\vect{q}_j\cdot\vect{a}_k$.

| Strada | Che cosa si risolve | Quando conviene |
|---|---|---|
| equazioni normali | $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$ | conti a mano, poche incognite, colonne ben distinte |
| QR | $R\hat{\vect{x}}=Q^{\mathsf T}\vect{b}$, dal basso verso l'alto | calcolo numerico, colonne quasi dipendenti |

Il modello può contenere qualunque funzione nota, purché le incognite vi compaiano in modo lineare. $y=a+bx+cx^2$ e $y=a+b\cos t+c\sin t$ si trattano allo stesso modo della retta: ogni funzione diventa una colonna di $A$.

::: approfondimento Stabilità numerica della fattorizzazione QR
Formare $A^{\mathsf T}A$ sembra innocuo e costa precisione. Se due colonne sono quasi uguali, per esempio $(1,1)$ e $(1,\,1+\varepsilon)$ con $\varepsilon=10^{-9}$, nella matrice $A^{\mathsf T}A$ la differenza compare come $\varepsilon^2=10^{-18}$, più piccola di quanto un numero ordinario di un calcolatore possa registrare accanto a $2$. La matrice diventa singolare per il programma, benché le colonne siano indipendenti. La fattorizzazione QR lavora direttamente su $A$, dove la differenza vale ancora $10^{-9}$ e si vede bene.
:::

## Le dimostrazioni {#dimostrazione}

**Le equazioni normali.** I vettori $A\vect{x}$ formano lo spazio colonna di $A$. Il più vicino a $\vect{b}$ è quello con errore ortogonale a tutto lo spazio colonna, cioè a ogni colonna. Le righe di $A^{\mathsf T}$ sono le colonne di $A$, quindi la condizione si scrive $A^{\mathsf T}(\vect{b}-A\hat{\vect{x}})=\vect{0}$, che è l'equazione annunciata. $\square$

**L'unicità.** Se $A^{\mathsf T}A\vect{x}=\vect{0}$, moltiplicando a sinistra per $\vect{x}^{\mathsf T}$ si ha $\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}=\lVert A\vect{x}\rVert^2=0$, quindi $A\vect{x}=\vect{0}$. Con colonne indipendenti segue $\vect{x}=\vect{0}$: la matrice quadrata $A^{\mathsf T}A$ ha nucleo nullo, e dunque è invertibile. $\square$

**Con QR.** Sostituendo $A=QR$ nelle equazioni normali e usando $Q^{\mathsf T}Q=I$: $R^{\mathsf T}R\hat{\vect{x}}=R^{\mathsf T}Q^{\mathsf T}\vect{b}$. $R$ è invertibile, perché ha sulla diagonale le lunghezze $\lVert\vect{v}_k\rVert\neq 0$, e semplificando $R^{\mathsf T}$ resta $R\hat{\vect{x}}=Q^{\mathsf T}\vect{b}$. $\square$

## Esempi svolti {#esempi}

::: esempio Retta dei minimi quadrati
Trovare $q$ ed $m$ per i punti del problema.

**Le somme.** $n=4$, $\sum x=10$, $\sum x^2=30$, $\sum y=11$, $\sum xy=1+6+6+20=33$.

**Il sistema.** $4q+10m=11$ e $10q+30m=33$. Moltiplicando la prima per $3$ e sottraendo: $2q=0$.

**Il risultato.** $q=0$, $m=1{,}1$. Gli scarti $-0{,}1$; $0{,}8$; $-1{,}3$; $0{,}6$ hanno somma $0$, e pesati con $x$ danno $-0{,}1+1{,}6-3{,}9+2{,}4=0$.
:::

::: esempio Ortogonalizzazione di tre vettori
Applicare Gram e Schmidt a $(1,1,0)$, $(1,0,1)$, $(0,1,1)$.

**Il primo.** $\vect{v}_1=(1,1,0)$, con $\vect{v}_1\cdot\vect{v}_1=2$.

**Il secondo.** $\vect{v}_2=(1,0,1)-\tfrac12(1,1,0)=\left(\tfrac12,-\tfrac12,1\right)$, con quadrato $\tfrac32$. Conviene sostituirlo con $(1,-1,2)$, che ha la stessa direzione e quadrato $6$.

**Il terzo.** $(0,1,1)-\tfrac12(1,1,0)-\tfrac16(1,-1,2)=\left(-\tfrac23,\tfrac23,\tfrac23\right)$, parallelo a $(-1,1,1)$.

**Le lunghezze alla fine.** $\tfrac1{\sqrt2}(1,1,0)$, $\tfrac1{\sqrt6}(1,-1,2)$, $\tfrac1{\sqrt3}(-1,1,1)$. Rimandare le radici all'ultimo passo evita la maggior parte degli errori.
:::

::: esempio Adattamento di una parabola
Trovare la migliore $y=a+cx^2$ per $x=-2,-1,0,1,2$ e $y=9,3,1,2,10$.

**Le colonne.** $(1,1,1,1,1)$ e $(4,1,0,1,4)$.

**Le equazioni normali.** $5a+10c=25$ e $10a+34c=36+3+0+2+40=81$.

**La soluzione.** Sottraendo il doppio della prima: $14c=31$, $c\approx 2{,}21$ e $a=5-2c\approx 0{,}57$. Gli scarti, circa $-0{,}43$; $0{,}21$; $0{,}43$; $-0{,}79$; $0{,}57$, hanno segno alterno: la forma scelta va bene.
:::

::: esempio Modello sinusoidale di una marea
Il livello dell'acqua in un porto viene letto ogni tre ore: $2{,}0$; $3{,}4$; $4{,}0$; $2{,}6$ metri. Il ciclo dura dodici ore. Trovare la migliore $y=a+b\cos\omega t+c\sin\omega t$, con $\omega t=0°,90°,180°,270°$.

**Le colonne.** $(1,1,1,1)$, $(1,0,-1,0)$, $(0,1,0,-1)$. Sono ortogonali a due a due, quindi ogni incognita si trova da sola, con una proiezione.

**Le proiezioni.** $a=\tfrac{12}{4}=3$; $b=\tfrac{2{,}0-4{,}0}{2}=-1$; $c=\tfrac{3{,}4-2{,}6}{2}=0{,}4$.

**Gli scarti.** I valori del modello sono $2$; $3{,}4$; $4$; $2{,}6$: coincidono con le letture. Tre incognite per quattro dati lasciano una sola possibilità di disaccordo, che qui è nulla. Con letture prese per molti giorni gli scarti racconterebbero ciò che il modello trascura, come il vento e il ciclo della Luna.

**La scelta degli istanti.** Le colonne sono risultate ortogonali perché le letture erano distribuite in modo regolare sul ciclo. Un esperimento ben progettato semplifica l'algebra che verrà dopo.
:::

```python Minimi quadrati in due modi
from fractions import Fraction as F
from math import sqrt

def scalare(u, v):
    return sum(a * b for a, b in zip(u, v))

def gram_schmidt(colonne):
    Q, R = [], []
    for a in colonne:
        v, r = list(a), []
        for q in Q:
            r.append(scalare(q, v))
            v = [x - r[-1] * y for x, y in zip(v, q)]
        r.append(sqrt(scalare(v, v)))
        Q.append([x / r[-1] for x in v])
        R.append(r)
    return Q, R

xs, ys = [1, 2, 3, 4], [1, 3, 2, 5]
A = [[1] * 4, xs]

n, sx, sxx, sy, sxy = 4, sum(xs), scalare(xs, xs), sum(ys), scalare(xs, ys)
d = n * sxx - sx * sx
print("normali:", F(sy * sxx - sx * sxy, d), F(n * sxy - sx * sy, d))

Q, R = gram_schmidt(A)
c = [scalare(q, ys) for q in Q]
m = c[1] / R[1][1]                       # si risolve dal basso
q = (c[0] - R[1][0] * m) / R[0][0]
print("QR:", round(q, 10) + 0.0, round(m, 10))
>>> uscita
normali: 0 11/10
QR: 0.0 1.1
```

## Gli errori tipici {#errori}

::: errore Inversa di una matrice rettangolare
$A$ ha più righe che colonne, quindi è priva di inversa, e la scrittura $\hat{\vect{x}}=A^{-1}\vect{b}$ è senza significato. L'oggetto invertibile è $A^{\mathsf T}A$.
:::

::: errore Proiezioni sui vettori non ortogonalizzati
In Gram e Schmidt si sottraggono le proiezioni sui $\vect{v}_j$ già raddrizzati. Usando gli $\vect{a}_j$ di partenza, ancora storti, il risultato non è ortogonale.
:::

::: errore Linearizzazione logaritmica e pesi
Per $y=ae^{kx}$ si passa spesso ai logaritmi, $\ln y=\ln a+kx$. Il calcolo diventa lineare, e gli scarti che si rendono minimi sono quelli dei logaritmi: i valori piccoli di $y$ acquistano molto peso.
:::

## Esercizi {#esercizi}

::: esercizio Retta per tre punti [base]
Trova la retta dei minimi quadrati per $(0,1)$, $(1,2)$, $(2,6)$.
>>> soluzione
**Le somme.** $n=3$, $\sum x=3$, $\sum x^2=5$, $\sum y=9$, $\sum xy=14$.
---
**Il sistema.** $3q+3m=9$ e $3q+5m=14$: $2m=5$.
---
**La retta.** $m=2{,}5$, $q=0{,}5$. Scarti: $0{,}5$; $-1$; $0{,}5$.
:::

::: esercizio Ortogonalizzazione di due vettori [base]
Applica Gram e Schmidt a $(3,4)$ e $(5,10)$.
>>> soluzione
**Il primo.** $\vect{v}_1=(3,4)$, quadrato $25$, $\vect{q}_1=\left(\tfrac35,\tfrac45\right)$.
---
**Il secondo.** Coefficiente $\tfrac{15+40}{25}=\tfrac{11}5$; $\vect{v}_2=(5,10)-\left(\tfrac{33}5,\tfrac{44}5\right)=\left(-\tfrac85,\tfrac65\right)$, lungo $2$.
---
**Il risultato.** $\vect{q}_2=\left(-\tfrac45,\tfrac35\right)$.
:::

::: esercizio Sistema incompatibile ai minimi quadrati [medio]
Trova la soluzione ai minimi quadrati di $x=1$, $y=2$, $x+y=6$.
>>> soluzione
**La matrice.** $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$, $A^{\mathsf T}A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^{\mathsf T}\vect{b}=(7,8)$.
---
**La soluzione.** $2x+y=7$, $x+2y=8$: $x=2$, $y=3$.
---
**Gli scarti.** $(-1,-1,1)$. Le tre equazioni si dividono il disaccordo in parti uguali: la somma prevista era $3$, quella misurata $6$.
:::

::: esercizio Passaggio per il baricentro [medio]
Mostra che la retta dei minimi quadrati passa sempre per il punto $(\bar x,\bar y)$ delle medie.
>>> soluzione
**La prima equazione.** $nq+m\sum x_i=\sum y_i$.
---
**Dividere per $n$.** $q+m\bar x=\bar y$, cioè il punto delle medie soddisfa l'equazione della retta.
---
**Un uso.** Misurando le $x$ a partire dalla loro media, $\sum x_i=0$ e il sistema si separa: $q=\bar y$ e $m=\tfrac{\sum x_iy_i}{\sum x_i^2}$. Le due colonne sono diventate ortogonali.
:::

::: esercizio Matrice di proiezione [avanzato]
Sia $A$ a colonne indipendenti. Scrivi la matrice $\Pi$ che porta $\vect{b}$ nella sua proiezione sullo spazio colonna, e mostra che $\Pi^2=\Pi$ e $\Pi^{\mathsf T}=\Pi$.
>>> soluzione
**La formula.** $\hat{\vect{b}}=A\hat{\vect{x}}=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\vect{b}$, quindi $\Pi=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$.
---
**Il quadrato.** Nel prodotto $\Pi\Pi$ compare $A^{\mathsf T}A$ accanto alla sua inversa, e resta $\Pi$. Proiettare ciò che è già proiettato lo lascia fermo.
---
**La trasposta.** $(XYZ)^{\mathsf T}=Z^{\mathsf T}Y^{\mathsf T}X^{\mathsf T}$, e $A^{\mathsf T}A$ è simmetrica come la sua inversa: $\Pi^{\mathsf T}=\Pi$.
---
**Il caso di una colonna.** $\Pi=\tfrac{\vect{a}\vect{a}^{\mathsf T}}{\vect{a}^{\mathsf T}\vect{a}}$, la proiezione su una retta.
:::

## Hai capito? {#domande}

::: domanda Ortogonalità degli scarti
Il vettore degli scarti di una soluzione ai minimi quadrati è sempre:
( ) Nullo. | Lo è soltanto quando il sistema ha una soluzione esatta.
(x) Ortogonale a ogni colonna di $A$. | È il contenuto delle equazioni normali, $A^{\mathsf T}\vect{r}=\vect{0}$.
( ) Ortogonale a $\vect{b}$. | $\vect{r}\cdot\vect{b}=\lVert\vect{r}\rVert^2$, nullo soltanto se $\vect{r}=\vect{0}$.
:::

::: domanda Colonne dipendenti nel modello
In un modello due colonne di $A$ coincidono. Che cosa succede alla soluzione ai minimi quadrati?
( ) Non esiste. | Il punto più vicino esiste sempre; manca l'unicità delle incognite che lo producono.
( ) È unica come sempre. | $A^{\mathsf T}A$ ha due righe uguali e determinante nullo.
(x) Ce ne sono infinite. | Si può spostare peso da una colonna all'altra senza cambiare $A\vect{x}$.
:::

::: domanda Modelli lineari nei parametri
Per quale modello si possono scrivere direttamente le equazioni normali nelle incognite $a$ e $b$?
(x) $y=a\sin x+b\ln x$ | Le incognite moltiplicano funzioni note: le colonne sono $\sin x_i$ e $\ln x_i$.
( ) $y=a\sin(bx)$ | $b$ sta dentro il seno, e raddoppiarla non raddoppia nulla.
( ) $y=\dfrac{a}{x+b}$ | $b$ sta al denominatore. Si può riscrivere $xy=a-by$, che però rende minimi altri scarti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un sistema con troppe equazioni si risolve proiettando $\vect{b}$ sullo spazio colonna.
- Equazioni normali: $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$.
- Gram e Schmidt tolgono da ogni vettore le proiezioni sui precedenti già raddrizzati.
- $A=QR$ porta a un sistema triangolare, più sicuro nei calcoli.
- Il modello può avere curve di ogni tipo, purché sia lineare nelle incognite.
:::

**Prima di questa lezione**: [Prodotto scalare, basi ortonormali, proiezioni](unit:ortogonalita-e-minimi-quadrati-2) e [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3).

**Dopo questa lezione**: [Regressione, taratura, incertezza](unit:ortogonalita-e-minimi-quadrati-4).

**Per approfondire**: L. N. Trefethen e D. Bau, *Numerical Linear Algebra*, le lezioni su QR e minimi quadrati; Å. Björck, *Numerical Methods for Least Squares Problems*.
