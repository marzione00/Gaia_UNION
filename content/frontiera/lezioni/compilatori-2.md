---
unit: compilatori-2
titolo: Generazione del codice
sottotitolo: Da un'espressione a una fila di istruzioni, con una pila di valori e la prova che il risultato è lo stesso
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Notazione polacca inversa
Nel $1972$ arrivò una calcolatrice tascabile da scienziati a cui mancavano due tasti: le parentesi e l'uguale. Per calcolare $(3+4)\cdot5$ si premeva `3`, invio, `4`, `+`, `5`, `×`. Chi ci si abituava la trovava più veloce di tutte le altre, e nessuna formula la metteva in difficoltà. Come può una fila di tasti, senza parentesi, dire tutto quello che dice una formula?
:::

## L'idea in parole {#idea}

::: idea Prima gli ingredienti
In cucina si preparano gli ingredienti e poi si mescola. Una ricetta scritta bene li elenca **prima** del gesto che li usa: farina, uova, impasta; zucchero, burro, monta; unisci. Chi legge appoggia ogni cosa sul tavolo, in ordine, e a ogni verbo prende le ultime due e ci lascia il risultato. Il tavolo è una **pila**. La ricetta può tacere «le uova di prima»: sono in cima.
:::

L'analogia ha due limiti.

- In cucina l'ordine fra due preparazioni è libero. Qui decide chi sta sotto e chi sopra: $8-3$ e $3-8$ sono ricette diverse.
- Un ingrediente usato è finito. Il valore di un nome si può copiare sul tavolo tutte le volte che si vuole, e l'originale resta al suo posto.

## L'esperimento guidato {#esperimento}

::: previsione Altezza della pila di valutazione
Si calcola $(a+b)\cdot(c+d)$ con una pila, da sinistra a destra. Quanti valori ci sono sulla pila nel momento in cui è più alta?
( ) Due, perché ogni operazione ne usa due.
(x) Tre.
( ) Quattro, uno per ogni lettera.
( ) Sette, uno per ogni istruzione.
>>> esito
La prima somma si fa con due valori e ne lascia **uno**. Quello aspetta in fondo mentre salgono $c$ e $d$: tre. Scrivendo $a+(b+(c+d))$ le quattro lettere aspettano tutte, e ne servono quattro.
:::

::: laboratorio compilatore
{"vista":"pila","scelte":[{"nome":"una formula","codice":["y = (a + b) * (c + d)"],"valori":{"a":1,"b":2,"c":3,"d":4}},{"nome":"tutto a destra","codice":["y = a + (b + (c + d))"],"valori":{"a":1,"b":2,"c":3,"d":4}},{"nome":"una scelta","codice":["if x > 0:","    y = x","else:","    y = 0 - x"],"valori":{"x":-5}},{"nome":"un ciclo","codice":["s = 0","i = 1","while i <= n:","    s = s + i * i","    i = i + 1"],"valori":{"n":4}}],"passo":0}
---
Nel terzo esempio trova i due salti: quale serve a evitare il ramo sbagliato e quale a uscire da quello giusto? Nel quarto, prima di avviare, prevedi quante volte agirà l'istruzione $5$.
:::

## Il formalismo {#formalismo}

La macchina ha una pila di valori, un elenco di nomi e sei istruzioni: `metti` un numero in cima, `leggi` un nome e mettine il valore in cima, `scrivi` la cima in un nome, `fai` un'operazione fra i due valori in cima, `salta a` un'istruzione, `se falso salta a`, che toglie la cima e decide.

::: definizione Traduzione di un'espressione
Si scrive $C(e)$ per le istruzioni che calcolano $e$, e si definisce percorrendo l'albero:

$$C(n)=\text{metti }n\qquad C(x)=\text{leggi }x\qquad C(a\circ b)=C(a)\;\,C(b)\;\,\text{fai }\circ$$
:::

