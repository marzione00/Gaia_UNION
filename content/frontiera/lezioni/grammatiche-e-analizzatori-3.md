---
unit: grammatiche-e-analizzatori-3
titolo: Analizzatori per grammatiche LL(1)
sottotitolo: Una funzione per ogni variabile, un simbolo guardato in anticipo, e l'albero si costruisce leggendo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interpretazione di un'espressione testuale
Una calcolatrice riceve `2*(3+4)-5`, una fila di nove caratteri. Per rispondere $9$ deve scoprire l'albero nascosto nella fila, e per rispondere «manca una parentesi al posto $6$» deve accorgersi subito dell'errore. Provare tutti gli alberi possibili sarebbe disastroso: sono un numero che cresce come una potenza. Un compilatore legge milioni di righe in pochi secondi, da sinistra a destra, **senza mai tornare indietro**. Come sceglie la regola giusta ogni volta?
:::

Il lavoro si divide in due. Un [automa](unit:automi-4) taglia il testo in **pezzi**: numeri, nomi, segni. Poi un **analizzatore** legge i pezzi e costruisce l'albero secondo la [grammatica](unit:grammatiche-e-analizzatori-2).

## L'idea in parole {#idea}

::: idea Un bivio con il cartello
Segui un sentiero con una guida che dice: «al rifugio puoi arrivare dal bosco o dalla cresta». A ogni bivio c'è un cartello con un simbolo. Se la strada del bosco comincia sempre con un abete e quella della cresta con un sasso, ti basta guardare **un** cartello e scegli senza esitare. Se cominciano tutte e due con un abete, devi inoltrarti e magari tornare. Una grammatica comoda da analizzare è una guida in cui ogni bivio si decide dal primo cartello.
:::

L'analogia ha due limiti.

- Un sentiero può essere lungo zero passi: una variabile che diventa $\varepsilon$ è assente dal cartello. Allora si guarda che cosa può venire **dopo** di lei.
- Una guida si legge e basta. Qui la guida si può **riscrivere**, tenendo gli stessi rifugi, finché i bivi diventano facili.

## L'esperimento guidato {#esperimento}

::: previsione Ricorsione a sinistra in un analizzatore
Traduciamo $E\to E-T\mid T$ in un programma: la funzione `E` per prima cosa chiama `E`, poi legge il segno meno, poi chiama `T`. Che cosa succede con `8-4`?
( ) Calcola $4$.
(x) Continua a chiamarsi senza leggere nulla, fino a esaurire la memoria.
( ) Segnala un errore di scrittura.
( ) Legge l'espressione da destra.
>>> esito
Ogni chiamata ne apre un'altra uguale nello stesso punto del testo: nulla è cambiato, e nulla cambierà. È la **ricorsione a sinistra**. La grammatica è giusta, e per questo metodo va riscritta.
:::

::: laboratorio grammatiche
{"vista":"analizza","scelte":[{"nome":"un'espressione","parola":"n+n*n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"con le parentesi","parola":"(n+n)*n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"un errore","parola":"n+)n","regole":["E -> T R","R -> + T R | ε","T -> F S","S -> * F S | ε","F -> ( E ) | n"]},{"nome":"una lista","regole":["L -> [ C ]","C -> V R | ε","R -> , V R | ε","V -> n | L"],"parola":"[n,[n],n]"}]}
---
In cima alla pila sta ciò che l'analizzatore si aspetta. Vai avanti e guarda quale casella della tabella decide. Nel terzo esempio, a che punto si accorge dell'errore? Poi scrivi parole tue.
:::

L'errore si scopre al primo simbolo che nessuna continuazione può accettare. È un vantaggio prezioso: il messaggio indica il punto giusto.

## Il formalismo {#formalismo}

**Riscrivere la ricorsione a sinistra.** $E\to E-T\mid T$ genera una $T$ seguita da quante copie si vuole di «meno $T$». Lo stesso si dice così:

$$E\to T\,R,\qquad R\to-\,T\,R\mid\varepsilon.$$

