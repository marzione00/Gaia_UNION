---
unit: strutture-dati-3
titolo: Alberi di ricerca bilanciati
sottotitolo: Cercare, inserire e tenere in ordine, tutto in pochi passi: gli alberi di ricerca e le rotazioni che li salvano
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Classifica aggiornata di continuo
Un gioco in rete ha un milione di giocatori. Ogni secondo migliaia di punteggi cambiano, e ogni giocatore vuole sapere chi gli sta subito sopra e subito sotto. Un elenco ordinato risponde presto alle domande e soffre a ogni inserimento, perché sposta mezzo milione di elementi. Una tabella hash inserisce subito e ignora l'ordine. Si può avere tutto insieme?
:::

Si può. L'idea è conservare le **domande** della ricerca per metà dentro la struttura stessa: ogni nodo è una domanda, e le due risposte portano a due rami.

## L'idea in parole {#idea}

::: idea Indovina il numero, disegnato
Giocando a indovinare un numero chiedi «è $50$?», e se è più piccolo «è $25$?». Disegna tutte le domande possibili: $50$ in cima, sotto a sinistra $25$, a destra $75$, e così via. Hai un albero in cui a sinistra di ogni nodo stanno i numeri minori, a destra i maggiori. Cercare è scendere. Aggiungere è scendere fino a un posto vuoto e appendere un nodo: una freccia sola cambia.
:::

Quanto si scende dipende dalla **forma**. Con un milione di chiavi l'albero migliore ha venti piani, il peggiore ne ha un milione. La seconda metà della lezione insegna a tenerlo vicino al migliore.

L'analogia ha due limiti.

- Nel gioco scegli tu le domande, sempre a metà. In un albero le domande sono le chiavi arrivate, nell'ordine in cui sono arrivate.
- Il gioco finisce. L'albero vive anni, e una forma buona può rovinarsi un inserimento alla volta.

## L'esperimento guidato {#esperimento}

::: previsione Inserimento di chiavi ordinate
Si inseriscono le chiavi $10,20,30,40,50,60,70$, in quest'ordine, in un albero di ricerca senza correzioni. Quanti piani ha alla fine?
( ) $3$, il minimo per sette nodi.
( ) $4$.
(x) $7$.
( ) Dipende dal programma.
>>> esito
Ogni chiave è maggiore di tutte le precedenti: scende sempre a destra e si appende in fondo. L'albero è una lista storta, e cercare $70$ legge sette nodi. I dati **già ordinati**, i più comuni del mondo, sono il caso peggiore.
:::

::: laboratorio strutture
{"vista":"albero","chiavi":[10,20,30,40,50,60,70],"scelte":[{"nome":"senza correzioni","pari":false},{"nome":"con le rotazioni","pari":true}]}
---
Inserisci le chiavi una alla volta nei due modi. Con le rotazioni, a quali chiavi l'albero si raddrizza? Guarda l'ordine dei nodi da sinistra a destra: cambia mai?
:::

L'albero si corregge quando un ramo supera l'altro di due piani: all'arrivo di $30$, di $50$, di $60$, di $70$. Una **rotazione** solleva un nodo e abbassa il suo genitore. Da sinistra a destra si legge sempre $10,20,30,\dots$: l'ordine resta intatto, cambia soltanto chi sta sopra.

## Il formalismo {#formalismo}

::: definizione Albero di ricerca, altezza, equilibrio
Un **albero di ricerca** ha una chiave in ogni nodo. Le chiavi del ramo sinistro sono minori, quelle del ramo destro maggiori, a ogni nodo. L'**altezza** $h$ è il numero di piani, con $h=0$ per l'albero vuoto. È **bilanciato** nel senso di Adelson-Velsky e Landis, o **AVL**, se in ogni nodo le altezze dei due rami differiscono al più di $1$.
:::

Cercare, inserire, trovare il minimo, trovare il successore: ognuna di queste operazioni segue una sola discesa e costa al più $h$ confronti. Leggere tutto in ordine si fa visitando il ramo sinistro, il nodo, il ramo destro.

