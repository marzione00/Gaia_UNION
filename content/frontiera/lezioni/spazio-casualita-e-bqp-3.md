---
unit: spazio-casualita-e-bqp-3
titolo: Gerarchia delle classi di complessità
sottotitolo: Quali confini fra i problemi sono dimostrati, quali soltanto sospettati, e il trucco per tracciarne uno
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Effetto di un tempo maggiore
Due squadre ricevono lo stesso calcolatore. La prima può usarlo per $n^2$ passi, la seconda per $n^3$. Esiste un problema che la seconda risolve e la prima **mai**, con nessun programma, nemmeno uno che sarà inventato fra cent'anni? Sembra ovvio di sì. Ma come si dimostra una cosa su tutti i programmi futuri?
:::

Abbiamo raccolto molte classi: L, P, NP, BPP, PSPACE, EXP. Sappiamo quali stanno dentro quali. Una mappa serve quando dice anche dove due regioni sono **davvero** diverse.

## L'idea in parole {#idea}

::: idea Contraddire tutti, con l'orologio in mano
Un bastian contrario vuole essere diverso da ogni persona di un elenco. Incontra ciascuno, ascolta la sua risposta e dà quella opposta. Per farlo ha bisogno di **un po' più tempo** di chi ascolta: deve aspettare che finisca. Se tutti gli altri hanno un minuto e lui ne ha due, riesce a contraddirli tutti, e quindi nessuno di loro è uguale a lui. Un minuto in più ha creato un comportamento nuovo.
:::

È la [diagonale](unit:indecidibilita-e-riduzioni-2) di Cantor e Turing, con un cronometro.

L'analogia ha due limiti.

- Il bastian contrario separa chi ha **meno** risorse dello stesso tipo. Fra tempo e memoria, o fra trovare e controllare, il confronto è diverso, e il trucco si inceppa.
- Il problema che costruisce è artificiale. Per attribuire la stessa difficoltà a un problema naturale servono le riduzioni.

## L'esperimento guidato {#esperimento}

::: previsione Separazioni dimostrate
Quale di queste differenze è stata dimostrata?
( ) $P\ne NP$.
( ) $P\ne PSPACE$.
(x) $P\ne EXP$.
( ) $NP\ne PSPACE$.
>>> esito
Soltanto la terza. Fra P ed EXP ci sono due classi, NP e PSPACE, e da qualche parte lungo la strada c'è un salto: ma **dove** sia, nessuno lo sa. Potrebbe essere persino uno solo.
:::

::: laboratorio classi
{"vista":"mappa","classe":"NP"}
---
Tocca ogni regione e leggi l'ultima riga. Quanti dei confini disegnati qui sono certi?
:::

## Il formalismo {#formalismo}

::: legge Gerarchia in tempo
Esistono problemi che si decidono in tempo $n^3$ e per nessun algoritmo in tempo $n^2$. In generale, un tempo abbastanza più grande risolve problemi nuovi. In particolare

$$P\subsetneq EXP.$$
:::

::: legge Gerarchia in spazio
Lo stesso vale per lo spazio. In particolare

$$L\subsetneq PSPACE.$$
:::

Per la memoria c'è anche una sorpresa: indovinare aiuta poco.

::: legge Teorema di Savitch
Ciò che una macchina capace di [indovinare](unit:macchine-di-turing-2) decide con $s\ge\log n$ caselle, una macchina ordinaria lo decide con un numero di caselle proporzionale a $s^2$. Quindi con memoria polinomiale indovinare è inutile: $NPSPACE=PSPACE$.
:::

