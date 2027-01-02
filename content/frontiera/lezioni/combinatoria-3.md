---
unit: combinatoria-3
titolo: Inclusione ed esclusione
sottotitolo: Lo stesso insieme contato in due modi dà un'identità; insiemi che si sovrappongono chiedono di togliere e rimettere
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cardinalità dell'unione di tre insiemi
Fra gli iscritti a un corso, $42$ conoscono Python, $35$ Java, $30$ il C. Quindici conoscono Python e Java, dodici Python e C, dieci Java e C, sei tutti e tre. Quanti conoscono almeno un linguaggio?
:::

$42+35+30=107$ è troppo: chi conosce due linguaggi è stato contato due volte. Togliendo le coppie, $107-37=70$, si esagera nell'altro senso, perché chi li conosce tutti e tre è entrato tre volte ed è uscito tre volte. Si rimettono i sei: $76$. Contare insiemi che si sovrappongono è un gioco di eccessi e correzioni, e si può rendere esatto per qualunque numero di insiemi.

## L'idea in parole {#idea}

::: idea Guardare la stessa cosa da due lati
Se due conti diversi riguardano lo stesso insieme, i risultati sono uguali. Sembra ovvio, ed è una delle armi più forti della matematica: scegliendo bene i due punti di vista si ottiene un'uguaglianza fra formule che sarebbe faticoso dimostrare con l'algebra. Quando il conto si fa elemento per elemento, si chiede a ciascuno: **quante volte sei stato contato?**
:::

In una tabella con i voti di una classe si può sommare per righe, studente per studente, oppure per colonne, materia per materia. Il totale in basso a destra è lo stesso, e chi tiene la contabilità lo usa per scoprire gli errori.

L'analogia ha due limiti.

- La tabella è già scritta. In un problema bisogna inventarla: decidere quali sono le righe, quali le colonne, e che cosa mettere nelle caselle.
- Una tabella ha due modi di essere letta. Un insieme può averne molti, e trovare quello utile richiede esperienza.

## L'esperimento guidato {#esperimento}

::: previsione Multipli di almeno un numero assegnato
Fra i numeri da $1$ a $100$, quanti sono divisibili per almeno uno fra $2$, $3$ e $5$?
( ) $103$
( ) $71$
(x) $74$
( ) $50$
>>> esito
I multipli sono $50$, $33$ e $20$: la somma supera cento, e basta questo a dire che qualcuno è contato più volte. Si tolgono i multipli di $6$, $10$ e $15$, che sono $16+10+6=32$, e si rimettono i tre multipli di $30$: $103-32+3=74$.
:::

::: laboratorio contare
{"vista":"insiemi","scelte":[{"nome":"multipli di 2, 3, 5","n":100,"divisori":[2,3,5]},{"nome":"i tre linguaggi","quanti":[42,35,30,15,12,10,6],"nomi":["Python","Java","C"]},{"nome":"multipli di 2, 4, 3","n":100,"divisori":[2,4,3]}]}
---
Ogni zona mostra quanti elementi contiene soltanto lei. Scegli una zona e segui i suoi elementi nei tre conti: quante volte entrano nella prima somma, quante escono, quante rientrano? Nel terzo esempio alcune zone sono vuote. Quali, e perché?
:::

Chi sta in una zona sola entra una volta. Chi sta in due entra due volte ed esce una: il saldo è $1$. Chi sta in tre entra tre volte, esce tre volte, rientra una: ancora $1$. Ogni elemento dell'unione è contato esattamente una volta, e la formula è dimostrata. Nel terzo esempio i multipli di $4$ stanno tutti fra quelli di $2$, quindi fuori dal cerchio del $2$ quello del $4$ è vuoto.

## Il formalismo {#formalismo}

::: legge Principio di inclusione ed esclusione
Per insiemi finiti $A_1,\dots,A_m$: $\;|A_1\cup\dots\cup A_m|=S_1-S_2+S_3-\dots\pm S_m$, dove $S_j$ è la somma delle grandezze di tutte le intersezioni di $j$ insiemi.
:::

