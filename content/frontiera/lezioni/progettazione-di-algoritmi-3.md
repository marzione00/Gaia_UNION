---
unit: progettazione-di-algoritmi-3
titolo: Cammini, ordini, flussi
sottotitolo: Strade con pesi negativi, lavori che aspettano altri lavori, acqua in una rete di tubi: tre algoritmi sui grafi e una stessa idea
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Arbitraggio fra valute
Un euro si cambia in $1{,}10$ dollari, un dollaro in $150$ yen, uno yen in $0{,}0061$ euro. Moltiplicando, $1{,}10\cdot150\cdot0{,}0061=1{,}0065$: chi fa il giro torna con più denaro di prima. Con tre monete si vede a occhio. Le monete sono più di cento, i cambi migliaia, e i giri possibili più delle stelle della galassia. Come si trova, in un istante, un giro che guadagna?
:::

Un logaritmo trasforma i prodotti in somme, e il guadagno in una strada di lunghezza **negativa**. L'algoritmo di Dijkstra con i pesi negativi sbaglia. Ne serve uno più paziente, che accetta di correggersi.

## L'idea in parole {#idea}

::: idea Voci che si correggono
In ogni paese c'è un cartello con la distanza dal mare, scritto a matita. All'inizio soltanto il porto ha il cartello giusto, $0$; gli altri dicono «non so». Ogni sera i paesi confinanti si telefonano: «da me sono $12$ km, fra noi ce ne sono $5$: tu puoi scrivere $17$», e chi trova un numero migliore cancella e riscrive. La prima sera sono giusti i cartelli di chi arriva al mare con una strada sola; dopo $k$ sere, quelli di chi ci arriva con $k$ strade.
:::

È la programmazione dinamica della lezione scorsa, fatta girare su un grafo: il sottoproblema è «la strada migliore con al più $k$ archi».

L'analogia ha due limiti.

- Le distanze fra paesi sono positive. Qui un arco può avere peso negativo: uno sconto, un guadagno, un'energia che si recupera in discesa.
- I cartelli prima o poi si fermano. Se esiste un giro di peso negativo migliorano per sempre, ed è proprio così che lo si scopre.

## L'esperimento guidato {#esperimento}

::: previsione Numero di passate di Bellman e Ford
Un grafo ha $6$ nodi e nessun ciclo di peso negativo. Guardando **tutti** gli archi a ogni giro, dopo quanti giri le distanze sono sicuramente giuste, nel caso peggiore?
( ) $1$.
( ) $3$.
(x) $5$.
( ) $36$.
>>> esito
Un cammino minimo tocca ogni nodo al più una volta, quindi ha al più $5$ archi, e ogni giro ne mette a posto almeno uno. Se al sesto giro qualcosa migliora ancora, un cammino con più archi conviene: c'è un ciclo negativo.
:::

::: laboratorio progetto
{"vista":"cammini","scelte":[{"nome":"un arco negativo","nodi":{"A":[0,50],"B":[35,5],"C":[35,95],"D":[70,50],"E":[100,50]},"archi":[["D","E",2],["B","D",-3],["C","D",5],["C","B",1],["A","B",4],["A","C",2]],"da":"A"},{"nome":"euro, dollari, yen","nodi":{"€":[10,50],"$":[60,5],"¥":[90,90]},"archi":[["€","$",-10],["$","¥",-501],["¥","€",510]],"da":"€"}]}
---
Nel primo grafo, quante volte cambia il cartello di $D$, e perché? Nel secondo i pesi sono $-100\ln$ del cambio, arrotondati: che cosa succede al cartello dell'euro?
:::

$D$ riceve prima $1$, passando da $B$ quando $B$ valeva ancora $4$, e poi $0$, quando $B$ è sceso a $3$ grazie a $C$. L'euro parte da $0$ e dopo un giro vale $-1$: tornare a casa costa meno di niente, e il giro guadagna.

## Il formalismo {#formalismo}

::: definizione Algoritmo di Bellman e Ford
Si pone $d(s)=0$ per la partenza e $d(v)=\infty$ per gli altri. In ogni **giro** si guardano tutti gli archi $u\to v$ di peso $w$: se $d(u)+w<d(v)$, si pone $d(v)=d(u)+w$. Dopo $n-1$ giri, con $n$ nodi, le distanze sono quelle minime, se nessun ciclo raggiungibile ha peso negativo. Un miglioramento al giro $n$ ne denuncia uno. Costo: $n\,m$, con $m$ archi.
:::