::: definizione Primi e seguenti
$\text{Primi}(\alpha)$ è l'insieme dei terminali con cui può cominciare ciò che nasce da $\alpha$. $\text{Seguenti}(A)$ è l'insieme dei terminali che possono comparire subito dopo $A$, con $\$$ per la fine del testo.
:::

::: lettura Quando si sceglie una regola
{"w":476,"h":142,"items":[{"t":"text","p":[60,24],"s":"pila","c":"muted","size":14},{"t":"poly","pts":[[32,34],[88,34],[88,62],[32,62]],"close":true,"c":"ax","w":2.2},{"t":"poly","pts":[[32,64],[88,64],[88,92],[32,92]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[32,94],[88,94],[88,122],[32,122]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[60,54],"s":"A","c":"ax","size":17},{"t":"text","p":[60,84],"s":"B","c":"muted","size":16},{"t":"text","p":[60,114],"s":"$","c":"muted","size":16},{"t":"text","p":[118,24],"s":"in arrivo","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[118,34],[146,34],[146,62],[118,62]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[132.0,53.95],"s":"a","c":"ax","size":17},{"t":"poly","pts":[[146,34],[174,34],[174,62],[146,62]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[160.0,53.95],"s":"…","c":"ax","size":17},{"t":"arrow","p":[214,40,262,30],"c":"force2","w":2.4,"parte":"p"},{"t":"arrow","p":[214,72,262,104],"c":"force4","w":2.4,"parte":"e"},{"t":"poly","pts":[[268,8],[464,8],[464,58],[268,58]],"close":true,"c":"force2","w":2.2,"parte":"p"},{"t":"text","p":[366,30],"s":"α comincia con a","c":"force2","size":15,"parte":"p"},{"t":"text","p":[366,49],"s":"A → α","c":"force2","size":15,"parte":"p"},{"t":"poly","pts":[[268,80],[464,80],[464,132],[268,132]],"close":true,"c":"force4","w":2.2,"parte":"e"},{"t":"text","p":[366,102],"s":"α sparisce, e dopo","c":"force4","size":14,"parte":"e"},{"t":"text","p":[366,121],"s":"A può venire a","c":"force4","size":14,"parte":"e"}]}
---
$$\begin{gathered}A\to\alpha\;\text{ se il prossimo simbolo }a\in\parte{p}{\text{Primi}(\alpha)}\\\text{oppure }\;\parte{e}{\alpha\Rightarrow^*\varepsilon\text{ e }a\in\text{Seguenti}(A)}\end{gathered}$$

[p] $a\in\text{Primi}(\alpha)$ : la regola può produrre proprio il simbolo che arriva
[e] $\alpha\Rightarrow^*\varepsilon$ : la regola può sparire, e il simbolo appartiene a ciò che viene dopo
:::

::: definizione Grammatica LL(1)
Una grammatica è **LL(1)** se per ogni variabile e ogni simbolo in arrivo la condizione indica al più **una** regola.
:::

La sigla dice: si legge da sinistra, si costruisce la derivazione sinistra, si guarda un simbolo avanti. Per $E\to TR$, $R\to+TR\mid\varepsilon$, $T\to FS$, $S\to*FS\mid\varepsilon$, $F\to(E)\mid n$:

| Variabile | Primi | Seguenti |
|---|---|---|
| $E$ | $(\;\;n$ | $)\;\;\$$ |
| $R$ | $+\;\;\varepsilon$ | $)\;\;\$$ |
| $T$ | $(\;\;n$ | $+\;\;)\;\;\$$ |
| $S$ | $*\;\;\varepsilon$ | $+\;\;)\;\;\$$ |
| $F$ | $(\;\;n$ | $*\;\;+\;\;)\;\;\$$ |

::: metodo Discesa ricorsiva
1. Una funzione per ogni variabile, che legge il tratto generato da quella variabile e restituisce il suo valore o il suo albero.
2. Dentro, si guarda il prossimo pezzo e si sceglie la regola.
3. Per ogni terminale della regola si controlla che arrivi e si va avanti; per ogni variabile si chiama la sua funzione.
4. Una variabile come $R$, che si ripete in fondo, diventa un ciclo: finché arriva un meno, leggi una $T$ e aggiorna.
:::

Nel ciclo il risultato si accumula da sinistra, e `8-4-2` torna a valere $2$: la grammatica riscritta ha perso la forma dell'albero, e il programma la rimette.

::: approfondimento Grace Hopper e i primi compilatori
All'inizio degli anni Cinquanta Grace Hopper, matematica e ufficiale della marina americana, propose di far tradurre i programmi alla macchina stessa. Le risposero che i calcolatori sapevano fare soltanto conti. Il primo compilatore di FORTRAN, nel $1957$, costò a un gruppo di IBM circa diciotto anni di lavoro di una persona, in gran parte perché nessuno sapeva ancora come trattare le espressioni in modo ordinato. Negli anni Sessanta le grammatiche e gli analizzatori diventarono teoria, e dagli anni Settanta un programma, `yacc`, prende una grammatica e **scrive** l'analizzatore. Oggi si costruisce un piccolo linguaggio in un pomeriggio.
:::

## Le dimostrazioni {#dimostrazione}

::: legge Unicità dell'analisi LL(1)
Una grammatica LL(1) è non ambigua, e l'analizzatore accetta una parola se e solo se appartiene al linguaggio.
:::

**L'invariante.** In ogni momento la parola già letta $u$, seguita dal contenuto della pila $\gamma$ letto dalla cima, forma una riga $u\gamma$ di una derivazione sinistra: $S\Rightarrow^*u\gamma$. All'inizio $u=\varepsilon$ e $\gamma=S$. Se in cima c'è un terminale uguale al simbolo in arrivo, passa dalla pila alla parola letta, e la riga resta la stessa. Se c'è una variabile, applicare una regola è un passo della derivazione sinistra.

**Chi è accettato appartiene.** Alla fine la pila è vuota: $S\Rightarrow^*w$.

**Chi appartiene è accettato.** Sia $w=ua\dots$ una parola del linguaggio, con derivazione sinistra che passa per $uA\beta$. La regola $A\to\alpha$ che la derivazione usa deve produrre $a$, e allora $a$ sta nei primi di $\alpha$, oppure sparire, e allora $a$ sta nei seguenti di $A$. La condizione LL(1) dice che di regole così ce n'è una sola: è quella scelta dall'analizzatore. La derivazione sinistra è quindi unica, e per la [corrispondenza con gli alberi](unit:grammatiche-e-analizzatori-2) la grammatica è non ambigua. $\square$

**Il costo.** Ogni regola usata mette un nodo nell'albero, e senza ricorsione a sinistra fra due letture consecutive se ne usano un numero limitato: il tempo cresce come la lunghezza della parola.

## Esempi svolti {#esempi}

::: esempio Costruzione di una casella della tabella
Quale regola usa $S$ quando arriva $+$?

**Prima strada.** $S\to*FS$ comincia con $*$: esclusa.

**Seconda strada.** $S\to\varepsilon$ sparisce. Dopo $S$ può venire $+$? $S$ sta in fondo a $T$, dopo $T$ viene $R$, e $R$ comincia con $+$. Sì: si sceglie $\varepsilon$.

**In parole.** Il prodotto è finito, e il $+$ riguarda qualcuno più in alto.
:::

Il programma è una calcolatrice completa: taglia il testo, analizza, calcola, e spiega gli errori con la posizione.

```python Una calcolatrice in tre funzioni
import re

def pezzi(testo):
    return [(m.group(), m.start()) for m in re.finditer(r"\d+|\S", testo)] + [("fine", len(testo))]

def calcola(testo):
    P, i = pezzi(testo), 0

    def prende(atteso=None):
        nonlocal i
        x, dove = P[i]
        if atteso and x != atteso:
            raise SyntaxError(f"al posto {dove} c'è {x}, serviva {atteso}")
        i += 1
        return x

    def E():
        valore = T()
        while P[i][0] in "+-":
            if prende() == "+":
                valore += T()
            else:
                valore -= T()
        return valore

    def T():
        valore = F()
        while P[i][0] == "*":
            prende()
            valore *= F()
        return valore

    def F():
        x, dove = P[i]
        if x == "(":
            prende()
            valore = E()
            prende(")")
            return valore
        if not x.isdigit():
            raise SyntaxError(f"al posto {dove} c'è {x}, serviva un numero")
        return int(prende())

    valore = E()
    prende("fine")
    return valore

for testo in ["2*(3+4)-5", "8-4-2", "10 + 20*3", "2*(3+4", "2+*3", "7 7"]:
    try:
        print(f"{testo:10}", calcola(testo))
    except SyntaxError as e:
        print(f"{testo:10}", e)
>>> uscita
2*(3+4)-5  9
8-4-2      2
10 + 20*3  70
2*(3+4     al posto 6 c'è fine, serviva )
2+*3       al posto 2 c'è *, serviva un numero
7 7        al posto 2 c'è 7, serviva fine
```

Tre funzioni, una per livello di forza. La forma del programma **è** la forma della grammatica.

## Gli errori tipici {#errori}

::: errore Ricorsione a sinistra non eliminata
Una regola $A\to A\alpha$, o un giro $A\to B\dots$, $B\to A\dots$, fa ripartire la funzione nello stesso punto. Prima si riscrive la grammatica, poi si programma.
:::

::: errore Fine dell'ingresso non verificata
Con `7 7` la funzione `E` legge il primo numero e torna soddisfatta. Se nessuno controlla che il testo sia finito, il secondo $7$ sparisce in silenzio.
:::

::: errore Prefisso comune a due alternative
$V\to n\mid n(E)$, un nome oppure una chiamata: vedendo $n$ la scelta è impossibile. Si raccoglie la parte comune: $V\to n\,X$, $X\to(E)\mid\varepsilon$, e la decisione si prende un passo dopo.
:::

## Esercizi {#esercizi}

::: esercizio Traccia della pila di un analizzatore [base]
Con la grammatica delle espressioni, scrivi la pila dell'analizzatore su `n*n` a ogni mossa, con la cima a sinistra.
>>> soluzione
**Fino al primo n.** $E\$$, $TR\$$, $FSR\$$, $nSR\$$; si legge $n$: $SR\$$.
---
**Il prodotto.** Arriva $*$: $*FSR\$$; si legge: $FSR\$$; poi $nSR\$$; si legge: $SR\$$.
---
**La fine.** Arriva $\$$: $S$ e $R$ spariscono. Pila $\$$, testo $\$$: accettata.
:::

::: esercizio Insiemi FIRST e FOLLOW di una lista [base]
Per $L\to[C]$, $C\to VR\mid\varepsilon$, $R\to,VR\mid\varepsilon$, $V\to n\mid L$ calcola primi e seguenti di $C$ e di $R$.
>>> soluzione
**I primi.** $C$ comincia come $V$, con $n$ o $[$, oppure sparisce. $R$ comincia con la virgola, oppure sparisce.
---
**I seguenti.** Dopo $C$ c'è sempre $]$. $R$ sta in fondo a $C$: anche dopo $R$ c'è $]$.
---
**Il controllo.** Per $C$: $n$ o $[$ per la prima regola, $]$ per la seconda. Per $R$: la virgola e $]$. Nessun conflitto.
:::

::: esercizio Aggiunta dell'operatore potenza [medio]
Aggiungi alla calcolatrice l'operazione `^`, che lega più del prodotto e si raggruppa da destra. Scrivi la regola e la funzione. Quanto fa `2^3^2`?
>>> soluzione
**La regola.** $T$ usa $P$ al posto di $F$, e $P\to F\mid F\uparrow P$, cioè $P\to F\,Q$ con $Q\to\uparrow P\mid\varepsilon$.
---
**La funzione.** Legge un $F$ e lo tiene in `b`; se arriva `^` lo prende e restituisce $b$ elevato al risultato di `P()`; altrimenti restituisce `b`. La chiamata a sé stessa sta in fondo, dopo aver letto qualcosa: nessun giro a vuoto.
---
**Il conto.** $2^{(3^2)}=512$.
:::

::: esercizio Segno meno unario [medio]
Si vuole accettare anche `-3*2` e `4*-2`. Quale regola si aggiunge, e a quale livello? La grammatica resta LL(1)?
>>> soluzione
**La regola.** $F\to-F$, accanto a $F\to(E)\mid n$.
---
**Il controllo.** I primi delle tre strade di $F$ sono $-$, $($, $n$: diversi. Il $-$ compare anche nella sottrazione, e lì decide $R$, in un altro punto della pila: nessun conflitto.
---
**Il valore.** `-3*2` si legge $(-3)\cdot2=-6$, e `4*-2` vale $-8$.
:::

::: esercizio Ricorsione a sinistra e proprietà LL(1) [avanzato]
Dimostra che una grammatica con una regola $A\to A\alpha$, in cui $A$ è raggiungibile e genera almeno una parola, e $\alpha$ genera almeno una parola piena, è fuori dalla classe LL(1).
>>> soluzione
**Serve un'altra regola.** Perché $A$ generi una parola, deve avere una regola $A\to\beta$ con $\beta\Rightarrow^*w$ senza passare da $A\to A\alpha$ in cima.
---
**Se $w$ è piena.** Il suo primo simbolo $a$ sta nei primi di $\beta$, e anche in quelli di $A\alpha$, perché $A\alpha\Rightarrow\beta\alpha\Rightarrow^*w\alpha$. Due regole per la stessa casella.
---
**Se $w=\varepsilon$.** Sia $c$ il primo simbolo di una parola piena generata da $\alpha$. Da $A\alpha\Rightarrow^*\alpha$ si ha $c$ nei primi di $A\alpha$. Inoltre $c$ può seguire $A$, proprio nella regola $A\to A\alpha$: anche $\beta$, che sparisce, va in quella casella. Ancora due regole. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato della cima della pila
Durante l'analisi, che cosa dice il simbolo in cima alla pila?
( ) Il risultato parziale del calcolo. | Questa pila tiene simboli della grammatica.
( ) L'ultimo pezzo letto. | Ciò che è già letto ha lasciato la pila.
(x) Che cosa ci si aspetta di leggere adesso. | Un terminale si confronta, una variabile si sviluppa.
:::

::: domanda Scelta della produzione vuota
$R\to+TR\mid\varepsilon$. Quando l'analizzatore sceglie $\varepsilon$?
( ) Quando nessun'altra regola ha funzionato, dopo averle provate. | L'analizzatore decide prima, senza prove.
(x) Quando arriva un simbolo che può stare subito dopo $R$. | Sono i seguenti di $R$, cioè $)$ e la fine.
( ) Quando il testo è finito, e in nessun altro caso. | Anche una parentesi chiusa conclude una somma.
:::

::: domanda Posizione della segnalazione di errore
Su `2+*3` la calcolatrice protesta al secondo segno. Perché proprio lì?
(x) Perché fino a `2+` il testo poteva ancora diventare giusto. | L'analizzatore si ferma al primo simbolo senza futuro.
( ) Perché il prodotto va calcolato prima. | L'errore riguarda la forma, e il calcolo segue.
( ) Perché controlla i segni a due a due. | Guarda un pezzo solo per volta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'analisi ha due stadi: un automa taglia i pezzi, un analizzatore costruisce l'albero.
- In una grammatica LL(1) un solo simbolo in avanti decide la regola: si legge una volta, senza ripensamenti.
- La ricorsione a sinistra e gli inizi comuni si tolgono riscrivendo le regole.
- La discesa ricorsiva dà a ogni variabile una funzione.
:::

**Prima di questa lezione**: [Ambiguità delle grammatiche](unit:grammatiche-e-analizzatori-2), [Array, liste, pile e code](unit:strutture-dati-1).

**Dopo questa lezione**: [Automi a pila e lemma di iterazione](unit:grammatiche-e-analizzatori-4).

**Per approfondire**: R. Nystrom, *Crafting Interpreters*, 2021, la prima parte; A. V. Aho e altri, *Compilers: Principles, Techniques, and Tools*, capitolo 4.