::: lettura Quante volte è contato ciascuno
{"w":400,"h":290,"items":[{"t":"poly","pts":[[244.0,106.0],[243.6,98.0],[242.6,90.0],[240.9,82.2],[238.5,74.5],[235.4,67.1],[231.7,60.0],[227.4,53.2],[222.5,46.9],[217.1,40.9],[211.1,35.5],[204.8,30.6],[198.0,26.3],[190.9,22.6],[183.5,19.5],[175.8,17.1],[168.0,15.4],[160.0,14.4],[152.0,14.0],[144.0,14.4],[136.0,15.4],[128.2,17.1],[120.5,19.5],[113.1,22.6],[106.0,26.3],[99.2,30.6],[92.9,35.5],[86.9,40.9],[81.5,46.9],[76.6,53.2],[72.3,60.0],[68.6,67.1],[65.5,74.5],[63.1,82.2],[61.4,90.0],[60.4,98.0],[60.0,106.0],[60.4,114.0],[61.4,122.0],[63.1,129.8],[65.5,137.5],[68.6,144.9],[72.3,152.0],[76.6,158.8],[81.5,165.1],[86.9,171.1],[92.9,176.5],[99.2,181.4],[106.0,185.7],[113.1,189.4],[120.5,192.5],[128.2,194.9],[136.0,196.6],[144.0,197.6],[152.0,198.0],[160.0,197.6],[168.0,196.6],[175.8,194.9],[183.5,192.5],[190.9,189.4],[198.0,185.7],[204.8,181.4],[211.1,176.5],[217.1,171.1],[222.5,165.1],[227.4,158.8],[231.7,152.0],[235.4,144.9],[238.5,137.5],[240.9,129.8],[242.6,122.0],[243.6,114.0],[244.0,106.0]],"close":true,"c":"force","w":2.6,"parte":"u"},{"t":"poly","pts":[[340.0,106.0],[339.6,98.0],[338.6,90.0],[336.9,82.2],[334.5,74.5],[331.4,67.1],[327.7,60.0],[323.4,53.2],[318.5,46.9],[313.1,40.9],[307.1,35.5],[300.8,30.6],[294.0,26.3],[286.9,22.6],[279.5,19.5],[271.8,17.1],[264.0,15.4],[256.0,14.4],[248.0,14.0],[240.0,14.4],[232.0,15.4],[224.2,17.1],[216.5,19.5],[209.1,22.6],[202.0,26.3],[195.2,30.6],[188.9,35.5],[182.9,40.9],[177.5,46.9],[172.6,53.2],[168.3,60.0],[164.6,67.1],[161.5,74.5],[159.1,82.2],[157.4,90.0],[156.4,98.0],[156.0,106.0],[156.4,114.0],[157.4,122.0],[159.1,129.8],[161.5,137.5],[164.6,144.9],[168.3,152.0],[172.6,158.8],[177.5,165.1],[182.9,171.1],[188.9,176.5],[195.2,181.4],[202.0,185.7],[209.1,189.4],[216.5,192.5],[224.2,194.9],[232.0,196.6],[240.0,197.6],[248.0,198.0],[256.0,197.6],[264.0,196.6],[271.8,194.9],[279.5,192.5],[286.9,189.4],[294.0,185.7],[300.8,181.4],[307.1,176.5],[313.1,171.1],[318.5,165.1],[323.4,158.8],[327.7,152.0],[331.4,144.9],[334.5,137.5],[336.9,129.8],[338.6,122.0],[339.6,114.0],[340.0,106.0]],"close":true,"c":"force2","w":2.6,"parte":"u"},{"t":"poly","pts":[[292.0,188.0],[291.6,180.0],[290.6,172.0],[288.9,164.2],[286.5,156.5],[283.4,149.1],[279.7,142.0],[275.4,135.2],[270.5,128.9],[265.1,122.9],[259.1,117.5],[252.8,112.6],[246.0,108.3],[238.9,104.6],[231.5,101.5],[223.8,99.1],[216.0,97.4],[208.0,96.4],[200.0,96.0],[192.0,96.4],[184.0,97.4],[176.2,99.1],[168.5,101.5],[161.1,104.6],[154.0,108.3],[147.2,112.6],[140.9,117.5],[134.9,122.9],[129.5,128.9],[124.6,135.2],[120.3,142.0],[116.6,149.1],[113.5,156.5],[111.1,164.2],[109.4,172.0],[108.4,180.0],[108.0,188.0],[108.4,196.0],[109.4,204.0],[111.1,211.8],[113.5,219.5],[116.6,226.9],[120.3,234.0],[124.6,240.8],[129.5,247.1],[134.9,253.1],[140.9,258.5],[147.2,263.4],[154.0,267.7],[161.1,271.4],[168.5,274.5],[176.2,276.9],[184.0,278.6],[192.0,279.6],[200.0,280.0],[208.0,279.6],[216.0,278.6],[223.8,276.9],[231.5,274.5],[238.9,271.4],[246.0,267.7],[252.8,263.4],[259.1,258.5],[265.1,253.1],[270.5,247.1],[275.4,240.8],[279.7,234.0],[283.4,226.9],[286.5,219.5],[288.9,211.8],[290.6,204.0],[291.6,196.0],[292.0,188.0]],"close":true,"c":"force3","w":2.6,"parte":"u"},{"t":"text","p":[104,92],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[296,92],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[200,248],"s":"1","c":"ax","size":20,"parte":"u"},{"t":"text","p":[188,70],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[212,70],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[124,172],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[148,172],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[252,172],"s":"2","c":"force","size":17,"parte":"s"},{"t":"text","p":[276,172],"s":"−1","c":"force4","size":17,"parte":"d"},{"t":"text","p":[174,139],"s":"3","c":"force","size":17,"parte":"s"},{"t":"text","p":[198,139],"s":"−3","c":"force4","size":17,"parte":"d"},{"t":"text","p":[225,139],"s":"+1","c":"force3","size":17,"parte":"t"}]}
---
$$\parte{u}{|A\cup B\cup C|}=\parte{s}{S_1}-\parte{d}{S_2}+\parte{t}{S_3}$$

