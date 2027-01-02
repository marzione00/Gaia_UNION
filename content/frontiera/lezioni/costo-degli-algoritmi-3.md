---
unit: costo-degli-algoritmi-3
titolo: Ricorrenze e teorema principale
sottotitolo: Dividere conviene? Dipende da chi lavora di più, la cima dell'albero o le sue foglie
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Algoritmo di Strassen
Per moltiplicare due matrici $2\times2$ servono, seguendo la definizione, $8$ prodotti di numeri. Nel $1969$ Volker Strassen mostrò come farlo con $7$, aggiungendo diverse somme. Sembra una curiosità: un prodotto in meno e più lavoro di contorno. Eppure usato **ricorsivamente** batte il metodo della scuola di quanto si vuole, con matrici abbastanza grandi. Da dove viene un guadagno così grande da un risparmio così piccolo?
:::

Un algoritmo che divide apre un albero di problemi più piccoli. Il costo totale è la somma su tutti i piani, e basta capire **quale piano pesa di più**.

## L'idea in parole {#idea}

::: idea Il direttore, i capi, gli operai
Un'azienda riceve un lavoro. Il direttore fa una parte e divide il resto fra $a$ capi; ogni capo fa la sua parte e divide fra $a$ assistenti; e così via fino agli operai. Chi lavora di più in totale? Se i pezzi si rimpiccioliscono in fretta e i sottoposti sono pochi, quasi tutto il lavoro è del **direttore**. Se i sottoposti si moltiplicano più in fretta di quanto i pezzi calino, quasi tutto è degli **operai**. Nel caso di pareggio ogni piano lavora uguale.
:::

Il teorema di questa lezione dice soltanto questo, con una formula per decidere in quale dei tre casi ci si trova.

L'analogia ha due limiti.

- In azienda i piani lavorano insieme. Qui il conto è il lavoro **totale**, fatto da una macchina sola.
- I capi veri ricevono incarichi diversi. Il teorema chiede pezzi tutti uguali, una frazione $\tfrac1b$ del problema.

## L'esperimento guidato {#esperimento}

::: previsione Costo di quattro sottoproblemi dimezzati
Un algoritmo su $n$ dati fa $n$ passi e poi risolve **quattro** problemi di dimensione $\tfrac n2$. Come cresce il costo?
( ) Come $n$.
( ) Come $n\log n$.
(x) Come $n^2$.
( ) Come $4^n$.
>>> esito
Al piano $k$ ci sono $4^k$ problemi da $\tfrac n{2^k}$: lavoro $4^k\cdot\tfrac n{2^k}=2^kn$, il doppio a ogni piano. Vince l'ultimo, quello delle foglie, con $k=\log_2n$: $4^{\log_2n}=n^2$ foglie. Con **due** metà sarebbe stato $n\log n$, con una sola $n$.
:::

::: laboratorio crescita
{"vista":"livelli","n":64,"scelte":[{"nome":"fusione","a":2,"b":2,"p":1},{"nome":"vincono le foglie","a":4,"b":2,"p":1},{"nome":"vince la radice","a":2,"b":2,"p":2},{"nome":"matrici, scuola","a":8,"b":2,"p":2},{"nome":"Strassen","a":7,"b":2,"p":2}]}
---
Confronta le due righe sulle matrici: di quanto cresce il lavoro da un piano al seguente? Cambia $a$ da $8$ a $4$ con $p=2$: che cosa succede alle barre?
:::

Per le matrici ogni piano lavora $\tfrac84=2$ volte il precedente; con Strassen $\tfrac74=1{,}75$. Una differenza piccola, elevata al numero dei piani. Con $a=4$ il rapporto è $1$ e tutte le barre sono uguali.

## Il formalismo {#formalismo}

::: definizione Ricorrenza di divisione
Un algoritmo che su un problema di dimensione $n$ ne risolve $a\ge1$ di dimensione $\tfrac nb$, con $b>1$, e lavora $n^p$ per dividere e combinare, ha costo

$$T(n)=a\,T\!\left(\tfrac nb\right)+n^p,\qquad T(1)=1.$$
:::

