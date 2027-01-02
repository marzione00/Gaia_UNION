---
unit: fondamenti-di-programmazione-2
titolo: Specifica e correttezza di un programma
sottotitolo: Condizioni prima e dopo, una frase vera a ogni giro, una quantità che cala: dimostrare che un ciclo è giusto
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Errore nascosto nella ricerca binaria
Cercare in un elenco ordinato aprendolo sempre a metà è un'idea vecchia quanto i vocabolari. Il linguaggio Java ne aveva una versione scritta da un esperto, usata da milioni di programmi, provata per anni. Nel $2006$ si scoprì che su elenchi molto lunghi si fermava con un errore: la somma di due posti, calcolata prima di dividere per due, usciva dai trentadue bit. Le prove erano andate tutte bene. Come si può essere **sicuri** di un programma, se provarlo è insufficiente?
:::

Le prove mostrano che un programma funziona sui casi provati, e gli ingressi possibili sono infiniti. Serve un ragionamento che valga per tutti insieme. Ne esiste uno, ed è un'induzione travestita: si trova una frase che il ciclo conserva a ogni giro.

## L'idea in parole {#idea}

::: idea Un contratto e un'abitudine
Un programma è un contratto. Chi lo usa garantisce qualcosa **prima**: «l'elenco è ordinato». Chi lo ha scritto garantisce qualcosa **dopo**: «il posto restituito è quello giusto». In mezzo c'è un ciclo, e un ciclo si capisce dalla sua abitudine: una frase vera ogni volta che si torna all'inizio del giro. Contando una pila di monete dici a mente «quelle già spostate sono $k$». È vero dopo ogni moneta, ed è per questo che alla fine il numero è giusto.
:::

Quella frase si chiama **invariante**: tutto cambia, lei resta vera. L'altra metà del lavoro è mostrare che il ciclo finisce, indicando una quantità intera che cala a ogni giro e resta sopra lo zero.

L'analogia ha due limiti.

- Un contratto si interpreta. Una condizione su un programma è una formula, vera o falsa.
- Un'abitudine si scopre osservando. L'invariante giusto va inventato, ed è la parte creativa: dice **perché** il ciclo funziona.

## L'esperimento guidato {#esperimento}

::: previsione Riconoscimento di un invariante
Il ciclo somma i numeri: `s = 0`, `i = 0`, e finché `i < n` esegue `s = s + i`, `i = i + 1`. Quale frase è vera **ogni** volta che si guarda la condizione?
( ) $s=n(n-1)/2$.
( ) $s=i(i+1)/2$.
(x) $s=i(i-1)/2$.
( ) $s>i$.
>>> esito
All'inizio $i=0$ e $s=0$. Quando $i$ arriva a $3$ sono stati aggiunti $0,1,2$, e $s=3=\tfrac{3\cdot2}2$. La prima frase è vera soltanto alla **fine**, quando $i=n$. La seconda conta anche $i$, che deve ancora entrare: cede già al secondo controllo.
:::

::: laboratorio programma
{"scelte":[{"nome":"una promessa mantenuta","codice":["n = 6","s = 0","i = 0","while i < n:","    s = s + i","    i = i + 1"],"invariante":{"riga":4,"testo":"s == i * (i - 1) // 2"}},{"nome":"una promessa tradita","codice":["n = 6","s = 0","i = 0","while i < n:","    s = s + i","    i = i + 1"],"invariante":{"riga":4,"testo":"s == i * (i + 1) // 2"}},{"nome":"una divisione","codice":["a = 23","b = 5","q = 0","r = a","while r >= b:","    r = r - b","    q = q + 1"],"invariante":{"riga":5,"testo":"a == q * b + r"}}]}
---
Vai avanti e leggi la frase ogni volta che il dito torna sul `while`. Nel terzo esempio la proprietà resta vera anche **dentro** il blocco, fra una riga e l'altra? Con quale quantità si dimostra che finisce?
:::