::: lettura Passare per metà strada
{"w":446,"h":196,"items":[{"t":"line","p":[38,32,136.0,32],"c":"force","w":2.6,"parte":"r"},{"t":"line","p":[168.0,32,266,32],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,38],"s":"a","c":"ax","size":19},{"t":"text","p":[152.0,38],"s":"m","c":"force","size":19,"parte":"m"},{"t":"text","p":[280,38],"s":"b","c":"ax","size":19},{"t":"line","p":[38,88,91.0,88],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[123.0,88,176,88],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,94],"s":"a","c":"ax","size":19},{"t":"text","p":[107.0,94],"s":"m′","c":"force2","size":19,"parte":"m"},{"t":"text","p":[190,94],"s":"m","c":"ax","size":19},{"t":"line","p":[38,144,64.0,144],"c":"force3","w":2.6,"parte":"r"},{"t":"line","p":[96.0,144,122,144],"c":"muted","w":2.2,"dash":[5,5]},{"t":"text","p":[24,150],"s":"a","c":"ax","size":19},{"t":"text","p":[80.0,150],"s":"m″","c":"force3","size":19,"parte":"m"},{"t":"text","p":[136,150],"s":"m′","c":"ax","size":19},{"t":"poly","pts":[[316,12],[434,12],[434,164],[316,164]],"close":true,"c":"ax","w":2},{"t":"text","p":[375,184],"s":"da ricordare","c":"muted","size":14},{"t":"text","p":[375,38],"s":"a, b, m","c":"force","size":17,"parte":"m"},{"t":"text","p":[375,94],"s":"a, m, m′","c":"force2","size":17,"parte":"m"},{"t":"line","p":[316,62.7,434,62.7],"c":"muted","w":1.4},{"t":"text","p":[375,150],"s":"a, m′, m″","c":"force3","size":17,"parte":"m"},{"t":"line","p":[316,113.4,434,113.4],"c":"muted","w":1.4}]}
---
$$\text{memoria}(2^{k}\text{ passi})=\parte{r}{\text{memoria}(2^{k-1}\text{ passi})}+\parte{m}{|m|}$$

[r] $2^{k-1}$ : si controlla la prima metà, si cancella tutto, si controlla la seconda **nello stesso spazio**
[m] $m$ : il nome del punto a metà strada, l'unica cosa da ricordare
:::

Ecco che cosa si sa, e che cosa no.

| Domanda | Risposta |
|---|---|
| $L=PSPACE$? | no, dimostrato |
| $P=EXP$? | no, dimostrato |
| $PSPACE=NPSPACE$? | sì, dimostrato |
| $P=NP$? | aperta; quasi tutti pensano di no |
| $NP=coNP$? | aperta; si pensa di no |
| $P=BPP$? | aperta; si pensa di **sì** |
| $P=PSPACE$? | aperta; si pensa di no |
| $L=P$? | aperta; si pensa di no |

::: approfondimento Relativizzazione
Si può provare a usare la diagonale. Nel $1975$ Theodore Baker, John Gill e Robert Solovay mostrarono perché da sola fallisce. Immaginarono di dare a tutti i calcolatori un **oracolo**, cioè una scatola che risponde in un passo a un certo tipo di domande. La diagonale funziona identica con qualunque oracolo. Eppure esiste un oracolo con cui P e NP diventano uguali, e un altro con cui diventano diverse. Un ragionamento che vale in entrambi i mondi è cieco proprio su questa domanda. Vent'anni dopo Alexander Razborov e Steven Rudich trovarono un secondo ostacolo per un'intera famiglia di metodi sui circuiti. Sapere **quali strade sono chiuse** è una delle parti più istruttive di questa storia.
:::

## Le dimostrazioni {#dimostrazione}

**$P\ne EXP$.** Costruiamo il bastian contrario $D$. Su un ingresso $x$ lungo $n$, $D$ legge $x$ come il codice di un programma $M$ seguito da zeri superflui, e fa lavorare $M$ su $x$ stesso, con la [macchina universale](unit:macchine-di-turing-3), per $2^n$ passi di simulazione.

- Se $M$ risponde in tempo, $D$ risponde l'**opposto**.
- Se il tempo scade, $D$ risponde no.

