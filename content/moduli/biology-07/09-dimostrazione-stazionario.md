---
id: m09
titolo: Il valore stazionario, ricavato per intero
sottotitolo: Dalla legge di velocità alla soluzione, con evaporazione e ricambio
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: valore stazionario; decomposizione del primo ordine; tempo di dimezzamento; ambienti che concentrano
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., cap. 17; Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione Produrre è metà del lavoro: accumulo e decomposizione
c-gr: g/9.81
---

Il giacimento di cristalli di solfato a nord di {{colonia}} è il luogo dove Ottavia Ranieri svolge la dimostrazione, perché le croste concentriche delle pozze fossili mostrano a occhio il risultato del processo che la matematica descrive.

## Il problema {#problema}

Una molecola viene prodotta a velocità costante $P$ e si decompone con velocità proporzionale alla propria concentrazione.

Il bilancio si scrive

$$\frac{dc}{dt} = P - kc ,$$

con $c$ in moli per litro, $P$ in moli per litro e per unità di tempo, $k$ in unità di tempo inverse.

La condizione iniziale è $c(0) = 0$, cioè nessuna molecola presente all'inizio.

## La soluzione {#soluzione}

L'equazione è lineare del primo ordine e si risolve separando le variabili.

$$\frac{dc}{P - kc} = dt$$

Integrando il membro di sinistra fra zero e $c$ e quello di destra fra zero e $t$:

$$-\frac{1}{k} \ln\frac{P - kc}{P} = t$$

$$\frac{P - kc}{P} = e^{-kt}$$

$$c(t) = \frac{P}{k}\left(1 - e^{-kt}\right) .$$

Il limite per tempi lunghi dà il valore stazionario:

$$c_\infty = \frac{P}{k} .$$

Lo stesso risultato si ottiene più in fretta ponendo la derivata uguale a zero nell'equazione di partenza, e il passaggio completo serve perché fornisce anche il tempo necessario ad arrivarci.

## La forma con il tempo di dimezzamento {#dimezzamento}

Poiché $k = \ln 2 / t_{1/2}$, il valore stazionario si riscrive

$$c_\infty = \frac{P \, t_{1/2}}{\ln 2} = 1{,}443 \, P \, t_{1/2} .$$

La forma è utile perché i dati sperimentali danno tempi di dimezzamento invece di costanti.

| Prodotto | t₁⸝₂ a 0 °C | P (µmol/(L·anno)) | c∞ (µmol/L) |
|---|---|---|---|
| glicina | 10⁶ anni | 0,8 | 1,2×10⁶ |
| adenina | 10⁴ anni | 0,02 | 2,9×10² |
| ribosio | 44 anni | 0,5 | 32 |
| acido cianidrico | 2 anni | 40 | 115 |

La tabella mostra il punto che la dimostrazione serve a stabilire: il valore stazionario dipende dal prodotto fra produzione e stabilità, quindi una molecola prodotta in abbondanza e fragile può accumularsi meno di una prodotta poco e stabile.

Il confronto fra la seconda e la quarta riga lo rende evidente: l'acido cianidrico è prodotto duemila volte più dell'adenina e arriva a una concentrazione stazionaria inferiore alla metà, perché il suo tempo di dimezzamento è cinquemila volte più breve.

## L'aggiunta del ricambio {#ricambio}

Un ambiente reale perde molecole anche per ricambio d'acqua, con velocità proporzionale alla concentrazione e costante $q$.

Il bilancio diventa

$$\frac{dc}{dt} = P - (k + q)c ,$$

identico al precedente con $k$ sostituito da $k+q$, quindi

$$c_\infty = \frac{P}{k + q} .$$

La forma dice quale dei due processi domini: quello con la costante maggiore.

| Situazione | k (anni⁻¹) | q (anni⁻¹) | Chi domina |
|---|---|---|---|
| pozza chiusa, molecola stabile | 10⁻⁶ | 0 | la decomposizione |
| pozza con sorgente, molecola stabile | 10⁻⁶ | 0,5 | il ricambio |
| pozza con sorgente, molecola fragile | 2 | 0,5 | la decomposizione |
| lago con emissario, molecola fragile | 2 | 5 | il ricambio |

