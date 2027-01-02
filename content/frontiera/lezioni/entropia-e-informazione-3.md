---
unit: entropia-e-informazione-3
titolo: Codifica senza perdite
sottotitolo: Dai codici che si leggono da soli al limite che nessuna compressione può superare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Codifica di una sorgente sbilanciata
Un sensore trasmette ogni secondo una cifra: $0$ se va tutto bene, $1$ se c'è un'anomalia, che capita una volta su dieci. La batteria si consuma a ogni bit trasmesso. Si può raccontare la stessa storia, senza perdere un solo valore, con metà dei bit?
:::

L'entropia di quel sensore è $0{,}469$ bit al secondo. Se il numero misura davvero l'informazione, dovrebbe esistere un modo di scrivere che ne spende circa altrettanti, e nessuno che ne spende meno. È il primo teorema di Shannon. Questa lezione lo dimostra e costruisce il codice migliore, con un procedimento che si esegue a mano in due minuti e che lavora dentro ogni file compresso.

## L'idea in parole {#idea}

::: idea Parole corte per ciò che capita spesso
Un codice assegna a ogni simbolo una parola di zeri e uni. Per risparmiare si danno parole corte ai simboli frequenti e lunghe a quelli rari. Le parole corte però sono poche e ingombranti: chi usa lo $0$ come parola intera rinuncia a tutte quelle che cominciano per $0$. Comprimere vuol dire spendere bene questo spazio.
:::

Il telegrafo lo aveva capito per esperienza. Nell'alfabeto Morse la lettera E, la più comune in inglese, è un punto solo; la Q ne ha quattro fra punti e linee. Alfred Vail, si racconta, contò i caratteri di piombo nelle cassette di una tipografia per sapere quali lettere fossero più usate.

L'analogia ha due limiti.

- Il Morse usa anche il silenzio fra una lettera e l'altra. Un codice binario ha soltanto due segni, e la fine di ogni parola va riconosciuta dal contenuto.
- Il Morse tratta le lettere una per una. Si guadagna ancora usando i legami fra lettere vicine, per esempio la U che segue quasi sempre la Q.

## L'esperimento guidato {#esperimento}

::: previsione Riconoscimento di un codice prefisso
Quattro simboli, quattro codici possibili. Quale si legge senza ambiguità e senza separatori, appena arriva l'ultima cifra di ogni parola?
( ) $0,\ 1,\ 00,\ 11$
( ) $0,\ 01,\ 011,\ 0111$
(x) $0,\ 10,\ 110,\ 111$
( ) $0,\ 01,\ 10,\ 11$
>>> esito
Nel terzo codice nessuna parola è l'inizio di un'altra: si chiama **prefisso**. Nel primo $00$ può essere un simbolo o due. Nel secondo si legge senza ambiguità, però per chiudere una parola bisogna aspettare lo zero della successiva. Nel quarto $010$ ha due letture.
:::

::: laboratorio entropia
{"p":[4,2,2,1,1]}
---
L'albero mostra il codice migliore per questi pesi. Leggi la parola di ogni simbolo scendendo dalla cima. Quanto manca alla lunghezza media per toccare l'entropia? Cerca pesi che la raggiungano esattamente.
:::

Con i pesi di partenza la lunghezza media è $2{,}2$ e l'entropia $2{,}122$. L'uguaglianza richiede probabilità come $\tfrac12$, $\tfrac14$, $\tfrac18$, perché le parole hanno lunghezze intere e la sorpresa giusta spesso è un numero con la virgola. Ogni foglia in alto occupa molto spazio: abbassare un simbolo raro libera posto per tutti gli altri.

## Il formalismo {#formalismo}

::: definizione Codice prefisso
Un codice è **prefisso** se nessuna parola è l'inizio di un'altra. Le sue parole sono le foglie di un albero binario: a ogni bivio lo $0$ va da una parte e l'$1$ dall'altra. La **lunghezza media** è $L=\sum_ip_i\,\ell_i$.
:::

::: legge Disuguaglianza di Kraft
Esiste un codice prefisso con lunghezze $\ell_1,\dots,\ell_n$ se e soltanto se $\sum_i2^{-\ell_i}\le 1$.
:::