::: lettura Una rotazione
{"w":440,"h":208,"items":[{"t":"line","p":[100.1,43.5,77.9,68.5],"c":"muted","w":1.6},{"t":"circle","p":[112,30,17],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"y"},{"t":"text","p":[112,35.6],"s":"y","c":"force4","size":16,"parte":"y"},{"t":"circle","p":[66,82,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[66,87.6],"s":"x","c":"force2","size":16,"parte":"x"},{"t":"line","p":[56.1,97.1,32,134],"c":"muted","w":1.6,"parte":"a"},{"t":"poly","pts":[[32,134],[12,196],[52,196]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[32,184],"s":"A","c":"force3","size":15,"parte":"a"},{"t":"line","p":[75.9,97.1,100,134],"c":"muted","w":1.6,"parte":"b"},{"t":"poly","pts":[[100,134],[80,180],[120,180]],"close":true,"c":"force","w":2,"parte":"b"},{"t":"text","p":[100,168],"s":"B","c":"force","size":15,"parte":"b"},{"t":"line","p":[123.9,43.5,158,82],"c":"muted","w":1.6,"parte":"c"},{"t":"poly","pts":[[158,82],[138,128],[178,128]],"close":true,"c":"accent2","w":2,"parte":"c"},{"t":"text","p":[158,116],"s":"C","c":"accent2","size":15,"parte":"c"},{"t":"line","p":[345.9,43.5,368.1,68.5],"c":"muted","w":1.6},{"t":"circle","p":[334,30,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[334,35.6],"s":"x","c":"force2","size":16,"parte":"x"},{"t":"circle","p":[380,82,17],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"y"},{"t":"text","p":[380,87.6],"s":"y","c":"force4","size":16,"parte":"y"},{"t":"line","p":[322.1,43.5,288,82],"c":"muted","w":1.6,"parte":"a"},{"t":"poly","pts":[[288,82],[268,144],[308,144]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[288,132],"s":"A","c":"force3","size":15,"parte":"a"},{"t":"line","p":[370.1,97.1,346,134],"c":"muted","w":1.6,"parte":"b"},{"t":"poly","pts":[[346,134],[326,180],[366,180]],"close":true,"c":"force","w":2,"parte":"b"},{"t":"text","p":[346,168],"s":"B","c":"force","size":15,"parte":"b"},{"t":"line","p":[389.9,97.1,414,134],"c":"muted","w":1.6,"parte":"c"},{"t":"poly","pts":[[414,134],[394,180],[434,180]],"close":true,"c":"accent2","w":2,"parte":"c"},{"t":"text","p":[414,168],"s":"C","c":"accent2","size":15,"parte":"c"},{"t":"arrow","p":[196,58,262,58],"c":"ax","w":2.4},{"t":"text","p":[229,48],"s":"ruota","c":"muted","size":14}]}
---
$$\parte{a}{A}<\parte{x}{x}<\parte{b}{B}<\parte{y}{y}<\parte{c}{C}$$

[x] $x$ : era figlio di $y$ e ne diventa il genitore: sale di un piano
[y] $y$ : scende di un piano e tiene $C$
[b] $B$ : cambia genitore: contiene le chiavi **fra** $x$ e $y$, e quindi può stare a destra di $x$ o a sinistra di $y$
[a] $A$ : sale con $x$: era il ramo troppo lungo
[c] $C$ : scende con $y$
:::

Se il ramo troppo lungo è quello di mezzo, $B$, una rotazione sola lo lascia com'era. Prima si ruota dentro il figlio, poi sul nodo: due rotazioni. Dopo un inserimento basta correggere un solo punto, il più basso squilibrato.

::: legge Altezza di un albero AVL
Un albero AVL con $n$ chiavi ha altezza

$$h<1{,}4405\,\log_2(n+2).$$
:::

Con un milione di chiavi sono al più $28$ piani, contro i $20$ di un albero perfetto. Ogni ricerca e ogni inserimento restano sotto quel numero, qualunque sia l'ordine di arrivo.

| Operazione | Elenco ordinato | Tabella hash | Albero AVL |
|---|---|---|---|
| cercare | $\log_2n$ | $1$ in media | $\log_2n$ |
| inserire | $n$ | $1$ in media | $\log_2n$ |
| successore | $1$ | $n$ | $\log_2n$ |
| chiavi fra due valori | $\log_2n+r$ | $n$ | $\log_2n+r$ |

I numeri sono ordini di grandezza, e $r$ è quante chiavi si restituiscono.

::: approfondimento Origine degli alberi AVL e rosso-neri
Nel $1962$ Georgij Adelson-Velskij ed Evgenij Landis, matematici a Mosca, pubblicarono quattro pagine con la prima struttura che resta equilibrata da sola. Adelson-Velskij cercava anche un modo di far giocare a scacchi una macchina, e pochi anni dopo il programma del suo gruppo vinse una sfida per telegrafo contro uno americano. L'albero AVL è severo, e una cancellazione può costargli una rotazione a ogni piano. Nel $1978$ Leonidas Guibas e Robert Sedgewick descrissero una regola più tollerante, con nodi di due colori. Il rosso fu scelto, ha raccontato Sedgewick, perché era il più bello che uscisse dalla nuova stampante del laboratorio. Gli alberi **rosso-neri** sono oggi dietro le mappe ordinate di C++ e di Java, e nel nucleo di Linux tengono in fila i processi in attesa del loro turno.
:::

## Le dimostrazioni {#dimostrazione}

**La rotazione conserva l'ordine.** Prima: $y$ in alto, con $x$ a sinistra e $C$ a destra; sotto $x$, $A$ e $B$. Le regole dicono $A<x<B$ e tutto questo $<y<C$, cioè $A<x<B<y<C$. Dopo: $x$ in alto con $A$ a sinistra; a destra $y$, con $B$ e $C$. Le regole chieste sono $A<x$, $x<B,y,C$, $B<y<C$: seguono tutte dalla stessa catena. $\square$

**L'albero AVL più magro.** Sia $N(h)$ il minimo numero di nodi con altezza $h$. $N(1)=1$, $N(2)=2$. Per $h\ge3$ c'è la radice, un ramo alto $h-1$, e l'altro alto almeno $h-2$:

$$N(h)=1+N(h-1)+N(h-2).$$

Ponendo $M(h)=N(h)+1$ si ha $M(h)=M(h-1)+M(h-2)$, con $M(1)=2$, $M(2)=3$: sono i numeri di Fibonacci, $M(h)=F_{h+2}$. Quindi $n\ge F_{h+2}-1$.

**L'altezza.** $F_k>\tfrac{\varphi^k}{\sqrt5}-1$ con $\varphi=\tfrac{1+\sqrt5}2$. Allora $n+2>\tfrac{\varphi^{h+2}}{\sqrt5}$, e poiché $\varphi^2>\sqrt5$, $n+2>\varphi^h$. Prendendo i logaritmi, $h<\tfrac{\log_2(n+2)}{\log_2\varphi}$, e $\tfrac1{\log_2\varphi}\approx1{,}4404$. $\square$

## Esempi svolti {#esempi}

::: esempio Doppia rotazione in un albero AVL
In un albero AVL vuoto entrano $30$, $10$, $20$. Che cosa succede? Perché una rotazione sola è inutile?

**La forma.** $30$ in alto, $10$ a sinistra, $20$ a destra di $10$: un gomito. Il ramo sinistro di $30$ è alto $2$, il destro $0$.

**Una sola.** Alzando $10$ si ottiene $10$ in alto, $30$ a destra, $20$ a sinistra di $30$: di nuovo un gomito, dall'altra parte.

**Due.** Prima si alza $20$ sopra $10$: la linea $30,20,10$ è dritta. Poi si alza $20$ sopra $30$. Resta $20$ in cima, con $10$ e $30$ ai lati.
:::

::: esempio Alberi con il rango degli elementi
La classifica deve dire anche **a che posto** è un giocatore. Che cosa si aggiunge ai nodi? Quanto costa tenerlo aggiornato?

**Il dato in più.** Ogni nodo ricorda quanti nodi ha il suo ramo, sé compreso.

**La domanda.** Per sapere quante chiavi sono minori di $k$ si scende verso $k$. Ogni volta che si va a destra si aggiungono il nodo e tutto il suo ramo sinistro. Una discesa sola.

**L'aggiornamento.** Un inserimento aumenta di $1$ i conti lungo la strada percorsa; una rotazione ricalcola due nodi. Il costo resta proporzionale all'altezza.
:::

Il programma costruisce alberi con chiavi in ordine e a caso, con e senza rotazioni, e confronta le altezze con quelle dell'albero perfetto e con il limite dimostrato.

```python Alberi storti e alberi bassi
import random
import sys
from math import ceil, log2

sys.setrecursionlimit(5000)

def h(t):
    return t[3] if t else 0

def nodo(k, s, d):
    return (k, s, d, 1 + max(h(s), h(d)))

def alza_sinistro(t):
    k, (x, a, b, _), c, _ = t
    return nodo(x, a, nodo(k, b, c))

def alza_destro(t):
    k, a, (x, b, c, _), _ = t
    return nodo(x, nodo(k, a, b), c)

def pareggia(t):
    k, s, d, _ = t
    if h(s) > h(d) + 1:
        return alza_sinistro(nodo(k, alza_destro(s) if h(s[2]) > h(s[1]) else s, d))
    if h(d) > h(s) + 1:
        return alza_destro(nodo(k, s, alza_sinistro(d) if h(d[1]) > h(d[2]) else d))
    return t

def metti(t, k, avl):
    if not t:
        return nodo(k, None, None)
    r, s, d, _ = t
    t = nodo(r, metti(s, k, avl), d) if k < r else nodo(r, s, metti(d, k, avl))
    return pareggia(t) if avl else t

def altezza(chiavi, avl):
    t = None
    for k in chiavi:
        t = metti(t, k, avl)
    return h(t)

random.seed(1962)
n = 2000
fila, caso = list(range(n)), random.sample(range(n), n)
print("in ordine:", altezza(fila, False), altezza(fila, True))
print("a caso:", altezza(caso, False), altezza(caso, True))
print("perfetto:", ceil(log2(n + 1)), " limite:", round(1.4405 * log2(n + 2), 2))
>>> uscita
in ordine: 2000 11
a caso: 27 14
perfetto: 11  limite: 15.8
```

Con chiavi in ordine l'albero senza correzioni ha duemila piani, quello con le rotazioni è perfetto. Con chiavi a caso anche il primo se la cava: la sfortuna è rara, e l'ordine è comune.

## Gli errori tipici {#errori}

::: errore Verifica locale della proprietà di ricerca
Un albero in cui ogni figlio sinistro è minore del genitore e ogni destro è maggiore può essere sbagliato: $50$, a sinistra $30$, a destra di $30$ il numero $60$. La regola vale per **tutto il ramo**. Il controllo giusto porta con sé un intervallo di valori ammessi.
:::

::: errore Altezza media con inserimenti ordinati
«In media un albero a caso è basso» è vero per chiavi a caso. Date, numeri di fattura, nomi da un elenco arrivano in ordine. Il caso peggiore qui è il caso quotidiano.
:::

::: errore Albero usato al posto di una tabella hash
Se servono soltanto «c'è?» e «aggiungi», la tabella hash costa meno. L'albero si paga, e si sceglie per l'ordine: successore, intervalli, posizioni.
:::

## Esercizi {#esercizi}

::: esercizio Costruzione e visita di un albero [base]
Inserisci $50,30,70,20,40,60,80$ in un albero senza correzioni. Quanti piani ha? Quali nodi si leggono cercando $60$? E cercando $45$?
>>> soluzione
**La forma.** $50$ in cima; $30$ e $70$; $20,40,60,80$. Tre piani: perfetto.
---
**Le ricerche.** $60$: $50,70,60$. $45$: $50,30,40$, poi il ramo destro di $40$ è vuoto e la chiave manca.
:::

::: esercizio Successore di una chiave [base]
Nell'albero precedente qual è la chiave subito dopo $40$? E dopo $50$? Dai una regola per trovarla senza leggere tutto.
>>> soluzione
**Dopo $50$.** $60$: si va a destra una volta, poi a sinistra finché si può.
---
**Dopo $40$.** $50$. Il ramo destro di $40$ è vuoto: il successore è l'ultimo nodo, scendendo dalla radice, in cui si è girato a **sinistra**.
:::

::: esercizio Rotazioni con chiavi crescenti [medio]
In un albero AVL si inseriscono $1,2,3,4,5,6$. Disegna la forma dopo ogni rotazione. Quante rotazioni in tutto?
>>> soluzione
**Arriva $3$.** $1$ è squilibrato: sale $2$, con $1$ e $3$ ai lati.
---
**Arriva $5$.** $4$ è a destra di $3$, $5$ a destra di $4$. Il punto più basso squilibrato è $3$: sale $4$. Ora $2$ ha a destra $4$, con $3$ e $5$.
---
**Arriva $6$.** Il ramo destro di $2$ è alto $3$, il sinistro $1$. Sale $4$: a sinistra $2$ con $1$ e $3$, a destra $5$ con $6$. Il nodo $3$ ha cambiato genitore. Tre rotazioni in tutto.
:::

::: esercizio Numero minimo di nodi di un albero AVL [medio]
Quanti nodi ha al minimo un albero AVL di altezza $5$? E di altezza $10$? Con mille chiavi, quale altezza massima è possibile? Usa $N(h)=F_{h+2}-1$.
>>> soluzione
**Altezza $5$.** $N$: $1,2,4,7,12$. Dodici nodi, contro i $31$ dell'albero pieno.
---
**Altezza $10$.** $F_{12}=144$: $143$ nodi.
---
**Mille chiavi.** $F_{15}-1=609$, altezza $13$; $F_{16}-1=986$, altezza $14$; $F_{17}-1=1596$ è troppo. Al più $14$ piani, contro i $10$ di un albero perfetto.
:::

::: esercizio Altezza media di un albero casuale [avanzato]
Le chiavi $1,\dots,n$ entrano in ordine casuale in un albero senza correzioni. Dimostra che $j$ è un antenato di $i$ con probabilità $\tfrac1{|i-j|+1}$. Deduci che in media una ricerca legge meno di $2\ln n+3$ nodi. Quanto vale per un milione?
>>> soluzione
**Gli antenati.** Considera le chiavi da $i$ a $j$, estremi compresi: sono $|i-j|+1$. Finché nessuna è entrata, tutte seguirebbero la stessa discesa. La prima che entra le divide. Se è $j$, $i$ finirà sotto di lei. Se è $i$, sarà $i$ sopra $j$. Se è una intermedia, $i$ e $j$ vanno in rami diversi. Quindi $j$ è antenato di $i$ esattamente quando entra per prima, e ognuna ha la stessa probabilità di farlo. $\square$
---
**La media.** I nodi letti cercando $i$ sono lei e i suoi antenati: in media

$$1+\sum_{j\ne i}\frac1{|i-j|+1}<1+2\sum_{k=2}^n\frac1k=2H_n-1<2\ln n+1.$$

Il limite chiesto è rispettato con abbondanza.
---
**Un milione.** $2\ln10^6\approx27{,}6$: meno di $29$ nodi in media, contro i $20$ del caso migliore. $2\ln n=1{,}386\log_2n$: il caso costa circa il $39\%$ in più della perfezione.
:::

## Hai capito? {#domande}

::: domanda Invarianti di una rotazione
Dopo una rotazione che cosa è rimasto uguale?
( ) L'altezza di ogni ramo. | Si ruota proprio per cambiarla.
( ) La radice dell'albero. | Se si ruota in cima, la radice cambia.
(x) L'ordine delle chiavi lette da sinistra a destra. | Cambiano soltanto i rapporti di parentela.
:::

::: domanda Altezza e numero di chiavi
Un albero AVL passa da un milione a un miliardo di chiavi. Quanto cresce il numero massimo di piani?
( ) Raddoppia. | Per raddoppiare servirebbero mille miliardi di chiavi.
(x) Di circa $14$: da $28$ a $42$. | $1{,}44\cdot\log_2 1000\approx14{,}4$.
( ) Di mille volte. | L'altezza segue il logaritmo delle chiavi.
:::

::: domanda Scelta della struttura per un'agenda
Un'agenda elettronica deve aggiungere appuntamenti e mostrare quelli compresi fra due date. Che cosa conviene?
(x) Un albero di ricerca bilanciato. | Si scende alla prima data e si prosegue in ordine.
( ) Una tabella hash con la data come chiave. | L'intervallo obbligherebbe a leggerla tutta.
( ) Un elenco in ordine di inserimento. | Ogni domanda lo scorrerebbe tutto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In un albero di ricerca ogni nodo è una domanda: minori a sinistra, maggiori a destra.
- Ogni operazione costa quanto l'altezza, che senza cura può arrivare a $n$.
- Una rotazione cambia la forma e conserva l'ordine.
- Un albero AVL non supera $1{,}44\log_2(n+2)$ piani.
:::

**Prima di questa lezione**: [Tabelle hash](unit:strutture-dati-2), [Gradi, cammini, alberi](unit:grafi-e-alberi-2). I numeri di Fibonacci sono in [Ricorrenze lineari](unit:induzione-e-ricorrenze-3).

**Dopo questa lezione**: [Mucchi e strutture unisci e trova](unit:strutture-dati-4). Gli alberi larghi, fatti per i dischi, sono in [Indici e piani di esecuzione](unit:basi-di-dati-3).

**Per approfondire**: D. E. Knuth, *The Art of Computer Programming*, volume 3, la sezione sugli alberi bilanciati; R. Sedgewick e K. Wayne, *Algorithms*, il capitolo sulla ricerca.
