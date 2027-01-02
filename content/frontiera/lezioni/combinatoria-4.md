---
unit: combinatoria-4
titolo: Probabilità, sicurezza, collaudo
sottotitolo: Il contare al lavoro: quanto è rara una mano, quanto costa una regola, come provare dieci opzioni con sei collaudi
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Collaudo combinatorio a coppie
Un programma ha dieci opzioni, ciascuna attiva o spenta. I guasti nascono quasi sempre dall'incontro di **due** opzioni. Per provare tutte le configurazioni servono $1024$ collaudi. Quanti ne bastano per vedere almeno una volta ogni combinazione di ogni coppia di opzioni?
:::

Ne bastano **sei**. Ogni collaudo prova in un colpo solo tutte le $45$ coppie di opzioni, e scegliendo bene i sei si coprono tutti e $180$ gli incontri possibili. Trovare la scelta è un problema di combinatoria, e alla fine della lezione si saprà perché sei bastano e perché l'undicesima opzione ne vorrebbe un settimo. Lo stesso arsenale misura la rarità di una mano di poker, il prezzo di una regola sulle password, le dimensioni di una rete.

## L'idea in parole {#idea}

::: idea La probabilità come rapporto fra due conteggi
Quando tutti gli esiti sono ugualmente possibili, la probabilità di un evento è il numero di esiti favorevoli diviso il numero totale. Il lavoro è tutto nel contare due volte **con lo stesso criterio**: se nel totale l'ordine è ignorato, va ignorato anche sopra la linea di frazione.
:::

Pesare due sacchi con la stessa bilancia dà un confronto giusto anche se la bilancia è starata. Contare i due insiemi con ordine, o entrambi senza, dà lo stesso rapporto. Pesarli con due bilance diverse no.

L'analogia ha due limiti.

- Il rapporto è una probabilità soltanto se gli esiti contati sono ugualmente possibili. Le mani di carte lo sono; le undici somme di due dadi no.
- Un conteggio misura le possibilità, e tace sulle abitudini. Le password permesse sono molte, quelle che le persone scelgono davvero sono poche.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra colore e scala
A poker, con cinque carte da un mazzo di $52$, un **colore** (cinque carte dello stesso seme) batte una **scala** (cinque valori consecutivi). Per quale motivo?
( ) È una convenzione.
(x) Il colore è circa due volte più raro.
( ) Il colore è dieci volte più raro.
( ) Hanno la stessa frequenza, e si decise a sorte.
>>> esito
I colori sono $4\binom{13}5-40=5108$, le scale $10\cdot4^5-40=10\,200$; i $40$ casi tolti sono le scale tutte di un seme, che contano a parte. La classifica del poker segue la rarità, ed è stata verificata contando.
:::

::: laboratorio contare
{"vista":"insiemi","scelte":[{"nome":"password in miniatura","quanti":[625,625,1296,16,81,81,0],"nomi":["senza minuscole","senza maiuscole","senza cifre"]},{"nome":"porte aperte in una rete","quanti":[120,90,60,40,25,20,12],"nomi":["porta 80","porta 443","porta 22"]}]}
---
Nel primo esempio le password hanno $4$ simboli presi da $\{a,b,c,A,B,C,1,2\}$, e in tutto sono $8^4=4096$. I cerchi raccolgono quelle da **scartare**. Quante restano, se la regola chiede almeno una minuscola, una maiuscola e una cifra? Perché il centro è vuoto?
:::

Le password scartate sono $2368$, quelle ammesse $1728$: la regola elimina più di metà delle possibilità. Il centro è vuoto perché una password senza minuscole, maiuscole e cifre sarebbe senza simboli. Con password più lunghe e alfabeti veri il prezzo della regola cala, e fra poco lo si calcola.

## Il formalismo {#formalismo}

::: legge Numero delle mani di cinque carte
Le mani possibili sono $\binom{52}5=2\,598\,960$, tutte ugualmente probabili. Ogni tipo si costruisce scegliendo prima i valori, poi i semi.
:::

| Mano | Conteggio | Quante | Frequenza |
|---|---|---|---|
| scala di un solo seme | $10\cdot4$ | $40$ | $0{,}0015\%$ |
| poker | $13\cdot48$ | $624$ | $0{,}024\%$ |
| full | $13\binom43\cdot12\binom42$ | $3744$ | $0{,}14\%$ |
| colore | $4\binom{13}5-40$ | $5108$ | $0{,}20\%$ |
| scala | $10\cdot4^5-40$ | $10\,200$ | $0{,}39\%$ |
| tris | $13\binom43\binom{12}2\cdot4^2$ | $54\,912$ | $2{,}1\%$ |
| doppia coppia | $\binom{13}2\binom42^2\cdot44$ | $123\,552$ | $4{,}8\%$ |
| coppia | $13\binom42\binom{12}3\cdot4^3$ | $1\,098\,240$ | $42\%$ |
| niente | il resto | $1\,302\,540$ | $50\%$ |

