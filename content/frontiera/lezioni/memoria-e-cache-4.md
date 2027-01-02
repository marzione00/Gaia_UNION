---
unit: memoria-e-cache-4
titolo: Memoria e limiti di prestazione
sottotitolo: Elenchi, ricerche e ordinamenti misurati in viaggi, dalla cache fino ai dischi con migliaia di miliardi di byte
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Vettore contiguo e lista concatenata
Dieci milioni di numeri si possono conservare in fila, uno accanto all'altro, oppure in una catena: ogni numero sta dove capita e porta con sé l'indirizzo del successivo. Sommarli richiede in entrambi i casi dieci milioni di passi. Su una macchina di prova il primo elenco costa $0{,}6$ nanosecondi per numero, il secondo $162$. Un conteggio delle operazioni li dichiarerebbe uguali. Che cosa bisogna contare?
:::

Vanno contati i **viaggi**, cioè i blocchi spostati da un piano all'altro. È un modo di misurare gli algoritmi nato per i dischi, quando un viaggio durava un centesimo di secondo, e che oggi serve a ogni piano della memoria.

## L'idea in parole {#idea}

::: idea Pagare il viaggio, regalare la visita
Immagina una biblioteca in cui consultare un libro è gratis e ogni richiesta al magazzino costa un euro, con una scatola da cento libri per volta. Chi legge i libri in fila paga un centesimo a libro. Chi segue i rimandi da un libro all'altro, sparsi ovunque, paga un euro ciascuno. Chi cerca un titolo in un catalogo ordinato può scegliere: aprire il catalogo a metà, poi a metà della metà, pagando una scatola per ogni salto, oppure usare un indice fatto apposta, in cui una sola scatola contiene cento cartelli stradali.
:::

La lezione è sempre la stessa: ogni viaggio deve portare quante più informazioni utili è possibile.

L'analogia ha due limiti.

- In biblioteca la consultazione è gratis davvero. In un computer i calcoli costano poco, e per problemi piccoli tornano a contare più dei viaggi.
- Qui c'è un magazzino solo. Le macchine vere ne hanno quattro o cinque uno dietro l'altro, con scatole e prezzi diversi.

## L'esperimento guidato {#esperimento}

::: previsione Ricerca in un archivio su disco
Un miliardo di numeri ordinati sta su un disco, in blocchi da $512$ numeri. Dimezzando ogni volta l'intervallo servono circa trenta confronti. Con un indice in cui ogni blocco contiene $512$ cartelli, quanti blocchi si leggono?
( ) $30$, uno per confronto.
(x) $4$
( ) $512$
( ) $15$
>>> esito
Un blocco con $512$ cartelli divide gli elementi in $513$ gruppi, e se ne sceglie uno. Dopo quattro scelte si distinguono $513^4$ elementi, quasi settanta miliardi. Tre sarebbero pochi: $513^3\approx1{,}35\cdot10^8$. I confronti dentro ogni blocco sono sempre una trentina in tutto, e sono gratis.
:::

::: laboratorio cache
{"vista":"accessi","blocco":16,"bit":8,"politica":"lru","insiemi":1,"vie":4,"scelte":[{"nome":"scorrere in fila","indirizzi":[0,4,8,12,16,20,24,28,32,36]},{"nome":"cercare dimezzando","indirizzi":[124,60,28,12,20,124,188,220,204,196,200]},{"nome":"una catena sparsa","indirizzi":[0,144,32,208,80,176,16,112]}]}
---
Il secondo esempio cerca due numeri in un elenco di $64$: ogni indirizzo è il centro dell'intervallo rimasto. Quando compaiono le prime letture a segno, e perché proprio lì? Nel terzo, cambia «Posti per blocco»: serve a qualcosa?
:::

Dimezzando si salta lontano, e un blocco nuovo serve a ogni passo; soltanto gli ultimi confronti cadono nello stesso blocco. Dalla catena sparsa nessuna disposizione della cache può salvare: sono tutte prime visite.

## Il formalismo {#formalismo}