[s] $S_1$ : $|A|+|B|+|C|$: chi sta in due insiemi entra due volte, chi sta in tre ne entra tre
[d] $S_2$ : le tre coppie: tolgono una volta chi sta in due, tre volte chi sta al centro
[t] $S_3$ : il centro, rimesso una volta
[u] $1$ : il saldo, uguale in tutte le zone
:::

Il principio si usa spesso per gli elementi che **evitano** tutte le proprietà: sono il totale meno l'unione. Funziona bene quando le intersezioni sono facili da contare, come per i multipli, o quando dipendono soltanto da quanti insiemi si intersecano.

Contare in due modi produce identità. Ognuna delle seguenti si legge come due descrizioni dello stesso insieme.

| Identità | Che cosa si conta |
|---|---|
| $\sum_k\binom nk=2^n$ | i sottoinsiemi: per grandezza, oppure elemento per elemento |
| $\sum_kk\binom nk=n\,2^{n-1}$ | le squadre con un capitano: prima la squadra, oppure prima il capitano |
| $\binom nm\binom mk=\binom nk\binom{n-k}{m-k}$ | comitati di $m$ persone con $k$ direttori |
| $\sum_j\binom mj\binom n{k-j}=\binom{m+n}k$ | gruppi di $k$ da $m$ donne e $n$ uomini, divisi secondo quante sono le donne |
| $\binom kk+\binom{k+1}k+\dots+\binom nk=\binom{n+1}{k+1}$ | sottoinsiemi di $k+1$ numeri, divisi secondo il più grande |

Un'altra forma dello stesso spirito è il **principio dei cassetti** generalizzato. Se $N$ oggetti stanno in $m$ cassetti, la media è $\tfrac Nm$, e almeno un cassetto ne contiene $\lceil N/m\rceil$: se tutti stessero sotto la media, il totale sarebbe minore di $N$. Sulla testa crescono meno di $200\,000$ capelli. In una città con $1{,}4$ milioni di abitanti ce ne sono dunque almeno sette con lo stesso numero di capelli, e nessuno saprà mai chi.

::: approfondimento Dimostrazioni per doppio conteggio
Una dimostrazione algebrica di $\sum_kk\binom nk=n2^{n-1}$ occupa qualche riga di semplificazioni, e alla fine si è convinti senza sapere perché. La dimostrazione con il capitano si racconta a voce: a sinistra si sceglie una squadra di $k$ persone e poi il suo capitano; a destra si sceglie il capitano e poi, per ciascuna delle altre $n-1$ persone, se farne parte. Le squadre con capitano sono le stesse. I matematici chiamano **biiettive** le dimostrazioni di questo tipo, e le cercano anche per formule già dimostrate, perché rivelano una ragione. Alcune mancano ancora: ci sono identità vere da decenni, verificate con l'algebra o al calcolatore, di cui nessuno ha trovato una corrispondenza che le renda evidenti.
:::

## Le dimostrazioni {#dimostrazione}

**Inclusione ed esclusione.** Sia $x$ un elemento che sta in esattamente $r\ge1$ degli insiemi. In $S_j$ compare $\binom rj$ volte, tante quante le scelte di $j$ insiemi fra i suoi $r$. Il suo contributo al membro destro è $\binom r1-\binom r2+\dots\pm\binom rr$. Per il teorema del binomio $0=(1-1)^r=1-\binom r1+\binom r2-\dots$, quindi il contributo vale $1$. Ogni elemento dell'unione conta una volta, gli altri zero. $\square$

