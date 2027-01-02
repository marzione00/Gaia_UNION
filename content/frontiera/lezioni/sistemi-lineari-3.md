---
unit: sistemi-lineari-3
titolo: Algoritmo di eliminazione di Gauss
sottotitolo: La sostituzione all'indietro, i pivot e il costo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Procedura sistematica di risoluzione
Con due equazioni si trova a occhio la combinazione che elimina un'incognita. Con dieci equazioni le combinazioni possibili sono troppe, e procedendo a caso si gira in tondo: si elimina $x$ da una parte e ricompare dall'altra. Si può scrivere un elenco di istruzioni che funzioni per ogni sistema e che una macchina possa eseguire?
:::

L'elenco esiste e porta il nome di Gauss, benché un procedimento simile compaia già in un testo cinese di circa duemila anni fa, i *Nove capitoli sull'arte matematica*. Il suo pregio è l'ordine: ogni incognita viene eliminata una volta sola, e ciò che è diventato zero resta zero.

## L'idea in parole {#idea}

::: idea Ripulire una colonna alla volta
Si prende la prima colonna, si sceglie una riga che ci abbia un numero diverso da zero e la si usa per azzerare tutti i numeri sotto. Poi quella riga si mette da parte, e si ripete con la colonna successiva sulle righe rimaste. Quando le righe finiscono, il sistema è a gradini e si risolve partendo dal fondo.
:::

Il lavoro somiglia a quello di chi sbroglia un mazzo di cavi. Si libera un capo, lo si porta da parte e si ricomincia con il resto, che è diventato più piccolo. Dopo ogni giro il groviglio ha un cavo in meno, quindi prima o poi finisce.

L'analogia ha due limiti.

- Un cavo liberato è finito. La riga messa da parte servirà ancora, quando dal basso si risale a trovare le incognite.
- Con i cavi l'ordine è questione di comodità. Qui la scelta della riga da usare decide quanto crescono gli errori di arrotondamento quando i conti li fa un calcolatore.

## L'esperimento guidato {#esperimento}

::: previsione Scelta del moltiplicatore
Nel sistema del laboratorio la prima colonna contiene $2$, $4$, $-2$. Quale moltiplicatore $k$ azzera il $4$ con la mossa $R_2\leftarrow R_2+kR_1$?
( ) $k=2$
(x) $k=-2$
( ) $k=-\tfrac12$
( ) $k=-4$
>>> esito
Serve $4+2k=0$, quindi $k=-2$. In generale il moltiplicatore è il numero da azzerare diviso per il pivot, con il segno cambiato. Con $k=2$ si otterrebbe $8$: è l'errore di segno più comune. Per la terza riga serve $-2+2k=0$, quindi $k=1$.
:::

::: laboratorio gauss
{"matrice":[[2,1,-1,8],[4,3,1,26],[-2,1,2,2]]}
---
Prova a scegliere tu ogni mossa: prima azzera la colonna di $x$, poi quella di $y$. Se ti blocchi, «Prossima mossa» mostra una strada possibile. «Annulla» torna indietro quante volte vuoi.
:::

Il laboratorio segue una variante che porta subito a $1$ ogni pivot e azzera anche i numeri sopra: è il metodo di Gauss-Jordan. Il risultato è lo stesso, $x=3$, $y=4$, $z=2$, e chi si ferma alla forma a gradini lo ricava con tre conti dal basso.

## Il formalismo {#formalismo}

Descriviamo il procedimento per una matrice completa con $m$ righe. L'indice $r$ indica la riga che riceverà il prossimo pivot.

1. Si parte dalla prima colonna, con $r=1$.
2. Fra le righe da $r$ in giù si cerca un numero diverso da zero nella colonna corrente. Se manca, si passa alla colonna successiva senza cambiare $r$.
3. Se il numero trovato sta in un'altra riga, la si scambia con la riga $r$: quel numero è il pivot.
4. A ogni riga $i$ sotto la $r$ si applica $R_i\leftarrow R_i-m_iR_r$, dove $m_i$ è il numero nella colonna corrente diviso per il pivot.
5. Si aumenta $r$ di uno, si passa alla colonna successiva e si riprende dal passo 2, finché le righe o le colonne sono finite.

