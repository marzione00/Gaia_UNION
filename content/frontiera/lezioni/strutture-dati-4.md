---
unit: strutture-dati-4
titolo: Mucchi e strutture unisci e trova
sottotitolo: Il più urgente, il gruppo di appartenenza, l'ultimo usato, il prefisso: quattro domande e quattro forme su misura
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Coda con priorità in un pronto soccorso
In un pronto soccorso arrivano persone con urgenze diverse. In ogni momento serve sapere chi è il **più urgente**, e soltanto quello: l'ordine degli altri cambierà ancora. Un elenco ordinato farebbe troppo lavoro, un elenco qualunque troppo poco. C'è una struttura che tiene in ordine quel tanto che basta?
:::

La domanda vale in generale. Una struttura che risponde a tutto paga per tutto. Quando il programma fa **una** domanda sola, conviene una struttura costruita per quella. Questa lezione ne presenta quattro.

## L'idea in parole {#idea}

::: idea Un torneo che ricorda solo il vincitore
Alla fine di un torneo a eliminazione si conosce il campione. Chi sia il secondo resta incerto: potrebbe aver perso al primo turno proprio contro il campione. Le partite hanno prodotto un ordine **parziale**: ognuno è più debole di chi lo ha battuto. Se il campione si ritira, bastano poche partite, lungo la sua strada, per trovare il nuovo.
:::

Il **mucchio**, in inglese *heap*, è questo torneo tenuto sempre aggiornato. In cima il più piccolo, sotto ogni nodo due più grandi, e nessuna promessa fra fratelli.

L'analogia ha due limiti.

- In un torneo le partite si giocano tutte all'inizio. Nel mucchio gli arrivi continuano, e ognuno gioca soltanto contro chi incontra salendo.
- Un giocatore ha una forza che cambia da un giorno all'altro. Qui il confronto dà sempre la stessa risposta, ed è ciò che permette di non rigiocare.

## L'esperimento guidato {#esperimento}

::: previsione Posizione del massimo in un mucchio
In un mucchio con il **minimo** in cima ci sono $15$ numeri diversi, su quattro piani pieni. In quanti posti può trovarsi il numero più grande?
( ) In uno solo, l'ultimo.
( ) In quattordici: ovunque tranne in cima.
(x) In otto.
( ) In due.
>>> esito
Il massimo non può avere figli, che dovrebbero essere più grandi di lui. Sta quindi fra i nodi senza figli, che nell'ultimo piano sono otto, e può stare in uno qualunque di essi. Un mucchio risponde subito «chi è il minimo?» e per il massimo deve guardare metà dei nodi.
:::

::: laboratorio strutture
{"vista":"mucchio","scelte":[{"nome":"arrivi e partenze","mosse":[9,5,7,2,8,"togli",3,"togli"],"passo":8},{"nome":"tutti in salita","mosse":[7,6,5,4,3,2,1],"passo":5},{"nome":"ordinare con il mucchio","mosse":[4,1,3,2,"togli","togli","togli","togli"],"passo":11}]}
---
Guarda insieme l'albero e la fila di caselle: il figlio di sinistra del posto $k$ sta in $2k+1$. Quando si toglie il minimo, chi prende il suo posto, e perché proprio l'ultimo?
:::

Togliendo la cima l'albero deve perdere un nodo, e l'unico che si può togliere senza lasciare buchi è l'ultimo. Lo si mette in cima e lo si fa scendere, scambiandolo ogni volta con il **minore** dei due figli.

## Il formalismo {#formalismo}

::: definizione Mucchio
Un **mucchio** è un array $v$ di lunghezza $n$ in cui $v[k]\le v[2k+1]$ e $v[k]\le v[2k+2]$, ogni volta che quei posti esistono. Si legge come un albero riempito piano per piano, da sinistra a destra.
:::