$D$ impiega un tempo esponenziale, quindi il suo problema sta in EXP. Supponiamo che stia anche in P: un programma $M$ lo decide in $n^k$ passi. Simularlo costa al più un polinomio, diciamo $n^{c}$. Aggiungendo zeri al codice di $M$ si ottiene un ingresso $x$ abbastanza lungo perché $n^{c}<2^n$. Su quell'ingresso la simulazione finisce, e $D$ risponde l'opposto di $M$. Ma $M$ doveva decidere proprio il problema di $D$: contraddizione. $\square$

**Teorema di Savitch.** Le situazioni di una macchina con $s$ caselle sono al più $2^{cs}$, e accettare vuol dire poter andare dalla situazione iniziale a una che accetta, in al più $2^{cs}$ passi. Definiamo $\text{va}(a,b,k)$: «da $a$ si arriva a $b$ in al più $2^k$ passi». Per $k=0$ si guarda la tabella. Altrimenti si provano tutti i punti di mezzo $m$, uno alla volta, chiedendo $\text{va}(a,m,k-1)$ e poi, riusando la memoria, $\text{va}(m,b,k-1)$. La profondità è $cs$, e a ogni livello si ricordano tre situazioni, ciascuna lunga circa $s$: in tutto un numero di caselle proporzionale a $s^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Separazioni dedotte dalla gerarchia
**Che cosa si sa.** $L\subseteq P\subseteq NP\subseteq PSPACE$, e $L\ne PSPACE$.

**La deduzione.** Se le tre inclusioni fossero tutte uguaglianze, si avrebbe $L=PSPACE$, che è falso. Quindi **almeno una** delle tre è stretta.

**Che cosa resta aperto.** Quale. Il candidato favorito di quasi tutti è: tutte e tre.
:::

::: esempio Problema completo per EXP
**La domanda.** Esiste un problema **naturale** di cui si sappia con certezza che sta fuori da P?

**Il candidato.** Gli scacchi su una scacchiera $n\times n$: data una posizione, chi vince? Nel $1981$ Aviezri Fraenkel e David Lichtenstein dimostrarono che è EXP-completo, cioè che ogni problema di EXP vi si riduce in tempo polinomiale.

**La conclusione.** Se stesse in P, tutto EXP starebbe in P, contro il teorema. Per gli scacchi ingranditi, quindi, un metodo polinomiale è impossibile, senza bisogno di congetture. Per il problema dei giri o per 3-SAT una frase così nessuno sa ancora scriverla.
:::

::: esempio Raggiungibilità in poco spazio
**Il problema.** In un grafo orientato con un milione di nodi si può andare da $a$ a $b$?

**Con la visita in ampiezza.** Si segnano i nodi già visti: un milione di bit, e pochi secondi.

**Con Savitch.** Venti livelli, e in ognuno tre nodi da $20$ bit: $1200$ bit. Il tempo però può salire fino a circa $(2\cdot10^6)^{20}$ passi: la memoria si paga carissima.
:::

Il programma confronta i due metodi su grafi piccoli e conta le chiamate.