::: lettura La mossa che azzera
{"w":494,"h":148,"items":[{"t":"rect","vuoto":true,"p":[22,22,196,36],"c":"force2","r":8,"parte":"r"},{"t":"rect","vuoto":true,"p":[22,66,196,36],"c":"force3","r":8,"parte":"i"},{"t":"rect","vuoto":true,"p":[276,66,196,36],"c":"force3","r":8,"parte":"i"},{"t":"text","p":[44,46],"s":"2","size":19,"c":"force","parte":"p"},{"t":"text","p":[88,46],"s":"1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[132,46],"s":"−1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[190,46],"s":"8","size":19,"c":"ax","parte":"r"},{"t":"text","p":[44,90],"s":"4","size":19,"c":"accent","parte":"a"},{"t":"text","p":[88,90],"s":"3","size":19,"c":"ax","parte":"i"},{"t":"text","p":[132,90],"s":"1","size":19,"c":"ax","parte":"i"},{"t":"text","p":[190,90],"s":"26","size":19,"c":"ax","parte":"i"},{"t":"text","p":[298,46],"s":"2","size":19,"c":"force","parte":"p"},{"t":"text","p":[342,46],"s":"1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[386,46],"s":"−1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[444,46],"s":"8","size":19,"c":"ax","parte":"r"},{"t":"text","p":[298,90],"s":"0","size":19,"c":"ax","parte":"i"},{"t":"text","p":[342,90],"s":"1","size":19,"c":"ax","parte":"i"},{"t":"text","p":[386,90],"s":"3","size":19,"c":"ax","parte":"i"},{"t":"text","p":[444,90],"s":"10","size":19,"c":"ax","parte":"i"},{"t":"line","p":[170,24,170,100],"c":"muted"},{"t":"line","p":[424,24,424,100],"c":"muted"},{"t":"arrow","p":[228,62,268,62],"c":"muted","w":2.4},{"t":"text","p":[248,132],"s":"R₂ − 2 R₁","size":16,"c":"force3","parte":"i"}]}
---
$$\parte{i}{R_i}\leftarrow\parte{i}{R_i}-\frac{\parte{a}{a}}{\parte{p}{p}}\,\parte{r}{R_r}$$

[r] $R_r$ : la riga del pivot, che resta com'è
[p] $p$ : il pivot, diverso da zero, qui $2$
[a] $a$ : il numero da azzerare, qui $4$; il moltiplicatore è $4/2=2$
[i] $R_i$ : la riga che cambia, tutta intera, termine noto compreso
:::

Con la matrice a gradini e un pivot per ogni incognita comincia la **sostituzione all'indietro**. L'ultima riga contiene una sola incognita. La penultima ne contiene due, di cui una già nota. Risalendo, ogni riga ne aggiunge una.

Quanto costa? Per un sistema di $n$ equazioni in $n$ incognite il primo giro tocca $n-1$ righe lunghe circa $n$, il secondo $n-2$ righe lunghe circa $n-1$, e così via. Contando moltiplicazioni e sottrazioni si trovano circa $\tfrac23n^3$ operazioni per arrivare ai gradini, e circa $n^2$ per risalire.

| Incognite $n$ | Eliminazione, circa $\tfrac23n^3$ | Tempo a un miliardo di operazioni al secondo |
|---|---|---|
| $10$ | $667$ | meno di un milionesimo di secondo |
| $1000$ | $6{,}7\cdot 10^{8}$ | meno di un secondo |
| $100\,000$ | $6{,}7\cdot 10^{14}$ | circa otto giorni |

::: approfondimento Fattorizzazione LU
Durante l'eliminazione si calcolano i moltiplicatori e poi, di solito, si dimenticano. Scrivendoli invece in una matrice $L$, con $1$ sulla diagonale e ciascuno al posto del numero che ha azzerato, si ottiene $A=LU$, dove $U$ è la matrice a gradini. Nell'esempio che apre la prossima sezione $L=\begin{pmatrix}1&0&0\\2&1&0\\-1&2&1\end{pmatrix}$. Se in seguito arriva un nuovo termine noto, bastano due risalite, una con $L$ e una con $U$: circa $2n^2$ operazioni al posto di $\tfrac23n^3$.
:::

Raddoppiando le incognite il lavoro si moltiplica per otto. Per i sistemi enormi che nascono da un modello fisico si sfrutta quindi il fatto che quasi tutti i coefficienti sono zero, oppure si passa a metodi che si avvicinano alla soluzione per gradi, che appartengono al settore di calcolo numerico.

## Le dimostrazioni {#dimostrazione}

::: legge Terminazione dell'eliminazione
Applicato a una matrice qualsiasi, il procedimento si ferma dopo un numero finito di mosse e lascia una matrice a gradini.
:::

