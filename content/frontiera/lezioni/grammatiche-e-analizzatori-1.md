---
unit: grammatiche-e-analizzatori-1
titolo: Grammatiche libere dal contesto
sottotitolo: Poche righe bastano a descrivere infinite parole annidate, quelle che un automa finito lascia sfuggire
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Strutture annidate
Una lista può contenere numeri, e può contenere altre liste: `[1,[2,3],[[4]]]`. Una pagina web ha elementi dentro elementi. Una frase può ospitarne un'altra: «il libro **che mi ha prestato l'amica che abita qui** è finito». Quanto si può scendere? Quanto si vuole. Un [automa finito](unit:automi-3) si perde già con $a^nb^n$, perché dovrebbe contare. Eppure chi scrive un linguaggio di programmazione deve dire con precisione, in poche righe, quali testi sono ben formati. Come si descrive un insieme infinito di parole annidate?
:::

La risposta è la stessa della [ricorsione](unit:ricorsione-1): una regola che richiama sé stessa.

## L'idea in parole {#idea}

::: idea Una ricetta con altre ricette dentro
In un ricettario la torta della nonna chiede «una dose di crema», e la crema è un'altra ricetta, qualche pagina più in là. Ogni riga dice con che cosa si può sostituire un nome: crema con latte, uova e zucchero. Si continua a sostituire finché sul foglio restano soltanto ingredienti da comprare. Una **grammatica** è un ricettario di questo tipo, in cui una ricetta può chiedere anche una dose di sé stessa.
:::

I nomi da sostituire sono le **variabili**, gli ingredienti sono i simboli **terminali**, quelli che restano scritti nella parola.

L'analogia ha due limiti.

- Una ricetta che chiede sé stessa sembra senza fine. Qui funziona perché ogni nome ha almeno un'alternativa che non lo ripete, e prima o poi la si sceglie.
- In cucina gli ingredienti si mescolano. In una parola l'**ordine** conta: ciò che nasce da un nome occupa esattamente il posto di quel nome.

## L'esperimento guidato {#esperimento}

Prendiamo un nome solo, $S$, e due regole: $S\to(\,S\,)\,S$ oppure $S\to\varepsilon$, la parola vuota.

::: previsione Numero di parole di parentesi bilanciate
Partendo da $S$ e applicando le due regole quante volte vuoi, quante parole diverse di **sei** parentesi puoi ottenere?
( ) Una sola, `((()))`.
( ) Tre.
(x) Cinque.
( ) Sessantaquattro, tutte le file di sei parentesi.
>>> esito
Sono `((()))`, `(()())`, `(())()`, `()(())`, `()()()`. Ogni volta che si usa la prima regola nascono insieme una parentesi aperta e la sua compagna, più a destra: una fila come `())(` è fuori portata. Fra le $2^6=64$ file di sei parentesi, soltanto cinque sono in pari.
:::

::: laboratorio grammatiche
{"vista":"deriva","scelte":[{"nome":"parentesi in pari","regole":["S -> ( S ) S | ε"],"meta":"(())()"},{"nome":"tante a quante b","regole":["S -> a S b | ε"],"meta":"aaabbb"},{"nome":"parole che si leggono anche al contrario","regole":["S -> a S a | b S b | a | b | ε"],"meta":"abbba"},{"nome":"liste dentro liste","regole":["L -> [ ] | [ E ]","E -> V | V , E","V -> n | L"],"meta":"[n,[n]]"}]}
---
Ottieni la parola richiesta scegliendo una regola alla volta. Poi ricomincia e sviluppa i simboli in un altro ordine, toccandoli: l'albero finale cambia?
:::

L'albero finale resta lo stesso. L'ordine delle sostituzioni è una scelta di chi scrive, mentre l'albero racconta che cosa è nato da che cosa.

## Il formalismo {#formalismo}

::: definizione Grammatica libera dal contesto
È una quadrupla $G=(V,\Sigma,R,S)$: un insieme finito $V$ di **variabili**, un alfabeto $\Sigma$ di **terminali**, un insieme finito $R$ di **regole** $A\to\alpha$, con $A\in V$ e $\alpha$ una fila qualunque di variabili e terminali, e una variabile iniziale $S$.
:::

