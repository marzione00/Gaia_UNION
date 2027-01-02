---
unit: induzione-e-ricorrenze-3
titolo: Ricorrenze lineari
sottotitolo: Dalla regola «ogni termine dai precedenti» a una formula che arriva subito al termine voluto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Formula chiusa dei numeri di Fibonacci
$0,1,1,2,3,5,8,13,21,\dots$ Ogni numero di Fibonacci è la somma dei due che lo precedono. Quanto è grande il centesimo? E a quale velocità crescono?
:::

La regola permette di calcolare qualunque termine, passando per tutti gli altri. Della crescita, invece, dice poco: si vede che i termini aumentano, e resta oscuro se raddoppiano, se crescono come un quadrato, o come. Una formula che dia direttamente il termine $n$ risponde a entrambe le domande. La sorpresa è che per i numeri di Fibonacci, tutti interi, la formula contiene $\sqrt5$.

## L'idea in parole {#idea}

::: idea Cercare le soluzioni più semplici e sommarle
Una regola come $a_n=p\,a_{n-1}+q\,a_{n-2}$ ha moltissime successioni che la rispettano, una per ogni scelta dei primi due termini. Fra esse ce ne sono di semplicissime, le **potenze**: $1,x,x^2,x^3,\dots$ per certi valori di $x$. Trovate quelle, tutte le altre si ottengono mescolandole nelle dosi giuste.
:::

Un suono complicato si ottiene sovrapponendo note pure. Le potenze sono le note pure di una ricorrenza: ciascuna cresce o si spegne con un ritmo suo, e la successione che si ascolta ne contiene due insieme.

L'analogia ha due limiti.

- Le note si sentono tutte. In una ricorrenza, dopo pochi termini, la potenza con la base più grande copre l'altra quasi del tutto.
- Un accordo si può comporre a piacere. Qui le dosi sono obbligate dai primi due termini, e sono due numeri precisi.

## L'esperimento guidato {#esperimento}

::: previsione Rapporto aureo come limite
I rapporti fra numeri di Fibonacci consecutivi sono $\tfrac21,\tfrac32,\tfrac53,\tfrac85,\tfrac{13}8,\dots$ Che cosa fanno?
( ) Crescono senza limite.
( ) Tendono a $2$.
(x) Tendono a un numero vicino a $1{,}618$.
( ) Oscillano per sempre fra due valori.
>>> esito
$2;\;1{,}5;\;1{,}667;\;1{,}6;\;1{,}625$: oscillano sempre meno attorno a $\varphi=\tfrac{1+\sqrt5}2\approx1{,}618$. Quindi ogni termine è circa $1{,}618$ volte il precedente, e la crescita è esponenziale. L'altra potenza nascosta nella formula ha base $-0{,}618$: cambia segno, da cui l'oscillazione, e si spegne.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":1,"q":1,"inizio":[0,1],"quanti":12,"scelte":[{"nome":"Fibonacci","p":1,"q":1,"inizio":[0,1],"quanti":12},{"nome":"una radice doppia","p":2,"q":-1,"inizio":[1,3],"quanti":12},{"nome":"un'oscillazione","p":1,"q":-1,"inizio":[1,1],"quanti":18},{"nome":"si spegne","p":0.5,"q":0.5,"inizio":[0,1],"quanti":12}]}
---
Per ogni esempio leggi le radici e confrontale con ciò che fanno i termini. Poi parti da Fibonacci e cambia il secondo peso: per quali valori le radici diventano complesse, e che cosa si vede nel disegno?
:::

Le radici raccontano tutto in anticipo. Maggiore di uno in valore assoluto: crescita. Minore di uno: si spegne. Con il primo peso uguale a $1$ le radici sono complesse quando il secondo scende sotto $-\tfrac14$, e i termini cominciano a girare. L'ultimo esempio ha radici $1$ e $-\tfrac12$: la prima resta, la seconda svanisce, e i termini si assestano su $\tfrac23$. In ogni caso il disegno conferma ciò che le radici annunciano, senza eccezioni.

## Il formalismo {#formalismo}