**Dimostrazione.** Consideriamo questa affermazione, che riguarda il momento in cui si è finito di trattare una colonna $k$: nelle colonne da $1$ a $k$ le righe da $r$ in giù contengono soltanto zeri, e le righe sopra sono già a gradini. All'inizio, prima di trattare colonne, è vera perché nulla è richiesto.

Supponiamola vera dopo la colonna $k$ e trattiamo la $k+1$. Se dalla riga $r$ in giù la colonna è nulla, l'affermazione vale anche per $k+1$ con lo stesso $r$. Altrimenti uno scambio porta un pivot nella riga $r$. Lo scambio coinvolge righe che nelle colonne precedenti hanno solo zeri, quindi là nulla cambia. Le mosse del passo 4 azzerano la colonna sotto il pivot. Anche queste usano la riga $r$, che a sinistra del pivot è nulla, e perciò gli zeri già ottenuti restano. Il nuovo pivot sta più a destra dei precedenti, e con $r$ aumentato di uno l'affermazione vale per $k+1$.

Le colonne sono in numero finito, e per ciascuna le mosse sono al massimo $m$. Quando le colonne sono finite, l'affermazione dice che l'intera matrice è a gradini. $\square$

## Esempi svolti {#esempi}

::: esempio Eliminazione completa di un sistema
Risolvere $2x+y-z=8$, $4x+3y+z=26$, $-2x+y+2z=2$.

**Prima colonna.** Il pivot è $2$. I moltiplicatori sono $4/2=2$ e $-2/2=-1$, quindi $R_2\leftarrow R_2-2R_1$ e $R_3\leftarrow R_3+R_1$:

$$\left(\begin{array}{rrr|r}2&1&-1&8\\0&1&3&10\\0&2&1&10\end{array}\right).$$

**Seconda colonna.** Il pivot è $1$ e il moltiplicatore è $2$. Con $R_3\leftarrow R_3-2R_2$:

$$\left(\begin{array}{rrr|r}2&1&-1&8\\0&1&3&10\\0&0&-5&-10\end{array}\right).$$

**All'indietro.** Dall'ultima riga $z=2$. Dalla seconda $y=10-3\cdot 2=4$. Dalla prima $2x=8-4+2=6$, quindi $x=3$.

**Il controllo.** Si usa il sistema di partenza: $6+4-2=8$, $12+12+2=26$, $-6+4+4=2$.
:::

::: esempio Colonna priva di pivot
Portare a gradini $\left(\begin{array}{rrr|r}1&2&1&3\\2&4&5&9\\3&6&4&10\end{array}\right)$ e descrivere le soluzioni.

**Prima colonna.** Con i moltiplicatori $2$ e $3$ le righe diventano $(0,0,3\mid 3)$ e $(0,0,1\mid 1)$.

**Seconda colonna.** Dalla seconda riga in giù ci sono soltanto zeri. Il passo 2 dice di passare alla terza colonna restando sulla stessa riga: qui il pivot non può nascere, e $y$ sarà libera.

**Terza colonna.** Il pivot è $3$, il moltiplicatore $\tfrac13$, e l'ultima riga si annulla. Le righe non nulle sono due, quindi il rango è $2$.

**Le soluzioni.** $z=1$ e $x=3-2y-1=2-2y$. Con $y=t$ sono i punti $(2,0,1)+t(-2,1,0)$.
:::

::: esempio Instabilità dovuta a un pivot piccolo
Risolvere $0{,}0001x+y=1$, $x+y=2$ con una macchina che conserva tre cifre significative a ogni operazione. La soluzione vera è quasi $(1,1)$.

**Con il pivot $0{,}0001$.** Il moltiplicatore è $10\,000$. La seconda riga diventa $(1-10\,000)y=2-10\,000$, che la macchina arrotonda a $-10\,000\,y=-10\,000$: ne viene $y=1$. Risalendo, $0{,}0001x=1-1=0$ e quindi $x=0$, del tutto sbagliato.

**Scambiando le righe.** Il pivot è $1$, il moltiplicatore $0{,}0001$. La seconda riga diventa $(1-0{,}0001)y=1-0{,}0002$, arrotondata a $y=1$. Risalendo, $x=2-1=1$.

**La regola.** I programmi scelgono come pivot il numero più grande in valore assoluto fra quelli disponibili nella colonna. Così i moltiplicatori restano compresi fra $-1$ e $1$, e gli arrotondamenti non vengono ingigantiti. Si chiama **pivoting parziale**.
:::