«Libera dal contesto» vuol dire che a sinistra della freccia c'è una variabile **sola**: $A$ si può sostituire dovunque compaia, senza guardare che cosa ha intorno.

::: definizione Derivazione e linguaggio
Se $A\to\alpha$ è una regola, da $uAv$ si passa a $u\alpha v$, e si scrive $uAv\Rightarrow u\alpha v$. Con $\Rightarrow^*$ si indicano zero o più passi. Il **linguaggio** di $G$ è l'insieme delle parole di soli terminali che si ricavano da $S$: $L(G)=\{w\in\Sigma^*: S\Rightarrow^* w\}$.
:::

::: lettura Un passo di derivazione
{"w":470,"h":146,"items":[{"t":"line","p":[80.4,39.5,47.4,66.5],"c":"force","w":1.8,"parte":"u"},{"t":"circle","p":[35.8,76,14],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[35.8,81.6],"s":"(","c":"force","size":16,"parte":"u"},{"t":"line","p":[86.3,43.9,78.9,62.1],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[73.2,76,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[73.2,81.6],"s":"S","c":"force2","size":16,"parte":"a"},{"t":"line","p":[97.7,43.9,105.1,62.1],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[110.8,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[110.8,81.6],"s":")","c":"force4","size":16,"parte":"v"},{"t":"line","p":[103.6,39.5,136.6,66.5],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[148.2,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[148.2,81.6],"s":"S","c":"force4","size":16,"parte":"v"},{"t":"circle","p":[92.0,30,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[92.0,35.6],"s":"S","c":"ax","size":16},{"t":"arrow","p":[180,60,222,60],"c":"muted","w":2.4},{"t":"line","p":[326.4,36.3,255.0,69.7],"c":"force","w":1.8,"parte":"u"},{"t":"circle","p":[241.4,76,14],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[241.4,81.6],"s":"(","c":"force","size":16,"parte":"u"},{"t":"line","p":[335.0,44.1,328.6,61.9],"c":"force2","w":1.8,"parte":"a"},{"t":"line","p":[312.6,86.2,285.3,111.8],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[274.3,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[274.3,127.6],"s":"(","c":"force3","size":16,"parte":"r"},{"t":"line","p":[318.5,90.1,312.2,107.9],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[307.1,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[307.1,127.6],"s":"S","c":"force3","size":16,"parte":"r"},{"t":"line","p":[328.6,90.1,335.0,107.9],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[340.0,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[340.0,127.6],"s":")","c":"force3","size":16,"parte":"r"},{"t":"line","p":[334.5,86.2,361.9,111.8],"c":"force3","w":1.8,"parte":"r"},{"t":"circle","p":[372.9,122,14],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"r"},{"t":"text","p":[372.9,127.6],"s":"S","c":"force3","size":16,"parte":"r"},{"t":"circle","p":[323.6,76,14],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[323.6,81.6],"s":"S","c":"force2","size":16,"parte":"a"},{"t":"line","p":[352.3,38.6,393.4,67.4],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[405.7,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[405.7,81.6],"s":")","c":"force4","size":16,"parte":"v"},{"t":"line","p":[353.6,36.3,425.0,69.7],"c":"force4","w":1.8,"parte":"v"},{"t":"circle","p":[438.6,76,14],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"v"},{"t":"text","p":[438.6,81.6],"s":"S","c":"force4","size":16,"parte":"v"},{"t":"circle","p":[340.0,30,14],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[340.0,35.6],"s":"S","c":"ax","size":16}]}
---
$$\parte{u}{(}\;\parte{a}{S}\;\parte{v}{)\,S}\;\Rightarrow\;\parte{u}{(}\;\parte{r}{(\,S\,)\,S}\;\parte{v}{)\,S}$$

[u] $u=(\,$ : ciò che sta prima resta fermo
[a] $A=S$ : la variabile scelta
[r] $\alpha=(S)S$ : la parte destra della regola, che prende il suo posto
[v] $v=\,)\,S$ : ciò che sta dopo resta fermo
:::

L'**albero di derivazione** ha la variabile iniziale in cima; sotto ogni variabile, in ordine, i simboli della regola usata. Le foglie, lette da sinistra, danno la parola.

| Linguaggio | Regole |
|---|---|
| $\{a^nb^n:n\ge0\}$ | $S\to aSb\mid\varepsilon$ |
| parentesi in pari | $S\to(S)S\mid\varepsilon$ |
| palindromi di $a$ e $b$ | $S\to aSa\mid bSb\mid a\mid b\mid\varepsilon$ |
| parole che finiscono con $01$ | $S\to0S\mid1S\mid01$ |

::: legge Relazione con i linguaggi regolari
Ogni linguaggio regolare ha una grammatica libera dal contesto. Il contrario è falso: $\{a^nb^n\}$ ha una grammatica e nessun automa finito.
:::

Per il primo verso si prende un automa deterministico: una variabile per stato, una regola $q\to a\,q'$ per ogni freccia, e $q\to\varepsilon$ per ogni stato finale. Una derivazione ripercorre la lettura dell'automa.

::: approfondimento Grammatica di Pāṇini
Verso il quarto secolo avanti Cristo, in India, Pāṇini descrisse il sanscrito con quasi quattromila regole brevissime, da imparare a memoria. Usano sostituzioni, simboli ausiliari, regole che richiamano altre regole. Nel $1956$ Noam Chomsky, studiando le lingue, diede alle grammatiche la forma matematica usata qui e le ordinò per potenza. Nel $1959$ John Backus dovette descrivere un nuovo linguaggio di programmazione e inventò una notazione quasi uguale, che Peter Naur rese più agile l'anno dopo nel rapporto su ALGOL $60$. Da allora quasi ogni linguaggio di programmazione è definito da una grammatica. Nel $1967$ qualcuno propose di chiamarla «forma di Pāṇini e Backus».
:::

## Le dimostrazioni {#dimostrazione}

Una fila di parentesi è **in pari** se le aperte sono tante quante le chiuse, e in ogni inizio della fila le aperte sono almeno quante le chiuse.

::: legge Correttezza della grammatica delle parentesi
Le parole generate da $S\to(S)S\mid\varepsilon$ sono esattamente le file in pari.
:::

**Ogni parola generata è in pari.** Induzione sul numero di passi. $\varepsilon$ è in pari. Altrimenti $w=(x)y$, con $x$ e $y$ ricavate in meno passi, quindi in pari. In $w$ le quantità si bilanciano; un inizio di $w$ contiene la prima aperta, che copre un'eventuale chiusa finale, più un inizio di $x$ o di $y$, dove le aperte non scarseggiano mai.

**Ogni fila in pari è generata.** Induzione sulla lunghezza. La fila vuota viene da $\varepsilon$. Se $w$ è in pari e piena, comincia con un'aperta. Sia $w=(x)y$, dove la chiusa mostrata è la **prima** che riporta il conto a zero. Prima di quel punto il conto è rimasto almeno a uno: togliendo l'aperta iniziale, $x$ è in pari. Il conto riparte da zero, e $y$ è in pari. Sono più corte di $w$: si ricavano da $S$, quindi $S\Rightarrow(S)S\Rightarrow^*(x)y$. $\square$

## Esempi svolti {#esempi}

::: esempio Grammatica per liste JSON
Scrivere una grammatica per liste come `[]`, `[n]`, `[n,[n,n]]`, dove $n$ sta per un numero.

**I pezzi.** Una lista $L$, il suo contenuto $E$ (almeno un valore), un valore $V$.

**Le regole.** $L\to[\,]\mid[E]$, poi $E\to V\mid V,E$, infine $V\to n\mid L$.

**Il controllo.** $L\Rightarrow[E]\Rightarrow[V,E]\Rightarrow[n,E]\Rightarrow[n,V]\Rightarrow[n,L]\Rightarrow[n,[E]]\Rightarrow^*[n,[n]]$. La fila `[n,]` è esclusa: dopo la virgola serve $E$, che contiene almeno un valore.
:::

::: esempio Numeri di Catalan
Sia $c_n$ il numero di file in pari con $n$ coppie. La regola $S\to(S)S$ divide le altre $n-1$ coppie fra il primo $S$ e il secondo:

$$c_0=1,\qquad c_n=\sum_{k=0}^{n-1}c_k\,c_{n-1-k}.$$

Quindi $c_1=1$, $c_2=1\cdot1+1\cdot1=2$, $c_3=1\cdot2+1\cdot1+2\cdot1=5$, $c_4=14$. Sono i **numeri di Catalan**. La grammatica ha dato la ricorrenza.
:::

Il programma genera davvero tutte le parole di una grammatica fino a una certa lunghezza, sostituendo ogni volta la prima variabile.

```python Tutte le parole di una grammatica
regole = {
    "parentesi": {"S": ["(S)S", ""]},
    "palindromi": {"S": ["aSa", "bSb", "a", "b", ""]},
    "liste": {"L": ["[]", "[E]"], "E": ["V", "V,E"], "V": ["n", "L"]},
}

def parole(R, massimo):
    inizio = next(iter(R))
    viste, coda, trovate = {inizio}, [inizio], set()
    for fila in coda:
        k = next((i for i, c in enumerate(fila) if c in R), None)
        if k is None:
            trovate.add(fila)
            continue
        for destra in R[fila[k]]:
            nuova = fila[:k] + destra + fila[k + 1 :]
            fermi = sum(c not in R for c in nuova)
            if fermi <= massimo and len(nuova) <= 2 * massimo + 1 and nuova not in viste:
                viste.add(nuova)
                coda.append(nuova)
    return sorted(trovate, key=lambda w: (len(w), w))

for nome, R in regole.items():
    W = parole(R, 8)
    print(nome, [sum(len(w) == n for w in W) for n in range(9)], W[1:5])
>>> uscita
parentesi [1, 0, 1, 0, 2, 0, 5, 0, 14] ['()', '(())', '()()', '((()))']
palindromi [1, 2, 2, 4, 4, 8, 8, 16, 16] ['a', 'b', 'aa', 'bb']
liste [0, 0, 1, 1, 1, 2, 3, 6, 10] ['[n]', '[[]]', '[[n]]', '[n,n]']
```

Le file di otto parentesi sono $14$, e i palindromi lunghi $7$ e $8$ sono $2^4=16$: metà parola decide tutto.

## Gli errori tipici {#errori}

::: errore Regola priva di caso terminale
Con la sola regola $S\to(S)$ nessuna derivazione finisce, e il linguaggio è vuoto. Ogni variabile ha bisogno di una strada che porti a soli terminali.
:::

::: errore Grammatica confusa con il linguaggio
$S\to(S)S\mid\varepsilon$ e $S\to SS\mid(S)\mid\varepsilon$ generano le stesse parole con alberi diversi. Il linguaggio è un insieme, la grammatica è un modo di costruirlo, e ce ne sono infiniti.
:::

::: errore Sostituzione simultanea di variabili uguali
In $(S)S$ le due $S$ sono indipendenti: la prima può diventare `()` e la seconda $\varepsilon$. Il nome dice quali regole si possono usare, e la scelta si rifà ogni volta.
:::

## Esercizi {#esercizi}

::: esercizio Derivazione sinistra completa [base]
Ricava `(()())` da $S\to(S)S\mid\varepsilon$, sviluppando sempre la variabile più a sinistra. Quanti passi servono?
>>> soluzione
**I passi.** $S\Rightarrow(S)S\Rightarrow((S)S)S\Rightarrow(()S)S\Rightarrow(()(S)S)S\Rightarrow(()()S)S\Rightarrow(()())S\Rightarrow(()())$.
---
**Il conto.** Sette. In generale $n$ usi della prima regola, uno per coppia, e $n+1$ della seconda: ogni uso della prima aggiunge una $S$ in più. In tutto $2n+1$.
:::

::: esercizio Grammatiche per varianti di $a^nb^n$ [base]
Scrivi una grammatica per $\{a^nb^n:n\ge1\}$, una per $\{a^nb^{2n}:n\ge0\}$ e una per $\{a^nb^m:n\ge m\}$.
>>> soluzione
**Almeno una.** $S\to aSb\mid ab$.
---
**Il doppio.** $S\to aSbb\mid\varepsilon$.
---
**Più a che b.** $S\to aS\mid T$, $T\to aTb\mid\varepsilon$: prima le $a$ in più, poi le coppie.
:::

::: esercizio Due tipi di parentesi bilanciate [medio]
Estendi la grammatica alle parentesi tonde e quadre, in modo che `([])[]` vada bene e `([)]` no. Quante parole di quattro simboli genera?
>>> soluzione
**Le regole.** $S\to(S)S\mid[S]S\mid\varepsilon$. Aperta e chiusa nascono insieme, dello stesso tipo, e ciò che sta in mezzo si chiude prima.
---
**Il conto.** Le forme con due coppie sono $c_2=2$, e ogni coppia ha due tipi possibili: $2\cdot2^2=8$.
:::

::: esercizio Grammatica da un automa finito [medio]
Un automa sulle cifre $0$ e $1$ ha gli stati $P$, iniziale e finale, e $D$; leggendo $1$ passa dall'uno all'altro, leggendo $0$ resta. Scrivi la grammatica e ricava $1001$.
>>> soluzione
**Le regole.** $P\to0P\mid1D\mid\varepsilon$, $D\to0D\mid1P$.
---
**La derivazione.** $P\Rightarrow1D\Rightarrow10D\Rightarrow100D\Rightarrow1001P\Rightarrow1001$. Sono le parole con un numero pari di $1$, e in ogni riga c'è una sola variabile, in fondo: è lo stato dell'automa.
:::

::: esercizio Parole con lo stesso numero di $a$ e di $b$ [avanzato]
Dimostra che $S\to aSbS\mid bSaS\mid\varepsilon$ genera tutte le parole con tante $a$ quante $b$.
>>> soluzione
**Nessuna in più.** Ogni regola aggiunge una $a$ e una $b$, oppure niente: le quantità restano uguali.
---
**Il conto che cammina.** Sia $w$ piena, con tante $a$ quante $b$, e cominci per $a$. Conta $+1$ per ogni $a$ e $-1$ per ogni $b$: si parte da $0$, si passa a $1$, si finisce a $0$. Il primo ritorno a zero avviene leggendo una $b$.
---
**La divisione.** Quindi $w=a\,x\,b\,y$, con $x$ e $y$ di conto zero e più corte. Per induzione si ricavano da $S$, e $S\Rightarrow aSbS\Rightarrow^*axby$. Se comincia per $b$ si usa l'altra regola. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato di libertà dal contesto
Perché queste grammatiche si chiamano libere dal contesto?
(x) Perché una variabile si sostituisce senza guardare i simboli vicini. | A sinistra della freccia c'è una variabile sola.
( ) Perché le parole generate non hanno significato. | Il significato si costruisce proprio sugli alberi.
( ) Perché le regole si applicano in un ordine fisso. | L'ordine è libero, e l'albero resta lo stesso.
:::

::: domanda Linguaggio generato da una grammatica
$S\to aS\mid Sb\mid\varepsilon$ quale linguaggio genera?
(x) Le parole $a^nb^m$, con $n$ e $m$ qualunque. | Le due regole si usano quante volte si vuole, in modo indipendente.
( ) Le parole $a^nb^n$. | Servirebbe una regola che aggiunge insieme una $a$ e una $b$.
( ) Tutte le parole di $a$ e $b$. | Una $b$ si aggiunge soltanto a destra di tutto: $ba$ è irraggiungibile.
:::

::: domanda Controlli che richiedono una pila
Quale di questi controlli chiede una grammatica, perché un automa finito fallisce?
(x) Un testo in cui ogni parentesi aperta è chiusa, a qualunque profondità. | Il numero di parentesi aperte può superare qualunque numero di stati.
( ) Una targa fatta di due lettere, tre cifre, due lettere. | La lunghezza è fissa: bastano pochi stati.
( ) Un numero con al più una virgola. | Basta ricordare se la virgola è già passata.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una grammatica sostituisce variabili con file di simboli, finché restano soltanto terminali.
- Una regola che richiama sé stessa descrive annidamenti di qualunque profondità.
- L'albero dice che cosa è nato da che cosa; l'ordine delle sostituzioni è indifferente.
- I linguaggi regolari sono un caso particolare; $a^nb^n$ e le parentesi stanno fuori da quelli e dentro questi.
:::

**Prima di questa lezione**: [Espressioni regolari e limiti degli automi](unit:automi-3), [Ricorsione e induzione](unit:ricorsione-2).

**Dopo questa lezione**: [Ambiguità delle grammatiche](unit:grammatiche-e-analizzatori-2).

**Per approfondire**: M. Sipser, *Introduction to the Theory of Computation*, capitolo 2; N. Chomsky, *Three Models for the Description of Language*, 1956.