::: definizione Modello di memoria a due livelli
Una memoria interna contiene $M$ elementi, una esterna quanti se ne vuole. I dati passano dall'una all'altra a blocchi di $B$ elementi. Il **costo** di un algoritmo è il numero di blocchi trasferiti; i calcoli in memoria interna sono gratuiti.
:::

Il modello si applica a ogni coppia di piani: L1 e L2, memoria e disco, disco e rete. Cambiano soltanto $M$ e $B$.

| Problema su $N$ elementi | Operazioni | Viaggi |
|---|---|---|
| scorrere in fila | $N$ | $N/B$ |
| seguire una catena sparsa | $N$ | $N$ |
| cercare dimezzando | $\log_2N$ | circa $\log_2(N/B)$ |
| cercare con un indice a blocchi | $\log_2N$ | circa $\log_{B+1}N$ |
| ordinare | circa $N\log_2N$ | circa $\dfrac{2N}B\Big(1+\log_{M/B}\dfrac NM\Big)$ |

**Ordinare ciò che non ci sta.** Si leggono $M$ elementi per volta, si ordinano in memoria e si riscrivono: si ottengono $N/M$ pezzi ordinati, detti **corse**. Poi si fondono. Di ogni corsa basta tenere in memoria un blocco: il più piccolo elemento rimasto è in testa a una di loro. Quando un blocco finisce si carica il seguente della stessa corsa.

::: lettura Fondere pezzi già ordinati
{"w":420,"h":172,"items":[{"t":"text","p":[14,22],"s":"sul disco: pezzi già in ordine","c":"force","size":14,"a":"start","parte":"d"},{"t":"poly","pts":[[14,34],[48,34],[48,66],[14,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,55.95],"s":"2","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,34],[82,34],[82,66],[48,66]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,55.95],"s":"7","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,34],[116,34],[116,66],[82,66]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,55.95],"s":"9","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,50,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[14,78],[48,78],[48,110],[14,110]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,99.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,78],[82,78],[82,110],[48,110]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,99.95],"s":"4","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,78],[116,78],[116,110],[82,110]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,99.95],"s":"8","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,94,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[14,122],[48,122],[48,154],[14,154]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[31.0,143.95],"s":"3","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[48,122],[82,122],[82,154],[48,154]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[65.0,143.95],"s":"5","c":"force","size":17,"parte":"d"},{"t":"poly","pts":[[82,122],[116,122],[116,154],[82,154]],"close":true,"c":"force","w":1.8,"parte":"d"},{"t":"text","p":[99.0,143.95],"s":"6","c":"force","size":17,"parte":"d"},{"t":"arrow","p":[118,138,196,98],"c":"force2","w":1.8,"parte":"t"},{"t":"poly","pts":[[200,72],[290,72],[290,124],[200,124]],"close":true,"c":"force2","w":2.4,"parte":"m"},{"t":"text","p":[245,94],"s":"memoria","c":"force2","size":14,"parte":"m"},{"t":"text","p":[245,113],"s":"il minimo","c":"force2","size":13,"parte":"m"},{"t":"arrow","p":[292,98,330,98],"c":"force3","w":2.2,"parte":"u"},{"t":"poly","pts":[[334,82],[360,82],[360,114],[334,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[347.0,103.6],"s":"1","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[360,82],[386,82],[386,114],[360,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[373.0,103.6],"s":"2","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[386,82],[412,82],[412,114],[386,114]],"close":true,"c":"force3","w":1.8,"parte":"u"},{"t":"text","p":[399.0,103.6],"s":"3","c":"force3","size":16,"parte":"u"},{"t":"text","p":[373,134],"s":"in ordine","c":"force3","size":14,"parte":"u"}]}
---
$$\parte{d}{\tfrac NM\;\text{corse}}\;\to\;\parte{m}{\min}\big(\parte{t}{2,1,3}\big)=1\;\to\;\parte{u}{1,2,3,\dots}$$

[d] $\tfrac NM$ : le corse sul disco, ciascuna in ordine crescente
[t] $2,1,3$ : le teste delle corse: il minimo di tutti è per forza uno di questi
[m] $\min$ : in memoria si confrontano soltanto le teste
[u] $1,2,3$ : l'uscita, scritta a blocchi interi
:::