::: definizione Ricorrenza lineare
Una **ricorrenza lineare omogenea del secondo ordine** a coefficienti costanti è $a_n=p\,a_{n-1}+q\,a_{n-2}$, con $q\neq0$. I termini iniziali $a_0,a_1$ determinano tutta la successione.
:::

Si prova con $a_n=x^n$, $x\neq0$. Dividendo per $x^{n-2}$ resta un'equazione di secondo grado.

::: legge Equazione caratteristica
$x^2=p\,x+q$. Con radici $x_1\neq x_2$ la soluzione generale è $a_n=A\,x_1^n+B\,x_2^n$. Con una radice doppia $x_1$ è $a_n=(A+B\,n)\,x_1^n$. Le costanti $A$ e $B$ si trovano imponendo $a_0$ e $a_1$.
:::

Per Fibonacci $x^2=x+1$, con radici $\varphi=\tfrac{1+\sqrt5}2$ e $\psi=\tfrac{1-\sqrt5}2$. Da $a_0=0$ segue $B=-A$, da $a_1=1$ segue $A(\varphi-\psi)=1$, cioè $A=\tfrac1{\sqrt5}$.

::: lettura La formula di Binet
{"w":420,"h":246,"items":[{"t":"line","p":[29.6,176,399.2,176],"c":"muted","w":1.4},{"t":"line","p":[44,206.4,44,8.8],"c":"muted","w":1.4},{"t":"poly","pts":[[44.0,167.5],[48.9,167.1],[53.8,166.6],[58.8,166.1],[63.7,165.6],[68.6,165.1],[73.5,164.6],[78.4,164.0],[83.4,163.4],[88.3,162.8],[93.2,162.1],[98.1,161.4],[103.0,160.6],[108.0,159.9],[112.9,159.1],[117.8,158.2],[122.7,157.3],[127.6,156.3],[132.6,155.4],[137.5,154.3],[142.4,153.2],[147.3,152.1],[152.2,150.9],[157.2,149.6],[162.1,148.2],[167.0,146.8],[171.9,145.4],[176.8,143.8],[181.8,142.2],[186.7,140.5],[191.6,138.7],[196.5,136.8],[201.4,134.8],[206.4,132.7],[211.3,130.5],[216.2,128.2],[221.1,125.8],[226.0,123.3],[231.0,120.6],[235.9,117.8],[240.8,114.9],[245.7,111.8],[250.6,108.6],[255.6,105.1],[260.5,101.6],[265.4,97.8],[270.3,93.8],[275.2,89.7],[280.2,85.3],[285.1,80.7],[290.0,75.9],[294.9,70.9],[299.8,65.5],[304.8,60.0],[309.7,54.1],[314.6,47.9],[319.5,41.5],[324.4,34.7],[329.4,27.5],[334.3,20.0],[339.2,12.1]],"c":"force","w":3,"parte":"f"},{"t":"line","p":[44,176,380,176],"c":"muted","w":1.4},{"t":"line","p":[44,167.5,44,176],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[44,176,5.5],"c":"force4","parte":"p"},{"t":"text","p":[44,196],"s":"0","size":14,"c":"muted"},{"t":"line","p":[44,221.6,44,240.3],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[92,162.3,92,157],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[92,157,5.5],"c":"force4","parte":"p"},{"t":"text","p":[92,196],"s":"1","size":14,"c":"muted"},{"t":"line","p":[92,221.6,92,210.0],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[140,153.8,140,157],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[140,157,5.5],"c":"force4","parte":"p"},{"t":"text","p":[140,196],"s":"2","size":14,"c":"muted"},{"t":"line","p":[140,221.6,140,228.7],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[188,140.0,188,138],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[188,138,5.5],"c":"force4","parte":"p"},{"t":"text","p":[188,196],"s":"3","size":14,"c":"muted"},{"t":"text","p":[174,134],"s":"2","size":15,"c":"force4","parte":"p"},{"t":"line","p":[188,221.6,188,217.2],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[236,117.8,236,119],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[236,119,5.5],"c":"force4","parte":"p"},{"t":"text","p":[236,196],"s":"4","size":14,"c":"muted"},{"t":"text","p":[222,115],"s":"3","size":15,"c":"force4","parte":"p"},{"t":"line","p":[236,221.6,236,224.3],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[284,81.8,284,81],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[284,81,5.5],"c":"force4","parte":"p"},{"t":"text","p":[284,196],"s":"5","size":14,"c":"muted"},{"t":"text","p":[270,77],"s":"5","size":15,"c":"force4","parte":"p"},{"t":"line","p":[284,221.6,284,219.9],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[332,23.5,332,24],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[332,24,5.5],"c":"force4","parte":"p"},{"t":"text","p":[332,196],"s":"6","size":14,"c":"muted"},{"t":"text","p":[318,20],"s":"8","size":15,"c":"force4","parte":"p"},{"t":"line","p":[332,221.6,332,222.6],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[29.6,221.6,360.8,221.6],"c":"force2","w":1.2,"parte":"s"},{"t":"text","p":[240.8,63.9],"s":"φⁿ/√5","size":18,"c":"force","parte":"f"},{"t":"text","p":[375.2,213.6],"s":"correzione","size":14,"c":"force2","parte":"s"}]}
---
$$F_n=\parte{f}{\frac{\varphi^n}{\sqrt5}}-\parte{s}{\frac{\psi^n}{\sqrt5}}$$

