---
id: m11
titolo: I comandi della sonda Orase
sottotitolo: Dialogo davanti alla memoria di una sonda ritrovata, i cui comandi viaggiavano protetti da una chiave concordata su una curva ellittica; i multipli di un punto calcolati per raddoppi, quanti punti ha una curva su un campo finito, perché la ricerca di tutti i multipli diventa impossibile, che cosa garantisce lo scambio e che cosa resta senza protezione
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: curve ellittiche su campi finiti e crittografia; curve ellittiche e legge di gruppo; leggi di potenza e scale logaritmiche
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Corde, tangenti e casi eccezionali», «Quando il campo è finito, il disegno diventa una tabella» e «Moltiplicare un punto, condividere un segreto», e problema AV-P06.04; la sonda, il suo sistema di comando e il dialogo sono di fantasia
---
## La scena {#scena}

La sonda Orase fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Molti anni fa perse il contatto e scese con il paracadute, misurando pressione e temperatura fino al suolo, dove registrò 0,17 bar e 30 gradi sotto zero. Una squadra l'ha ritrovata fra le dune e ne ha recuperato la memoria. Sabatino Battiston, il programmatore che ricostruisce i dati delle sonde, ha scoperto che i comandi inviati dalla colonia erano cifrati con una chiave concordata su una curva ellittica. Gisella Frassinelli, che ha seguito la lezione all'avamposto Topa, lo raggiunge nella saletta tecnica.

## Il dialogo {#dialogo}

**Gisella.** All'avamposto abbiamo usato una curva con diciannove punti. Chiunque poteva provare tutti i multipli e scoprire il segreto. La sonda usava una curva più grande?

**Sabatino.** Molto più grande. I calcoli si fanno modulo un primo di settantasette cifre decimali, e la curva ha circa altrettanti punti. Un numero così riempie una riga intera della lavagna, e provarne i multipli uno a uno è impensabile.

**Gisella.** Ma allora anche calcolare $kP$ dovrebbe essere impossibile, se $k$ ha settanta cifre. Bisogna sommare $P$ con sé stesso un numero enorme di volte.

**Sabatino.** Lo sarebbe, se si sommasse un passo alla volta. Si usano i raddoppi. Per calcolare $13P$ si calcolano $2P$, $4P$ e $8P$, ciascuno raddoppiando il precedente, e poi si sommano $8P$, $4P$ e $P$, perché 13 in binario è 1101. Per un numero con $n$ cifre binarie bastano circa $n$ raddoppi e al più $n$ somme. Un numero di settantasette cifre decimali ha circa 256 cifre binarie: qualche centinaio di operazioni, una frazione di secondo per il processore della sonda.

**Gisella.** E il raddoppio funziona perché la somma dei punti è associativa.

**Sabatino.** Sì: senza l'associatività non potresti raggruppare le somme a piacere. È la proprietà più difficile da dimostrare della legge di gruppo, ed è quella che rende veloce il calcolo.

**Gisella.** E il punto all'infinito? Un calcolatore non può memorizzare l'infinito.

**Sabatino.** Il processore della sonda lavorava con le coordinate omogenee $[X:Y:Z]$ del piano proiettivo, con $x=X/Z$ e $y=Y/Z$. Il punto all'infinito della curva è $[0:1:0]$, una terna come le altre. C'è anche un vantaggio di velocità: con le coordinate omogenee le formule della somma si scrivono senza divisioni, e le divisioni modulo un primo grande sono le operazioni più lente. La divisione si fa una volta sola, alla fine, per tornare alle coordinate ordinarie.

**Gisella.** Quanti punti ha una curva modulo un primo $p$? La nostra, modulo 17, ne aveva diciannove.

**Sabatino.** Per ogni ascissa $x$ fra 0 e $p-1$, il valore $x^3+ax+b$ è un quadrato modulo $p$ più o meno nella metà dei casi, e allora dà due punti; altrimenti nessuno. In media un punto per ascissa, più il punto all'infinito: circa $p+1$. Un teorema di Hasse precisa che lo scarto da $p+1$ non supera il doppio della radice di $p$. Per $p=17$ il numero sta fra 10 e 26, e diciannove è dentro.

**Gisella.** Allora una curva modulo un primo di 256 cifre binarie ha circa $2^{256}$ punti. Provarli tutti è fuori discussione. Ma non esiste un metodo più furbo?