In un passaggio si fondono circa $M/B$ corse insieme. Con memorie da gigabyte e blocchi da pochi megabyte sono migliaia, e un passaggio basta quasi sempre: i dati si leggono due volte e si scrivono due volte, qualunque sia la loro grandezza.

::: approfondimento Energia dei trasferimenti di memoria
Spostare un dato costa più energia che usarlo. Secondo una stima molto citata di Mark Horowitz, del 2014, sommare due interi di $32$ bit consuma circa $0{,}1$ picojoule, leggerli dalla cache più vicina qualche decina di volte tanto, leggerli dalla memoria principale migliaia di volte tanto. La gran parte dell'elettricità di un calcolo scientifico, o dell'addestramento di una rete neurale, serve a trasportare numeri. Da qui nascono i circuiti che mettono la memoria sopra il processore, incollata a strati, e quelli che fanno i conti dentro la memoria. Un algoritmo con meno viaggi è più veloce e consuma di meno, e per una volta i due obiettivi vanno d'accordo.
:::

## Le dimostrazioni {#dimostrazione}

**La fusione è corretta.** Le corse sono ordinate, quindi la testa di ciascuna è il suo elemento più piccolo. Il minimo fra le teste è il minimo di tutti gli elementi rimasti. Lo si scrive, la sua corsa avanza, e la proprietà si conserva. Ogni elemento scritto è maggiore o uguale al precedente, che era il minimo di un insieme più grande. $\square$

**Cercando per confronti, meno viaggi di così è impossibile.** All'inizio i posti possibili sono $N$. Un blocco porta $B$ elementi, e confrontandoli con quello cercato si scopre in quale dei $B+1$ intervalli cade: uno di loro contiene almeno una frazione $\tfrac1{B+1}$ dei posti rimasti, e nel caso peggiore è quello giusto. Dopo $v$ viaggi restano possibili almeno $N/(B+1)^v$ posti. Per arrivare a uno solo serve $v\ge\log_{B+1}N$. L'indice a blocchi raggiunge questo limite. $\square$

## Esempi svolti {#esempi}

::: esempio Indice ad albero per un miliardo di schede
Le schede sono ordinate per numero su un disco che consegna un blocco qualunque in $0{,}1$ ms. Quanto dura una ricerca dimezzando, e quanto con un indice da $512$ cartelli per blocco?

**Dimezzando.** $\log_2(10^9/512)\approx21$ viaggi: $2{,}1$ ms.

**Con l'indice.** Quattro viaggi, $0{,}4$ ms. I due piani più alti dell'indice hanno poche centinaia di blocchi e restano sempre in memoria: i viaggi veri sono due.

**Al secondo.** Un programma solo passa da $480$ a $5000$ ricerche al secondo, con lo stesso disco.
:::

::: esempio Ordinamento esterno di un terabyte
Un file da $10^{12}$ byte va ordinato con $16$ GiB di memoria e blocchi da $4$ MiB. Il disco legge e scrive $2$ GB al secondo. Quanto tempo serve?

**Le corse.** $10^{12}/(16\cdot2^{30})\approx58{,}2$: ne servono $59$.

**La fusione.** In memoria stanno $4096$ blocchi, molti più di $59$: un passaggio solo.

**Il tempo.** Due letture e due scritture del file: $4\cdot10^{12}/(2\cdot10^9)=2000$ secondi, poco più di mezz'ora. Con letture sparse da $0{,}1$ ms, una per ogni elemento da $100$ byte, dieci miliardi di letture richiederebbero undici giorni.
:::

Il programma ordina $3840$ numeri con una memoria da $256$ e blocchi da $16$, contando ogni blocco letto o scritto, e confronta le due ricerche.