**Le buste tutte sbagliate.** Sia $A_i$ l'insieme degli ordinamenti in cui la lettera $i$ è al suo posto. Un'intersezione di $j$ di essi ha $(n-j)!$ elementi, e ce ne sono $\binom nj$: $S_j=\tfrac{n!}{j!}$. Gli ordinamenti che li evitano tutti sono $n!\left(1-\tfrac1{1!}+\tfrac1{2!}-\dots\pm\tfrac1{n!}\right)$, il risultato che la stazione precedente otteneva con una ricorrenza. $\square$

## Esempi svolti {#esempi}

::: esempio Numero dei primi minori di cento
Un numero composto minore o uguale a $100$ ha un divisore primo al più $10$: uno fra $2,3,5,7$.

**Le somme.** $S_1=50+33+20+14=117$, $S_2=16+10+7+6+4+2=45$, $S_3=3+2+1+0=6$, $S_4=0$.

**L'unione.** $117-45+6=78$ numeri divisibili per almeno uno dei quattro.

**Le correzioni.** Restano $22$ numeri. Fra essi c'è $1$, da togliere; mancano $2,3,5,7$, da aggiungere: $22-1+4=25$ primi.
:::

::: esempio Numero di funzioni suriettive
$5$ regali diversi a $3$ bambini, e nessuno deve restare senza. In quanti modi?

**Senza vincolo.** Ogni regalo sceglie il bambino: $3^5=243$.

**Chi resta fuori.** $A_i$: il bambino $i$ è senza regali. $S_1=3\cdot2^5=96$, $S_2=3\cdot1^5=3$, $S_3=0$.

**Il risultato.** $243-96+3=150$. Sono le funzioni suriettive da $5$ a $3$ elementi.
:::

::: esempio Identità della mazza da hockey
Calcolare $\binom22+\binom32+\binom42+\dots+\binom{10}2$ senza sommare.

**L'insieme.** I terzetti di numeri fra $1$ e $11$.

**Primo conto.** $\binom{11}3=165$.

**Secondo conto.** Se il più grande è $m+1$, gli altri due si scelgono fra i primi $m$: $\binom m2$ modi. Sommando per $m$ da $2$ a $10$ si ottiene la somma cercata. $\square$
:::

Il programma applica il principio a un numero qualsiasi di divisori e lo confronta con il conteggio diretto.

```python Togliere e rimettere
from itertools import combinations
from math import factorial, lcm

def unione(N, divisori):
    totale = 0
    for j in range(1, len(divisori) + 1):
        S = sum(N // lcm(*c) for c in combinations(divisori, j))
        totale += S if j % 2 else -S
    return totale

for divisori in ([2, 3, 5], [2, 3, 5, 7], [4, 6, 10]):
    diretto = sum(any(n % d == 0 for d in divisori) for n in range(1, 1001))
    print(divisori, unione(1000, divisori), diretto)

for n in (4, 10):
    print(n, sum((-1)**j * factorial(n) // factorial(j) for j in range(n + 1)))
>>> uscita
[2, 3, 5] 734 734
[2, 3, 5, 7] 772 772
[4, 6, 10] 366 366
4 9
10 1334961
```

Con divisori che hanno fattori comuni, come $4,6,10$, l'intersezione si trova con il minimo comune multiplo: moltiplicarli darebbe un numero sbagliato. Le ultime due righe sono le buste sbagliate, $9$ e $1\,334\,961$.

## Gli errori tipici {#errori}

::: errore Inclusione ed esclusione interrotta alle coppie
$|A|+|B|+|C|$ meno le tre intersezioni toglie il centro del tutto. Il controllo elemento per elemento lo rivela: saldo $3-3=0$.
:::

::: errore Intersezione esclusiva e intersezione piena
«Quindici conoscono Python e Java» comprende chi conosce anche il C. Le zone del disegno con esattamente due linguaggi sono più piccole: $15-6=9$.
:::

::: errore Doppio conteggio di insiemi diversi
Prima di scrivere l'uguaglianza si controlla che i due conti descrivano **gli stessi** oggetti. Contare le squadre a sinistra e le squadre con capitano a destra produce un'identità falsa.
:::

## Esercizi {#esercizi}

::: esercizio Unione di due insiemi [base]
In un gruppo di $80$ persone $50$ parlano inglese, $30$ francese e $12$ nessuna delle due lingue. Quante le parlano entrambe? Quante soltanto l'inglese?
>>> soluzione
**Almeno una.** $80-12=68$.
---
**Entrambe.** $50+30-68=12$.
---
**Soltanto inglese.** $50-12=38$.
:::

::: esercizio Principio dei cassetti [base]
Quante persone servono per essere certi che almeno due compiano gli anni nello stesso mese? E almeno quattro?
>>> soluzione
**Almeno due.** $13$, uno più dei mesi.
---
**Almeno quattro.** Con $36$ persone possono essere tre per mese. Ne servono $37$.
:::

