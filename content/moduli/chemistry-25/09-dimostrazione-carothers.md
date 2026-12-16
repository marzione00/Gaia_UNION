---
id: m09
titolo: Da dove viene l'equazione di Carothers
sottotitolo: Il conteggio delle molecole e la distribuzione di Flory
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:stromatoliti
concetti: equazione di Carothers; grado di polimerizzazione; polimerizzazione per condensazione; massa molare media numerale; indice di polidispersione
fonti: W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitolo 8; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitolo 2; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitolo 3; Libro della galassia, capitolo «Polimeri e materiali», sezione «Catene lunghe da reazioni quasi complete»
---

## La derivazione elementare {#elementare}

L'equazione di Carothers si ricava con un conteggio che richiede tre righe.

Si consideri una policondensazione che parte da $N_0$ molecole di monomero, ciascuna con due gruppi funzionali, e si definisca $p$ la frazione di gruppi che hanno reagito.

Ogni reazione unisce due molecole in una, quindi riduce di uno il numero di molecole presenti. Il numero di reazioni avvenute vale $N_0 p$, perché ogni molecola porta due gruppi e ogni reazione ne consuma due, uno per parte.

Il numero di molecole residue vale quindi

$$N = N_0 - N_0 p = N_0(1-p) .$$

Il grado di polimerizzazione medio è il numero di unità per molecola, cioè

$$\bar{X}_n = \frac{N_0}{N} = \frac{1}{1-p} .$$

La derivazione è indipendente dal meccanismo, perché vale per qualunque reazione che unisca due molecole in una, comunque essa avvenga.

## La versione con lo squilibrio {#squilibrio}

Il caso con due monomeri diversi in quantità non esattamente uguali richiede un passaggio in più, e il modulo sull'errore ne ha usato il risultato.

Siano $N_A$ e $N_B$ i numeri di gruppi funzionali dei due tipi, con $N_A \le N_B$, e sia $r = N_A/N_B$ il loro rapporto.

Il numero di molecole iniziali vale $(N_A + N_B)/2$, perché ogni molecola porta due gruppi dello stesso tipo.

Detta $p$ la frazione di gruppi A che hanno reagito, le reazioni avvenute sono $N_A p$, e le molecole residue valgono

$$N = \frac{N_A + N_B}{2} - N_A p .$$

Il grado di polimerizzazione è il rapporto fra le molecole iniziali e quelle residue:

$$\bar{X}_n = \frac{(N_A+N_B)/2}{(N_A+N_B)/2 - N_A p} = \frac{1+r}{1+r-2rp} ,$$

dove si è diviso numeratore e denominatore per $N_B/2$.

A conversione completa, $p = 1$, l'espressione si riduce a $(1+r)/(1-r)$, che è il limite invalicabile imposto dallo squilibrio.

## La distribuzione di Flory {#flory}

L'equazione di Carothers dà la media, e Paul Flory ricavò negli anni quaranta la distribuzione completa.

L'ipotesi è che tutti i gruppi funzionali abbiano la stessa reattività, indipendentemente dalla lunghezza della catena a cui appartengono. L'ipotesi si chiama principio di uguale reattività ed è verificata sperimentalmente per la maggior parte delle policondensazioni.

Sotto quell'ipotesi, la probabilità che una molecola scelta a caso contenga esattamente $x$ unità vale

$$P(x) = p^{x-1}(1-p) ,$$

cioè la probabilità che $x-1$ legami siano stati formati e il successivo no.

La distribuzione è geometrica, e da essa si ricavano le due medie.

La media numerale è $\bar{X}_n = 1/(1-p)$, che riproduce l'equazione di Carothers.

La media ponderale, pesando ciascuna molecola per la propria massa, vale $\bar{X}_w = (1+p)/(1-p)$.

L'indice di polidispersione è quindi

$$D = \frac{\bar{X}_w}{\bar{X}_n} = 1 + p ,$$

che tende a due per conversioni vicine a uno.

## Perché l'indice vale due {#due}

Il risultato è notevole e merita un commento, perché è uno dei pochi valori esatti della scienza dei polimeri.

Per una policondensazione ideale, portata a conversione elevata, l'indice di polidispersione vale due indipendentemente da tutto: dal monomero, dalla temperatura, dalla velocità di reazione, dal catalizzatore.

La ragione è che la distribuzione geometrica è completamente determinata dal solo parametro $p$, e per $p$ vicino a uno il rapporto fra le due medie tende al suo limite.

Il valore due è quindi un criterio di controllo. Un lotto con indice molto diverso da due segnala che qualcosa viola l'ipotesi: reazioni secondarie, reattività diversa fra i gruppi, miscelazione imperfetta, oppure una distribuzione di lunghezze imposta dall'esterno.

Il registro delle catene riporta la regola che la linea applica: un indice fra 1,9 e 2,2 è normale, uno fuori da quell'intervallo richiede un'indagine.

## Che cosa la derivazione presuppone {#presuppone}

Tre ipotesi, che il modulo sui limiti riprende.

**L'uguale reattività.** Vale bene per molecole oltre le poche unità, e cade per i primi stadi, dove un gruppo su una molecola piccola è più accessibile.

**L'assenza di ciclizzazione.** Una catena può chiudersi su sé stessa formando un anello invece di legarsi a un'altra, e ogni ciclizzazione sottrae una molecola senza allungare nulla. La probabilità dipende dalla lunghezza e dalla diluizione, ed è il motivo per cui le policondensazioni si fanno concentrate.

**L'assenza di monomeri con più di due gruppi.** Un monomero trifunzionale produce ramificazioni e, oltre una certa conversione, una rete: la derivazione cessa di valere e serve la teoria della gelificazione.

## Domande {#esercizi}

::: esercizio Il conteggio [base]
Perché il numero di molecole residue vale $N_0(1-p)$?
>>> soluzione
Perché ogni reazione unisce due molecole in una, riducendone il numero di uno, e le reazioni avvenute sono $N_0 p$. Sottraendole dal numero iniziale si ottiene il risultato.
:::

::: esercizio L'indice che vale due [medio]
Perché una policondensazione ideale ha indice di polidispersione pari a due?
>>> soluzione
Perché la distribuzione delle lunghezze è geometrica, determinata dal solo parametro $p$, e il rapporto fra media ponderale e numerale vale $1+p$, che tende a due per conversioni elevate.
:::

::: esercizio La ciclizzazione [avanzato]
Perché le policondensazioni si conducono in soluzione concentrata o in massa?
>>> soluzione
Perché in diluizione una catena ha più probabilità di incontrare la propria estremità che un'altra molecola, quindi si chiude ad anello. Ogni ciclizzazione sottrae una molecola senza allungare la catena, abbassando il grado di polimerizzazione.
:::

::: esercizio Il monomero trifunzionale [avanzato]
Che cosa succede se si aggiunge un monomero con tre gruppi funzionali?
>>> soluzione
Si formano ramificazioni, e oltre una conversione critica le ramificazioni collegano tutte le catene in un'unica rete: il sistema gelifica. L'equazione di Carothers cessa di valere e serve la teoria della gelificazione.
:::