[f] $\varphi^n/\sqrt5$ : la parte che cresce, una curva esponenziale
[s] $\psi^n/\sqrt5$ : la parte che si spegne: corregge la prima di meno di mezza unità, sopra e sotto
[p] $F_n$ : i punti interi, a cavallo della curva
:::

Poiché la correzione è sempre minore di $\tfrac12$, $F_n$ è l'intero più vicino a $\tfrac{\varphi^n}{\sqrt5}$. Per $n=100$ si ottiene circa $3{,}54\cdot10^{20}$, un numero di $21$ cifre.

Le radici possono essere complesse, $x=r(\cos\theta\pm i\sin\theta)$. La soluzione reale è allora $a_n=r^n(A\cos n\theta+B\sin n\theta)$: oscilla, e cresce o si smorza secondo $r$. Chi ha studiato l'oscillatore smorzato ritrova qui le stesse tre situazioni, con il tempo che avanza a scatti.

Spesso c'è anche un termine fisso. La ricorrenza $a_n=q\,a_{n-1}+c$, con $q\neq1$, ha una soluzione costante, il **punto fisso** $a^*=\tfrac c{1-q}$. Lo scarto da esso si comporta in modo semplicissimo.

::: legge Ricorrenza del primo ordine
$a_n=a^*+(a_0-a^*)\,q^n$, con $a^*=\dfrac c{1-q}$. Se $|q|<1$ la successione tende ad $a^*$, qualunque sia l'inizio.
:::

Quando il termine aggiunto dipende da $n$, $a_n=p\,a_{n-1}+q\,a_{n-2}+f(n)$, si procede in due tempi. Si cerca **una** soluzione qualsiasi, dello stesso tipo di $f$, e le si somma la soluzione generale della ricorrenza senza $f$. Le costanti si fissano per ultime.

| Se $f(n)$ è | Si prova con | Attenzione |
|---|---|---|
| una costante | una costante $\alpha$ | se $1$ è radice, $\alpha n$ |
| un polinomio in $n$ | un polinomio dello stesso grado | se $1$ è radice, si moltiplica per $n$ |
| una potenza $c^n$ | $\alpha c^n$ | se $c$ è radice, $\alpha n c^n$ |

Per esempio $a_n=2a_{n-1}+n$ con $a_0=0$. Si prova $\alpha n+\beta$, e sostituendo si trova $-n-2$. La soluzione generale è $A\,2^n-n-2$, e $a_0=0$ dà $A=2$: $a_n=2^{n+1}-n-2$, cioè $0,1,4,11,26,\dots$ L'avvertimento nella terza colonna è lo stesso della radice doppia: quando il tentativo è già una soluzione senza $f$, si annulla da solo, e va moltiplicato per $n$. Una verifica sui primi due o tre termini, fatta con la regola di partenza, scopre subito gli errori di conto.

