---
unit: osservabili-e-autovalori-2
titolo: Matrici associate alle grandezze
sottotitolo: Una base e i suoi valori, scritti in una tabella sola
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Valori misurabili di una matrice assegnata
Il manuale di uno strumento contiene solo questa tabella: $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$. Prepari il qubit in $\ket0$, e lo strumento non scrive mai $2$. Scrive $2{,}41$ oppure $-0{,}41$, il primo sei volte su sette. Dopo un migliaio di prove fai la media, e trovi $2$. Che cosa c'è scritto davvero nella tabella?
:::

Una grandezza è una base con dei valori: due vettori e due numeri. Una matrice hermitiana contiene le stesse informazioni, impacchettate meglio. Per tirarle fuori servono gli autovalori; per calcolare una media, sorprendentemente, no.

## L'idea in parole {#idea}

::: idea Una ricetta e il suo piatto
Due proiettori rispondono a due domande sì o no: «è lungo il primo asse?», «è lungo il secondo?». Moltiplicali ciascuno per il suo valore e sommali. Ottieni una sola matrice, che ricorda tutto: gli assi, i valori, l'associazione fra i due. Come un piatto finito, a prima vista gli ingredienti non si distinguono. Gli autovettori sono il modo di ritrovarli.
:::

E se interessa soltanto il sapore complessivo, cioè la media, si assaggia il piatto senza scomporlo.

L'analogia ha due limiti.

- Da un piatto è difficile risalire alla ricetta. Da una matrice hermitiana la ricetta si ricava sempre, e in un modo solo se i valori sono diversi.
- Assaggiare lascia il piatto com'era. Applicare la matrice allo stato è un conto sulla carta; la misura vera è un'altra operazione.

## L'esperimento guidato {#esperimento}

Il laboratorio contiene la grandezza del problema. Il suo asse sta a $45°$ sulla sfera, e i valori sono $1\pm\sqrt2$.

::: previsione Media sul secondo stato di base
Su $\ket0$ la media è $2$. Quanto vale su $\ket1$, cioè con lo stato a $180°$?
( ) $-2$
( ) $1$
(x) $0$
( ) $-0{,}41$
>>> esito
È l'altro numero sulla diagonale. In una matrice $A$ l'elemento in alto a sinistra è la media su $\ket0$, quello in basso a destra la media su $\ket1$. Gli elementi fuori dalla diagonale entrano in gioco con le sovrapposizioni.
:::

::: laboratorio grandezze
{"vista":"letture","m":1,"scarto":1.4142135623730951,"asse":45,"stato":0,"quante":1000}
---
Porta lo stato a $90°$, cioè in $\ket+$: quanto vale la media? Poi cerca lo stato in cui la deviazione è zero. Quali due direzioni lo rendono possibile?
:::

In $\ket+$ la media è ancora $2$: metà della somma di **tutti** gli elementi della matrice. A $45°$ e a $225°$ sulla sfera la risposta è certa, e lì stanno gli autovettori.

## Il formalismo {#formalismo}

::: definizione Matrice di una grandezza
A una grandezza con base $\ket{b_k}$ e valori $a_k$ si associa la matrice

$$A=\sum_ka_k\,\ket{b_k}\bra{b_k}.$$

È **hermitiana**: uguale alla sua trasposta coniugata, $A=A^\dagger$. Al contrario, ogni matrice hermitiana si scrive così, in base ai suoi autovettori $\ket{b_k}$ e autovalori $a_k$.
:::

::: legge Formula del valore medio
$$\langle A\rangle=\bra\psi A\ket\psi.$$
:::

Una riga, una matrice, una colonna: niente autovalori. Se servono anche le probabilità, invece, gli autovettori sono indispensabili.