::: lettura Un albero senza frecce
{"w":384,"h":240,"items":[{"t":"line","p":[136.2,39.5,103.8,66.5],"c":"force3","w":2.4,"parte":"g"},{"t":"line","p":[163.8,39.5,196.2,66.5],"c":"muted","w":1.6},{"t":"line","p":[79.5,92.6,64.5,113.4],"c":"force2","w":2.4,"parte":"f"},{"t":"line","p":[100.5,92.6,115.5,113.4],"c":"force2","w":2.4,"parte":"f"},{"t":"line","p":[200.7,93.4,189.3,112.6],"c":"muted","w":1.6},{"t":"circle","p":[150,28,17],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[150,33.6],"s":"2","c":"force3","size":16,"parte":"g"},{"t":"poly","pts":[[20,172],[66,172],[66,208],[20,208]],"close":true,"c":"force3","w":1.8,"parte":"g"},{"t":"text","p":[43.0,195.95],"s":"2","c":"force3","size":17,"parte":"g"},{"t":"text","p":[43,226],"s":"0","c":"force3","size":13,"parte":"g"},{"t":"circle","p":[90,78,17],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"k"},{"t":"text","p":[90,83.6],"s":"5","c":"force","size":16,"parte":"k"},{"t":"poly","pts":[[66,172],[112,172],[112,208],[66,208]],"close":true,"c":"force","w":1.8,"parte":"k"},{"t":"text","p":[89.0,195.95],"s":"5","c":"force","size":17,"parte":"k"},{"t":"text","p":[89,226],"s":"1","c":"force","size":13,"parte":"k"},{"t":"circle","p":[210,78,17],"c":"muted","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[210,83.6],"s":"3","c":"muted","size":16},{"t":"poly","pts":[[112,172],[158,172],[158,208],[112,208]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[135.0,195.95],"s":"3","c":"muted","size":17},{"t":"text","p":[135,226],"s":"2","c":"muted","size":13},{"t":"circle","p":[54,128,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"f"},{"t":"text","p":[54,133.6],"s":"9","c":"force2","size":16,"parte":"f"},{"t":"poly","pts":[[158,172],[204,172],[204,208],[158,208]],"close":true,"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[181.0,195.95],"s":"9","c":"force2","size":17,"parte":"f"},{"t":"text","p":[181,226],"s":"3","c":"force2","size":13,"parte":"f"},{"t":"circle","p":[126,128,17],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"f"},{"t":"text","p":[126,133.6],"s":"6","c":"force2","size":16,"parte":"f"},{"t":"poly","pts":[[204,172],[250,172],[250,208],[204,208]],"close":true,"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[227.0,195.95],"s":"6","c":"force2","size":17,"parte":"f"},{"t":"text","p":[227,226],"s":"4","c":"force2","size":13,"parte":"f"},{"t":"circle","p":[180,128,17],"c":"muted","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[180,133.6],"s":"8","c":"muted","size":16},{"t":"poly","pts":[[250,172],[296,172],[296,208],[250,208]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[273.0,195.95],"s":"8","c":"muted","size":17},{"t":"text","p":[273,226],"s":"5","c":"muted","size":13},{"t":"text","p":[306,195],"s":"i valori","c":"muted","size":13,"a":"start"},{"t":"text","p":[306,226],"s":"i posti","c":"muted","size":13,"a":"start"}]}
---
$$\parte{g}{\Bigl\lfloor\frac{k-1}2\Bigr\rfloor}\;\longleftarrow\;\parte{k}{k}\;\longrightarrow\;\parte{f}{2k+1,\;2k+2}$$

[k] $k$ : un posto della fila, contando da zero
[g] $\lfloor\tfrac{k-1}2\rfloor$ : il posto del genitore: si calcola, e nessuna freccia va conservata
[f] $2k+1$ : i posti dei due figli
:::

L'albero ha $\lfloor\log_2n\rfloor+1$ piani, sempre: la forma è fissata da $n$. Aggiungere vuol dire mettere in fondo e far salire; togliere il minimo, mettere l'ultimo in cima e far scendere. Entrambe costano al più circa $\log_2n$ scambi.

::: definizione Struttura unisci e trova
Una struttura **unisci e trova** tiene una divisione di $n$ oggetti in gruppi. `trova(x)` dice il rappresentante del gruppo di $x$; `unisci(x, y)` fonde due gruppi. Ogni gruppo è un albero in cui ciascuno indica il proprio genitore e la radice è il rappresentante.
:::

Due accorgimenti lo tengono basso. La radice del gruppo **più piccolo** si appende sotto quella del più grande. Salendo a cercare la radice, ogni nodo incontrato si **riattacca** direttamente a lei.

::: laboratorio strutture
{"vista":"gruppi","nomi":"ABCDEFGH","scelte":[{"nome":"come capita","basso":false,"accorcia":false,"legami":["BA","CB","DC","ED","FE","GF","HG"]},{"nome":"il piccolo sotto il grande","basso":true,"accorcia":false,"legami":["AB","CD","EF","GH","AC","EG","AE","HD"]},{"nome":"accorciando la strada","basso":true,"accorcia":true,"legami":["AB","CD","EF","GH","AC","EG","AE","HD"]}]}
---
Nel primo caso i legami arrivano in fila: quanto è lunga la strada da $A$ alla radice? Negli altri due, quando si uniscono due gruppi di quattro, quanto diventa alto l'albero? L'ultimo legame, fra $H$ e $D$, è inutile: che cosa cambia lo stesso nel terzo caso?
:::

::: legge Altezza degli alberi dei gruppi
Appendendo sempre il gruppo più piccolo sotto il più grande, un nodo dista dalla radice al più $\log_2n$.
:::

Le quattro domande e le loro strutture:

| Domanda | Struttura | Costo |
|---|---|---|
| chi è il minimo? | mucchio | leggere $1$, cambiare $\log_2n$ |
| $x$ e $y$ sono nello stesso gruppo? | unisci e trova | quasi $1$ |
| chi non si usa da più tempo? | tabella hash e lista doppia | $1$ in media |
| quali parole cominciano così? | albero di prefissi | la lunghezza del prefisso |

::: approfondimento Funzione inversa di Ackermann
L'idea dei gruppi collegati alla radice è del $1964$, di Bernard Galler e Michael Fischer. I programmatori aggiunsero presto i due accorgimenti, perché funzionavano benissimo, senza sapere quanto. Ci vollero undici anni. Nel $1975$ Robert Tarjan dimostrò che il costo medio di un'operazione cresce come l'inversa della funzione di Ackermann: una funzione che vale al più $4$ per qualunque numero di oggetti si possa mai mettere in un calcolatore, e che eppure tende all'infinito. Sembrava un difetto della dimostrazione, e qualcuno cercò di abbassarla fino a una costante. Nel $1989$ si provò che è impossibile: nessuna struttura può fare meglio. Un programma di dieci righe nasconde una delle funzioni più lente della matematica.
:::

## Le dimostrazioni {#dimostrazione}

**La cima è il minimo.** Da ogni posto $k>0$ si sale al genitore, che è minore o uguale, e il cui indice è più piccolo. Dopo un numero finito di passi si arriva a $0$: $v[0]\le v[k]$. $\square$

**Far salire ripara tutto.** Dopo aver messo $x$ in fondo l'unica relazione che può mancare è quella fra $x$ e il suo genitore $p$. Se $x<p$ si scambiano. L'altro figlio di quel posto era $\ge p>x$: a posto. Sotto, $p$ ha come figli quelli che prima erano di $x$, e che stavano già sotto $p$. L'unica relazione dubbia è ora un piano più su, e in cima finisce. $\square$

**I gruppi restano bassi.** Un nodo $x$ si allontana dalla radice di un passo soltanto quando il suo gruppo si appende sotto uno grande almeno quanto lui: il gruppo di $x$ almeno raddoppia. Partendo da $1$ e senza superare $n$, può raddoppiare al più $\log_2n$ volte. $\square$

## Esempi svolti {#esempi}

::: esempio Memoria LRU con tempo costante
Un programma tiene in memoria le ultime $100$ pagine viste. Quando ne serve una nuova e il posto è finito, si butta quella che **non si usa da più tempo**. Come si fa in un numero fisso di passi?

**La lista.** Le pagine stanno in una lista con le frecce nei due sensi: in testa l'ultima usata, in coda la più vecchia. Togliere un nodo di cui si ha l'indirizzo cambia due frecce, e così rimetterlo in testa.

**La tabella.** Per avere l'indirizzo, una tabella hash associa a ogni nome il suo nodo.

**Insieme.** La lista da sola saprebbe chi buttare e perderebbe tempo a cercare; la tabella da sola il contrario. Unite, fanno entrambe le cose. Quasi tutte le strutture su misura sono due strutture semplici che si coprono i difetti.
:::

::: esempio Albero dei prefissi
Un telefono deve proporre le parole che cominciano con «ma» fra duecentomila. Che cosa cambia mettendo le parole in un albero in cui ogni freccia è una lettera?

**La discesa.** Dalla radice si segue `m`, poi `a`: due passi. Tutte le parole cercate sono sotto quel nodo.

**Il costo.** Dipende dalla lunghezza di ciò che si è scritto. Il numero di parole nel vocabolario è indifferente.

**In più.** Ogni nodo può ricordare le tre parole più frequenti del suo ramo: la proposta è pronta appena si arriva.
:::

Il programma usa le due strutture della lezione. Con i gruppi costruisce un labirinto: abbatte un muro a caso soltanto se separa due zone ancora divise. Con un mucchio di dieci posti trova i dieci numeri più grandi fra un milione che passano una volta sola.

```python Un labirinto e un podio
import heapq
import random
from math import log

def radice(p, x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x

def labirinto(righe, colonne):
    n = righe * colonne
    p, aperti = list(range(n)), set()
    muri = [(x, x + 1) for x in range(n) if (x + 1) % colonne]
    muri += [(x, x + colonne) for x in range(n - colonne)]
    random.shuffle(muri)
    for a, b in muri:
        ra, rb = radice(p, a), radice(p, b)
        if ra != rb:
            p[ra] = rb
            aperti.add((a, b))
    return aperti

random.seed(1964)
R, C = 6, 15
aperti = labirinto(R, C)
print(" " + "_" * (2 * C - 1))
for r in range(R):
    x = range(r * C, r * C + C)
    print("|" + "".join((" " if (k, k + C) in aperti else "_") + (" " if (k, k + 1) in aperti else "|") for k in x))
print("muri abbattuti:", len(aperti))

n, k, cambi = 1_000_000, 10, 0
podio = []
for _ in range(n):
    x = random.random()
    if len(podio) < k:
        heapq.heappush(podio, x)
    elif x > podio[0]:
        heapq.heapreplace(podio, x)
    else:
        continue
    cambi += 1
print("cambi:", cambi, " attesi:", round(k * (1 + log(n / k))))
>>> uscita
 _____________________________
|_   _| |_    | | |  _ _ _|_  |
|_   _ _   _|_|  _  |   |  _ _|
|    _| |   |_   _|  _|_| | | |
| |_|_  |_| |_ _| |  _   _| | |
| |_   _ _   _     _ _|_ _   _|
|_|_ _ _|_ _|_ _|_ _|_ _ _ _ _|
muri abbattuti: 89
cambi: 146  attesi: 125
```

Novanta stanze, ottantanove muri abbattuti: il labirinto è un albero, e fra due stanze c'è una sola strada. Il podio cambia meno di centocinquanta volte in un milione di arrivi, perché superare i dieci migliori diventa sempre più raro.

## Gli errori tipici {#errori}

::: errore Mucchio letto come elenco ordinato
$[1,5,2,9,6,3]$ è un mucchio, e il terzo elemento è più piccolo del secondo. È garantito soltanto il primo posto. Per avere tutto in ordine bisogna togliere il minimo $n$ volte.
:::

::: errore Mucchio errato per i valori più grandi
Per tenere i dieci **più grandi** serve un mucchio con il **minimo** in cima: è il decimo del podio, quello da battere e da mandare via.
:::

::: errore Separazione di gruppi con unisci e trova
Unisci e trova sa soltanto unire. Se i legami si possono anche rompere serve un'altra struttura, molto più complicata. Prima di sceglierla si controlla se basta leggere gli eventi al contrario: una rottura vista all'indietro è un'unione.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di un mucchio [base]
Quali di queste file sono mucchi con il minimo in cima: $[2,4,3,7,5,9]$; $[2,6,3,7,5,9]$; $[1,1,1]$? Dove sono i figli del posto $2$ nella prima?
>>> soluzione
**La prima.** $2\le4,3$; $4\le7,5$; $3\le9$: sì.
---
**Le altre.** Nella seconda il posto $1$ ha $6$ e un figlio $5$: no. La terza sì, perché la relazione ammette l'uguale.
---
**I figli.** Posti $5$ e $6$: c'è soltanto il primo, con $9$.
:::

::: esercizio Componenti di una rete di legami [base]
Otto persone, e i legami $AB$, $CD$, $BC$, $EF$, $AD$, $GF$. Quanti gruppi restano? Quale legame era inutile? Quanti altri ne servono, al minimo, per unire tutti?
>>> soluzione
**I gruppi.** $\{A,B,C,D\}$, $\{E,F,G\}$, $\{H\}$: tre.
---
**Il legame inutile.** $AD$: quando arriva i due sono già insieme. Infatti $8-5=3$, con cinque unioni vere.
---
**Ne servono.** Due: ogni unione toglie un gruppo.
:::

::: esercizio Politica LRU con tre posti [medio]
Una memoria tiene $3$ pagine e butta quella non usata da più tempo. Arrivano le richieste $A,B,C,A,D,B,A,C$. Quante pagine vanno ricaricate? E con quattro posti?
>>> soluzione
**Con tre.** $A,B,C$ caricate: $3$. $A$ presente. $D$ caccia $B$: $4$. $B$ caccia $C$: $5$. $A$ presente. $C$ caccia $D$: $6$. Sei caricamenti.
---
**Con quattro.** $A,B,C,D$ caricate una volta, tutte le altre richieste trovano la pagina: quattro.
---
**Osservazione.** Con questa regola un posto in più non peggiora mai le cose. Le tre pagine più recenti sono sempre fra le quattro più recenti.
:::

::: esercizio Mediana di un flusso di dati [medio]
I numeri arrivano uno alla volta e a ogni arrivo si vuole la mediana. Descrivi un metodo con due mucchi, uno con il massimo in cima e uno con il minimo. Seguilo su $5,2,9,4,7$.
>>> soluzione
**L'idea.** La metà bassa in un mucchio con il massimo in cima, la metà alta in uno con il minimo. Le grandezze differiscono al più di uno: se si squilibrano, la cima del più grande passa all'altro.
---
**Sull'esempio.** $5$: mediana $5$. $2$: metà $\{2\},\{5\}$, mediana $3{,}5$. $9$: $\{2\},\{5,9\}$, mediana $5$. $4$: $\{2,4\},\{5,9\}$, $4{,}5$. $7$: $\{2,4\},\{5,7,9\}$, $5$.
---
**Il costo.** Al più un numero fisso di operazioni sui mucchi per ogni arrivo, circa $\log_2n$ ciascuna; leggere la mediana è immediato.
:::

::: esercizio Costruzione di un mucchio in tempo lineare [avanzato]
Si parte da un array qualunque di $n$ elementi e, dal posto $\lfloor\tfrac n2\rfloor-1$ fino a $0$, si fa **scendere** ogni elemento. Perché alla fine è un mucchio? Dimostra che gli scambi sono meno di $n$. Quanti possono essere, invece, inserendo gli elementi uno alla volta?
>>> soluzione
**È un mucchio.** Invariante: dopo aver trattato il posto $k$, ogni posto $\ge k$ rispetta la regola con i suoi figli. I posti dalla metà in poi sono senza figli. Quando si tratta $k$ i due rami sotto sono già mucchi, e la discesa ripara l'unica relazione mancante.
---
**Quanti scambi.** Un nodo con sotto di sé $j$ piani scende al più di $j$. Con $n=2^p-1$ i nodi con $j$ piani sotto sono $2^{p-1-j}$:

$$\sum_{j=0}^{p-1}j\,2^{p-1-j}=2^p-p-1<n.$$

Quasi tutti i nodi sono in basso, e scendono poco. Per $n$ qualunque la somma delle altezze resta minore di $n$. $\square$
---
**Uno alla volta.** Con dati in ordine decrescente ognuno sale fino in cima, e chi sta in basso ha la strada più lunga: $\sum_k\lfloor\log_2(k+1)\rfloor\approx n\log_2n-2n$. Con un milione di elementi, circa diciotto milioni di scambi contro meno di uno.
:::

## Hai capito? {#domande}

::: domanda Posizione del secondo minimo
In un mucchio con il minimo in cima e numeri diversi, dove si trova il secondo più piccolo?
(x) Al posto $1$ o al posto $2$. | Il suo genitore è più piccolo di lui, e di più piccoli c'è solo la cima.
( ) Al posto $1$, sempre. | Può essere anche l'altro figlio della cima.
( ) Ovunque tranne in cima. | Più in basso avrebbe almeno due antenati più piccoli.
:::

::: domanda Scelta della struttura per i legami
Si leggono milioni di amicizie, una alla volta, e a volte si chiede se due persone sono collegate da una catena. Quale struttura conviene?
( ) Un mucchio con le persone in ordine di arrivo. | L'ordine di arrivo è estraneo alla domanda.
(x) Unisci e trova. | Ogni amicizia unisce, ogni domanda confronta due radici.
( ) Una visita del grafo a ogni domanda. | Funziona, e rilegge ogni volta gran parte del grafo.
:::

::: domanda Combinazione di tabella e lista
Nella memoria delle ultime pagine, che cosa succede togliendo la tabella hash e tenendo la lista?
( ) Si perde l'ordine di uso. | L'ordine è proprio ciò che la lista conserva.
(x) Per sapere se una pagina è presente si scorre la lista. | La regola resta giusta, il tempo cresce con il numero di pagine.
( ) Niente: la tabella è superflua. | Senza di lei ogni richiesta costa una ricerca.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un mucchio tiene il minimo in cima, dentro un array, e si ripara in $\log_2n$ passi.
- Unisci e trova dice se due oggetti sono nello stesso gruppo, quasi gratis.
- Le strutture su misura uniscono strutture semplici che si coprono i difetti.
- Prima si scrive l'elenco delle operazioni frequenti, poi si sceglie.
:::

**Prima di questa lezione**: [Array, liste, pile e code](unit:strutture-dati-1), [Alberi di ricerca bilanciati](unit:strutture-dati-3).

**Dopo questa lezione**: [Ordinamenti elementari e inversioni](unit:ordinamento-e-ricerca-1). I gruppi servono all'algoritmo di Kruskal, in [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3).

**Per approfondire**: R. Sedgewick e K. Wayne, *Algorithms*, le sezioni su code di priorità e unione di insiemi; T. H. Cormen e altri, *Introduction to Algorithms*, il capitolo sugli insiemi disgiunti.