La seconda riga descrive la situazione più comune nelle pozze alimentate, e spiega perché la chimica prebiotica preferisca gli ambienti chiusi.

## L'aggiunta dell'evaporazione {#evaporazione}

L'evaporazione riduce il volume invece di rimuovere soluto, quindi agisce in modo diverso dai due termini precedenti.

Se il volume si riduce con velocità relativa $e$, cioè $V(t) = V_0 e^{-et}$, il numero di moli $n$ segue

$$\frac{dn}{dt} = P V - k n ,$$

e dividendo per il volume si ottiene, per la concentrazione,

$$\frac{dc}{dt} = P - kc + ec .$$

Il termine di evaporazione ha segno opposto a quello di decomposizione, quindi

$$c_\infty = \frac{P}{k - e} ,$$

valida finché $e < k$.

Quando l'evaporazione è più rapida della decomposizione la concentrazione cresce senza limite, finché la soluzione non raggiunge la saturazione e il soluto precipita.

Questo è esattamente ciò che le croste di solfato del giacimento mostrano: l'evaporazione ha vinto, e il risultato è un deposito solido.

| e / k | Comportamento |
|---|---|
| molto minore di 1 | valore stazionario quasi uguale a P/k |
| 0,5 | valore stazionario doppio |
| 0,9 | valore stazionario decuplicato |
| maggiore di 1 | crescita fino alla saturazione |

## La perdita del secondo ordine {#secondo}

L'ultimo caso riguarda le molecole che si perdono reagendo fra loro, come gli zuccheri che polimerizzano in catrame.

Il bilancio diventa

$$\frac{dc}{dt} = P - k_2 c^2 ,$$

e il valore stazionario si ottiene annullando la derivata:

$$c_\infty = \sqrt{\frac{P}{k_2}} .$$

La dipendenza dalla radice ha una conseguenza pratica importante: raddoppiare la produzione aumenta la concentrazione stazionaria solo del quarantuno per cento, invece di raddoppiarla.

| Fattore sulla produzione | Primo ordine | Secondo ordine |
|---|---|---|
| 2 | 2,00 | 1,41 |
| 10 | 10,0 | 3,16 |
| 100 | 100 | 10,0 |

La colonna di destra spiega perché l'evaporazione favorisca le molecole fragili all'idrolisi e penalizzi quelle che reagiscono fra loro: concentrare un fattore quaranta moltiplica per quaranta la concentrazione di una molecola del primo ordine e per sei quella di una del secondo.

Il registro delle pozze considera questa asimmetria il risultato teorico più utile dell'intero programma, perché prevede quali molecole un ambiente concentrante debba contenere e quali no.

## Domande {#esercizi}

::: esercizio Il valore stazionario con ricambio [base]
Una molecola con $k = 0{,}02$ anni⁻¹ in una pozza con $q = 0{,}08$ anni⁻¹, prodotta a 5 µmol/(L·anno). Quale concentrazione raggiunge?
>>> soluzione
$c_\infty = 5/(0{,}02+0{,}08) = 50$ micromoli per litro.
:::

::: esercizio L'evaporazione che vince [medio]
Che cosa succede quando la velocità relativa di evaporazione supera la costante di decomposizione?
>>> soluzione
La concentrazione cresce senza raggiungere un valore stazionario, finché la soluzione non arriva alla saturazione e il soluto precipita. Le croste minerali delle pozze fossili sono il risultato di questa condizione.
:::

::: esercizio Primo contro secondo ordine [avanzato]
In una pozza il volume si riduce di un fattore 40 nella stagione secca. Confrontare l'effetto sulla concentrazione di una molecola che si perde per idrolisi e di una che polimerizza, e discutere che cosa se ne deduce sulla composizione del residuo.
>>> soluzione
Per la molecola del primo ordine la concentrazione cresce proporzionalmente al fattore di concentrazione, quindi di quaranta volte, perché il bilancio resta lineare. Per quella del secondo ordine la produzione per unità di volume cresce di quaranta e la concentrazione stazionaria come la radice, quindi di 6,3 volte.
:::