**L'ordine giusto risparmia i giri.** Se il grafo è senza cicli i nodi si possono mettere in fila in modo che ogni arco vada in avanti: è un **ordine topologico**. Si toglie ogni volta un nodo senza archi in arrivo. Guardando gli archi in quell'ordine basta **un** giro, perché quando si parte da un nodo il suo cartello è già definitivo. È l'ordine in cui si compila un programma, si seguono i corsi, si costruisce una casa.

::: definizione Flusso in una rete
Ogni arco ha una **capienza** $c(u,v)$. Un **flusso** da $s$ a $t$ assegna a ogni arco una quantità fra $0$ e la capienza, e in ogni nodo intermedio ciò che entra è uguale a ciò che esce. Il suo **valore** è quanto esce da $s$. Un **taglio** divide i nodi in due parti, $L$ con $s$ e il resto con $t$; la sua capienza è la somma degli archi che vanno da $L$ al resto.
:::

::: lettura La strozzatura
{"w":400,"h":244,"items":[{"t":"arrow","p":[46.1,101.9,121.9,54.1],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[68.0,70.0],"s":"8/8","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[46.1,122.1,121.9,169.9],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[68.0,164.0],"s":"2/6","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[150.8,58.0,249.2,166.0],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[178.0,126.0],"s":"4/5","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[157.0,44.0,243.0,44.0],"c":"force4","w":3,"parte":"t"},{"t":"text","p":[184.0,35.0],"s":"4/4","c":"force4","size":15,"parte":"t"},{"t":"arrow","p":[157.0,180.0,243.0,180.0],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[200.0,200.0],"s":"2/4","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[278.1,54.1,353.9,101.9],"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[334.0,70.0],"s":"4/4","c":"force2","size":15,"parte":"f"},{"t":"arrow","p":[278.1,169.9,353.9,122.1],"c":"force4","w":3,"parte":"t"},{"t":"text","p":[336.0,162.0],"s":"6/6","c":"force4","size":15,"parte":"t"},{"t":"circle","p":[30,112,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[30,117.6],"s":"S","c":"force3","size":16},{"t":"circle","p":[138,44,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[138,49.6],"s":"A","c":"force3","size":16},{"t":"circle","p":[138,180,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[138,185.6],"s":"B","c":"force3","size":16},{"t":"circle","p":[262,44,17],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[262,49.6],"s":"C","c":"ax","size":16},{"t":"circle","p":[262,180,17],"c":"force3","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[262,185.6],"s":"D","c":"force3","size":16},{"t":"circle","p":[370,112,17],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[370,117.6],"s":"T","c":"ax","size":16},{"t":"poly","pts":[[214,12],[216,74],[262,128],[316,172],[336,214]],"c":"force4","w":2,"dash":true,"parte":"t"},{"t":"text","p":[330,232],"s":"il taglio: 4 + 6","c":"force4","size":14,"parte":"t"}]}
---
$$\parte{f}{\max_{\text{flussi}}|f|}\;=\;\parte{t}{\min_{\text{tagli}}\;\sum_{u\in L,\;v\notin L}c(u,v)}$$

[f] $|f|$ : quanto si riesce a far passare al massimo: qui $10$
[t] $\min$ : la strozzatura più stretta: gli archi tagliati dalla linea, $4+6$
:::

**Come si trova.** Si cerca un cammino da $s$ a $t$ con posto libero e lo si riempie. Il trucco è permettere anche di percorrere un arco **al contrario**, fino alla quantità che ci passa: vuol dire rimandare indietro una parte del flusso e farle prendere un'altra strada. Quando nessun cammino resta, si è al massimo.

::: laboratorio progetto
{"vista":"flusso","nodi":{"S":[0,50],"A":[35,5],"B":[35,95],"C":[68,5],"D":[68,95],"T":[100,50]},"archi":[["S","A",8],["S","B",6],["A","D",5],["A","C",4],["B","D",4],["C","T",4],["D","T",6]],"da":"S","a":"T"}
---
Al terzo passo il flusso vale $9$ e nessun cammino in avanti ha posto. Quale arco viene percorso al contrario? Alla fine, quali archi formano la strozzatura?
:::