Dopo `r = r - b` e prima di `q = q + 1` l'uguaglianza $a=qb+r$ è falsa: mancano $b$ unità. Un invariante si può rompere a metà del giro, purché sia di nuovo in piedi quando si torna alla condizione. A calare è $r$, di $b$ alla volta.

## Il formalismo {#formalismo}

::: definizione Tripla di Hoare
La scrittura $\{P\}\;S\;\{Q\}$ dice: se lo stato soddisfa $P$ e si esegue $S$, e se $S$ termina, lo stato finale soddisfa $Q$. $P$ è la **precondizione**, $Q$ la **postcondizione**.
:::

Per un assegnamento si ragiona **all'indietro**: perché $Q$ valga dopo `x = e`, deve valere prima $Q$ con $e$ al posto di $x$. Volendo $x>10$ dopo `x = x + 3`, prima serve $x+3>10$, cioè $x>7$.

::: lettura La regola del ciclo
{"w":420,"h":232,"items":[{"t":"poly","pts":[[150,60],[270,60],[270,104],[150,104]],"close":true,"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[210,88],"s":"I","c":"force2","size":20,"parte":"i"},{"t":"poly","pts":[[150,170],[270,170],[270,214],[150,214]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[210,198],"s":"un giro, S","c":"force","size":16,"parte":"g"},{"t":"arrow","p":[30,82,144,82],"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[34,68],"s":"si arriva","c":"force2","size":14,"a":"start","parte":"i"},{"t":"arrow","p":[180,106,180,164],"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[172,140],"s":"c è vera","c":"force","size":14,"a":"end","parte":"g"},{"t":"arrow","p":[240,168,240,110],"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[250,140],"s":"I vale ancora","c":"force","size":14,"a":"start","parte":"g"},{"t":"arrow","p":[276,82,402,82],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[340,68],"s":"c è falsa","c":"force3","size":14,"parte":"f"},{"t":"text","p":[340,108],"s":"I e non c","c":"force3","size":15,"parte":"f"}]}
---
$$\frac{\parte{g}{\{I\wedge c\}\;S\;\{I\}}}{\{\parte{i}{I}\}\;\texttt{while}\;c:\;S\;\;\{\parte{i}{I}\wedge\parte{f}{\lnot c}\}}$$

[i] $I$ : l'invariante: vero quando si arriva al ciclo e ogni volta che si torna a guardare la condizione
[g] $S$ : un giro solo: se $I$ e la condizione valgono prima, $I$ vale dopo
[f] $\lnot c$ : si esce quando la condizione è falsa: insieme all'invariante deve dare ciò che si voleva
:::

Per la divisione, $I$ è $a=qb+r$ con $r\ge0$, e all'uscita $r<b$. Insieme dicono che $q$ è il quoziente e $r$ il resto. La somma: $I$ è $s=\tfrac{i(i-1)}2$ con $i\le n$, all'uscita $i\ge n$, quindi $i=n$ e $s=\tfrac{n(n-1)}2$.

::: legge Correttezza totale
Un ciclo è corretto se si trovano un **invariante** $I$ e una **variante** $t$, un intero, tali che: $I$ vale all'inizio; un giro conserva $I$; a ogni giro $t\ge0$ e poi $t$ cala; $I\wedge\lnot c$ implica la postcondizione.
:::

In un programma vero l'invariante si può scrivere come `assert`: la macchina lo controlla a ogni giro e si ferma alla prima bugia. È una prova, più severa delle altre, perché denuncia l'errore **dove nasce**.

::: approfondimento Logica di Floyd e Hoare
Nel $1967$ Robert Floyd propose di attaccare a ogni freccia di un diagramma una proposizione, vera ogni volta che l'esecuzione ci passa. Due anni dopo Tony Hoare ne fece un piccolo sistema di regole, una per ogni costrutto, e scrisse che un programma si può trattare come un oggetto matematico. Per anni sembrò un esercizio da lavagna: le dimostrazioni erano più lunghe dei programmi, e chi garantiva le dimostrazioni? La svolta venne quando a controllarle furono altri programmi. Oggi si dimostrano corretti nuclei di sistemi operativi, compilatori, protocolli di sicurezza, i comandi di linee ferroviarie senza conducente. Sono pochi, e costano. Per tutti gli altri l'eredità è un modo di pensare: prima di scrivere un ciclo, dire a parole che cosa resta vero.
:::