La doppia coppia merita attenzione: i due valori delle coppie si scelgono insieme, $\binom{13}2$, perché hanno lo stesso ruolo. Nel full i ruoli sono diversi, e si scrive $13\cdot12$.

**Campioni senza rimpiazzo.** Lo stesso schema vale per ogni estrazione. Da $N$ oggetti, $K$ dei quali speciali, se ne prendono $n$. La probabilità di averne esattamente $k$ speciali è $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$: si contano separatamente gli speciali e gli altri.

Torniamo ai collaudi. Si scrivono come righe di una tabella, con una colonna per opzione. La richiesta è che, prese due colonne qualsiasi, fra le righe compaiano tutti e quattro gli incontri $00,01,10,11$.

::: lettura Sei collaudi, dieci opzioni
{"w":380,"h":210,"items":[{"t":"text","p":[216,18],"s":"dieci opzioni","c":"muted","size":14},{"t":"text","p":[38,49],"s":"prova 1","c":"force3","size":14,"parte":"z"},{"t":"text","p":[38,77],"s":"prova 2","c":"muted","size":14},{"t":"text","p":[38,105],"s":"prova 3","c":"muted","size":14},{"t":"text","p":[38,133],"s":"prova 4","c":"muted","size":14},{"t":"text","p":[38,161],"s":"prova 5","c":"muted","size":14},{"t":"text","p":[38,189],"s":"prova 6","c":"muted","size":14},{"t":"poly","pts":[[78,32],[102,32],[102,56],[78,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[78,60,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[78,88,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[78,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[78,144],[102,144],[102,168],[78,168]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[78,172],[102,172],[102,196],[78,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[106,32],[130,32],[130,56],[106,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[106,60,24,24],"c":"force4","parte":"u"},{"t":"rect","p":[106,88,24,24],"c":"force4","parte":"u"},{"t":"poly","pts":[[106,116],[130,116],[130,140],[106,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[106,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[106,172],[130,172],[130,196],[106,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[134,32],[158,32],[158,56],[134,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[134,60,24,24],"c":"force","parte":"c"},{"t":"rect","p":[134,88,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[134,116],[158,116],[158,140],[134,140]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[134,144],[158,144],[158,168],[134,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[134,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,32],[186,32],[186,56],[162,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[162,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,88],[186,88],[186,112],[162,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[162,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[162,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[162,172],[186,172],[186,196],[162,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[190,32],[214,32],[214,56],[190,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[190,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[190,88],[214,88],[214,112],[190,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[190,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[190,144],[214,144],[214,168],[190,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[190,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[218,32],[242,32],[242,56],[218,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"rect","p":[218,60,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[218,88],[242,88],[242,112],[218,112]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[218,116],[242,116],[242,140],[218,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[218,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[218,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[246,32],[270,32],[270,56],[246,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[246,60],[270,60],[270,84],[246,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[246,88,24,24],"c":"force","parte":"c"},{"t":"rect","p":[246,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[246,144,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[246,172],[270,172],[270,196],[246,196]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[274,32],[298,32],[298,56],[274,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[274,60],[298,60],[298,84],[274,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[274,88,24,24],"c":"force","parte":"c"},{"t":"rect","p":[274,116,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[274,144],[298,144],[298,168],[274,168]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[274,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[302,32],[326,32],[326,56],[302,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[302,60],[326,60],[326,84],[302,84]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[302,88,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[302,116],[326,116],[326,140],[302,140]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[302,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[302,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[330,32],[354,32],[354,56],[330,56]],"close":true,"c":"force3","w":1.6,"parte":"z"},{"t":"poly","pts":[[330,60],[354,60],[354,84],[330,84]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[330,88],[354,88],[354,112],[330,112]],"close":true,"c":"muted","w":1.2},{"t":"rect","p":[330,116,24,24],"c":"force","parte":"c"},{"t":"rect","p":[330,144,24,24],"c":"force","parte":"c"},{"t":"rect","p":[330,172,24,24],"c":"force","parte":"c"},{"t":"poly","pts":[[74,28],[134,28],[134,200],[74,200]],"close":true,"c":"force4","w":2.2,"parte":"u"}]}
---
$$\parte{z}{\text{riga di zeri}}\;+\;\parte{c}{\binom53=10}\;\text{colonne con tre 1 su cinque righe}$$

[z] $00$ : la prima riga, tutta spenta, copre l'incontro $00$ di ogni coppia
[c] $\binom53$ : ogni colonna accende tre delle altre cinque righe, e le scelte possibili sono dieci
[u] $11$ : due terne prese da cinque righe hanno sempre una riga in comune, perché $3+3>5$
:::

Due colonne diverse hanno terne diverse, della stessa grandezza: ciascuna ha una riga che manca all'altra, e così compaiono $01$ e $10$. Tutto il resto è contare. Con $n$ collaudi la stessa costruzione regge fino a $\binom{n-1}{\lceil n/2\rceil}$ opzioni: $10$ con sei, $35$ con otto, $126$ con dieci. I collaudi crescono come il logaritmo delle opzioni.

**Reti.** Fra $n$ computer i collegamenti diretti possibili sono $\binom n2$, e ogni sottoinsieme di collegamenti è una rete diversa: $2^{\binom n2}$. Con $5$ nodi sono $1024$, con $10$ più di $35$ mila miliardi. Un indirizzo Internet della versione $4$ ha $32$ bit; se i primi $24$ sono fissati, i nodi si distinguono con gli ultimi $8$: $2^8=256$ indirizzi, due dei quali riservati.

::: approfondimento Numero di ordinamenti di un mazzo
Gli ordinamenti di un mazzo di $52$ carte sono $52!$, circa $8\cdot10^{67}$. Se dall'origine dell'universo dieci miliardi di persone avessero mescolato un mazzo al secondo, avrebbero visto circa $4\cdot10^{27}$ ordinamenti, una parte del tutto trascurabile. Un mazzo ben mescolato è quindi, quasi certamente, in un ordine mai esistito. «Ben mescolato» è la parola delicata. Persi Diaconis, matematico e illusionista, studiò con David Bayer il mescolamento usuale, quello che divide il mazzo in due e lo intreccia. Dopo una mescolata gli ordini raggiungibili sono soltanto $2^{52}-52$, una goccia nel mare. Il loro calcolo mostrò che servono circa sette mescolate perché il mazzo diventi quasi uniforme, e che il passaggio dall'ordine al disordine avviene in modo brusco. Anche qui il ragionamento comincia contando: quanti ordini si possono raggiungere, e in quanti modi ciascuno.
:::

## Le dimostrazioni {#dimostrazione}

**La costruzione dei collaudi funziona.** Siano $X$ e $Y$ due terne diverse di righe fra $2,\dots,6$. *Incontro $11$*: $|X\cap Y|=|X|+|Y|-|X\cup Y|\ge3+3-5=1$. *Incontri $10$ e $01$*: se $X\subseteq Y$, avendo la stessa grandezza sarebbero uguali; quindi c'è una riga in $X$ e fuori da $Y$, e per simmetria una in $Y$ e fuori da $X$. *Incontro $00$*: la prima riga. $\square$

**Perché dieci sia il massimo** è un teorema più profondo, legato a un risultato di Erdős, Ko e Rado: in un insieme di $5$ elementi una famiglia di sottoinsiemi che si incontrano sempre a due a due, e nessuno dei quali ne contiene un altro, ne ha al più $\binom53$. Qui lo si accetta.

## Esempi svolti {#esempi}

::: esempio Effetto di una regola sulle password
Password di $8$ caratteri fra $26$ minuscole, $26$ maiuscole e $10$ cifre, con almeno un carattere per tipo.

**Tutte.** $62^8\approx2{,}18\cdot10^{14}$.

**Quelle ammesse.** $62^8-2\cdot36^8-52^8+10^8+2\cdot26^8\approx1{,}60\cdot10^{14}$, il $73\%$.

**Il bilancio.** Per password scelte a caso la regola toglie circa mezzo bit di sicurezza, $\log_2 0{,}73\approx-0{,}45$. Ne aggiunge quando le persone, lasciate libere, userebbero soltanto minuscole. Un carattere in più vale quasi sei bit.
:::

::: esempio Controllo di qualità a campione
In una partita di $100$ pezzi $5$ sono difettosi. Se ne controllano $10$ a caso. Con quale probabilità passano tutti?

**Il rapporto.** $\binom{95}{10}/\binom{100}{10}$.

**Il conto comodo.** Si guarda dove finiscono i difettosi: $\tfrac{90\cdot89\cdot88\cdot87\cdot86}{100\cdot99\cdot98\cdot97\cdot96}\approx0{,}584$.

**La lettura.** Più di metà delle volte il campione è pulito e la partita no. Per scendere sotto il $10\%$ servono $37$ controlli.
:::

::: esempio Combinazioni di sei numeri su novanta
Una combinazione di sei numeri fra $1$ e $90$.

**Quante.** $\binom{90}6=622\,614\,630$.

**In concreto.** Giocandone mille diverse all'anno, servirebbero in media centinaia di migliaia di anni.

**Combinazioni «strane».** $1,2,3,4,5,6$ ha la stessa probabilità di ogni altra. Sembra più rara perché la si confronta con «una qualsiasi disordinata», che è un insieme enorme.
:::

Il programma costruisce i sei collaudi e controlla tutte le coppie, poi conta le mani di poker per valori, senza elencare due milioni e mezzo di casi.

```python Collaudi e mani di carte
from collections import Counter
from itertools import combinations, combinations_with_replacement
from math import comb, prod

colonne = [[0] + [int(r in t) for r in range(5)] for t in combinations(range(5), 3)]
righe = list(zip(*colonne))
print(*("".join(map(str, r)) for r in righe))
print("coppie coperte:", all(len(set(zip(a, b))) == 4 for a, b in combinations(colonne, 2)))

mani = Counter()
for valori in combinations_with_replacement(range(13), 5):
    m = Counter(valori).values()
    if max(m) <= 4:
        mani[tuple(sorted(m, reverse=True))] += prod(comb(4, k) for k in m)
for forma, quante in sorted(mani.items(), key=lambda x: x[1]):
    print(forma, quante, f"{quante / comb(52, 5):.4%}")
>>> uscita
0000000000 1111110000 1110001110 1001101101 0101011011 0010110111
coppie coperte: True
(4, 1) 624 0.0240%
(3, 2) 3744 0.1441%
(3, 1, 1) 54912 2.1128%
(2, 2, 1) 123552 4.7539%
(2, 1, 1, 1) 1098240 42.2569%
(1, 1, 1, 1, 1) 1317888 50.7083%
```

L'ultima riga raccoglie le mani con cinque valori diversi: niente, scale, colori e scale di un seme, $1\,302\,540+10\,200+5108+40=1\,317\,888$.

## Gli errori tipici {#errori}

::: errore Criteri diversi per casi favorevoli e possibili
Due assi in due carte: $\tfrac{4\cdot3}{\binom{52}2}$ mette file sopra e gruppi sotto, e raddoppia la probabilità. I rapporti corretti sono $\tfrac{4\cdot3}{52\cdot51}$ e $\tfrac{\binom42}{\binom{52}2}$, entrambi $\tfrac1{221}$.
:::

::: errore Memoria attribuita alle estrazioni
Ogni estrazione riparte da capo. Le combinazioni possibili sono le stesse di ieri, e l'urna è senza memoria.
:::

::: errore Copertura delle coppie scambiata per copertura totale
Sei collaudi scoprono i guasti dovuti a una o due opzioni. Un guasto che ne richiede tre insieme può sfuggire, e per cercarlo servono tabelle più lunghe.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità di assi in una mano [base]
Su cinque carte da un mazzo di $52$, con quale probabilità si ha almeno un asso? E con quale esattamente due?
>>> soluzione
**Almeno uno.** $1-\binom{48}5/\binom{52}5=1-\tfrac{1\,712\,304}{2\,598\,960}\approx0{,}341$.
---
**Esattamente due.** $\binom42\binom{48}3/\binom{52}5=\tfrac{6\cdot17\,296}{2\,598\,960}\approx0{,}040$.
:::

::: esercizio Indirizzi in una sottorete [base]
In una rete con i primi $20$ bit fissati su $32$, quanti indirizzi restano? In quante sottoreti da $256$ indirizzi si può dividere?
>>> soluzione
**Gli indirizzi.** $2^{12}=4096$.
---
**Le sottoreti.** Una sottorete usa $8$ bit; ne restano $4$ per distinguerle: $2^4=16$, e infatti $16\cdot256=4096$.
:::

::: esercizio Conteggio di un tris [medio]
Giustifica il conteggio del tris, $13\binom43\binom{12}2\cdot4^2$. Perché scrivere $13\binom43\cdot48\cdot44$ è sbagliato, e di quanto?
>>> soluzione
**La costruzione.** Il valore del tris, $13$; i suoi semi, $\binom43$; due altri valori diversi, $\binom{12}2$; un seme per ciascuno, $4^2$.
---
**L'errore.** $48\cdot44$ sceglie le ultime due carte in ordine, e ogni mano esce due volte: $109\,824$, il doppio.
---
**Perché $44$ e non $47$.** La seconda carta sciolta deve evitare anche il valore della prima, altrimenti si ha un full.
:::

::: esercizio Numero di reti collegate a un centro [medio]
Fra $6$ computer, quanti insiemi di collegamenti ci sono in tutto? In quanti un computer fissato è collegato a tutti gli altri? In quanti è isolato?
>>> soluzione
**In tutto.** $\binom62=15$ collegamenti possibili, $2^{15}=32\,768$ reti.
---
**Collegato a tutti.** I suoi $5$ collegamenti sono fissati, gli altri $10$ liberi: $1024$.
---
**Isolato.** Anche qui cinque sono fissati, tutti assenti: $1024$. Ogni rete del primo tipo ha la sua gemella nel secondo.
:::

::: esercizio Costruzione di un collaudo a coppie [avanzato]
Costruisci $4$ collaudi che coprano tutti gli incontri di coppie fra $3$ opzioni. Poi dimostra che meno di $4$ è impossibile, e che con $4$ le opzioni sono al più $3$.
>>> soluzione
**La costruzione.** Righe $000$, $011$, $101$, $110$: la terza cifra è lo $\oplus$ delle prime due. In ogni coppia di colonne i quattro incontri compaiono una volta.
---
**Meno di quattro.** Una coppia di opzioni ha quattro incontri, e ogni collaudo ne mostra uno.
---
**Al più tre.** Con $4$ righe ogni incontro compare esattamente una volta, quindi ogni colonna ha due $0$ e due $1$. Scambiando $0$ e $1$ in una colonna la richiesta resta soddisfatta: si può supporre che la prima riga sia di zeri.
---
**La conclusione.** Ogni colonna sceglie dove mettere due $1$ fra tre righe: $\binom32=3$ modi, e due colonne uguali sono vietate. $\square$
:::

## Hai capito? {#domande}

::: domanda Equiprobabilità degli esiti
Con due dadi le somme possibili sono undici, da $2$ a $12$. Perché la probabilità di $7$ è diversa da $\tfrac1{11}$?
(x) Le somme hanno un numero diverso di coppie che le producono. | Il $7$ ne ha sei su $36$.
( ) I dadi sono imperfetti. | Il ragionamento vale per dadi perfetti.
( ) Il $7$ sta in mezzo, e i valori centrali escono sempre di più. | È vero qui, e la ragione sta nel conteggio delle coppie.
:::

::: domanda Vincolo sulle password e sicurezza
Un sito vieta le password che contengono lettere ripetute. Per password scelte a caso, le possibilità:
( ) Aumentano, perché la regola le rende più varie. | La varietà di una singola password è un'altra cosa dal loro numero.
( ) Restano uguali. | Alcune erano ammesse e ora sono escluse.
(x) Diminuiscono. | Ogni divieto toglie elementi all'insieme.
:::

::: domanda Coppie coperte da otto collaudi
Con otto collaudi la costruzione della lezione copre le coppie fra al più:
( ) $28$ opzioni | È $\binom82$, il numero di coppie fra otto righe.
(x) $35$ opzioni | $\binom74$: quattro $1$ scelti fra le sette righe dopo la prima.
( ) $256$ opzioni | $2^8$ conta tutte le colonne possibili, e molte coppie fallirebbero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con esiti ugualmente possibili la probabilità è un rapporto fra conteggi fatti con lo stesso criterio.
- Una mano si costruisce scegliendo prima i valori, poi i semi; ruoli uguali si scelgono insieme.
- Una regola sulle password toglie possibilità; un carattere in più ne aggiunge molte.
- Per coprire tutte le coppie bastano pochi collaudi: crescono come un logaritmo.
:::

**Prima di questa lezione**: [Inclusione ed esclusione](unit:combinatoria-3).

**Dopo questa lezione**: [Occupazioni, tentativi, collisioni](unit:variabili-discrete-4), [Password, modelli, canali di trasmissione](unit:entropia-e-informazione-4).

**Per approfondire**: D. R. Kuhn, R. Kacker e Y. Lei, *Introduction to Combinatorial Testing*; D. Bayer e P. Diaconis, *Trailing the Dovetail Shuffle to its Lair*.