```python Ordinare e cercare contando i viaggi
import random
from math import ceil, log

N, M, B = 3840, 256, 16
random.seed(1)
disco = [random.randrange(10**6) for _ in range(N)]
viaggi = 0

corse = []
for i in range(0, N, M):
    corse.append(sorted(disco[i : i + M]))
    viaggi += 2 * M // B
print("corse:", len(corse), "viaggi:", viaggi)

posto = [0] * len(corse)
uscita = []
viaggi += len(corse)
while len(uscita) < N:
    c = min((c for c in range(len(corse)) if posto[c] < M), key=lambda c: corse[c][posto[c]])
    uscita.append(corse[c][posto[c]])
    posto[c] += 1
    if posto[c] % B == 0 and posto[c] < M:
        viaggi += 1
    if len(uscita) % B == 0:
        viaggi += 1
print(uscita == sorted(disco), viaggi, 4 * N // B)

for n in (10**6, 10**9, 10**12):
    print(n, ceil(log(n / 512, 2)), ceil(log(n, 513)))
>>> uscita
corse: 15 viaggi: 480
True 960 960
1000000 11 3
1000000000 21 4
1000000000000 31 5
```

I viaggi sono esattamente $4N/B$: due letture e due scritture di ogni blocco. Nelle ultime righe i dati crescono di un milione di volte e l'indice a blocchi passa da tre a cinque viaggi.

## Gli errori tipici {#errori}

::: errore Scelta basata sul solo numero di operazioni
Inserire in mezzo a una catena richiede due scritture, in un vettore lo spostamento di metà degli elementi. Per qualche migliaio di elementi il vettore vince lo stesso: sposta byte vicini a miliardi al secondo, mentre la catena paga un viaggio per ogni passo fatto a cercare il punto.
:::

::: errore Letture piccole e numerose
Chiedere a un disco un milione di letture da cento byte costa quasi quanto chiederne un milione da quattromila. Se i dati sono vicini si legge un pezzo grande e lo si consuma con calma; le librerie lo fanno da sole, purché si passi da loro.
:::

::: errore Collaudo con dati troppo piccoli
Con diecimila elementi tutto sta in cache, e la catena sparsa sembra buona quanto il vettore. Il crollo arriva quando i dati superano la cache, spesso soltanto in servizio. Una prova onesta usa dati della grandezza vera.
:::

## Esercizi {#esercizi}

::: esercizio Tempi di scansione e di ricerca [base]
Un vettore si scorre a $0{,}6$ ns per elemento, una catena sparsa a $160$ ns. Quanto durano su $50$ milioni di elementi? Con quanti elementi la catena impiega un secondo?
>>> soluzione
**I tempi.** $0{,}03$ secondi e $8$ secondi.
---
**Un secondo.** $1/(160\cdot10^{-9})\approx6{,}25$ milioni.
:::

::: esercizio Altezza di un indice [base]
In un indice ogni blocco ha $99$ cartelli. Quanti viaggi servono, al più, per trovare un elemento fra $10^4$? E fra $10^8$? E fra $10^9$?
>>> soluzione
**La regola.** Con $99$ cartelli si sceglie fra $100$ rami: $v$ viaggi distinguono $100^v=10^{2v}$ elementi.
---
**I numeri.** $2$, poi $4$, poi $5$.
:::

::: esercizio Accesso casuale e scansione completa [medio]
Un disco consegna un blocco qualunque in $0{,}1$ ms e legge in fila $2$ GB al secondo. Di un file da $10$ GB serve una piccola parte, sparsa in blocchi da $4$ kB. Fino a quale frazione dei blocchi conviene saltare, invece di leggere tutto?
>>> soluzione
**Tutto.** $10/2=5$ secondi.
---
**A salti.** In $5$ secondi si fanno $50\,000$ salti. I blocchi sono $10^{10}/4000=2{,}5$ milioni.
---
**La soglia.** Il $2\%$. Oltre, leggere tutto e buttare il superfluo è più rapido. Le basi di dati fanno questo conto prima di decidere se usare un indice.
:::

::: esercizio Passaggi di un ordinamento esterno [medio]
Si ordinano $N=10^{10}$ elementi con una memoria da $M=10^6$ e blocchi da $B=10^4$. Quante corse si formano? Quante se ne fondono insieme? Quanti passaggi di fusione servono, e quanti viaggi in tutto?
>>> soluzione
**Le corse.** $10^{10}/10^6=10^4$.
---
**Insieme.** In memoria stanno $100$ blocchi; uno serve per l'uscita: $99$.
---
**I passaggi.** Dopo il primo restano $\lceil10^4/99\rceil=102$ corse, dopo il secondo $2$, dopo il terzo una: tre passaggi.
---
**I viaggi.** Ogni giro legge e scrive tutto, $2\cdot10^6$ blocchi; con la formazione delle corse sono quattro giri: $8\cdot10^6$. Con una memoria appena più grande i passaggi scenderebbero a due.
:::