::: approfondimento Forma matriciale di una ricorrenza
La coppia $(F_{n+1},F_n)$ si ottiene dalla precedente con una moltiplicazione: $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$. Quindi $n$ passi equivalgono alla potenza $n$ della matrice. Da qui vengono due vantaggi. Il primo è di calcolo: una potenza si ottiene per quadrati successivi, con circa $2\log_2n$ moltiplicazioni, e il milionesimo numero di Fibonacci costa una quarantina di prodotti invece di un milione di somme. Il secondo è di comprensione: l'equazione caratteristica della ricorrenza è quella della matrice, $\varphi$ e $\psi$ sono i suoi autovalori, e le «note pure» i suoi autovettori. Ogni ricorrenza lineare, di qualunque ordine, si legge così.
:::

## Le dimostrazioni {#dimostrazione}

**La somma di due soluzioni è una soluzione.** Se $u_n=p\,u_{n-1}+q\,u_{n-2}$ e lo stesso vale per $v_n$, allora $Au_n+Bv_n=p(Au_{n-1}+Bv_{n-1})+q(Au_{n-2}+Bv_{n-2})$. $\square$

**Così si ottengono tutte.** Con $x_1\neq x_2$ il sistema $A+B=a_0$, $Ax_1+Bx_2=a_1$ ha determinante $x_2-x_1\neq0$, quindi una soluzione. La successione $Ax_1^n+Bx_2^n$ ha gli stessi due termini iniziali di $a_n$ e la stessa regola: per induzione forte, con due basi, coincide con $a_n$ ovunque. $\square$

**La radice doppia.** Se $x_1$ è doppia, $p=2x_1$ e $q=-x_1^2$. Allora $p(n-1)x_1^{n-1}+q(n-2)x_1^{n-2}=x_1^n\big(2(n-1)-(n-2)\big)=n\,x_1^n$: anche $n\,x_1^n$ è soluzione. $\square$

## Esempi svolti {#esempi}

::: esempio Ricorrenza con radici intere
$a_0=1$, $a_1=8$, $a_n=2a_{n-1}+8a_{n-2}$.

**L'equazione.** $x^2=2x+8$, radici $4$ e $-2$.

**Le costanti.** $A+B=1$ e $4A-2B=8$: $A=\tfrac53$, $B=-\tfrac23$.

**Il controllo.** $a_n=\tfrac{5\cdot4^n-2(-2)^n}3$ dà $a_2=\tfrac{80-8}3=24$, e la regola $2\cdot8+8\cdot1=24$.
:::

::: esempio Radici complesse e periodicità
$a_0=1$, $a_1=1$, $a_n=a_{n-1}-a_{n-2}$.

**I termini.** $1,1,0,-1,-1,0,1,1,\dots$: si ripetono ogni sei.

**Le radici.** $x^2-x+1=0$, $x=\tfrac{1\pm i\sqrt3}2$: modulo $1$, angolo $60°$.

**L'accordo.** Modulo $1$: nessuna crescita. Sei rotazioni di $60°$ fanno un giro: periodo $6$.
:::

::: esempio Ricorrenza affine e punto fisso
Una vasca perde ogni ora un quinto dell'acqua e ne riceve $30$ litri. Parte con $50$. Che cosa accade?

**La ricorrenza.** $a_n=0{,}8\,a_{n-1}+30$, punto fisso $\tfrac{30}{0{,}2}=150$.

**La formula.** $a_n=150-100\cdot0{,}8^n$. Dopo $5$ ore $117{,}2$ litri, dopo $20$ circa $148{,}8$.

**L'equilibrio.** A $150$ litri ne escono $30$ e ne entrano $30$. Partendo da $200$ si scenderebbe allo stesso livello.
:::

::: esempio Rovina del giocatore
Un corridoio ha $5$ mattonelle numerate da $0$ a $4$. Dalla $1$, dalla $2$ e dalla $3$ si va a destra con probabilità $\tfrac23$ e a sinistra con $\tfrac13$. Chi arriva alla $4$ esce, chi arriva alla $0$ cade. Con quale probabilità si esce partendo dalla $1$?

**La ricorrenza.** Guardando il **primo** passo, $u_k=\tfrac23u_{k+1}+\tfrac13u_{k-1}$, con $u_0=0$ e $u_4=1$.