::: esercizio Parole con almeno un simbolo di ogni tipo [medio]
Quante parole di $4$ simboli dall'alfabeto $\{a,b,c,1,2\}$ contengono almeno una lettera e almeno una cifra? E quante contengono ciascuna delle tre lettere almeno una volta?
>>> soluzione
**La prima.** Tutte $5^4=625$; senza lettere $2^4=16$; senza cifre $3^4=81$; senza nulla $0$: $625-97=528$.
---
**La seconda.** Mancando una lettera data restano $4$ simboli: $S_1=3\cdot4^4=768$, $S_2=3\cdot3^4=243$, $S_3=2^4=16$.
---
**Il saldo.** $625-768+243-16=84$. Il controllo: una lettera doppia, $3\cdot\tfrac{4!}{2!}=36$, oppure una cifra, $2\cdot4!=48$.
:::

::: esercizio Dimostrazione combinatoria di un'identità [medio]
Dimostra, contando in due modi, che $\binom{2n}2=2\binom n2+n^2$. Poi trova la formula analoga per $\binom{3n}2$.
>>> soluzione
**L'insieme.** Le coppie fra $2n$ persone, divise in $n$ con la maglia rossa e $n$ con la blu.
---
**I casi.** Stesso colore: $\binom n2$ per i rossi e altrettante per i blu. Colori diversi: $n\cdot n$. $\square$
---
**Con tre colori.** $3\binom n2+3n^2$: tre gruppi, e tre coppie di gruppi.
:::

::: esercizio Disposizioni senza coppie adiacenti [avanzato]
Tre coppie si siedono in fila su $6$ sedie. In quanti modi nessuno sta accanto al proprio compagno?
>>> soluzione
**Gli insiemi.** $A_i$: la coppia $i$ è vicina. Una coppia vicina si tratta come un blocco, che si può girare in $2$ modi.
---
**Le intersezioni.** Un blocco e quattro persone: $2\cdot5!=240$. Due blocchi: $4\cdot4!=96$. Tre: $8\cdot3!=48$.
---
**Le somme.** $S_1=3\cdot240=720$, $S_2=3\cdot96=288$, $S_3=48$.
---
**Il risultato.** $720-(720-288+48)=240$: un terzo degli ordinamenti.
:::

## Hai capito? {#domande}

::: domanda Conteggio di un elemento comune a quattro insiemi
Un elemento sta in esattamente quattro insiemi. Quante volte è contato in $S_2$?
( ) $4$ | È il conto in $S_1$.
( ) $2$ | $2$ è il numero di insiemi per intersezione.
(x) $6$ | Le coppie di insiemi che lo contengono: $\binom42$.
:::

::: domanda Coerenza di dati campionari
Un sondaggio su $100$ persone dichiara: $70$ usano il treno, $60$ l'autobus, $20$ entrambi. Che cosa se ne deduce?
(x) I dati contengono un errore. | L'unione avrebbe $110$ persone, più del totale.
( ) Tutti usano almeno un mezzo. | Servirebbe un'unione di $100$.
( ) $10$ persone non usano nulla. | $70+60-20$ supera $100$: il conto va oltre il totale.
:::

::: domanda Somma dei coefficienti binomiali
$\binom n0+\binom n1+\dots+\binom nn=2^n$ perché:
( ) I coefficienti raddoppiano da una riga all'altra. | Raddoppia la somma; i singoli no.
( ) Ogni coefficiente è una potenza di due. | $\binom42=6$ la smentisce.
(x) I due membri contano i sottoinsiemi di un insieme con $n$ elementi. | A sinistra per grandezza, a destra decidendo elemento per elemento.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due conti dello stesso insieme danno la stessa risposta: è un modo di dimostrare identità.
- $|A\cup B\cup C|=S_1-S_2+S_3$, e i segni si alternano per qualunque numero di insiemi.
- Per controllare una formula si segue un elemento e si guarda il saldo.
- Con $N$ oggetti in $m$ cassetti, uno ne contiene almeno $\lceil N/m\rceil$.
:::

**Prima di questa lezione**: [Disposizioni, combinazioni, coefficienti](unit:combinatoria-2).

**Dopo questa lezione**: [Probabilità, sicurezza, collaudo](unit:combinatoria-4), [Potenze modulari e teorema cinese dei resti](unit:aritmetica-modulare-3).

**Per approfondire**: A. Benjamin e J. Quinn, *Proofs that Really Count*; M. Aigner e G. Ziegler, *Proofs from THE BOOK*.