::: esercizio Riordino di una lista concatenata [avanzato]
Una catena di $N$ elementi è sparsa a caso. La si vuole riscrivere in modo che elementi consecutivi stiano vicini, con molti meno di $N$ viaggi. Supponi che ogni elemento conosca già la propria posizione $p$ nella catena. Come si fa, e quanto costa? Perché trovare $p$ è la parte difficile?
>>> soluzione
**Con le posizioni note.** Si ordinano gli elementi secondo $p$, a corse e fusioni: circa $\tfrac{4N}B$ viaggi quando basta un passaggio. Poi si scorre in fila.
---
**Trovare $p$.** Seguendo la catena si paga un viaggio per passo, $N$ in tutto.
---
**Un'idea.** Si raddoppiano i passi. Ogni elemento conosce la distanza dal suo successore; accoppiando ogni elemento con il successore, con due ordinamenti, impara il successore del successore e la distanza da lui. Dopo $k$ turni vede a distanza $2^k$, e dopo $\log_2N$ turni conosce la propria distanza dalla fine. Il costo è un numero logaritmico di ordinamenti: conviene quando $B$ è più grande di $\log_2N$ per una costante, cioè quasi sempre su disco. $\square$
:::

## Hai capito? {#domande}

::: domanda Costo nel modello a due livelli
Nel modello a due piani, due algoritmi fanno rispettivamente $10^9$ confronti con $10^3$ blocchi letti e $10^6$ confronti con $10^6$ blocchi letti. Quale costa meno?
( ) Sono pari. | Differiscono di mille volte nella quantità che il modello misura.
( ) Il secondo, con mille volte meno confronti. | I confronti in memoria interna sono gratuiti nel modello.
(x) Il primo. | Contano i blocchi. Su un disco sono $0{,}1$ secondi contro $100$, e il miliardo di confronti aggiunge qualche secondo.
:::

::: domanda Grado elevato dei nodi di un indice
Perché ogni nodo di un indice su disco ha centinaia di rami, quando due basterebbero?
( ) Per occupare meno posto. | Lo spazio è simile; cambia l'altezza.
(x) Perché un blocco si paga intero, e conviene riempirlo di cartelli. | Ogni viaggio esclude così una frazione molto più grande dei dati.
( ) Per fare meno confronti. | I confronti restano circa $\log_2N$.
:::

::: domanda Memoria minima per una fusione
Per fondere $50$ corse ordinate, quanta memoria serve al minimo?
(x) Un blocco per corsa, più uno per l'uscita. | Basta conoscere la testa di ciascuna.
( ) Abbastanza per la corsa più lunga. | La lunghezza delle corse è irrilevante: si caricano a pezzi.
( ) Abbastanza per tutte le corse intere. | Allora si potrebbe ordinare direttamente in memoria.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con dati grandi si contano i blocchi trasferiti, e i calcoli passano in secondo piano.
- In fila $N/B$ viaggi, a salti $N$: un fattore $B$ fra due programmi con le stesse operazioni.
- Un indice con $B$ cartelli per blocco trova in $\log_{B+1}N$ viaggi, ed è il minimo.
- Corse e fusioni ordinano dati enormi leggendoli due volte.
:::

**Prima di questa lezione**: [Ottimizzazione degli accessi alla memoria](unit:memoria-e-cache-3).

**Dopo questa lezione**: [Processi e cambio di contesto](unit:sistemi-operativi-1). L'indice ad albero si costruisce in [Indici e piani di esecuzione](unit:basi-di-dati-3).

**Per approfondire**: M. Horowitz, *Computing's Energy Problem (and what we can do about it)*, 2014; A. Aggarwal e J. Vitter, *The Input/Output Complexity of Sorting and Related Problems*, 1988.
