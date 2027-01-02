---
unit: memoria-e-cache-3
titolo: Ottimizzazione degli accessi alla memoria
sottotitolo: Cambiare l'ordine dei cicli, lavorare a quadretti, disporre i dati: tre mosse che lasciano uguale il risultato e cambiano il tempo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordine dei cicli in un prodotto di matrici
Il prodotto di due matrici si scrive con tre cicli, uno dentro l'altro. Con matrici $1024\times1024$ la versione dei libri impiega $7{,}15$ secondi su una macchina di prova. Scambiando le ultime due righe `for`, e null'altro, ne impiega $0{,}50$. Le moltiplicazioni sono le stesse, un miliardo abbondante. Come si trova l'ordine buono senza provarli tutti e sei?
:::

Si guarda il ciclo più interno e si chiede, per ogni matrice, come si muove l'indirizzo da un giro al successivo. La risposta è una fra tre: resta fermo, avanza di un posto, salta di una riga intera. Bastano carta e matita.

## L'idea in parole {#idea}

::: idea Fare la spesa con criterio
Ogni viaggio al magazzino riporta una scatola con otto prodotti vicini. Chi compra seguendo l'ordine della lista, un prodotto qua e uno là, fa otto viaggi e butta sette ottavi di ogni scatola. Chi riordina la lista secondo gli scaffali fa un viaggio solo. Gli acquisti sono gli stessi.
:::

Se la lista serve a più ricette, c'è un secondo modo di risparmiare: finire tutto ciò che usa una scatola **prima** di restituirla. È il lavoro a quadretti. Si prende un pezzo piccolo del problema, che stia tutto sulla scrivania, lo si esaurisce, e si passa al seguente.

L'analogia ha due limiti.

- L'ordine della spesa è sempre libero. In un programma alcune operazioni devono aspettare il risultato di altre, e l'ordine si può cambiare soltanto dove nessuna aspetta.
- Chi fa la spesa sa quanto è grande la scrivania. Un programma gira su macchine diverse, e il quadretto giusto per una può essere sbagliato per un'altra.

## L'esperimento guidato {#esperimento}

::: previsione Passi in memoria del ciclo interno
Nel prodotto $c_{ij}=\sum_k a_{ik}b_{kj}$ il ciclo più interno scorre $k$. Le matrici sono scritte riga dopo riga. Quale delle tre viene letta nel modo peggiore?
( ) $c$, perché viene scritta.
( ) $a$, perché $k$ è il suo secondo indice.
(x) $b$, perché $k$ è il suo primo indice.
( ) Tutte allo stesso modo.
>>> esito
Quando $k$ cresce di uno, $c_{ij}$ resta fermo, $a_{ik}$ avanza di un posto lungo la riga, $b_{kj}$ scende alla riga successiva: un salto di una riga intera, e un blocco nuovo a ogni giro. Un miliardo di letture sfortunate, tutte dovute a una matrice sola.
:::

::: laboratorio cache
{"vista":"griglia","lato":16,"byte":8,"scelte":[{"nome":"colonne, cache piccola","ordine":"colonne","blocco":32,"blocchi":8},{"nome":"quadretti, cache piccola","ordine":"quadretti","blocco":32,"blocchi":8},{"nome":"righe, blocchi più grandi","ordine":"righe","blocco":64,"blocchi":4}]}
---
Confronta i primi due esempi: stessa cache, stessi dati. Quanti blocchi servono **contemporaneamente** per finire un quadretto $4\times4$? E per finire una colonna? Riduci i blocchi nella cache e trova il numero minimo con cui i quadretti continuano ad andare bene.
:::

Un quadretto $4\times4$ tocca quattro blocchi, qualunque sia la larghezza della tabella; una colonna ne tocca uno per riga. Il quadretto ha un fabbisogno **fisso**, ed è questo il suo pregio: si sceglie una volta e resta adatto anche quando la tabella cresce.

## Il formalismo {#formalismo}

Sia $B$ il numero di elementi in un blocco e sia $n$ abbastanza grande che una colonna di blocchi non stia nella cache. Ogni giro del ciclo più interno costa, per ciascuna matrice, uno di questi numeri di mancati.

| L'indice più interno è | L'indirizzo | Mancati per giro |
|---|---|---|
| assente | resta fermo | $0$ |
| l'ultimo indice della matrice | avanza di un posto | $1/B$ |
| un altro indice | salta una riga | $1$ |