**Le radici.** $\tfrac23x^2-x+\tfrac13=0$: $1$ e $\tfrac12$. Quindi $u_k=A+B\left(\tfrac12\right)^k$.

**Gli estremi al posto degli inizi.** $A+B=0$ e $A+\tfrac B{16}=1$ danno $A=\tfrac{16}{15}$. Allora $u_1=\tfrac{16}{15}\cdot\tfrac12=\tfrac8{15}\approx0{,}53$. Le due condizioni possono stare ai due capi, invece che all'inizio.
:::

Il programma confronta la somma esatta con la formula di Binet calcolata in virgola mobile, e trova dove l'arrotondamento la tradisce.

```python Binet e i limiti del calcolatore
from math import sqrt

phi = (1 + sqrt(5)) / 2
F = [0, 1]
while len(F) < 101:
    F.append(F[-1] + F[-2])

errato = next(n for n in range(101) if round(phi**n / sqrt(5)) != F[n])
print("rapporti:", *(f"{F[n + 1] / F[n]:.4f}" for n in (2, 5, 10, 20)))
print("primo errore a n =", errato, ":", F[errato], round(phi**errato / sqrt(5)))

def doppio(n):
    """(F(n), F(n+1)), dimezzando n."""
    if n == 0:
        return 0, 1
    a, b = doppio(n // 2)
    c, d = a * (2 * b - a), a * a + b * b
    return (d, c + d) if n % 2 else (c, d)

print("F(100) =", doppio(100)[0], doppio(100)[0] == F[100])
print("cifre di F(1000000):", int(1000000 * 0.20898764024997873 - 0.3494850021680094) + 1)
>>> uscita
rapporti: 2.0000 1.6000 1.6182 1.6180
primo errore a n = 71 : 308061521170129 308061521170130
F(100) = 354224848179261915075 True
cifre di F(1000000): 208988
```

La formula è esatta sulla carta e approssimata in una macchina che conserva sedici cifre. La funzione che dimezza usa soltanto interi, e arriva al termine $n$ in una ventina di passi anche quando $n$ è un milione. L'ultima riga usa Binet al contrario: $\log_{10}\varphi\approx0{,}209$ dice quante cifre si aggiungono a ogni termine.

## Gli errori tipici {#errori}

::: errore Seconda radice omessa
$a_n=A\varphi^n$ è una soluzione della regola di Fibonacci e, con una costante sola, manca uno dei due termini iniziali. La seconda radice pesa poco alla lunga, e all'inizio decide.
:::

::: errore Radice doppia trattata come semplice
$Ax_1^n+Bx_1^n=(A+B)x_1^n$ contiene una costante soltanto. Serve la seconda soluzione $n\,x_1^n$.
:::

::: errore Equazione caratteristica con coefficienti variabili
In $a_n=n\,a_{n-1}$ il coefficiente cambia a ogni passo, e la soluzione è $n!\,a_0$, che cresce più di ogni potenza. Il metodo richiede coefficienti costanti.
:::

## Esercizi {#esercizi}

::: esercizio Ricorrenza di secondo ordine [base]
Risolvi $a_n=7a_{n-1}-10a_{n-2}$ con $a_0=2$, $a_1=7$, e verifica $a_2$.
>>> soluzione
**Le radici.** $x^2-7x+10=0$: $2$ e $5$.
---
**Le costanti.** $A+B=2$, $2A+5B=7$: $A=B=1$, quindi $a_n=2^n+5^n$.
---
**La verifica.** $4+25=29$ e $7\cdot7-10\cdot2=29$.
:::

::: esercizio Punto fisso e formula chiusa [base]
$a_0=10$, $a_n=\tfrac12a_{n-1}+3$. Trova il punto fisso, la formula e il limite.
>>> soluzione
**Il punto fisso.** $a^*=\tfrac12a^*+3$ dà $a^*=6$.
---
**La formula.** $a_n=6+4\cdot\left(\tfrac12\right)^n$: $10,8,7,6{,}5,\dots$
---
**Il limite.** $6$, con lo scarto che si dimezza a ogni passo.
:::