::: lettura La media come punto di equilibrio
{"w":420,"h":160,"items":[{"t":"line","p":[46.2,96,373.8,96],"c":"ax","w":3},{"t":"line","p":[132,92,132,100],"c":"muted","w":1.4},{"t":"text","p":[132,122],"s":"−1","size":13.5,"c":"muted"},{"t":"line","p":[210,92,210,100],"c":"muted","w":1.4},{"t":"text","p":[210,122],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[288,92,288,100],"c":"muted","w":1.4},{"t":"text","p":[288,122],"s":"1","size":13.5,"c":"muted"},{"t":"circle","p":[288,74,21],"c":"force","parte":"a"},{"t":"circle","p":[132,83,12],"c":"accent","parte":"b"},{"t":"poly","pts":[[249.0,98],[234.0,126],[264.0,126]],"close":true,"fill":true,"c":"force3","parte":"m"},{"t":"text","p":[288,42],"s":"75%","size":15,"c":"force","parte":"a"},{"t":"text","p":[132,62],"s":"25%","size":15,"c":"accent","parte":"b"},{"t":"text","p":[249.0,146],"s":"media 0,5","size":15.5,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\langle A\rangle}=\parte{a}{a_1\,p_1}+\parte{b}{a_2\,p_2}$$

Un'asta senza peso regge due palline, poste sui valori possibili.
[a] $a_1,\,p_1$ : il primo autovalore, con un peso pari alla sua probabilità
[b] $a_2,\,p_2$ : il secondo
[m] $\langle A\rangle$ : il punto in cui l'asta sta in equilibrio
:::

**Le tre matrici di Pauli** hanno valori $\pm1$ e interrogano i tre assi della sfera.

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

| | $X$ | $Y$ | $Z$ |
|---|---|---|---|
| dà sempre $+1$ su | $\ket+$ | $\ket i$ | $\ket0$ |
| dà sempre $-1$ su | $\ket-$ | $\ket{-i}$ | $\ket1$ |
| la media è | $x$ | $y$ | $z$ |

Le ultime tre voci sono le coordinate dello stato sulla sfera di Bloch.

$X$, $Y$ e $Z$ sono anche porte, cioè unitarie. È una coincidenza felice di queste tre matrici: come porte **trasformano** lo stato, come grandezze lo **interrogano**.

::: legge Decomposizione nelle matrici di Pauli
Ogni matrice hermitiana $2\times2$ si scrive in un modo solo come

$$A=m\,I+r_xX+r_yY+r_zZ.$$

I suoi autovalori sono $m\pm|\vers r|$, e l'asse della domanda è la direzione di $\vers r=(r_x,r_y,r_z)$. Su uno stato con punto $\vers n$ sulla sfera, $\langle A\rangle=m+\vers r\cdot\vers n$.
:::

::: metodo Previsioni a partire dalla matrice
1. Se $A=\begin{pmatrix}a&b-ic\\b+ic&d\end{pmatrix}$, calcola $m=\tfrac{a+d}2$ e $\vers r=\bigl(b,\,c,\,\tfrac{a-d}2\bigr)$.
2. I valori possibili sono $m\pm|\vers r|$.
3. La media è $m+\vers r\cdot\vers n$, oppure $\bra\psi A\ket\psi$.
4. La probabilità del valore più alto è $\tfrac12\bigl(1+\tfrac{\vers r\cdot\vers n}{|\vers r|}\bigr)$, e la deviazione $\sqrt{|\vers r|^2-(\vers r\cdot\vers n)^2}$.
:::

Per la matrice del problema $m=1$ e $\vers r=(1,0,1)$, lungo $\sqrt2$: valori $1\pm\sqrt2$, asse a metà fra $x$ e $z$.

**Più qubit.** Una grandezza su un registro è una matrice hermitiana più grande. $Z\otimes Z$ moltiplica i segni dei due qubit: vale $+1$ su $\ket{00}$ e $\ket{11}$, $-1$ sulle altre due. È la domanda sulla parità della stazione precedente, scritta con un numero.

::: approfondimento Meccanica delle matrici
Nell'estate del $1925$ Werner Heisenberg, su un'isola del mare del Nord per sfuggire al polline, cercò una fisica fatta soltanto di quantità osservabili: le frequenze e le intensità della luce emessa dagli atomi. Ne ricavò tabelle di numeri con una regola di moltiplicazione insolita, in cui l'ordine contava. Max Born riconobbe che erano matrici, un argomento che pochi fisici avevano studiato. La descrizione con gli stati arrivò l'anno dopo, con Schrödinger, e si dimostrò equivalente.
:::

## Le dimostrazioni {#dimostrazione}

**La media.** $\bra\psi A\ket\psi=\sum_ka_k\braket\psi{b_k}\braket{b_k}\psi=\sum_ka_k|\braket{b_k}\psi|^2=\sum_ka_kp_k$. $\square$

**La scomposizione.** Una matrice hermitiana $2\times2$ ha la diagonale reale e gli altri due elementi coniugati: quattro numeri reali. $I,X,Y,Z$ danno quattro numeri liberi, e il primo passo del metodo mostra che ogni scelta si ottiene una volta sola. $\square$

**I valori.** Le tre matrici hanno quadrato $I$ e prodotti misti che cambiano segno scambiando i fattori: $XY=-YX$ e così via. Quindi $(r_xX+r_yY+r_zZ)^2=|\vers r|^2I$. Un autovalore $\lambda$ di quella somma soddisfa $\lambda^2=|\vers r|^2$; la traccia è zero, quindi i due autovalori sono opposti, $\pm|\vers r|$. Aggiungere $m\,I$ sposta entrambi di $m$. $\square$

**La deviazione.** $\langle(A-m)^2\rangle=|\vers r|^2$ su qualunque stato, e $\langle A-m\rangle=\vers r\cdot\vers n$. La differenza fra il primo e il quadrato del secondo è $(\Delta A)^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Valori, assi e probabilità di una matrice
Per $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$ e lo stato $\ket0$, ricava valori, probabilità, media e deviazione.

**I valori.** $1\pm\sqrt2$: $2{,}414$ e $-0{,}414$.

**La probabilità del primo.** $\vers n=(0,0,1)$ e $\vers r\cdot\vers n=1$: $\tfrac12\bigl(1+\tfrac1{\sqrt2}\bigr)\approx 0{,}854$.

**La media.** $0{,}854\cdot2{,}414-0{,}146\cdot0{,}414\approx 2{,}00$, uguale all'elemento in alto a sinistra. **La deviazione.** $\sqrt{2-1}=1$.
:::

::: esempio Correlazioni in uno stato di Bell
Due qubit sono in $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Calcola le medie di $Z\otimes I$, di $I\otimes Z$ e di $Z\otimes Z$.

**Il primo qubit.** $+1$ su $\ket{00}$ e $-1$ su $\ket{11}$, alla pari: media $0$. Lo stesso per il secondo.

**Il prodotto.** $+1$ su entrambe: media $1$, deviazione $0$.

**La lettura.** Lo stato è un autostato della domanda sulla coppia, mentre le domande sui singoli hanno la massima incertezza. Il prodotto delle medie, $0\cdot0$, è diverso dalla media del prodotto: è la firma di un legame.
:::

::: esempio Cambio di base prima della misura
Un laboratorio ha solo la porta di misura. Come ottiene la media di $X$ su uno stato $\ket\psi$?

**L'identità.** $HZH=X$, come si verifica moltiplicando. Quindi $\bra\psi X\ket\psi=\bra\psi HZH\ket\psi$, cioè la media di $Z$ sullo stato $H\ket\psi$.

**La ricetta.** Si applica $H$, si misura, si conta $+1$ per ogni $0$ e $-1$ per ogni $1$.

**La lettura.** Le grandezze complicate, come l'energia di una molecola, si scrivono come somme di prodotti di Pauli. Ogni addendo si misura così, e le medie si sommano.
:::

```python La media in due modi
from math import cos, pi, sin, sqrt

def scomponi(A):
    (a, b), (c, d) = A
    return ((a + d) / 2).real, (complex(c).real, complex(c).imag, ((a - d) / 2).real)

def media(A, psi):
    return sum(psi[i].conjugate() * A[i][j] * psi[j] for i in range(2) for j in range(2)).real

A = [[2 + 0j, 1 - 1j], [1 + 1j, -1 + 0j]]
m, r = scomponi(A)
lungo = sqrt(sum(v * v for v in r))
print("valori", round(m + lungo, 3), round(m - lungo, 3))

for teta, fi in ((0, 0), (90, 0), (90, 90), (60, 45)):
    t, f = teta * pi / 180, fi * pi / 180
    psi = [cos(t / 2) + 0j, sin(t / 2) * (cos(f) + 1j * sin(f))]
    n = (sin(t) * cos(f), sin(t) * sin(f), cos(t))
    sfera = m + sum(x * y for x, y in zip(r, n))
    p = (sfera - m + lungo) / (2 * lungo)
    print(f"{teta:3} {fi:3} {media(A, psi):8.3f} {sfera:8.3f} {100 * p:7.1f}%")
>>> uscita
valori 2.562 -1.562
  0   0    2.000    2.000    86.4%
 90   0    1.500    1.500    74.3%
 90  90    1.500    1.500    74.3%
 60  45    2.475    2.475    97.9%
```

Le due colonne centrali sono la media calcolata con la matrice e con la sfera. L'ultima è la probabilità del valore più alto.

## Gli errori tipici {#errori}

::: errore Applicazione della matrice scambiata per misura
$A\ket\psi$ non è lo stato dopo la misura, e spesso ha lunghezza diversa da $1$. La misura proietta su un autovettore a caso, con le sue probabilità. La matrice serve a calcolare medie, valori e assi.
:::

::: errore Elementi diagonali letti come valori
Sulla diagonale ci sono le **medie** sugli stati di base. Coincidono con i valori possibili solo quando la matrice è diagonale, come $Z$. Per $X$ la diagonale è zero e i valori sono $\pm1$.
:::

::: errore Somma degli autovalori di matrici diverse
I valori di $X+Z$ sono $\pm\sqrt2$, mentre le somme dei valori sarebbero $-2$, $0$ e $2$. Le **medie** si sommano sempre, i valori delle singole letture no: $X$, $Z$ e $X+Z$ sono tre domande diverse.
:::

## Esercizi {#esercizi}

::: esercizio Grandezza diagonale [base]
Per $A=\begin{pmatrix}3&0\\0&-1\end{pmatrix}$ trova valori, asse e media sullo stato $\tfrac{\sqrt3}2\ket0+\tfrac12\ket1$.
>>> soluzione
**Valori e asse.** $3$ e $-1$, sull'asse $z$. Infatti $m=1$ e $\vers r=(0,0,2)$.
---
**La media.** $\tfrac34\cdot3-\tfrac14\cdot1=2$.
:::

::: esercizio Proiettore come grandezza a due valori [base]
Scrivi la matrice della grandezza che vale $1$ su $\ket+$ e $0$ su $\ket-$. Quanto vale la sua media su $\ket0$, e che cosa significa?
>>> soluzione
**La matrice.** $1\cdot\ket+\bra++0\cdot\ket-\bra-=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
---
**La media** su $\ket0$ è l'elemento in alto a sinistra, $\tfrac12$. Per una grandezza che vale $0$ o $1$ la media è la probabilità dell'uno: ogni proiettore è una grandezza.
:::

::: esercizio Matrice hermitiana con elementi complessi [medio]
Per $A=\begin{pmatrix}1&2-i\\2+i&3\end{pmatrix}$ trova $m$, $\vers r$, i valori possibili e le medie su $\ket0$, $\ket1$ e $\ket+$.
>>> soluzione
**La scomposizione.** $m=2$ e $\vers r=(2,1,-1)$, lungo $\sqrt6\approx2{,}449$.
---
**I valori.** $4{,}449$ e $-0{,}449$.
---
**Le medie.** $1$, $3$ e, su $\ket+$, $m+r_x=4$, cioè metà della somma degli elementi.
:::

::: esercizio Energia di una coppia di spin [medio]
Due spin hanno energia $E=J\,Z\otimes Z$, con $J>0$. Quali valori può dare la misura? Quali stati di base hanno l'energia più bassa? Se si aggiunge un campo, $E=J\,Z\otimes Z+B\,(Z\otimes I+I\otimes Z)$, quanto vale l'energia dei quattro stati di base? Per quale $B>0$ cambia lo stato più basso?
>>> soluzione
**Senza campo.** $+J$ e $-J$; i più bassi sono $\ket{01}$ e $\ket{10}$, con spin opposti.
---
**Con il campo.** $\ket{00}$: $J+2B$. $\ket{01}$ e $\ket{10}$: $-J$. $\ket{11}$: $J-2B$.
---
**Il cambio.** $J-2B<-J$ quando $B>J$: il campo vince sul legame e allinea gli spin.
:::

::: esercizio Realtà delle medie [avanzato]
Dimostra che $\bra\psi A\ket\psi$ è reale per ogni $\ket\psi$ se $A$ è hermitiana. Poi calcola $\bra\psi N\ket\psi$ per $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ e $\ket\psi=\tfrac{\ket0+i\ket1}{\sqrt2}$. Perché $N$ non può essere una grandezza?
>>> soluzione
**La media è reale.** Il coniugato di $\bra\psi A\ket\psi$ è $\bra\psi A^\dagger\ket\psi$, che per $A^\dagger=A$ è lo stesso numero.
---
**Con $N$.** $N\ket\psi=\tfrac i{\sqrt2}\ket0$ e $\bra\psi N\ket\psi=\tfrac i2$.
---
**La ragione.** Una media di letture reali è reale. Inoltre $N$ ha un solo autovettore, $\ket0$: manca una base di risposte.
:::

## Hai capito? {#domande}

::: domanda Significato di un elemento diagonale
Una matrice hermitiana ha in alto a sinistra il numero $5$. Che cosa significa?
( ) Che $5$ è uno dei valori possibili. | I valori possibili sono gli autovalori.
(x) Che su molte copie di $\ket0$ la media delle letture è $5$. | È $\bra0A\ket0$.
( ) Che su $\ket0$ lo strumento legge sempre $5$. | Vale solo se $\ket0$ è un autovettore.
:::

::: domanda Grandezze con gli stessi autovettori
$Z$ e $3Z+7I$ interrogano il qubit in modo diverso?
( ) Sì, la seconda disturba di più. | Lo stato finale è lo stesso.
(x) No: cambiano solo i numeri scritti, $10$ e $4$ invece di $1$ e $-1$. | Sono le stesse risposte in un'altra unità.
( ) Sì, gli assi sono diversi. | Entrambe hanno autovettori $\ket0$ e $\ket1$.
:::

::: domanda Calcolo diretto della media
Vuoi soltanto la media di una grandezza su uno stato noto, con una matrice $1000\times1000$. Che cosa conviene calcolare?
( ) L'autovalore più grande. | È il valore massimo possibile, la media è un'altra cosa.
(x) $\bra\psi A\ket\psi$: un prodotto matrice per vettore e un prodotto interno. | Un milione di moltiplicazioni, poco più.
( ) Tutti gli autovalori e le probabilità. | Darebbero lo stesso numero con un lavoro mille volte maggiore.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una grandezza è una matrice hermitiana: autovettori come risposte, autovalori come numeri scritti.
- La media è $\bra\psi A\ket\psi$, e si calcola senza autovalori.
- Su un qubit $A=m\,I+\vers r\cdot(X,Y,Z)$, con valori $m\pm|\vers r|$ e media $m+\vers r\cdot\vers n$.
- Le medie si sommano sempre; i valori delle letture, di solito, no.
- $A\ket\psi$ è un conto, la misura è una proiezione.
:::

**Prima di questa lezione**: [Grandezze e valori misurati](unit:osservabili-e-autovalori-1); [Polinomio caratteristico e autospazi](unit:autovalori-2); [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2).

**Dopo questa lezione**: [Commutatori e indeterminazione](unit:osservabili-e-autovalori-3).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezioni 2.1 e 2.2; J. J. Sakurai, *Meccanica quantistica moderna*, capitolo 1; W. Heisenberg, *Fisica e oltre*.