Il programma che segue esegue i cinque passi con frazioni esatte, così il risultato è privo di arrotondamenti.

```python Eliminazione di Gauss con frazioni
from fractions import Fraction

def risolvi(M):
    M = [[Fraction(x) for x in riga] for riga in M]
    n = len(M)
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))  # il pivot più grande
        if M[p][k] == 0:
            return None                                   # manca un pivot
        M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            m = M[i][k] / M[k][k]
            M[i] = [a - m * b for a, b in zip(M[i], M[k])]
    x = [0] * n
    for k in reversed(range(n)):                          # dal basso verso l'alto
        resto = sum(M[k][j] * x[j] for j in range(k + 1, n))
        x[k] = (M[k][n] - resto) / M[k][k]
    return x

print(*risolvi([[2, 1, -1, 8], [4, 3, 1, 26], [-2, 1, 2, 2]]))
print(*risolvi([[1, 2, 3], [3, 4, 4]]))
print(risolvi([[1, 2, 3], [2, 4, 5]]))
>>> uscita
3 4 2
-2 5/2
None
```

## Gli errori tipici {#errori}

::: errore Termine noto trascurato
La mossa vale per la riga intera. Chi cambia i coefficienti e lascia fermo il numero a destra della barra scrive un'equazione diversa, e il controllo finale fallisce. Conviene scrivere la matrice completa e calcolare da sinistra a destra, un numero alla volta.
:::

::: errore Pivot nullo
In $\left(\begin{array}{rr|r}0&2&4\\3&1&5\end{array}\right)$ il primo numero è zero, e il moltiplicatore $3/0$ è privo di senso. Qualcuno ne deduce che il sistema è impossibile. Basta scambiare le righe: $y=2$ e $x=1$.
:::

::: errore Riga già modificata usata come riferimento
Per azzerare la prima colonna si usa la prima riga, per la seconda colonna la seconda riga. Se si azzera un numero della seconda colonna usando di nuovo la prima riga, nella prima colonna ricompare un numero diverso da zero, e il lavoro fatto va perso.
:::

## Esercizi {#esercizi}

::: esercizio Sistema di due equazioni [base]
Risolvi con l'eliminazione $x+2y=5$, $3x+4y=11$.
>>> soluzione
**Il moltiplicatore.** $3/1=3$, quindi $R_2\leftarrow R_2-3R_1$.
---
**I gradini.** La seconda riga diventa $(0,\,-2\mid -4)$.
---
**All'indietro.** $y=2$ e $x=5-4=1$. Controllo: $3+8=11$.
:::

::: esercizio Sistema che richiede uno scambio di righe [base]
Risolvi $y+z=5$, $x+y=3$, $x+z=4$.
>>> soluzione
**Lo scambio.** La prima riga ha zero nella colonna di $x$. Si scambia con la seconda: $(1,1,0\mid 3)$, $(0,1,1\mid 5)$, $(1,0,1\mid 4)$.
---
**Le mosse.** $R_3\leftarrow R_3-R_1$ dà $(0,-1,1\mid 1)$, poi $R_3\leftarrow R_3+R_2$ dà $(0,0,2\mid 6)$.
---
**All'indietro.** $z=3$, $y=2$, $x=1$.
:::

::: esercizio Sistema con una variabile libera [medio]
Risolvi $x+y+2z=4$, $2x+3y+3z=10$, $x+2y+z=6$.
>>> soluzione
**Prima colonna.** $R_2\leftarrow R_2-2R_1$ dà $(0,1,-1\mid 2)$, $R_3\leftarrow R_3-R_1$ dà $(0,1,-1\mid 2)$.
---
**Seconda colonna.** $R_3\leftarrow R_3-R_2$ dà una riga di zeri. I pivot sono due: $z=t$ è libera.
---
**Le soluzioni.** $y=2+t$ e $x=4-(2+t)-2t=2-3t$. In vettori: $(2,2,0)+t(-3,1,1)$.
:::

::: esercizio Scala cubica del tempo di calcolo [medio]
Un programma impiega $3$ secondi per risolvere un sistema con $2000$ incognite. Quanto impiegherà, all'incirca, con $6000$? E per risalire dai gradini, quale delle due fasi crescerà di più?
>>> soluzione
**Il fattore.** Le incognite si moltiplicano per $3$, le operazioni dell'eliminazione per $3^3=27$.
---
**Il tempo.** Circa $3\cdot 27=81$ secondi.
---
**Il confronto.** La sostituzione all'indietro cresce come $n^2$, quindi di un fattore $9$. Per $n$ grande pesa sempre meno: il tempo se ne va quasi tutto nell'eliminazione.
:::