```python Meno memoria, più tempo
import random

def visita(A, a, b):
    visti, coda = {a}, [a]
    for v in coda:
        for w in A[v] - visti:
            visti.add(w)
            coda.append(w)
    return b in visti

def va(A, a, b, k):
    """Da a si arriva a b in al più 2 alla k passi?"""
    global chiamate
    chiamate += 1
    if a == b or b in A[a]:
        return True
    return k > 0 and any(va(A, a, m, k - 1) and va(A, m, b, k - 1) for m in range(len(A)))

random.seed(1970)
print("nodi  accordi  chiamate al più")
for n, k in ((4, 2), (8, 3), (16, 4)):
    accordi = peggio = 0
    for _ in range(20):
        A = [{w for w in range(n) if w != v and random.random() < 1.2 / n} for v in range(n)]
        chiamate = 0
        accordi += va(A, 0, n - 1, k) == visita(A, 0, n - 1)
        peggio = max(peggio, chiamate)
    print(f"{n:4}{accordi:6} su 20{peggio:14}")
print()
for e in (4, 10, 20, 30):
    print(f"2^{e:<3}nodi: {2**e:>12} bit con la visita, {3 * e * e:>5} con Savitch")
>>> uscita
nodi  accordi  chiamate al più
   4    20 su 20            34
   8    20 su 20           808
  16    20 su 20         87659

2^4  nodi:           16 bit con la visita,    48 con Savitch
2^10 nodi:         1024 bit con la visita,   300 con Savitch
2^20 nodi:      1048576 bit con la visita,  1200 con Savitch
2^30 nodi:   1073741824 bit con la visita,  2700 con Savitch
```

Con sedici nodi il metodo di Savitch chiede perfino più memoria della visita. Il vantaggio arriva con i numeri grandi, ed è una differenza di **crescita**.

## Gli errori tipici {#errori}

::: errore Inclusione letta come inclusione stretta
$P\subseteq NP$ è un teorema facile, e lascia aperta la possibilità che siano uguali. La differenza si scrive $\subsetneq$, e per molti confini della mappa nessuno sa metterla.
:::

::: errore Teorema di Savitch applicato al tempo
Il teorema dice che indovinare fa risparmiare poca **memoria**. La seconda metà della strada riusa le caselle della prima; per il tempo questo è impossibile, e infatti il tempo del metodo esplode.
:::

::: errore Separazione di P e NP dedotta da EXP
Il salto fra P ed EXP potrebbe stare tutto fra NP e PSPACE, o fra PSPACE ed EXP. Sapere che una scala sale non dice quale gradino sia alto.
:::

## Esercizi {#esercizi}

::: esercizio Conseguenze di $P=PSPACE$ [base]
Supponi che domani si dimostri $P=PSPACE$. Quali altre classi coincidono con P? Quale differenza resta certa?
>>> soluzione
**Coincidono.** NP, BPP e coNP stanno fra P e PSPACE, quindi sarebbero tutte uguali a P.
---
**Resta certo.** $P\ne EXP$, quindi anche $PSPACE\ne EXP$. E $L\ne PSPACE$ darebbe $L\ne P$.
:::

::: esercizio Confronto fra polinomio ed esponenziale [base]
Trova il più piccolo $n_0$ tale che $n^{10}<2^n$ per ogni $n\ge n_0$. Suggerimento: confronta $10\log_2n$ con $n$.
>>> soluzione
**La condizione.** $10\log_2 n<n$.
---
**Le prove.** Per $n=58$: $58{,}58>58$. Per $n=59$: $58{,}83<59$. Da lì in poi $n$ cresce più in fretta di $10\log_2n$: $n_0=59$.
:::

::: esercizio Esecuzione del metodo di Savitch [medio]
Nel grafo $1\to2\to3\to4\to5$ calcola $\text{va}(1,5,2)$. Quali punti di mezzo hanno successo a ogni livello? Quante situazioni si ricordano nel momento peggiore?
>>> soluzione
**Primo livello.** Servono $\text{va}(1,m,1)$ e $\text{va}(m,5,1)$, cioè al più due passi per parte: soltanto $m=3$.
---
**Secondo livello.** Per $1\to3$ il mezzo è $2$. Per $3\to5$ è $4$.
---
**La memoria.** Tre livelli aperti ($k=2,1,0$): al più $(1,5)$ con $m=3$, poi una coppia con il suo $m$, poi l'ultima coppia. Mai entrambe le metà insieme.
:::