::: approfondimento Harris e Ross sulla rete ferroviaria sovietica
Nel $1955$ due ricercatori americani, Harris e il generale Ross, scrissero un rapporto segreto sulla rete ferroviaria sovietica verso l'Europa orientale: quarantaquattro nodi, centocinque tratti, ciascuno con le tonnellate che poteva portare. Volevano sapere quanto poteva passare al massimo, e soprattutto quali tratti colpire per fermare tutto al minor costo. Trovarono una strozzatura di $163\,000$ tonnellate al giorno. Lester Ford e Delbert Fulkerson lavoravano nello stesso istituto, e da quel problema ricavarono il teorema: la quantità massima e la strozzatura minima sono lo stesso numero. Il rapporto fu reso pubblico nel $1999$. Oggi il teorema si usa per i trasporti, per assegnare turni, per separare una figura dallo sfondo in una fotografia, e per decidere quale squadra è già fuori da un campionato.
:::

## Le dimostrazioni {#dimostrazione}

**Bellman e Ford.** Invariante: dopo $k$ giri $d(v)$ è al più il peso del miglior cammino con al più $k$ archi, ed è sempre il peso di qualche cammino. Per $k=0$ è vero. Il miglior cammino con al più $k+1$ archi finisce con un arco $u\to v$, e la parte fino a $u$ ne ha al più $k$: al giro seguente $d(v)$ diventa al più $d(u)+w$. Senza cicli negativi un cammino minimo ha al più $n-1$ archi, quindi bastano $n-1$ giri. $\square$

**Se nulla migliora, nessun ciclo raggiunto è negativo.** Lungo un ciclo $v_0,v_1,\dots,v_k=v_0$ vale $d(v_{i+1})\le d(v_i)+w_i$. Sommando, i $d$ si cancellano e resta $0\le\sum w_i$. $\square$

**Flusso e taglio.** Tutto ciò che va da $s$ a $t$ attraversa ogni taglio, quindi $|f|\le$ capienza di **qualunque** taglio. Quando l'algoritmo si ferma, sia $L$ l'insieme dei nodi raggiungibili da $s$ con posto libero. Ogni arco da $L$ al resto è pieno, altrimenti il suo arrivo sarebbe in $L$; ogni arco verso $L$ è vuoto, altrimenti lo si percorrerebbe al contrario. Il flusso è uguale alla capienza di quel taglio. Un flusso che raggiunge un taglio è massimo, e il taglio è minimo. $\square$

## Esempi svolti {#esempi}

::: esempio Cammino critico di un progetto
Lavori in giorni: fondamenta $A$ $4$; muri $B$ $6$, dopo $A$; impianti $C$ $3$, dopo $B$; tetto $D$ $5$, dopo $B$; finiture $E$ $2$, dopo $C$ e $D$. In quanto si finisce, lavorando in parallelo? Quali lavori non possono ritardare?

**Un ordine topologico.** $A,B,C,D,E$.

**Una passata.** Fine di ciascuno: il massimo delle fini di chi lo precede, più la durata. $4$, $10$, $13$, $15$, $17$.

**I lavori critici.** $A,B,D,E$ formano la strada più lunga: un giorno perso lì è un giorno perso in tutto. $C$ può ritardare di $2$.
:::

::: esempio Assegnazione di turni come flusso
Anna può fare lunedì o martedì, Bruno lunedì, Carla lunedì. Ogni giorno serve una persona sola. Quanti turni si coprono?

**La rete.** Da $s$ un arco da $1$ verso ogni persona; archi da $1$ dalle persone ai giorni possibili; da ogni giorno un arco da $1$ verso $t$.

**Il flusso.** Anna prende lunedì. Per Bruno si torna indietro: Anna passa a martedì, e Bruno prende lunedì. Valore $2$.

**La prova che è il massimo.** I giorni sono due. Il taglio lo dice da sé, e indica chi resta fuori: Bruno e Carla vogliono lo stesso giorno.
:::

Il programma cerca un giro di cambi che guadagna fra cinque monete, poi trova il flusso massimo della rete del laboratorio e il suo taglio.