::: legge Mancati nel prodotto di matrici
Per $c_{ij}\leftarrow c_{ij}+a_{ik}b_{kj}$, sui $n^3$ giri i mancati sono circa:

- con $k$ all'interno, $n^3\big(1+\tfrac1B\big)$: $c$ ferma, $a$ in fila, $b$ a salti;
- con $j$ all'interno, $n^3\cdot\tfrac2B$: $a$ ferma, $b$ e $c$ in fila;
- con $i$ all'interno, $2n^3$: $b$ ferma, $a$ e $c$ a salti.
:::

L'ordine $i,k,j$ è il migliore, e legge le righe come sono scritte. È la **seconda** lettura del prodotto di matrici, quella che combina righe: [Prodotto, inversa, determinante](unit:matrici-e-determinanti-2) la presenta per tutt'altra ragione.

::: lettura Tre strade su una tabella
{"w":420,"h":190,"items":[{"t":"text","p":[72,22],"s":"per righe","c":"force3","size":15,"parte":"r"},{"t":"poly","pts":[[12,34],[72,34],[72,49],[12,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,34],[132,34],[132,49],[72,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,49],[72,49],[72,64],[12,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,49],[132,49],[132,64],[72,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,64],[72,64],[72,79],[12,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,64],[132,64],[132,79],[72,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,79],[72,79],[72,94],[12,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,79],[132,79],[132,94],[72,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,94],[72,94],[72,109],[12,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,94],[132,94],[132,109],[72,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,109],[72,109],[72,124],[12,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,109],[132,109],[132,124],[72,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,124],[72,124],[72,139],[12,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,124],[132,124],[132,139],[72,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[12,139],[72,139],[72,154],[12,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[72,139],[132,139],[132,154],[72,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[19.5,41.5],[34.5,41.5],[49.5,41.5],[64.5,41.5],[79.5,41.5],[94.5,41.5],[109.5,41.5],[124.5,41.5],[19.5,56.5],[34.5,56.5],[49.5,56.5],[64.5,56.5],[79.5,56.5],[94.5,56.5],[109.5,56.5],[124.5,56.5],[19.5,71.5],[34.5,71.5],[49.5,71.5],[64.5,71.5],[79.5,71.5],[94.5,71.5],[109.5,71.5],[124.5,71.5],[19.5,86.5],[34.5,86.5],[49.5,86.5],[64.5,86.5],[79.5,86.5],[94.5,86.5],[109.5,86.5],[124.5,86.5],[19.5,101.5],[34.5,101.5],[49.5,101.5],[64.5,101.5],[79.5,101.5],[94.5,101.5],[109.5,101.5],[124.5,101.5],[19.5,116.5],[34.5,116.5],[49.5,116.5],[64.5,116.5],[79.5,116.5],[94.5,116.5],[109.5,116.5],[124.5,116.5],[19.5,131.5],[34.5,131.5],[49.5,131.5],[64.5,131.5],[79.5,131.5],[94.5,131.5],[109.5,131.5],[124.5,131.5],[19.5,146.5],[34.5,146.5],[49.5,146.5],[64.5,146.5],[79.5,146.5],[94.5,146.5],[109.5,146.5],[124.5,146.5]],"c":"force3","w":2,"parte":"r"},{"t":"circle","p":[19.5,41.5,4],"c":"force3","parte":"r"},{"t":"text","p":[210,22],"s":"per colonne","c":"force4","size":15,"parte":"c"},{"t":"poly","pts":[[150,34],[210,34],[210,49],[150,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,34],[270,34],[270,49],[210,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,49],[210,49],[210,64],[150,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,49],[270,49],[270,64],[210,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,64],[210,64],[210,79],[150,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,64],[270,64],[270,79],[210,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,79],[210,79],[210,94],[150,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,79],[270,79],[270,94],[210,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,94],[210,94],[210,109],[150,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,94],[270,94],[270,109],[210,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,109],[210,109],[210,124],[150,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,109],[270,109],[270,124],[210,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,124],[210,124],[210,139],[150,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,124],[270,124],[270,139],[210,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[150,139],[210,139],[210,154],[150,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[210,139],[270,139],[270,154],[210,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[157.5,41.5],[157.5,56.5],[157.5,71.5],[157.5,86.5],[157.5,101.5],[157.5,116.5],[157.5,131.5],[157.5,146.5],[172.5,41.5],[172.5,56.5],[172.5,71.5],[172.5,86.5],[172.5,101.5],[172.5,116.5],[172.5,131.5],[172.5,146.5],[187.5,41.5],[187.5,56.5],[187.5,71.5],[187.5,86.5],[187.5,101.5],[187.5,116.5],[187.5,131.5],[187.5,146.5],[202.5,41.5],[202.5,56.5],[202.5,71.5],[202.5,86.5],[202.5,101.5],[202.5,116.5],[202.5,131.5],[202.5,146.5],[217.5,41.5],[217.5,56.5],[217.5,71.5],[217.5,86.5],[217.5,101.5],[217.5,116.5],[217.5,131.5],[217.5,146.5],[232.5,41.5],[232.5,56.5],[232.5,71.5],[232.5,86.5],[232.5,101.5],[232.5,116.5],[232.5,131.5],[232.5,146.5],[247.5,41.5],[247.5,56.5],[247.5,71.5],[247.5,86.5],[247.5,101.5],[247.5,116.5],[247.5,131.5],[247.5,146.5],[262.5,41.5],[262.5,56.5],[262.5,71.5],[262.5,86.5],[262.5,101.5],[262.5,116.5],[262.5,131.5],[262.5,146.5]],"c":"force4","w":2,"parte":"c"},{"t":"circle","p":[157.5,41.5,4],"c":"force4","parte":"c"},{"t":"text","p":[348,22],"s":"a quadretti","c":"force2","size":15,"parte":"q"},{"t":"poly","pts":[[288,34],[348,34],[348,49],[288,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,34],[408,34],[408,49],[348,49]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,49],[348,49],[348,64],[288,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,49],[408,49],[408,64],[348,64]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,64],[348,64],[348,79],[288,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,64],[408,64],[408,79],[348,79]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,79],[348,79],[348,94],[288,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,79],[408,79],[408,94],[348,94]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,94],[348,94],[348,109],[288,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,94],[408,94],[408,109],[348,109]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,109],[348,109],[348,124],[288,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,109],[408,109],[408,124],[348,124]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,124],[348,124],[348,139],[288,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,124],[408,124],[408,139],[348,139]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[288,139],[348,139],[348,154],[288,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[348,139],[408,139],[408,154],[348,154]],"close":true,"c":"muted","w":1},{"t":"poly","pts":[[295.5,41.5],[310.5,41.5],[325.5,41.5],[340.5,41.5],[295.5,56.5],[310.5,56.5],[325.5,56.5],[340.5,56.5],[295.5,71.5],[310.5,71.5],[325.5,71.5],[340.5,71.5],[295.5,86.5],[310.5,86.5],[325.5,86.5],[340.5,86.5],[355.5,41.5],[370.5,41.5],[385.5,41.5],[400.5,41.5],[355.5,56.5],[370.5,56.5],[385.5,56.5],[400.5,56.5],[355.5,71.5],[370.5,71.5],[385.5,71.5],[400.5,71.5],[355.5,86.5],[370.5,86.5],[385.5,86.5],[400.5,86.5],[295.5,101.5],[310.5,101.5],[325.5,101.5],[340.5,101.5],[295.5,116.5],[310.5,116.5],[325.5,116.5],[340.5,116.5],[295.5,131.5],[310.5,131.5],[325.5,131.5],[340.5,131.5],[295.5,146.5],[310.5,146.5],[325.5,146.5],[340.5,146.5],[355.5,101.5],[370.5,101.5],[385.5,101.5],[400.5,101.5],[355.5,116.5],[370.5,116.5],[385.5,116.5],[400.5,116.5],[355.5,131.5],[370.5,131.5],[385.5,131.5],[400.5,131.5],[355.5,146.5],[370.5,146.5],[385.5,146.5],[400.5,146.5]],"c":"force2","w":2,"parte":"q"},{"t":"circle","p":[295.5,41.5,4],"c":"force2","parte":"q"},{"t":"text","p":[210,178],"s":"ogni rettangolo è un blocco: quattro valori vicini","c":"muted","size":14}]}
---
$$\parte{r}{\tfrac{n^2}{B}}\qquad\parte{c}{n^2}\qquad\parte{q}{\tfrac{n^2}{B}\;\text{con}\;q\;\text{blocchi}}$$

[r] $\tfrac{n^2}B$ : per righe: ogni blocco si carica una volta e si esaurisce subito
[c] $n^2$ : per colonne: un blocco nuovo a ogni passo, se la cache ne tiene meno di $n$
[q] $q$ : a quadretti di lato $q$: come per righe, e in più si resta **vicini in entrambe le direzioni**, che serve quando un'altra matrice è letta per colonne
:::

::: legge Algoritmo a blocchi
Si dividono le matrici in quadretti $q\times q$ e si esegue il prodotto quadretto per quadretto, con sei cicli. Se tre quadretti stanno insieme nella cache, $3q^2\le Z$ elementi, i mancati sono al più $\dfrac{3n^3}{qB}$.
:::

Rispetto all'ordine $i,k,j$ si guadagna un fattore vicino a $q$. Le librerie di calcolo usano quadretti dentro quadretti, uno per ogni piano di cache.

**Disporre i dati.** L'altra metà del lavoro è scegliere che cosa mettere vicino a che cosa. Un elenco di particelle si può scrivere una particella dopo l'altra, con posizione, velocità, massa e nome, oppure con tutte le posizioni di fila, poi tutte le velocità. Se un calcolo usa soltanto le posizioni, la seconda disposizione riempie i blocchi di dati utili.

::: approfondimento Algoritmi indipendenti dalla cache
Scegliere $q$ richiede di sapere quanto è grande la cache, e i piani sono tre. Un'idea di fine anni Novanta aggira il problema. Si divide la matrice in quattro parti, e per ciascuna si ripete, finché i pezzi sono minuscoli. A un certo punto della discesa i pezzi stanno in L3, più giù in L2, più giù ancora in L1: a ogni piano tocca il suo quadretto, e il programma ignora quale sia. Il numero di mancati è dello stesso ordine di quello ottenuto con il $q$ migliore, su **ogni** cache. Questi algoritmi si dicono ignari della cache, e la ricorsione, che di solito si studia per la sua eleganza, qui vince per ragioni pratiche.
:::

## Le dimostrazioni {#dimostrazione}

**I quadretti.** Il prodotto a quadretti esegue $(n/q)^3$ prodotti piccoli. Per ognuno servono tre quadretti da $q^2$ elementi. Con $q$ multiplo di $B$ e matrici che cominciano all'inizio di un blocco, ciascuno occupa $q^2/B$ blocchi. Se tutti e tre stanno in cache, ogni blocco si carica al più una volta per prodotto piccolo. In tutto $\big(\tfrac nq\big)^3\cdot\tfrac{3q^2}B=\tfrac{3n^3}{qB}$. $\square$

**Quando è lecito scambiare due cicli.** Lo scambio cambia l'ordine dei giri e lascia lo stesso insieme di operazioni. Il risultato resta uguale se, ogni volta che un giro usa un valore scritto da un altro, l'ordine fra quei due è conservato. Nel prodotto ogni $c_{ij}$ è una somma, e riordinarne gli addendi la lascia invariata: tutti e sei gli ordini sono corretti. In virgola mobile cambiano le ultime cifre. $\square$

## Esempi svolti {#esempi}

::: esempio Trasposizione a blocchi
Si copia $a_{ij}$ in $b_{ji}$ per una matrice $32\times32$. Un blocco tiene $8$ elementi e la cache $16$ blocchi. Quanti mancati ci sono?

**In modo diretto.** $a$ si legge in fila: $1024/8=128$ mancati. $b$ si scrive a salti: scendere una sua colonna tocca $32$ blocchi, troppi, e tutte le $1024$ scritture mancano. In tutto $1152$. Scambiare i cicli sposta il guaio da $b$ ad $a$.

**A quadretti $8\times8$.** Servono insieme $8$ blocchi di $a$ e $8$ di $b$: sedici, ci stanno. Ogni blocco si carica una volta: $128+128=256$ mancati, quattro volte e mezzo di meno.
:::

::: esempio Strutture di vettori e vettori di strutture
Una particella occupa $64$ byte: tre coordinate, tre velocità, massa e un codice, da $8$ byte ciascuno. Si somma la prima coordinata di un milione di particelle.

**Una dopo l'altra.** Ogni particella riempie un blocco, e se ne usano $8$ byte su $64$: un milione di mancati.

**Coordinate separate.** Otto valori utili per blocco: $125\,000$ mancati. Se invece il calcolo usasse sempre tutti i campi di una particella presa a caso, la prima disposizione sarebbe la migliore.
:::

Il programma conta i mancati del prodotto per tre ordini dei cicli e per tre quadretti, con matrici $32\times32$, blocchi da $8$ elementi e una cache da $32$ blocchi.

```python Un prodotto, sei strade
from collections import OrderedDict

n, B, BLOCCHI = 32, 8, 32

def mancati(giri):
    cache, m = OrderedDict(), 0
    for i, j, k in giri:
        for x in (i * n + k, n * n + k * n + j, 2 * n * n + i * n + j):
            b = x // B
            if b in cache:
                cache.move_to_end(b)
                continue
            m += 1
            cache[b] = True
            if len(cache) > BLOCCHI:
                cache.popitem(last=False)
    return m

R = range(n)
print("i j k", mancati((i, j, k) for i in R for j in R for k in R))
print("i k j", mancati((i, j, k) for i in R for k in R for j in R))
print("j k i", mancati((i, j, k) for j in R for k in R for i in R))
for q in (4, 8, 16):
    Q = range(0, n, q)
    giri = ((i, j, k) for a in Q for b in Q for c in Q
            for i in range(a, a + q) for k in range(b, b + q) for j in range(c, c + q))
    print("quadretti", q, mancati(giri), "al più", 3 * n**3 // (q * B))
>>> uscita
i j k 33024
i k j 4352
j k i 66560
quadretti 4 2176 al più 3072
quadretti 8 1152 al più 1536
quadretti 16 4608 al più 768
```

Le formule trovano conferma: $n^3=32\,768$, e i tre ordini stanno vicino a $1$, $\tfrac18$ e $2$ volte quel numero, perché alcune righe restano in cache più a lungo di quanto la stima prudente conceda. Con $q=16$ tre quadretti sono $96$ blocchi, la cache ne ha $32$, la condizione cade e i mancati superano la stima.

## Gli errori tipici {#errori}

::: errore Ottimizzazione di dati già in cache
Con matrici $30\times30$ tutto sta in L1 e l'ordine dei cicli è quasi indifferente. I quadretti aggiungono soltanto complicazioni. Prima si confronta la grandezza dei dati con quella della cache.
:::

::: errore Scambio di cicli dipendenti
In `a[i][j] = a[i-1][j+1] + 1` il giro $(i,j)$ usa un valore scritto dal giro $(i-1,j+1)$. Con $i$ all'esterno quel giro viene prima. Con $j$ all'esterno verrebbe dopo, e il risultato cambierebbe. Lo scambio è vietato.
:::

::: errore Blocco grande quanto la cache
Riempire la cache fino all'orlo lascia fuori tutto il resto: variabili, istruzioni di altri programmi, blocchi mandati nello stesso insieme. In pratica si sceglie un quadretto più piccolo del limite e si misura.
:::

## Esercizi {#esercizi}

::: esercizio Riordino di un ciclo su una tabella [base]
Una tabella `t[1000][500]` di numeri da $8$ byte è sommata con `for (j…) for (i…) s += t[i][j]`. Che cosa va cambiato? Da quanti mancati a quanti si passa, con blocchi da $64$ byte e una cache da $512$ blocchi?
>>> soluzione
**Il cambio.** Si scambiano i cicli, con $i$ all'esterno. È una somma, quindi è lecito.
---
**Prima.** Una colonna tocca $1000$ blocchi, più di $512$: mancano tutte le $500\,000$ letture.
---
**Dopo.** Otto numeri per blocco: $62\,500$.
:::

::: esercizio Allineamento e spazio inutilizzato [base]
In C un campo da $8$ byte deve cominciare a un indirizzo multiplo di $8$, e la struttura intera ha lunghezza multipla di $8$. Quanto occupa una struttura con i campi, nell'ordine, `char`, `long`, `char`? E mettendo prima `long`? Quante ne entrano in un blocco da $64$ byte nei due casi?
>>> soluzione
**Il primo ordine.** $1$ byte e $7$ vuoti, poi $8$, poi $1$ e $7$ vuoti: $24$ byte.
---
**Il secondo.** $8$, poi $1$ e $1$, poi $6$ vuoti: $16$ byte.
---
**In un blocco.** $2$ intere nel primo caso, $4$ nel secondo.
:::

::: esercizio Fusione di due cicli [medio]
Un programma scorre un vettore di $10^7$ numeri da $8$ byte per trovarne il massimo, poi lo riscorre per trovarne il minimo. La cache tiene un megabyte. Quanti mancati risparmia una passata sola? E se il secondo calcolo avesse bisogno del massimo già trovato?
>>> soluzione
**Il conto.** Il vettore è di $80$ MB: alla seconda passata l'inizio è già uscito. Ogni passata costa $80\cdot10^6/64=1{,}25\cdot10^6$ mancati, e unendole se ne risparmia la metà.
---
**Con la dipendenza.** Il massimo si conosce soltanto alla fine della prima passata: per esempio, sottrarlo a ogni elemento ne richiede una seconda.
:::

::: esercizio Aggiornamento di una griglia [medio]
Una simulazione aggiorna ogni punto di una griglia $n\times n$ con la media dei quattro vicini, leggendo da una griglia vecchia e scrivendo in una nuova, per righe. Quante righe della vecchia devono stare in cache perché ogni blocco si carichi una volta sola? Quanti mancati ci sono allora per punto?
>>> soluzione
**Le righe.** Il punto $(i,j)$ usa le righe $i-1$, $i$, $i+1$. Una riga serve per tre valori consecutivi di $i$: ne devono restare tre, più quella che si sta scrivendo.
---
**I mancati.** Per ogni punto entra un elemento nuovo della vecchia, quello della riga $i+1$, e uno della nuova: $\tfrac2B$.
---
**Se le righe sono troppo lunghe.** Si lavora a strisce verticali, larghe quanto basta perché tre pezzi di riga ci stiano.
:::

::: esercizio Dimensione ottimale del blocco [avanzato]
Con una cache da $Z$ elementi, scegli $q$ per rendere minima la stima $\tfrac{3n^3}{qB}$. Quanti mancati risultano? Se la cache quadruplica, di quanto calano? Confronta con ciò che accade all'ordine $i,k,j$.
>>> soluzione
**La scelta.** La stima cala al crescere di $q$, e il vincolo è $3q^2\le Z$: conviene $q=\sqrt{Z/3}$.
---
**Il risultato.** $\dfrac{3\sqrt3\,n^3}{B\sqrt Z}$.
---
**Cache quadrupla.** $\sqrt{4Z}=2\sqrt Z$: i mancati si dimezzano. L'ordine $i,k,j$ resta a $\tfrac{2n^3}B$ finché la matrice intera non entra, e la cache in più gli è inutile. Si dimostra che nessun riordinamento dei $n^3$ prodotti fa meglio dell'ordine di grandezza $\tfrac{n^3}{B\sqrt Z}$. $\square$
:::

## Hai capito? {#domande}

::: domanda Invarianti dello scambio di cicli
Scambiando due cicli di un prodotto di matrici, quale di queste quantità cambia?
( ) Il valore di $c_{ij}$ con numeri interi. | Una somma di interi è indifferente all'ordine.
(x) Il numero di blocchi caricati dalla memoria. | Dipende da come si muovono gli indirizzi.
( ) Il numero di moltiplicazioni. | Resta $n^3$ in ogni ordine.
:::

::: domanda Blocco superiore alla cache
Raddoppiando il lato del quadretto, tre quadretti escono dalla cache. Che cosa ci si aspetta?
( ) Nulla cambia. | Il vantaggio viene proprio dal riuso dentro la cache.
( ) I mancati si dimezzano, come dice la formula. | La formula vale soltanto se i tre quadretti ci stanno.
(x) I mancati aumentano molto. | I blocchi escono prima di essere riusati.
:::

::: domanda Disposizione di un archivio di clienti
Un programma apre un cliente alla volta, scelto dall'utente, e ne mostra tutti i dati. Quale disposizione conviene?
( ) Un elenco per ogni campo. | Aiuta quando un calcolo usa un campo solo di tutti i clienti.
( ) È indifferente. | Cambia il numero di blocchi da caricare a ogni richiesta.
(x) Tutti i campi di un cliente vicini. | I dati usati insieme stanno negli stessi blocchi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si guarda l'indice più interno: fermo $0$, in fila $1/B$, a salti $1$.
- Nel prodotto di matrici l'ordine buono è $i,k,j$.
- A quadretti con $3q^2\le Z$ i mancati scendono a $3n^3/(qB)$.
- Ciò che si usa insieme va scritto vicino.
:::

**Prima di questa lezione**: [Blocchi, insiemi, etichette](unit:memoria-e-cache-2).

**Dopo questa lezione**: [Memoria e limiti di prestazione](unit:memoria-e-cache-4).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 6; U. Drepper, *What Every Programmer Should Know About Memory*, 2007.