::: esercizio Soluzione con radice doppia [medio]
Risolvi $a_n=6a_{n-1}-9a_{n-2}$ con $a_0=1$, $a_1=9$.
>>> soluzione
**La radice.** $x^2-6x+9=(x-3)^2$: $3$, doppia.
---
**Le costanti.** $a_n=(A+Bn)3^n$: $A=1$, $(1+B)\cdot3=9$, $B=2$.
---
**La verifica.** $a_n=(1+2n)3^n$ dà $a_2=45$, e la regola $54-9=45$.
:::

::: esercizio Ricorrenza da una formula assegnata [medio]
Una successione è $a_n=3\cdot2^n+(-1)^n$. Scrivi la ricorrenza del secondo ordine che la genera, con i termini iniziali.
>>> soluzione
**Dalle radici all'equazione.** $(x-2)(x+1)=x^2-x-2$, cioè $x^2=x+2$.
---
**La regola.** $a_n=a_{n-1}+2a_{n-2}$, con $a_0=4$ e $a_1=5$.
---
**La verifica.** $a_2=5+8=13$, e $3\cdot4+1=13$.
:::

::: esercizio Identità dei numeri di Fibonacci [avanzato]
Dimostra che $F_0+F_1+\dots+F_n=F_{n+2}-1$ e che $F_{n-1}F_{n+1}-F_n^2=(-1)^n$ per $n\ge1$.
>>> soluzione
**La prima.** Base $n=0$: $0=F_2-1$. Passo: $(F_{n+2}-1)+F_{n+1}=F_{n+3}-1$. $\square$
---
**La seconda, base.** $F_0F_2-F_1^2=0-1=-1$.
---
**Il passo.** $F_nF_{n+2}-F_{n+1}^2=F_n(F_{n+1}+F_n)-F_{n+1}^2=F_n^2-F_{n+1}(F_{n+1}-F_n)=F_n^2-F_{n+1}F_{n-1}$, l'opposto del caso $n$. $\square$
---
**Con le matrici.** È il determinante di $\begin{pmatrix}1&1\\1&0\end{pmatrix}^n$, cioè $(-1)^n$.
:::

## Hai capito? {#domande}

::: domanda Comportamento asintotico dalle radici
Una ricorrenza ha radici $0{,}9$ e $-1{,}1$, entrambe presenti nella soluzione. A lungo andare i termini:
( ) Si spengono. | La seconda radice supera $1$ in valore assoluto.
(x) Crescono in valore assoluto, a segni alterni. | Comanda $(-1{,}1)^n$.
( ) Crescono, sempre positivi. | La base dominante è negativa.
:::

::: domanda Costanti della soluzione generale
La soluzione generale di $a_n=a_{n-1}+a_{n-2}+a_{n-3}$ contiene:
( ) Due costanti. | Accade quando la regola guarda indietro di due posti.
(x) Tre costanti. | Tante quanti i termini iniziali da imporre.
( ) Una costante per ogni $n$. | Fissati i primi termini tutto il resto è obbligato.
:::

::: domanda Stabilità di un punto fisso
$a_n=1{,}2\,a_{n-1}-10$, con punto fisso $50$. Partendo da $51$:
( ) Si torna a $50$. | Lo scarto si moltiplica per $1{,}2$ a ogni passo.
( ) Si resta a $51$. | Il solo valore che si ripete è $50$.
(x) Ci si allontana sempre di più. | $a_n=50+1{,}2^n$: l'equilibrio è instabile.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si cercano le potenze che rispettano la regola: $x^2=px+q$.
- Soluzione generale: $Ax_1^n+Bx_2^n$, oppure $(A+Bn)x_1^n$ se la radice è doppia.
- A lungo andare comanda la radice più grande in valore assoluto.
- $a_n=qa_{n-1}+c$ si legge come scarto dal punto fisso, moltiplicato per $q$ a ogni passo.
:::

**Prima di questa lezione**: [Induzione forte e principio del minimo](unit:induzione-e-ricorrenze-2).

**Dopo questa lezione**: [Ammortamenti, tassellazioni, popolazioni](unit:induzione-e-ricorrenze-4), [Oscillazioni, epidemie, circuiti](unit:equazioni-differenziali-4).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Matematica discreta*, i capitoli 1 e 6; M. Livio, *La sezione aurea*.