```python Cambi e tubi
from collections import deque
from math import log, prod

cambi = {
    ("EUR", "USD"): 1.10, ("USD", "JPY"): 150, ("JPY", "EUR"): 0.0061, ("EUR", "GBP"): 0.85,
    ("GBP", "USD"): 1.29, ("USD", "EUR"): 0.905, ("GBP", "CHF"): 1.10, ("CHF", "EUR"): 1.06,
}

def giro_che_guadagna(cambi):
    nodi = {x for e in cambi for x in e}
    d, prima = dict.fromkeys(nodi, 0.0), {}
    for _ in nodi:
        x = None
        for (a, b), r in cambi.items():
            if d[a] - log(r) < d[b] - 1e-12:
                d[b], prima[b], x = d[a] - log(r), a, b
    if x is None:
        return None
    for _ in nodi:
        x = prima[x]
    giro = [x]
    while giro[-1] != x or len(giro) == 1:
        giro.append(prima[giro[-1]])
    return giro[::-1]

g = giro_che_guadagna(cambi)
print(sorted(set(g)), round(prod(cambi[e] for e in zip(g, g[1:])), 4))
cambi["JPY", "EUR"] = 0.0060
print(giro_che_guadagna(cambi))

def flusso(archi, s, t):
    posto = {}
    for a, b, c in archi:
        posto.setdefault(a, {})[b] = c
        posto.setdefault(b, {}).setdefault(a, 0)
    valore = 0
    while True:
        da, q = {s: None}, deque([s])
        while q and t not in da:
            x = q.popleft()
            for y, c in posto[x].items():
                if c and y not in da:
                    da[y] = x
                    q.append(y)
        if t not in da:
            return valore, [(a, b) for a, b, _ in archi if a in da and b not in da]
        via, y = [], t
        while da[y] is not None:
            via.append((da[y], y))
            y = da[y]
        k = min(posto[a][b] for a, b in via)
        for a, b in via:
            posto[a][b] -= k
            posto[b][a] += k
        valore += k

rete = [("S", "A", 8), ("S", "B", 6), ("A", "D", 5), ("A", "C", 4), ("B", "D", 4), ("C", "T", 4), ("D", "T", 6)]
print(flusso(rete, "S", "T"))
>>> uscita
['EUR', 'GBP', 'JPY', 'USD'] 1.0033
None
(10, [('A', 'C'), ('D', 'T')])
```

Abbassando il cambio dello yen di un decimillesimo il giro sparisce. Nei mercati veri succede da solo: chi compra lungo il ciclo sposta i prezzi finché il guadagno si annulla.

## Gli errori tipici {#errori}

::: errore Costante aggiunta ai pesi
Aggiungere $10$ a ogni arco penalizza le strade con molti archi: una strada con tre archi paga $30$, una con uno $10$. Il cammino minimo cambia, e Dijkstra risponde a un'altra domanda.
:::

::: errore Flusso privo di archi di ritorno
Se si cercano soltanto cammini in avanti ci si può bloccare sotto il massimo: nella rete del laboratorio a $9$. La possibilità di **tornare indietro** è ciò che rende giusto il metodo.
:::

::: errore Cammino più lungo con segni cambiati
Funziona nei grafi senza cicli. Con i cicli, cambiando segno, quelli positivi diventano negativi e il minimo smette di esistere. Trovare il cammino più lungo senza ripetere nodi è uno dei problemi difficili.
:::

## Esercizi {#esercizi}

::: esercizio Ordinamento topologico degli esami [base]
Analisi prima di Fisica; Algebra prima di Fisica e di Statistica; Fisica prima di Meccanica; Statistica prima di Dati. Scrivi un ordine valido. Che cosa succede aggiungendo «Meccanica prima di Algebra»?
>>> soluzione
**Un ordine.** Analisi, Algebra, Fisica, Statistica, Meccanica, Dati. Ce ne sono altri.
---
**Con il vincolo in più.** Algebra, Fisica, Meccanica, Algebra: un ciclo. Dopo Analisi nessun esame è senza precedenze in sospeso, e l'algoritmo si ferma dicendo che un ordine manca.
:::

::: esercizio Esecuzione dell'algoritmo di Bellman-Ford [base]
Archi, guardati in quest'ordine: $B\to C$ peso $-2$, $A\to B$ peso $4$, $A\to C$ peso $3$. Scrivi le distanze da $A$ dopo ogni giro. Quanti giri servono? E guardando prima $A\to B$?
>>> soluzione
**Primo giro.** $B\to C$ è ancora inutile, perché $B$ vale $\infty$; $B=4$; $C=3$.
---
**Secondo giro.** $C=4-2=2$. Un terzo giro lascia tutto uguale: due giri utili.
---
**Con l'altro ordine.** $A\to B$, $B\to C$, $A\to C$ è un ordine topologico: $B=4$, $C=2$, e $3$ non migliora. Un giro basta.
:::

::: esercizio Flusso massimo di un acquedotto [medio]
Capienze: $S\to A$ $7$, $S\to B$ $5$, $A\to B$ $3$, $A\to T$ $4$, $B\to T$ $6$. Trova un flusso massimo e un taglio che lo prova. Quale tubo conviene allargare?
>>> soluzione
**Il flusso.** $4$ per $S,A,T$; $5$ per $S,B,T$; $1$ per $S,A,B,T$: totale $10$.
---
**Il taglio.** I due tubi verso $T$: $4+6=10$. Nessun flusso può superarlo.
---
**Che cosa allargare.** Uno di quelli del taglio. Da $S$ escono al più $12$, quindi si può arrivare a $12$: allargando $B\to T$ a $8$ passano altri $2$, da $A$ a $B$. Allargare $S\to A$ da solo è inutile.
:::