::: lettura Prima i figli, poi il padre
{"w":446,"h":186,"items":[{"t":"line","p":[98.4,50.3,77.6,79.7],"c":"muted","w":1.8},{"t":"line","p":[122.6,49.6,147.4,80.4],"c":"muted","w":1.8},{"t":"line","p":[57.3,114.0,44.7,140.0],"c":"muted","w":1.8},{"t":"line","p":[75.2,113.8,88.8,140.2],"c":"muted","w":1.8},{"t":"circle","p":[110,34,19],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[110,40.3],"s":"×","c":"force","size":18,"parte":"o"},{"t":"circle","p":[66,96,19],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[66,102.3],"s":"+","c":"force2","size":18,"parte":"a"},{"t":"circle","p":[36,158,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[36,163.95],"s":"a","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[98,158,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[98,163.95],"s":"b","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[160,96,17],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"b"},{"t":"text","p":[160,101.95],"s":"c","c":"force3","size":17,"parte":"b"},{"t":"poly","pts":[[238,12],[356,12],[356,41],[238,41]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,32.1],"s":"leggi a","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,46],[356,46],[356,75],[238,75]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,66.1],"s":"leggi b","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,80],[356,80],[356,109],[238,109]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[297.0,100.1],"s":"fai +","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[238,114],[356,114],[356,143],[238,143]],"close":true,"c":"force3","w":2.0,"parte":"b"},{"t":"text","p":[297.0,134.1],"s":"leggi c","c":"force3","size":16,"parte":"b"},{"t":"poly","pts":[[238,148],[356,148],[356,177],[238,177]],"close":true,"c":"force","w":2.0,"parte":"o"},{"t":"text","p":[297.0,168.1],"s":"fai ×","c":"force","size":16,"parte":"o"},{"t":"arrow","p":[188,96,230,96],"c":"muted","w":2.4},{"t":"poly","pts":[[376,12],[405,12],[405,41],[376,41]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,31.75],"s":"a","c":"force2","size":15},{"t":"poly","pts":[[376,46],[405,46],[405,75],[376,75]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,65.75],"s":"a","c":"force2","size":15},{"t":"poly","pts":[[408,46],[437,46],[437,75],[408,75]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[422.5,65.75],"s":"b","c":"force2","size":15},{"t":"poly","pts":[[376,80],[405,80],[405,109],[376,109]],"close":true,"c":"force2","w":1.6},{"t":"text","p":[390.5,99.75],"s":"s","c":"force2","size":15},{"t":"poly","pts":[[376,114],[405,114],[405,143],[376,143]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[390.5,133.75],"s":"s","c":"force3","size":15},{"t":"poly","pts":[[408,114],[437,114],[437,143],[408,143]],"close":true,"c":"force3","w":1.6},{"t":"text","p":[422.5,133.75],"s":"c","c":"force3","size":15},{"t":"poly","pts":[[376,148],[405,148],[405,177],[376,177]],"close":true,"c":"force","w":1.6},{"t":"text","p":[390.5,167.75],"s":"r","c":"force","size":15}]}
---
$$C\big(\parte{a}{(a+b)}\parte{o}{\times}\parte{b}{c}\big)=\parte{a}{C(a+b)}\;\;\parte{b}{C(c)}\;\;\parte{o}{\text{fai }\times}$$

[a] $a+b$ : il figlio di **sinistra** lascia un valore in cima
[b] $c$ : il figlio di **destra** ne lascia un altro sopra
[o] $\times$ : il **padre** li prende tutti e due e lascia il risultato
:::

È la visita dell'albero in cui ogni nodo viene dopo i suoi figli. La fila che ne esce si chiama **notazione polacca inversa**, e le parentesi sono superflue: la posizione dice già chi va con chi.

**Le righe.** `x = e` diventa $C(e)$ seguito da `scrivi x`. Un ciclo `while e: corpo` diventa:

| dove | istruzioni |
|---|---|
| inizio | $C(e)$ |
| | `se falso salta a` fine |
| | il corpo, tradotto |
| | `salta a` inizio |
| fine | ciò che segue |

L'indirizzo di «fine» è ignoto quando si scrive il primo salto: si lascia il posto vuoto e lo si riempie dopo.

::: legge Correttezza della traduzione
Eseguire $C(e)$ partendo da una pila $s$ termina con la pila $s$ e in cima il valore di $e$; i nomi restano com'erano.
:::

::: approfondimento Macchine virtuali a pila
La notazione senza parentesi viene dal logico Jan Łukasiewicz, che negli anni Venti scriveva il segno davanti agli argomenti; metterlo dopo fu un'idea dei primi anni dell'informatica, e nel $1961$ la Burroughs presentò un calcolatore vero, il B5000, con la pila al posto dei registri. Oggi la pila vive soprattutto in macchine immaginarie. Java, nel $1995$, compilava per una macchina a pila uguale ovunque, e ogni calcolatore vero la imitava: lo stesso file girava su tutti. Python fa lo stesso, e le sue istruzioni si leggono con il modulo `dis`. Dal $2017$ i programmi che i browser scaricano in WebAssembly sono istruzioni per una macchina a pila. Il motivo è sempre quello: tradurre verso una pila è facile e dimostrabile, e il lavoro sporco con i registri si rimanda alla [quarta lezione](unit:compilatori-4).
:::

## Le dimostrazioni {#dimostrazione}

**La traduzione è corretta.** Si procede per induzione sull'albero. Chiama $v(e)$ il valore di $e$ con i nomi attuali. Se $e$ è un numero o un nome, $C(e)$ è una sola istruzione che mette $v(e)$ in cima: vero. Sia $e=a\circ b$, e si parta dalla pila $s$. Per ipotesi $C(a)$ porta a $s$ con $v(a)$ in cima, senza toccare i nomi. Da lì $C(b)$, sempre per ipotesi, aggiunge $v(b)$: quello che c'era sotto resta fermo, ed è questo il punto in cui serve che l'ipotesi valga per **qualunque** pila di partenza. `fai` $\circ$ toglie i due valori e mette $v(a)\circ v(b)=v(e)$. $\square$

**Quanto cresce la pila.** Sia $h(e)$ l'altezza massima raggiunta. Una foglia ne vuole $1$. Per $a\circ b$ si calcola $a$ con altezza $h(a)$, poi si calcola $b$ con un valore già appoggiato:

$$h(a\circ b)=\max\big(h(a),\;1+h(b)\big).$$

Una somma di $n$ termini raccolta a sinistra ha $h=2$, raccolta a destra $h=n$. Il risultato è lo stesso, il tavolo che serve no. $\square$

## Esempi svolti {#esempi}

::: esempio Traduzione di una scelta
`if x > 0: y = x` altrimenti `y = 0 - x`, con $x=-5$. Le istruzioni sono undici.

**La scelta.** $1$ leggi x, $2$ metti 0, $3$ fai >, $4$ se falso salta a $8$. La pila passa da $[-5]$ a $[-5,0]$ a $[\text{falso}]$, e il salto la svuota.

**I due rami.** $5$ leggi x, $6$ scrivi y, $7$ salta a $12$, cioè oltre la fine. Poi $8$ metti 0, $9$ leggi x, $10$ fai −, $11$ scrivi y.

**Il cammino.** Con $x=-5$ se ne eseguono otto: $1,2,3,4,8,9,10,11$, e $y=5$. Senza il salto $7$, con $x$ positivo si eseguirebbe anche il secondo ramo, e il primo sarebbe cancellato.
:::

Il programma traduce le espressioni di Python con la definizione di sopra, le esegue su una pila, e mette alla prova la legge su mille espressioni tirate a sorte.

```python Un compilatore in venti righe
import ast
import operator
import random

SEGNI = {ast.Add: "+", ast.Sub: "-", ast.Mult: "*"}
FA = {"+": operator.add, "-": operator.sub, "*": operator.mul}

def traduci(e):
    match e:
        case ast.Constant(value=n):
            return [("metti", n)]
        case ast.Name(id=x):
            return [("leggi", x)]
        case ast.BinOp(left=a, op=o, right=b):
            return traduci(a) + traduci(b) + [("fai", SEGNI[type(o)])]

def esegui(istruzioni, nomi):
    pila, massima = [], 0
    for cosa, x in istruzioni:
        if cosa == "fai":
            b, a = pila.pop(), pila.pop()
            x = FA[x](a, b)
        pila.append(nomi[x] if cosa == "leggi" else x)
        massima = max(massima, len(pila))
    return pila, massima

def compila(testo):
    return traduci(ast.parse(testo, mode="eval").body)

def a_caso(livelli):
    if livelli == 0 or random.random() < 0.2:
        return random.choice("abc123")
    return f"({a_caso(livelli - 1)} {random.choice('+-*')} {a_caso(livelli - 1)})"

nomi = {"a": 7, "b": -2, "c": 5}
print(" ".join(str(x) for _, x in compila("(a + b) * (c - 3)")))
for testo in ("((a + b) + c) + 1", "a + (b + (c + 1))"):
    print(testo, *esegui(compila(testo), nomi))
random.seed(7)
prove = [a_caso(5) for _ in range(1000)]
print(sum(esegui(compila(t), nomi)[0] == [eval(t, dict(nomi))] for t in prove), "su mille")
>>> uscita
a b + c 3 - *
((a + b) + c) + 1 [11] 2
a + (b + (c + 1)) [11] 4
1000 su mille
```

La prima riga è la formula senza parentesi. Le due somme danno lo stesso valore, una con due posti sulla pila e l'altra con quattro. Le mille prove hanno confermato una legge già dimostrata: servono a controllare il **programma**, che potrebbe avere copiato male la definizione.

## Gli errori tipici {#errori}

::: errore Ordine degli operandi
Il primo che si toglie è quello di **destra**: è salito per ultimo. Con la somma l'errore è invisibile, con la sottrazione $8-3$ diventa $-5$.
:::

::: errore Salto omesso dopo il primo ramo
Un `if` con un `else` vuole due salti: uno all'inizio per evitare il primo ramo, uno alla fine del primo per evitare il secondo. Senza, si eseguono tutti e due.
:::

::: errore Valori residui sulla pila
Dopo una riga intera la pila deve tornare com'era. Una traduzione che dimentica un valore a ogni giro di un ciclo funziona nelle prove brevi e riempie la memoria in quelle lunghe.
:::

## Esercizi {#esercizi}

::: esercizio Conversione in notazione postfissa [base]
Scrivi in notazione polacca inversa: (a) $(3+4)\cdot5$; (b) $3+4\cdot5$; (c) $(8-2)-(5-1)$. Poi calcola $7\;2\;3\;\times\;-$.
>>> soluzione
**(a)** $3\;4\;+\;5\;\times$. **(b)** $3\;4\;5\;\times\;+$. **(c)** $8\;2\;-\;5\;1\;-\;-$.
---
**Il calcolo.** $2\cdot3=6$ prende il posto dei due in cima; poi $7-6=1$.
:::

::: esercizio Calcolo dell'altezza della pila [base]
Con $h(a\circ b)=\max(h(a),1+h(b))$ e $h=1$ per le foglie, calcola l'altezza di: (a) $a-b$; (b) $a\cdot b+c\cdot d$; (c) $a\cdot(b+c\cdot(d+e))$.
>>> soluzione
**(a)** $\max(1,2)=2$. **(b)** I due prodotti hanno $2$: $\max(2,1+2)=3$.
---
**(c)** Da dentro: $d+e$ dà $2$; $c\cdot(\dots)$ dà $3$; $b+\dots$ dà $4$; $a\cdot\dots$ dà $5$. Ogni lettera aspetta quella che segue.
:::

::: esercizio Numero di istruzioni eseguite da un ciclo [medio]
Il ciclo del laboratorio somma i quadrati da $1$ a $n$. Le istruzioni sono: $4$ per le prime due righe, $4$ per la condizione con il suo salto, $6$ per `s = s + i * i`, $4$ per `i = i + 1`, $1$ per tornare. Quante se ne eseguono in funzione di $n$? Controlla con $n=4$.
>>> soluzione
**Il conto.** La condizione si controlla $n+1$ volte, il corpo e il ritorno $n$ volte: $4+4(n+1)+(6+4+1)\,n=8+15n$.
---
**Con $n=4$.** $8+60=68$, come nel laboratorio. Le istruzioni **scritte** sono $19$ qualunque sia $n$.
:::

::: esercizio Ordine di valutazione ottimale [medio]
Per $a\circ b$ con $\circ$ somma o prodotto si può calcolare prima $b$ e poi $a$. (a) Con quale regola si sceglie l'ordine per tenere bassa la pila? (b) Quanto scende l'altezza di $a+(b+(c+d))$? (c) Quando lo scambio cambierebbe il significato, anche con la somma?
>>> soluzione
**(a)** Prima il figlio che vuole più spazio. Se $h(a)\ne h(b)$, l'altezza diventa $\max(h(a),h(b))$; se sono uguali è $h(a)+1$.
---
**(b)** $c+d$ vuole $2$; poi si aggiungono $b$ e $a$, uno alla volta, dopo: $2$ invece di $4$. È la regola dei [registri necessari](unit:istruzioni-e-assembly-1).
---
**(c)** Se i figli sono chiamate di funzione con effetti: `leggi() + leggi()` prende due righe da un file, e chi va prima conta. Serve sapere che sono [pure](unit:oggetti-e-funzioni-3).
:::

::: esercizio Valutazione abbreviata [avanzato]
`a and b` deve calcolare `b` soltanto se `a` è vero. (a) Traducilo con i sei tipi di istruzione, usando i salti. (b) Dimostra che lascia sulla pila un valore solo, in ogni caso. (c) Perché la legge di sopra, che calcola sempre tutti e due i figli, sarebbe sbagliata per `n != 0 and s / n > 2`?
>>> soluzione
**(a)** $C(a)$; `se falso salta a` F; $C(b)$; `salta a` E; F: `metti falso`; E: ciò che segue.
---
**(b)** Dopo $C(a)$ c'è un valore in più, e il salto lo toglie. Se era vero, $C(b)$ ne aggiunge uno e si salta a E. Se era falso, ne aggiunge uno `metti falso`. In tutti e due i casi si arriva a E con un valore sopra la pila di partenza, ed è quello giusto: $b$ se $a$ è vero, falso altrimenti. $\square$
---
**(c)** Con $n=0$ calcolerebbe comunque $s/n$ e si fermerebbe per la divisione. L'ordine fa parte del significato, e la traduzione deve rispettarlo.
:::

## Hai capito? {#domande}

::: domanda Informazione contenuta nell'ordine
In $3\;4\;+\;5\;\times$ mancano le parentesi. Che cosa le sostituisce?
( ) Un accordo fra chi scrive e chi legge, caso per caso. | La regola è una sola per tutte le formule.
(x) Il punto in cui compare ogni segno: agisce sui due valori appena prima di lui. | Ogni segno trova i suoi argomenti in cima alla pila.
( ) La precedenza del $\times$ sul $+$. | Qui le precedenze sono sparite: il $+$ agisce per primo.
:::

::: domanda Ipotesi induttiva rafforzata
Nella prova, perché si parla di una pila di partenza qualunque?
(x) Perché il figlio di destra comincia con il valore del sinistro già appoggiato. | Se l'ipotesi valesse soltanto per la pila vuota, lì mancherebbe.
( ) Perché la pila può essere piena. | La prova suppone che lo spazio basti.
( ) Per rendere la frase più generale, senza un vero motivo. | Con la frase meno generale l'induzione si ferma.
:::

::: domanda Indirizzo di salto da completare
Mentre si traduce un ciclo, perché il primo salto resta per un po' senza destinazione?
(x) Perché la lunghezza del corpo è ancora ignota. | Si saprà dove finisce dopo averlo tradotto.
( ) Perché i salti si scrivono sempre alla fine. | Quello che torna all'inizio conosce già il suo indirizzo.
( ) Perché la condizione va ancora calcolata. | Si calcola quando il programma gira; qui si sta traducendo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un'espressione si traduce visitando l'albero: prima i figli, poi l'operazione.
- Le parentesi spariscono, perché ogni operazione trova i suoi argomenti in cima alla pila.
- Scelte e cicli diventano salti, qualcuno da completare quando si conosce la destinazione.
- Che la traduzione conservi il valore si dimostra per induzione sull'albero.
:::

**Prima di questa lezione**: [Fasi della compilazione](unit:compilatori-1), [Dal programma alle istruzioni](unit:istruzioni-e-assembly-1).

**Dopo questa lezione**: [Ottimizzazione del codice](unit:compilatori-3).

**Per approfondire**: R. Nystrom, *Crafting Interpreters*, 2021; J. McCarthy, J. Painter, *Correctness of a Compiler for Arithmetic Expressions*, 1967.