**Sabatino.** Esistono metodi migliori della prova di tutti i multipli. I migliori metodi noti per una curva scelta bene richiedono un numero di passi dell'ordine della radice quadrata del numero dei punti, cioè circa $2^{128}$. Se un calcolatore facesse un miliardo di miliardi di passi al secondo, circa $2^{60}$, gli servirebbero $2^{68}$ secondi, quasi diecimila miliardi di anni, circa settecento volte l'età dell'universo.

**Gisella.** Quindi lo scambio è dimostrato sicuro.

**Sabatino.** No, ed è il punto da ricordare. Nessuno ha dimostrato che non esista un metodo rapido. La sicurezza poggia su un'ipotesi: decenni di tentativi non hanno trovato un metodo molto migliore della radice quadrata per le curve scelte bene. Per alcune curve particolari, invece, metodi rapidi esistono, e quelle curve vanno evitate. È una differenza simile a quella fra un teorema e una legge osservata.

**Gisella.** C'è una cosa che mi preoccupava già all'avamposto. Se un intruso intercetta i messaggi e si mette in mezzo, potrebbe concordare una chiave con la colonia fingendosi la sonda, e un'altra con la sonda fingendosi la colonia.

**Sabatino.** Lo scambio da solo non lo impedisce. Il punto pubblico della sonda, $A=aP$, era stato memorizzato nel calcolatore della colonia prima del lancio, e quello della colonia nella memoria della sonda. Ciascuno dei due sapeva quale punto aspettarsi dall'altro, e un intruso con un punto diverso sarebbe stato scoperto. La matematica del gruppo garantisce che le due parti ottengano lo stesso punto; chi siano le due parti lo garantisce un accordo preso prima.

**Gisella.** E il segreto $a$ della sonda? Se qualcuno avesse recuperato la sonda prima di noi?

**Sabatino.** È una buona domanda, e riguarda le persone e le macchine più che i punti. Il segreto era scritto in una memoria che si cancellava a ogni accensione dopo l'atterraggio. Ho controllato: la memoria è vuota. I comandi registrati restano cifrati, e senza il segreto non li leggeremo mai. Leggeremo invece i dati dell'atmosfera, che viaggiavano in chiaro, perché nessuno aveva motivo di nasconderli.

**Gisella.** Un'ultima domanda. All'avamposto il punto comune era $16P=(10,11)$. Come si passa da un punto a una chiave?

**Sabatino.** Si prende per esempio l'ascissa del punto comune, che è un numero come un altro, e la si trasforma con una funzione fissata in una sequenza di bit della lunghezza richiesta. Le due parti ottengono la stessa sequenza perché partono dallo stesso punto. È un passaggio tecnico, e la geometria finisce prima: con la somma delle corde e delle tangenti, in un insieme di punti che nessun disegno può più rappresentare.

## Che cosa resta {#bilancio}

Sulle curve ellittiche modulo un primo i multipli di un punto si calcolano con un numero di operazioni proporzionale al numero delle cifre binarie del moltiplicatore, grazie all'associatività. Il numero dei punti è vicino a $p+1$, entro il doppio della radice di $p$. Per curve con circa $2^{256}$ punti i migliori metodi noti per invertire il calcolo richiedono circa $2^{128}$ passi, e la sicurezza poggia su questa esperienza, che nessun teorema garantisce. Lo scambio dà alle due parti lo stesso punto; l'identità delle parti e la custodia dei segreti richiedono accordi e procedure diversi.

## Domande di controllo {#controllo}

::: esercizio I raddoppi per 45 [base]
Quanti raddoppi e quante somme servono per calcolare $45P$ con il metodo dei raddoppi?
>>> soluzione
45 in binario è 101101, cioè $32+8+4+1$. Servono cinque raddoppi, fino a $32P$, e tre somme.
:::

::: esercizio Il teorema di Hasse [medio]
Fra quali valori deve stare il numero dei punti di una curva ellittica modulo 101, punto all'infinito compreso?
>>> soluzione
$p+1=102$ e $2\sqrt{101}\approx20{,}1$: il numero sta fra 82 e 122.
:::

::: esercizio Il tempo di una ricerca [medio]
Una curva ha circa $2^{80}$ punti. Con un metodo che richiede un numero di passi dell'ordine della radice quadrata del numero dei punti, e un calcolatore che fa $2^{30}$ passi al secondo, quanto tempo servirebbe? È una curva adatta alla sonda?
>>> soluzione
Servono circa $2^{40}$ passi, cioè $2^{10}=1024$ secondi, circa diciassette minuti. La curva è troppo piccola.
:::