::: lettura Chi pesa di più
{"w":400,"h":204,"items":[{"t":"rect","p":[10.0,44,108.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[37.0,70,54.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[50.5,96,27.0,18],"c":"force2","r":3,"parte":"k"},{"t":"rect","p":[57.2,122,13.5,18],"c":"force2","r":3,"parte":"k"},{"t":"text","p":[64,168],"s":"vince la radice","c":"force2","size":14,"parte":"r"},{"t":"text","p":[64,190],"s":"a < bᵖ","c":"ax","size":15,"parte":"r"},{"t":"rect","p":[146.0,44,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,70,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,96,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"rect","p":[146.0,122,108.0,18],"c":"force","r":3,"parte":"k"},{"t":"text","p":[200,168],"s":"pareggio","c":"force","size":14,"parte":"r"},{"t":"text","p":[200,190],"s":"a = bᵖ","c":"ax","size":15,"parte":"r"},{"t":"rect","p":[329.2,44,13.5,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[322.5,70,27.0,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[309.0,96,54.0,18],"c":"force4","r":3,"parte":"k"},{"t":"rect","p":[282.0,122,108.0,18],"c":"force4","r":3,"parte":"k"},{"t":"text","p":[336,168],"s":"vincono le foglie","c":"force4","size":14,"parte":"r"},{"t":"text","p":[336,190],"s":"a > bᵖ","c":"ax","size":15,"parte":"r"},{"t":"text","p":[8,22],"s":"il lavoro di ogni piano","c":"muted","size":14,"a":"start"}]}
---
$$\parte{k}{a^k\Bigl(\frac n{b^k}\Bigr)^p}=n^p\,\parte{r}{\Bigl(\frac a{b^p}\Bigr)^k}\qquad\qquad\parte{c}{c=\log_ba}$$

[k] $k$ : il lavoro del piano $k$: $a^k$ problemi, ciascuno grande $\tfrac n{b^k}$
[r] $\tfrac a{b^p}$ : il rapporto fra un piano e il precedente: minore, uguale o maggiore di $1$
[c] $\log_ba$ : l'esponente delle foglie: ce ne sono $a^{\log_bn}=n^{\log_ba}$
:::

::: legge Teorema principale
Con $c=\log_ba$, la ricorrenza $T(n)=a\,T(\tfrac nb)+n^p$ ha soluzione

$$T(n)=\begin{cases}\Theta(n^p)&c<p\\\Theta(n^p\log n)&c=p\\\Theta(n^c)&c>p.\end{cases}$$
:::

Si confrontano due esponenti: $p$, il lavoro della cima, e $c$, il numero delle foglie. Vince il maggiore; a pari merito tutti i piani contano, e compare il logaritmo.

| Algoritmo | $a$ | $b$ | $p$ | $c$ | Costo |
|---|---|---|---|---|---|
| ricerca per metà | $1$ | $2$ | $0$ | $0$ | $\log n$ |
| fusione | $2$ | $2$ | $1$ | $1$ | $n\log n$ |
| prodotto di Karatsuba | $3$ | $2$ | $1$ | $1{,}585$ | $n^{1{,}585}$ |
| matrici, scuola | $8$ | $2$ | $2$ | $3$ | $n^3$ |
| matrici, Strassen | $7$ | $2$ | $2$ | $2{,}807$ | $n^{2{,}807}$ |

**Un controllo rapido.** Quando vincono le foglie, moltiplicare $n$ per $b$ moltiplica il costo per $a$: con le sette chiamate di Strassen ogni raddoppio del lato costa sette volte tanto. Quando vince la radice il costo si moltiplica per $b^p$. È l'impronta del raddoppio, letta sulla ricorrenza prima ancora di scrivere il programma.

**Che cosa resta fuori.** Pezzi di grandezze diverse, come nell'ordinamento rapido, e lavori che stanno fra una potenza e l'altra, come $n\log n$. In quei casi si torna all'albero e si sommano i piani a mano: il teorema è una scorciatoia di quel conto.

::: approfondimento Volker Strassen e il limite presunto
Strassen, che si occupava di probabilità, cercava di dimostrare che otto prodotti sono necessari. Per capire il problema lo ridusse al caso più povero, numeri che valgono soltanto $0$ e $1$, e cercò a mano tutte le combinazioni. Ne trovò una con sette. L'articolo che pubblicò è di tre pagine. Da allora l'esponente è sceso più volte: sotto $2{,}5$ nel $1981$, sotto $2{,}38$ nel $1990$, e poi di qualche millesimo per volta, con metodi che diventano convenienti per matrici più grandi di qualunque matrice esistente. Il limite dal basso conosciuto è $2$, perché almeno si deve leggere tutto. Fra $2$ e $2{,}37$ nessuno sa dove stia la verità. Nel $2022$ un programma che impara giocando ha trovato ricette nuove per matrici piccole, e ha rimesso in moto la ricerca.
:::

## Le dimostrazioni {#dimostrazione}

Sia $n=b^m$: i piani vanno da $0$ a $m=\log_bn$. Il piano $k$ costa $n^pr^k$, con $r=\tfrac a{b^p}$. Quindi

$$T(n)=n^p\,(1+r+r^2+\dots+r^m).$$

**Caso $r<1$**, cioè $a<b^p$, $c<p$. La somma sta fra $1$ e $\tfrac1{1-r}$, che è una costante: $T(n)=\Theta(n^p)$.

**Caso $r=1$**, cioè $c=p$. La somma vale $m+1=\log_bn+1$: $T(n)=\Theta(n^p\log n)$.

**Caso $r>1$**, cioè $c>p$. La somma è $\tfrac{r^{m+1}-1}{r-1}$, compresa fra $r^m$ e $r^m\tfrac r{r-1}$. E $n^pr^m=n^p\tfrac{a^m}{b^{pm}}=a^m=n^{\log_ba}$: $T(n)=\Theta(n^c)$. $\square$

Se $n$ cade fra due potenze di $b$, $T(n)$ sta fra i valori alle due potenze, che differiscono di un fattore fisso: la crescita è la stessa.

## Esempi svolti {#esempi}

::: esempio Guadagno per matrici di ordine $1024$
Due matrici $1024\times1024$. Quanti prodotti di numeri con il metodo della scuola? E con Strassen fino in fondo? E se ci si ferma a blocchi da $64$?

**Scuola.** $1024^3=2^{30}\approx1{,}07\cdot10^9$, cioè $8^{10}$.

**Strassen.** $7^{10}\approx2{,}82\cdot10^8$: quasi quattro volte meno.

**A metà strada.** Quattro divisioni portano a $7^4=2401$ blocchi da $64$, ciascuno $64^3=262\,144$ prodotti: $6{,}3\cdot10^8$. In pratica si fa così: sotto una certa misura le diciotto somme di Strassen costano più del prodotto risparmiato.
:::

::: esempio Confronto fra tre ricorrenze
Tre modi di risolvere lo stesso problema. $A$: cinque problemi grandi metà, lavoro $n$. $B$: due problemi grandi $n-1$, lavoro costante. $C$: nove problemi grandi un terzo, lavoro $n^2$. Quale scegli?

**A.** $c=\log_25\approx2{,}32>1$: $\Theta(n^{2{,}32})$.

**B.** I pezzi calano di uno: il teorema tace, e l'albero ha $n$ piani che raddoppiano, $\Theta(2^n)$.

**C.** $c=\log_39=2=p$: $\Theta(n^2\log n)$. Vince $C$, che a prima vista sembrava quello con più lavoro.
:::

Il programma moltiplica due matrici con le sette ricette di Strassen, controlla il risultato e conta i prodotti. Poi somma i piani di alcune ricorrenze e li confronta con il teorema.

```python Sette prodotti
import random
from math import log

prodotti = 0

def somma(A, B, s=1):
    return [[x + s * y for x, y in zip(r, t)] for r, t in zip(A, B)]

def strassen(A, B):
    global prodotti
    n = len(A)
    if n == 1:
        prodotti += 1
        return [[A[0][0] * B[0][0]]]
    h = n // 2
    a, b, c, d = ([r[j : j + h] for r in A[i : i + h]] for i in (0, h) for j in (0, h))
    e, f, g, k = ([r[j : j + h] for r in B[i : i + h]] for i in (0, h) for j in (0, h))
    p1 = strassen(somma(a, d), somma(e, k))
    p2 = strassen(somma(c, d), e)
    p3 = strassen(a, somma(f, k, -1))
    p4 = strassen(d, somma(g, e, -1))
    p5 = strassen(somma(a, b), k)
    p6 = strassen(somma(c, a, -1), somma(e, f))
    p7 = strassen(somma(b, d, -1), somma(g, k))
    alto_s = somma(somma(p1, p4), somma(p7, p5, -1))
    basso_d = somma(somma(p1, p2, -1), somma(p3, p6))
    sopra = [x + y for x, y in zip(alto_s, somma(p3, p5))]
    return sopra + [x + y for x, y in zip(somma(p2, p4), basso_d)]

random.seed(1969)
n = 32
A, B = ([[random.randrange(-9, 10) for _ in range(n)] for _ in range(n)] for _ in range(2))
scuola = [[sum(A[i][k] * B[k][j] for k in range(n)) for j in range(n)] for i in range(n)]
print(strassen(A, B) == scuola, prodotti, n**3)

def T(a, b, p, n):
    return 1 if n <= 1 else a * T(a, b, p, n // b) + n**p

for a, b, p in ((2, 2, 1), (4, 2, 1), (7, 2, 2), (2, 2, 2)):
    c = log(a) / log(b)
    teorema = lambda n: n**p * log(n, b) if abs(c - p) < 1e-9 else n ** max(c, p)
    print((a, b, p), *(round(T(a, b, p, 2**k) / teorema(2**k), 3) for k in (4, 8, 16, 32)))
>>> uscita
True 16807 32768
(2, 2, 1) 1.25 1.125 1.062 1.031
(4, 2, 1) 1.938 1.996 2.0 2.0
(7, 2, 2) 2.191 2.318 2.333 2.333
(2, 2, 2) 1.938 1.996 2.0 2.0
```

Ogni riga si avvicina a un numero fisso: è il fattore che $\Theta$ nasconde, e la crescita prevista è giusta.

## Gli errori tipici {#errori}

::: errore Divisione creduta sempre vantaggiosa
Dividere un problema in quattro metà con lavoro lineare dà $n^2$, come il metodo ingenuo. Si guadagna quando i pezzi sono **meno** di quelli che servirebbero, o quando combinare costa poco.
:::

::: errore Teorema applicato a una riduzione unitaria
$T(n)=2T(n-1)+1$ ha $n$ piani, contro i $\log n$ di una divisione. Il teorema chiede $\tfrac nb$ con $b>1$ fisso.
:::

::: errore Costo della copia trascurato
Copiare i pezzi a ogni chiamata aggiunge $n$ al lavoro: una ricerca per metà che copia mezzo elenco diventa $T(\tfrac n2)+n=\Theta(n)$, e il logaritmo è perso.
:::

## Esercizi {#esercizi}

::: esercizio Applicazione del teorema principale [base]
Applica il teorema a $T(n)=4T(\tfrac n2)+n^2$, $T(n)=T(\tfrac n2)+n$, $T(n)=3T(\tfrac n3)+1$.
>>> soluzione
**La prima.** $c=2=p$: $\Theta(n^2\log n)$.
---
**La seconda.** $c=0<1$: $\Theta(n)$. Infatti $n+\tfrac n2+\tfrac n4+\dots<2n$.
---
**La terza.** $c=1>0$: $\Theta(n)$. Contano le $n$ foglie.
:::

::: esercizio Somma dei livelli di una ricorrenza [base]
Per $T(n)=3T(\tfrac n2)+n$ con $T(1)=1$ scrivi il lavoro di ogni piano con $n=8$ e il totale. Quale frazione è delle foglie?
>>> soluzione
**I piani.** $8$; $3\cdot4=12$; $9\cdot2=18$; $27\cdot1=27$. Totale $65$.
---
**La frazione.** $\tfrac{27}{65}\approx42\%$, e tende a $1-\tfrac1r=\tfrac13$ quando $n$ cresce, con $r=\tfrac32$. Il resto sta nei piani appena sopra: per la crescita contano lo stesso.
:::

::: esercizio Ricorrenza con fattore logaritmico [medio]
$T(n)=2T(\tfrac n2)+n\log_2n$, con $T(1)=1$. Perché il teorema non si applica? Somma i piani per $n=2^m$ e trova la crescita.
>>> soluzione
**Perché.** $n\log_2n$ è diverso da ogni potenza $n^p$: cresce più di $n$ e meno di $n^{1+\varepsilon}$.
---
**I piani.** Al piano $k$ ci sono $2^k$ pezzi da $2^{m-k}$, ciascuno con lavoro $2^{m-k}(m-k)$: in tutto $n(m-k)$.
---
**La somma.** $n\bigl(m+(m-1)+\dots+1\bigr)+n=n\tfrac{m(m+1)}2+n$, quindi $\Theta(n\log^2n)$.
:::

::: esercizio Prodotto a blocchi di ordine tre [medio]
Si cerca un metodo per matrici che divida in blocchi $3\times3$ con lavoro extra $n^2$. Con quanti prodotti di blocchi, al più, batterebbe Strassen? Il metodo ingenuo quanti ne usa?
>>> soluzione
**La condizione.** $\log_3a<\log_27\approx2{,}807$, cioè $a<3^{2{,}807}\approx21{,}85$.
---
**La risposta.** Al più $21$. L'ingenuo ne usa $27$.
---
**Una curiosità.** Il migliore conosciuto ne usa $23$, dal $1976$. Nessuno sa se si possa scendere, e $19$ è il limite dimostrato dal basso.
:::

::: esercizio Selezione deterministica in tempo lineare [avanzato]
Per scegliere un perno sicuro si divide la fila in gruppi di $5$, si trova la mediana di ciascuno, e si prende la mediana di quelle mediane, chiamando lo stesso metodo. Mostra che almeno $\tfrac3{10}$ degli elementi, circa, stanno da ogni parte del perno. Deduci $T(n)\le T(\tfrac n5)+T(\tfrac{7n}{10})+dn$ e dimostra che $T(n)=O(n)$. Che cosa succede con gruppi di $3$?
>>> soluzione
**Quanti da ogni parte.** Metà dei $\tfrac n5$ gruppi ha la mediana minore o uguale al perno, e in ognuno di quei gruppi tre elementi sono minori o uguali alla mediana: $3\cdot\tfrac n{10}$. Lo stesso dall'altra parte. Il tratto rimasto ha quindi al più $\tfrac{7n}{10}$ elementi, trascurando gli arrotondamenti.
---
**La somma dei piani.** Il teorema vuole pezzi uguali, quindi si torna all'albero. A ogni piano la dimensione totale si moltiplica al più per $\tfrac15+\tfrac7{10}=\tfrac9{10}$. Il lavoro è al più $dn\,(1+\tfrac9{10}+\tfrac{81}{100}+\dots)=10\,dn$. $\square$
---
**Con gruppi di tre.** Restano al più $\tfrac{2n}3$ elementi, e $\tfrac13+\tfrac23=1$: la somma dei piani smette di calare e il limite diventa $n\log n$. Cinque è il più piccolo gruppo dispari per cui il ragionamento funziona. Il metodo è del $1973$, e fra i cinque autori c'è di nuovo Robert Floyd.
:::

## Hai capito? {#domande}

::: domanda Termine dominante di una ricorrenza
In $T(n)=5T(\tfrac n2)+n^2$, quale parte dell'albero decide la crescita?
( ) Tutti i piani allo stesso modo. | Succederebbe con $a=4$.
(x) Le foglie: $\log_25\approx2{,}32>2$. | Ogni piano lavora $\tfrac54$ del precedente.
( ) La radice: $n^2$ è il lavoro più grande di un singolo nodo. | I nodi in basso sono piccoli e moltissimi.
:::

::: domanda Numero di sottoproblemi ed esponente
Perché passare da $8$ a $7$ prodotti cambia l'esponente?
( ) Perché le somme di Strassen sono gratis. | Costano $n^2$ per piano, e restano sotto le foglie.
(x) Perché il risparmio si ripete a ogni piano. | $(\tfrac78)^{\log_2n}=n^{\log_27-3}$, una potenza di $n$.
( ) Perché il lavoro cala di un ottavo. | Un ottavo in meno una volta sola lascerebbe $n^3$.
:::

::: domanda Condizione per il fattore logaritmico
Quando compare un logaritmo nella soluzione?
( ) Ogni volta che si divide in due. | $T(\tfrac n2)+n$ dà $\Theta(n)$, senza logaritmo.
(x) Quando ogni piano costa uguale. | Allora il totale è il costo di un piano per il loro numero.
( ) Quando le foglie sono più della radice. | Allora resta soltanto $n^{\log_ba}$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una divisione apre un albero, e il costo è la somma dei suoi piani.
- Si confrontano $p$, il lavoro in cima, e $\log_ba$, l'esponente delle foglie.
- A pari merito compare un logaritmo.
- Un piccolo risparmio ripetuto a ogni piano cambia l'esponente.
:::

**Prima di questa lezione**: [O, Omega, Theta](unit:costo-degli-algoritmi-2), [Progettazione ricorsiva degli algoritmi](unit:ricorsione-3).

**Dopo questa lezione**: [Misura sperimentale delle prestazioni](unit:costo-degli-algoritmi-4). Le ricorrenze in cui si scende di uno sono in [Ricorrenze lineari](unit:induzione-e-ricorrenze-3).

**Per approfondire**: V. Strassen, *Gaussian Elimination is not Optimal*, 1969; T. H. Cormen e altri, *Introduction to Algorithms*, il capitolo su divide et impera.