## Le dimostrazioni {#dimostrazione}

**La regola del ciclo.** Supponiamo $I$ vero all'arrivo, e che ogni giro lo conservi. Si mostra per induzione su $k$ che $I$ è vero dopo $k$ giri. Con $k=0$ è l'ipotesi. Se è vero dopo $k$ giri e se ne fa un altro, la condizione $c$ era vera: valgono $I$ e $c$, e il giro porta di nuovo a $I$. Se il ciclo esce, esce dopo un certo numero di giri con $c$ falsa: valgono $I$ e $\lnot c$. $\square$

**La terminazione.** La variante parte da un valore $t_0$, cala di almeno $1$ a ogni giro, ed è $\ge0$ all'inizio di ognuno. Restando sopra lo zero, un intero scende al più $t_0+1$ volte: i giri sono finiti. $\square$

**La divisione è giusta.** All'inizio $q=0$, $r=a$: $a=0\cdot b+a$. Un giro parte con $r\ge b$ e porta a $q'=q+1$, $r'=r-b\ge0$, e $q'b+r'=qb+b+r-b=a$. La variante è $r$, che cala di $b>0$. All'uscita $0\le r<b$. La precondizione è quindi $a\ge0$, $b>0$: con $b=0$ il ciclo gira per sempre, e il contratto lo aveva escluso. $\square$

## Esempi svolti {#esempi}

::: esempio Invariante della potenza veloce
Per calcolare $x^n$ si parte da `r = 1`, `b = x`, `e = n`; finché `e > 0`, se `e` è dispari `r = r * b`, poi `b = b * b` ed `e = e // 2`. Perché funziona? Seguilo per $3^{13}$.

**L'invariante.** $r\cdot b^e=x^n$. All'inizio è $1\cdot x^n$.

**Un giro.** Se $e$ è pari, $b^e=(b^2)^{e/2}$. Se è dispari, $r\,b^e=(rb)\,(b^2)^{(e-1)/2}$. In entrambi i casi il prodotto resta uguale.

**I valori.** $e$: $13,6,3,1,0$. $b$: $3,9,81,6561,\dots$ $r$: $1,3,3,243,1\,594\,323$. All'uscita $e=0$ e $r=x^n$. Quattro giri al posto di dodici moltiplicazioni.
:::

::: esempio Radice quadrata intera
Si cerca il più grande intero $a$ con $a^2\le n$. Scrivi il ciclo partendo dalla frase che deve restare vera.

**La frase.** $a^2\le n<b^2$: la risposta sta fra $a$, compreso, e $b$, escluso. All'inizio vanno bene $a=0$, $b=n+1$.

**Quando fermarsi.** Se $b=a+1$, la frase dice $a^2\le n<(a+1)^2$: è la risposta. La condizione del ciclo è quindi `b - a > 1`.

**Il giro.** Si prende $m$ in mezzo. Se $m^2\le n$, $a=m$ conserva la frase; altrimenti la conserva $b=m$. Per $n=200$ l'intervallo si dimezza otto volte e resta $a=14$. Il programma si è scritto da solo, e senza dubbi su `<` o `<=`.
:::

Il programma mette gli invarianti dentro il codice e li fa controllare a ogni giro, per migliaia di ingressi. Poi ricrea l'errore del problema con interi da trentadue bit.