::: esercizio Sistemi con la stessa matrice [avanzato]
Con la matrice $\begin{pmatrix}1&2\\3&5\end{pmatrix}$ si devono risolvere tre sistemi, con termini noti $(1,0)$, $(0,1)$ e $(4,11)$. Come si fa con una sola eliminazione? Che cosa rappresentano le prime due soluzioni affiancate?
>>> soluzione
**L'idea.** Le mosse dipendono soltanto dai coefficienti, quindi si scrivono i tre termini noti in tre colonne: $\left(\begin{array}{rr|rrr}1&2&1&0&4\\3&5&0&1&11\end{array}\right)$.
---
**Le mosse.** $R_2\leftarrow R_2-3R_1$ dà $(0,-1\mid -3,1,-1)$. Cambiando segno, $(0,1\mid 3,-1,1)$. Infine $R_1\leftarrow R_1-2R_2$ dà $(1,0\mid -5,2,2)$.
---
**Le soluzioni.** Per colonne: $(-5,3)$, $(2,-1)$ e $(2,1)$.
---
**Le prime due affiancate.** Formano $\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$, la matrice inversa: moltiplicata per $(4,11)$ dà $(-20+22,\;12-11)=(2,1)$, la terza soluzione. Il procedimento torna nella stazione su [matrici e determinanti](unit:matrici-e-determinanti-3).
:::

## Hai capito? {#domande}

::: domanda Moltiplicatore di un'eliminazione
Il pivot è $5$ e il numero da azzerare è $-3$. Quale mossa va bene?
( ) $R_i\leftarrow R_i-\tfrac35R_r$ | Si otterrebbe $-3-3=-6$: il segno è sbagliato.
(x) $R_i\leftarrow R_i+\tfrac35R_r$ | Infatti $-3+\tfrac35\cdot 5=0$.
( ) $R_i\leftarrow R_i+3R_r$ | Si otterrebbe $-3+15=12$: manca la divisione per il pivot.
:::

::: domanda Pivoting parziale
Un programma sceglie nella colonna il numero più grande in valore assoluto. Per quale motivo?
( ) Perché le operazioni diventano di meno. | Il numero di operazioni è lo stesso con qualunque pivot diverso da zero.
( ) Perché altrimenti la soluzione cambierebbe anche con numeri esatti. | Con frazioni esatte ogni scelta porta alla stessa soluzione.
(x) Perché i moltiplicatori restano piccoli e gli arrotondamenti crescono meno. | Un moltiplicatore enorme ingrandisce anche gli errori della riga che viene aggiunta.
:::

::: domanda Conservazione degli zeri già ottenuti
Durante l'eliminazione gli zeri della prima colonna restano zeri anche quando si lavora sulla seconda. Perché?
(x) Perché la riga usata come attrezzo ha già zero nella prima colonna. | Aggiungere un multiplo di zero lascia lo zero al suo posto.
( ) Perché la prima colonna si cancella dal sistema. | La colonna resta, e la sua incognita si ricava alla fine dalla prima riga.
( ) Perché il pivot della seconda colonna vale sempre $1$. | Il pivot può valere un numero qualsiasi diverso da zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si lavora una colonna alla volta: pivot, moltiplicatori, zeri sotto, riga da parte.
- Il moltiplicatore è il numero da azzerare diviso per il pivot.
- Un pivot nullo si cura con uno scambio; se tutta la colonna è nulla si passa oltre.
- Ai gradini si arriva con circa $\tfrac23n^3$ operazioni, e si risale con $n^2$.
- Con numeri arrotondati si sceglie il pivot più grande della colonna.
:::

**Prima di questa lezione**: [Riduzione a gradini, rango e parametri liberi](unit:sistemi-lineari-2).

**Dopo questa lezione**: [Reti, bilanciamento di reazioni, interpolazione](unit:sistemi-lineari-4), dove i sistemi si costruiscono a partire da un problema.

**Per approfondire**: G. Golub e C. Van Loan, *Matrix Computations*, sull'eliminazione e sul pivoting; L. Trefethen e D. Bau, *Numerical Linear Algebra*, le lezioni sulla stabilità.