::: lettura Una parola corta costa cara
{"w":420,"h":252,"items":[{"t":"line","p":[200,28,92,88],"c":"force","w":2.6,"parte":"a"},{"t":"text","p":[132.0,61.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[200,28,290,88],"c":"muted","w":2.6},{"t":"text","p":[259.0,61.0],"s":"1","size":16,"c":"muted"},{"t":"line","p":[290,88,220,148],"c":"force2","w":2.6,"parte":"b"},{"t":"text","p":[241.0,121.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[290,88,344,148],"c":"muted","w":2.6},{"t":"text","p":[331.0,121.0],"s":"1","size":16,"c":"muted"},{"t":"line","p":[344,148,302,208],"c":"force3","w":2.6,"parte":"c"},{"t":"text","p":[309.0,181.0],"s":"0","size":16,"c":"muted"},{"t":"line","p":[344,148,384,208],"c":"accent","w":2.6,"parte":"d"},{"t":"text","p":[378.0,181.0],"s":"1","size":16,"c":"muted"},{"t":"circle","p":[200,28,5],"c":"muted"},{"t":"circle","p":[92,88,15],"c":"force","vuoto":true,"parte":"a"},{"t":"text","p":[92,94],"s":"A","size":16,"c":"force","parte":"a"},{"t":"text","p":[92,122],"s":"0","size":15,"c":"force","parte":"a"},{"t":"circle","p":[290,88,5],"c":"muted"},{"t":"circle","p":[220,148,15],"c":"force2","vuoto":true,"parte":"b"},{"t":"text","p":[220,154],"s":"B","size":16,"c":"force2","parte":"b"},{"t":"text","p":[220,182],"s":"10","size":15,"c":"force2","parte":"b"},{"t":"circle","p":[344,148,5],"c":"muted"},{"t":"circle","p":[302,208,15],"c":"force3","vuoto":true,"parte":"c"},{"t":"text","p":[302,214],"s":"C","size":16,"c":"force3","parte":"c"},{"t":"text","p":[302,242],"s":"110","size":15,"c":"force3","parte":"c"},{"t":"circle","p":[384,208,15],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[384,214],"s":"D","size":16,"c":"accent","parte":"d"},{"t":"text","p":[384,242],"s":"111","size":15,"c":"accent","parte":"d"}]}
---
$$\parte{a}{\frac12}+\parte{b}{\frac14}+\parte{c}{\frac18}+\parte{d}{\frac18}=1$$

[a] $\tfrac12$ : la parola $0$ occupa metà di tutto lo spazio
[b] $\tfrac14$ : la parola $10$ ne occupa un quarto
[c] $\tfrac18$ : la parola $110$
[d] $\tfrac18$ : la parola $111$: lo spazio è finito
:::

::: legge Primo teorema di Shannon
Ogni codice prefisso ha $L\ge H(X)$, ed esiste un codice con $L<H(X)+1$. Codificando blocchi di $n$ simboli indipendenti, la spesa per simbolo sta fra $H(X)$ e $H(X)+\tfrac1n$.
:::

Il codice migliore si costruisce con l'**algoritmo di Huffman**.

1. Si scrivono i simboli con le loro probabilità.
2. Si uniscono i due meno probabili in un nodo che porta la somma.
3. Si ripete finché resta un nodo solo: è la cima dell'albero.
4. Si assegna $0$ e $1$ ai due rami di ogni bivio e si leggono le parole.

| Blocchi del sensore | Parole | Bit per simbolo |
|---|---|---|
| $1$ simbolo | $2$ | $1$ |
| $2$ simboli | $4$ | $0{,}645$ |
| $3$ simboli | $8$ | $0{,}533$ |
| $4$ simboli | $16$ | $0{,}493$ |
| limite | infinite | $0{,}469$ |

::: approfondimento Insieme tipico
Mille letture del sensore hanno $2^{1000}$ sequenze possibili. Quelle che si vedono davvero contengono circa cento anomalie, e ciascuna ha probabilità vicina a $2^{-469}$: la legge dei grandi numeri, applicata alla sorpresa media, garantisce che $\tfrac1n\log_2\tfrac1{P(x_1,\dots,x_n)}$ si avvicina a $H$. Le sequenze «tipiche» sono quindi circa $2^{469}$, una parte minuscola del totale, e insieme raccolgono quasi tutta la probabilità. Numerarle richiede circa $469$ cifre. Questa è la ragione profonda del teorema: comprimere significa numerare soltanto ciò che accade. L'osservazione vale per ogni sorgente e prepara il terreno alla teoria dei canali disturbati.
:::

## Le dimostrazioni {#dimostrazione}

**Kraft.** Sia $m$ la lunghezza massima. Una parola lunga $\ell$ ha sotto di sé $2^{m-\ell}$ delle $2^m$ posizioni in fondo all'albero, e parole diverse occupano posizioni diverse, perché nessuna sta sotto un'altra. Quindi $\sum2^{m-\ell_i}\le 2^m$. Viceversa, se la somma è al più $1$, si sistemano le parole dalla più corta alla più lunga, e ogni volta resta posto. $\square$

**Il limite inferiore.** Si pone $q_i=\tfrac{2^{-\ell_i}}{K}$ con $K=\sum2^{-\ell_i}\le 1$. Allora $L-H(X)=\sum p_i\log_2\tfrac{p_i}{q_i}-\log_2K=D(p\,\|\,q)+\log_2\tfrac1K\ge 0$. $\square$

**Il limite superiore.** Si sceglie $\ell_i$ uguale a $\log_2\tfrac1{p_i}$ arrotondato per eccesso. Vale $2^{-\ell_i}\le p_i$, quindi Kraft è soddisfatta, e $\ell_i<\log_2\tfrac1{p_i}+1$ dà $L<H+1$. Per un blocco di $n$ simboli indipendenti l'entropia è $nH$: la spesa è minore di $nH+1$, e dividendo per $n$ si conclude. $\square$

## Esempi svolti {#esempi}

::: esempio Costruzione di un codice di Huffman
Cinque simboli A, B, C, D, E con probabilità $0{,}4$, $0{,}2$, $0{,}2$, $0{,}1$, $0{,}1$.

**Prima unione.** D ed E formano un nodo da $0{,}2$. Restano $0{,}4$, $0{,}2$, $0{,}2$, $0{,}2$.

**Seconda e terza.** B e C formano $0{,}4$. Restano A da $0{,}4$, BC da $0{,}4$, DE da $0{,}2$: si uniscono A e DE in $0{,}6$.

**Le lunghezze.** A, B, C hanno due cifre, D ed E ne hanno tre. $L=0{,}8\cdot2+0{,}2\cdot3=2{,}2$, contro $H=2{,}122$ e contro i $3$ bit di un codice a lunghezza fissa.

**Le parità.** Con altre scelte fra nodi uguali l'albero cambia forma, per esempio A con una cifra sola, e la media resta $2{,}2$.
:::

::: esempio Codifica a blocchi di due letture
Codificare le letture due alla volta.

**Le probabilità.** $00$: $0{,}81$; $01$ e $10$: $0{,}09$ ciascuna; $11$: $0{,}01$.

**Il codice.** Parole di $1$, $2$, $3$ e $3$ cifre.

**La spesa.** $0{,}81+0{,}18+0{,}27+0{,}03=1{,}29$ bit per coppia, $0{,}645$ per lettura. La batteria dura una volta e mezza tanto.
:::

::: esempio Impossibilità della compressione universale
Un programma promette di accorciare qualunque file, senza perdite. Perché mente?

**Il conto.** I file di $n$ bit sono $2^n$. Quelli più corti sono $1+2+\dots+2^{n-1}=2^n-1$: ne manca uno.

**La conseguenza.** Almeno due file finirebbero sullo stesso risultato, e tornare indietro sarebbe impossibile.

**In pratica.** I file reali sono pieni di regolarità e si accorciano molto. Un file già compresso, o cifrato bene, somiglia a cifre casuali: comprimerlo di nuovo lo allunga di qualche byte.
:::

Il programma costruisce le lunghezze di Huffman con una coda e misura la spesa del sensore per blocchi crescenti.

```python Huffman a blocchi
import heapq
from itertools import product
from math import log2, prod

def media(p):
    coda = list(p)
    heapq.heapify(coda)
    spesa = 0
    while len(coda) > 1:
        unione = heapq.heappop(coda) + heapq.heappop(coda)
        spesa += unione        # tutte le parole sotto si allungano di uno
        heapq.heappush(coda, unione)
    return spesa

p = (0.9, 0.1)
for n in range(1, 9):
    blocchi = [prod(b) for b in product(p, repeat=n)]
    print(n, f"{media(blocchi) / n:.4f}")
print("H", f"{sum(x * log2(1 / x) for x in p):.4f}")
>>> uscita
1 1.0000
2 0.6450
3 0.5327
4 0.4926
5 0.4802
6 0.4702
7 0.4743
8 0.4758
H 0.4690
```

La funzione usa un piccolo trucco: ogni unione aggiunge una cifra a tutte le parole sottostanti, quindi la lunghezza media è la somma delle probabilità dei nodi interni. La discesa è irregolare: blocchi da sei fanno meglio di blocchi da sette o da otto, perché le loro probabilità cadono più vicine a potenze di un mezzo. Tutti i valori restano sopra $H$.

## Gli errori tipici {#errori}

::: errore Disuguaglianza di Kraft trascurata
Lunghezze $1$, $2$, $2$, $3$ sembrano convenienti, e $\tfrac12+\tfrac14+\tfrac14+\tfrac18>1$: un codice prefisso così è impossibile. Conviene verificare Kraft prima di cercare le parole.
:::

::: errore Costo della trasmissione del codice
Chi riceve ha bisogno dell'albero, o di un modo per ricostruirlo. Per un messaggio di venti caratteri la descrizione dell'albero può costare più del risparmio.
:::

::: errore Riferimento errato per l'entropia
L'entropia delle singole lettere dell'inglese è poco più di $4$ bit. I programmi migliori scendono sotto i $2$ bit per lettera, perché sfruttano parole e contesto. Il limite riguarda l'entropia della sorgente intera, legami compresi.
:::

## Esercizi {#esercizi}

::: esercizio Decodifica di un messaggio [base]
Con A $=0$, B $=10$, C $=110$, D $=111$, leggi $0101100111$. Quante cifre servirebbero con un codice a lunghezza fissa?
>>> soluzione
**La lettura.** $0\,|\,10\,|\,110\,|\,0\,|\,111$: A, B, C, A, D.
---
**Il confronto.** Dieci cifre in entrambi i casi. Il risparmio compare quando le A sono frequenti; qui sono due su cinque.
:::

::: esercizio Lunghezze compatibili con un codice prefisso [base]
Per quali di questi elenchi di lunghezze esiste un codice prefisso? $(1,2,3,3)$; $(2,2,2,3,3)$; $(1,2,2,3)$; $(2,2,3,3)$. Quale spreca spazio?
>>> soluzione
**Le somme di Kraft.** $1$; $1$; $1{,}125$; $0{,}75$.
---
**La lettura.** Il terzo è impossibile. Il quarto esiste e lascia libero un quarto dell'albero: si può accorciare qualche parola, per esempio fino a $(2,2,2,2)$.
:::

::: esercizio Codice di Huffman per quattro simboli [medio]
Costruisci il codice di Huffman per $0{,}3$, $0{,}3$, $0{,}2$, $0{,}1$, $0{,}1$ e confronta la lunghezza media con l'entropia, $2{,}171$ bit.
>>> soluzione
**Le unioni.** $0{,}1+0{,}1=0{,}2$; $0{,}2+0{,}2=0{,}4$; $0{,}3+0{,}3=0{,}6$; $0{,}4+0{,}6=1$.
---
**La media.** Somma delle unioni: $0{,}2+0{,}4+0{,}6+1=2{,}2$. Lo scarto è $0{,}029$ bit.
---
**Le lunghezze.** $2$, $2$, $2$, $3$, $3$.
:::

::: esercizio Costo di un codice non adatto [medio]
Il codice $0$, $10$, $110$, $111$ è perfetto per probabilità $\tfrac12$, $\tfrac14$, $\tfrac18$, $\tfrac18$. Lo si usa per quattro simboli equiprobabili. Quanto costa? Collega lo spreco alla divergenza.
>>> soluzione
**La spesa.** $\tfrac{1+2+3+3}4=2{,}25$ bit, contro i $2$ necessari.
---
**La divergenza.** Con $p$ uniforme e $q$ la legge del codice, $H(p,q)=2{,}25$ e $D(p\,\|\,q)=0{,}25$: ogni bit di divergenza è un bit scritto in più per simbolo.
:::

::: esercizio Lunghezza dei blocchi per una spesa assegnata [avanzato]
Per il sensore, quale $n$ garantisce una spesa entro $0{,}01$ bit dall'entropia? Quante parole avrebbe la tabella di Huffman? Come si evita di scriverla?
>>> soluzione
**La garanzia.** $\tfrac1n\le 0{,}01$: $n=100$.
---
**La tabella.** $2^{100}\approx 1{,}3\cdot 10^{30}$ parole: impossibile da memorizzare.
---
**L'idea che salva.** Si associa a ogni sequenza un intervallo di $[0,1)$ largo quanto la sua probabilità, dividendo l'intervallo corrente a ogni simbolo. Per indicare un punto dentro un intervallo largo $w$ bastano al più $\log_2\tfrac1w+2$ cifre.
---
**Il risultato.** È la **codifica aritmetica**: lavora un simbolo alla volta, spreca due cifre su tutto il messaggio, e accetta probabilità che cambiano lungo la strada. Per questo si sposa bene con i modelli che prevedono il simbolo successivo.
:::

## Hai capito? {#domande}

::: domanda Limite inferiore della compressione
Una sorgente ha entropia $2{,}1$ bit per simbolo. Qualcuno dice di comprimerla senza perdite a $1{,}8$ bit per simbolo, in media, su messaggi lunghissimi. Che cosa rispondi?
(x) È impossibile, oppure l'entropia è stata calcolata ignorando i legami fra i simboli. | Il limite vale per l'entropia vera della sorgente, che può essere più bassa di quella dei simboli presi uno a uno.
( ) È possibile con un codice di Huffman a blocchi. | I blocchi avvicinano al limite dall'alto, senza passarlo.
( ) È possibile con messaggi più lunghi. | La garanzia vale per ogni lunghezza.
:::

::: domanda Spazio occupato da una parola breve
In un codice prefisso con dieci simboli si usa la parola $1$. Che cosa ne segue?
( ) Il codice è impossibile. | È possibile, purché le altre parole trovino posto.
(x) Tutte le altre parole cominciano per $0$. | La parola $1$ occupa metà dell'albero.
( ) Il codice è il migliore possibile. | Conviene soltanto se quel simbolo ha probabilità alta, circa un mezzo.
:::

::: domanda Compressione ripetuta
Perché comprimere di nuovo un archivio già compresso serve a poco?
( ) Perché il programma riconosce il formato e si ferma. | Il motivo riguarda il contenuto, qualunque sia il programma.
( ) Perché l'informazione è stata eliminata. | La compressione senza perdite conserva tutta l'informazione.
(x) Perché le sue cifre sono quasi equiprobabili e indipendenti. | L'entropia per cifra è già vicina a un bit, il massimo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In un codice prefisso ogni parola è una foglia, e lo spazio totale è $1$.
- La lunghezza media è almeno l'entropia, e può superarla di meno di un bit.
- Huffman unisce ogni volta i due simboli meno probabili.
- A blocchi, o con la codifica aritmetica, ci si avvicina al limite quanto si vuole.
:::

**Prima di questa lezione**: [Entropia, divergenza, informazione](unit:entropia-e-informazione-2).

**Dopo questa lezione**: [Password, modelli, canali di trasmissione](unit:entropia-e-informazione-4); [Riconciliazione e amplificazione della riservatezza](unit:distribuzione-di-chiavi-bb84-3), dove l'entropia conta le cifre da cancellare.

**Per approfondire**: T. M. Cover e J. A. Thomas, *Elements of Information Theory*, i capitoli 3 e 5; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, i capitoli da 4 a 6.