::: esercizio Relazione fra NP e coNP [medio]
coNP raccoglie i problemi in cui è il **no** ad avere un certificato breve. Dimostra che, se $NP\ne coNP$, allora $P\ne NP$.
>>> soluzione
**P è simmetrica.** Se un algoritmo decide un problema, scambiando le due risposte decide il problema contrario, nello stesso tempo.
---
**Il contrario.** Se fosse $P=NP$, anche NP sarebbe simmetrica, cioè $NP=coNP$. Letta al contrario, è la tesi. $\square$
:::

::: esercizio Argomento di riempimento [avanzato]
Sia NEXP la classe con certificati e controllo in tempo $2^{n^c}$. Dimostra che, se $P=NP$, allora $EXP=NEXP$. Suggerimento: aggiungi all'ingresso $2^{n^c}$ zeri.
>>> soluzione
**L'ingresso gonfiato.** Sia $A\in NEXP$ con tempo $2^{n^c}$, e $A'$ l'insieme delle parole «$x$ seguita da $2^{\lvert x\rvert^c}$ zeri» con $x\in A$. Rispetto alla nuova lunghezza $N>2^{n^c}$, il controllo di $A$ è polinomiale: $A'\in NP$.
---
**L'ipotesi.** $A'\in P$: si decide in $N^k$ passi.
---
**Il ritorno.** Per decidere se $x\in A$ si scrivono gli zeri e si usa quell'algoritmo: al più $2^{c'n^{c}}$ passi, un tempo esponenziale. Quindi $A\in EXP$. Le uguaglianze salgono verso l'alto, le differenze scendono verso il basso. $\square$
:::

## Hai capito? {#domande}

::: domanda Costo della simulazione diagonale
Nella dimostrazione di $P\ne EXP$, perché $D$ ha bisogno di un tempo più grande di quello dei programmi che contraddice?
( ) Perché deve provare tutti i certificati. | Qui certificati non ce ne sono.
(x) Perché deve simularli fino in fondo prima di rispondere il contrario. | Se il tempo scade prima, la contraddizione salta.
( ) Perché il suo codice è più lungo. | La lunghezza del codice conta poco.
:::

::: domanda Conseguenze della separazione di P ed EXP
Da $P\ne EXP$ e dalle inclusioni segue che
( ) $PSPACE\ne EXP$. | È possibile, e resta da dimostrare.
(x) almeno una fra $P\subseteq NP$, $NP\subseteq PSPACE$, $PSPACE\subseteq EXP$ è stretta. | Altrimenti P ed EXP coinciderebbero.
( ) $P\ne NP$. | Il salto potrebbe trovarsi più in alto.
:::

::: domanda Risparmio di memoria nel metodo di Savitch
Perché il metodo di Savitch usa poca memoria?
(x) Perché le due metà del cammino si controllano una dopo l'altra, nelle stesse caselle. | A ogni livello si aggiunge soltanto il punto di mezzo.
( ) Perché segna i nodi già visitati. | Segnarli costerebbe un bit per nodo.
( ) Perché trova subito il punto di mezzo giusto. | Li prova tutti: è per questo che è lento.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con molto più tempo, o molta più memoria, si risolvono problemi nuovi: lo dimostra una diagonale con il cronometro.
- $P\ne EXP$ e $L\ne PSPACE$ sono teoremi. Quasi tutti gli altri confini sono congetture.
- Per la memoria indovinare fa guadagnare al più un quadrato.
- La diagonale da sola è incapace di separare P da NP.
:::

**Prima di questa lezione**: [Algoritmi probabilistici e classe BPP](unit:spazio-casualita-e-bqp-2), [Argomento diagonale e incompletezza](unit:indecidibilita-e-riduzioni-2).

**Dopo questa lezione**: [La classe BQP](unit:spazio-casualita-e-bqp-4).

**Per approfondire**: J. Hartmanis, R. E. Stearns, *On the Computational Complexity of Algorithms*, 1965; W. J. Savitch, *Relationships between Nondeterministic and Deterministic Tape Complexities*, 1970.