::: esercizio Cammini disgiunti in una rete [medio]
In una rete di computer si vogliono quante più strade possibile da $s$ a $t$, senza che due usino lo stesso collegamento. Come si trovano con un flusso? Che cosa dice allora il teorema del taglio?
>>> soluzione
**Le capienze.** Tutte uguali a $1$. Con capienze intere l'algoritmo dà un flusso intero: ogni arco è usato oppure libero.
---
**Le strade.** Partendo da $s$ e seguendo archi usati, ognuno una volta, si arriva a $t$: tante strade quanto vale il flusso.
---
**Il teorema.** Il massimo numero di strade separate è uguale al minimo numero di collegamenti da rompere per isolare $t$ da $s$. È un risultato di Karl Menger, del $1927$: misura quanto è robusta una rete.
:::

::: esercizio Sistemi di vincoli alle differenze [avanzato]
Si cercano numeri $x_1,\dots,x_n$ che soddisfino condizioni del tipo $x_j-x_i\le c$. Disegna un arco $i\to j$ di peso $c$ per ognuna, più un nodo $s$ con archi di peso $0$ verso tutti. Dimostra che una soluzione esiste se e solo se il grafo è senza cicli negativi, e che le distanze da $s$ ne danno una. Prova con $x_2-x_1\le3$, $x_3-x_2\le-2$, $x_1-x_3\le-2$.
>>> soluzione
**Se ci sono le distanze.** Senza cicli negativi $d$ esiste, e per ogni arco $d(j)\le d(i)+c$: è proprio la condizione, con $x_i=d(i)$.
---
**Se c'è un ciclo negativo.** Sommando le condizioni lungo il ciclo, a sinistra tutto si cancella: $0\le\sum c<0$, impossibile. $\square$
---
**La prova.** $1\to2\to3\to1$ pesa $3-2-2=-1$: nessuna soluzione. Con $x_1-x_3\le-1$ il ciclo pesa $0$, e le distanze da $s$ sono $d(2)=0$, $d(3)=-2$, $d(1)=-3$. Controllo: $0\le-3+3$, $-2\le0-2$, $-3\le-2-1$.
:::

## Hai capito? {#domande}

::: domanda Motivazione delle passate ripetute
Perché Bellman e Ford riguardano tutti gli archi più volte?
(x) Perché un cartello migliorato può migliorare quelli dopo di lui. | Ogni giro allunga di un arco i cammini sistemati.
( ) Perché i pesi cambiano durante il calcolo. | I pesi restano fissi; cambiano le stime.
( ) Per scoprire gli archi dimenticati. | Al primo giro li ha già visti tutti.
:::

::: domanda Certificato di ottimalità di un flusso
In una rete trovi un flusso di valore $12$ e un taglio di capienza $12$. Che cosa ne segue?
( ) Che tutti gli archi sono pieni. | Lo sono quelli del taglio, dalla parte di $s$ all'altra.
( ) Che il massimo può essere ancora più grande. | Nessun flusso supera un taglio.
(x) Che il flusso è massimo e il taglio è minimo. | Ciascuno è la prova dell'altro.
:::

::: domanda Distanze con una sola passata
In quale caso una sola passata sugli archi dà le distanze giuste?
( ) I nodi sono meno di dieci. | Anche con tre nodi possono servire due giri.
(x) Il grafo è senza cicli, e gli archi si guardano in ordine topologico. | Quando si lascia un nodo, il suo valore è definitivo.
( ) I pesi sono tutti positivi. | L'ordine degli archi può essere sfortunato lo stesso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Bellman e Ford correggono le distanze a giri, accettano pesi negativi e scoprono i cicli negativi.
- In un grafo senza cicli l'ordine topologico fa bastare una passata.
- Il flusso massimo è uguale al taglio minimo.
- Per arrivarci bisogna poter rimandare indietro ciò che si è già mandato.
:::

**Prima di questa lezione**: [Programmazione dinamica](unit:progettazione-di-algoritmi-2), [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4).

**Dopo questa lezione**: [Algoritmi di approssimazione](unit:progettazione-di-algoritmi-4).

**Per approfondire**: L. R. Ford e D. R. Fulkerson, *Flows in Networks*, 1962; A. Schrijver, *On the History of the Transportation and Maximum Flow Problems*, 2002.