```python Promesse controllate
from math import isqrt

def potenza(x, n):
    r, b, e, giri = 1, x, n, 0
    while e > 0:
        assert r * b**e == x**n
        if e % 2:
            r *= b
        b, e, giri = b * b, e // 2, giri + 1
    return r, giri

def radice(n):
    a, b, giri = 0, n + 1, 0
    while b - a > 1:
        assert a * a <= n < b * b
        m = (a + b) // 2
        if m * m <= n:
            a = m
        else:
            b = m
        giri += 1
    return a, giri

print(potenza(3, 13), radice(200))
print(all(potenza(x, n)[0] == x**n for x in range(8) for n in range(40)))
print(all(radice(n)[0] == isqrt(n) for n in range(5000)))

def a_32_bit(v):
    return (v + 2**31) % 2**32 - 2**31

a, b = 1_500_000_000, 1_600_000_000
print(a_32_bit(a + b) // 2, a + a_32_bit(b - a) // 2)
>>> uscita
(1594323, 4) (14, 8)
True
True
-597483648 1550000000
```

La somma dei due posti esce dai trentadue bit e il posto di mezzo diventa negativo. Scritto come $a+\tfrac{b-a}2$ il conto resta sempre nell'intervallo. L'invariante della ricerca era giusto; mancava una condizione sulla **grandezza** dei numeri.

## Gli errori tipici {#errori}

::: errore Invariante troppo debole
$0\le i\le n$ resta vero a ogni giro della somma, e all'uscita dice $i=n$: niente su $s$. Un invariante deve essere abbastanza **forte** da dare, insieme all'uscita, ciò che si vuole.
:::

::: errore Terminazione non dimostrata
Un ciclo può conservare la sua promessa per sempre senza mai finire. Invariante e variante sono due dimostrazioni diverse, e servono entrambe.
:::

::: errore Precondizione non rispettata
Una funzione che riceve un elenco disordinato e cerca a metà restituisce una risposta sbagliata, e la colpa è di chi l'ha chiamata. Il contratto va scritto dove chi chiama lo legge: nella prima riga della funzione, in parole.
:::

## Esercizi {#esercizi}

::: esercizio Precondizione più debole [base]
Quale condizione prima di `x = 2 * x + 1` garantisce $x>9$ dopo? E quale, prima di `x = x + y`, garantisce $x=10$? E prima di `x = 5`, per avere $x>3$?
>>> soluzione
**La prima.** $2x+1>9$, cioè $x>4$.
---
**La seconda.** $x+y=10$.
---
**La terza.** $5>3$, sempre vera: qualunque stato di partenza va bene.
:::

::: esercizio Invariante della ricerca del massimo [base]
Il programma parte da `m = v[0]`, `i = 1`, e finché `i < len(v)` aggiorna `m` se `v[i] > m` e aumenta `i`. Scrivi l'invariante e controlla che dia la postcondizione.
>>> soluzione
**La frase.** `m` è il massimo dei primi $i$ elementi, e $i\le n$. All'inizio è il massimo di un elemento solo.
---
**All'uscita.** $i\ge n$ e $i\le n$ danno $i=n$: `m` è il massimo di tutti. La precondizione è che la lista abbia almeno un elemento.
:::

::: esercizio Correttezza di una somma per incrementi [medio]
Con `x = a`, `y = b`, finché `y > 0` si esegue `x = x + 1`, `y = y - 1`. Trova l'invariante e la variante. Per quali $a,b$ il programma calcola $a+b$? Che cosa restituisce per gli altri?
>>> soluzione
**Le due frasi.** Invariante: $x+y=a+b$. Variante: $y$.
---
**L'uscita.** Si esce con $y\le0$. Se $b\ge0$, $y$ scende di uno alla volta e si ferma a $0$: $x=a+b$.
---
**Gli altri casi.** Se $b<0$ il ciclo non fa nemmeno un giro e resta $x=a$. La precondizione $b\ge0$ è necessaria, e serve anche nell'invariante: $y\ge0$.
:::

::: esercizio Schema di Horner [medio]
Per calcolare $c_0x^n+c_1x^{n-1}+\dots+c_n$ si parte da `r = 0` e per ogni coefficiente `c`, dal primo, si esegue `r = r * x + c`. Trova l'invariante. Calcola $2x^3-x+5$ per $x=3$. Quante moltiplicazioni servono?
>>> soluzione
**La frase.** Dopo i primi $k$ coefficienti, $r=c_0x^{k-1}+c_1x^{k-2}+\dots+c_{k-1}$. Il giro seguente moltiplica tutto per $x$, che alza ogni esponente di uno, e aggiunge il termine nuovo.
---
**Il calcolo.** Coefficienti $2,0,-1,5$: $r=2$, $6$, $17$, $56$. Controllo: $54-3+5=56$.
---
**Quante.** Una per coefficiente dopo il primo: $n$. Calcolando ogni potenza da capo sarebbero circa $\tfrac{n^2}2$.
:::

::: esercizio Terminazione con ordine lessicografico [avanzato]
Un programma ha due interi $m,n\ge0$. Finché $m>0$ oppure $n>0$: se $n>0$ toglie $1$ a $n$; altrimenti toglie $1$ a $m$ e mette in $n$ un numero **qualsiasi**, scelto da qualcun altro. Dimostra che termina sempre. Perché è impossibile dire prima quanti giri farà?
>>> soluzione
**L'ordine giusto.** Si confrontano le coppie come le parole in un vocabolario: $(m',n')<(m,n)$ se $m'<m$, oppure $m'=m$ e $n'<n$. Ogni giro porta a una coppia più piccola.
---
**Una discesa finisce.** Per induzione su $m$. Con $m=0$ cala soltanto $n$, e i giri sono $n$. Se da ogni coppia con primo numero $m-1$ si arriva in fondo, da $(m,n)$ si fanno $n$ giri, poi uno, e si è a $(m-1,n')$ con $n'$ finito: di lì si termina. $\square$
---
**Quanti giri.** Dipende da numeri che verranno scelti durante l'esecuzione, grandi a piacere. La terminazione è certa e nessun limite fissato in anticipo vale: una variante intera qui manca, e al suo posto c'è un ordine in cui ogni discesa è finita.
:::

## Hai capito? {#domande}

::: domanda Momenti in cui vale un invariante
In quali momenti un invariante deve essere vero?
(x) Ogni volta che si guarda la condizione del ciclo. | All'arrivo e dopo ogni giro, compreso l'ultimo.
( ) Dopo ogni singola riga del programma. | Dentro il blocco si può rompere, purché venga riparato.
( ) Soltanto alla fine del ciclo. | Alla fine serve, e ci si arriva perché valeva a ogni giro.
:::

::: domanda Collaudo e dimostrazione
Un programma dà la risposta giusta su diecimila ingressi scelti a caso. Che cosa se ne può concludere?
( ) Che è corretto. | Gli ingressi sono infiniti, e le prove ne toccano diecimila.
(x) Che eventuali errori riguardano casi rari, e restano possibili. | L'errore del problema compariva soltanto con più di un miliardo di elementi.
( ) Che le prove a caso sono inutili. | Trovano presto gli errori frequenti, ed è molto.
:::

::: domanda Correttezza parziale e totale
Di un ciclo si è dimostrato che conserva $I$ e che $I\wedge\lnot c$ dà il risultato voluto. Che cosa manca?
( ) Una prova su un esempio grande. | Un esempio aggiunge poco a una dimostrazione completa.
(x) Che $I$ vale all'inizio, e che il ciclo termina. | Sono la base e la fine dell'induzione.
( ) Niente. | Se $I$ fosse falso all'inizio, o il ciclo eterno, il ragionamento cadrebbe.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un programma è un contratto: condizioni prima, garanzie dopo.
- Un invariante è vero a ogni controllo del ciclo, e spiega perché funziona.
- Una quantità che cala dimostra che il ciclo finisce.
- Partire dalla frase che deve restare vera aiuta a **scrivere** il ciclo.
:::

**Prima di questa lezione**: [Stato, assegnamento, strutture di controllo](unit:fondamenti-di-programmazione-1), [Induzione forte e principio del minimo](unit:induzione-e-ricorrenze-2).

**Dopo questa lezione**: [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3).

**Per approfondire**: C. A. R. Hoare, *An Axiomatic Basis for Computer Programming*, 1969; J. Bentley, *Programming Pearls*, il capitolo sulla correttezza; J. Bloch, *Nearly All Binary Searches and Mergesorts Are Broken*, 2006.
