---
id: m09
titolo: La frequenza allelica, ricavata
sottotitolo: Dalla fitness al tempo di sostituzione
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: fitness; coefficiente di selezione; frequenza allelica; selezione direzionale; vantaggio dell'eterozigote
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §21.3; Libro della galassia, capitolo «Ereditarietà e selezione naturale», sezione Fitness e selezione
c-gr: g/9.81
---

Il giacimento di cristalli di gesso a monte delle serre serve da aula esterna, e Mirka Jelínková vi svolge la dimostrazione con la lavagna portatile.

## Il punto di partenza {#partenza}

Si consideri una popolazione aploide con due tipi, di frequenze $p$ e $1-p$, in cui il primo lascia $1+s$ volte i discendenti del secondo.

| Grandezza | Prima della riproduzione | Contributo alla generazione successiva |
|---|---|---|
| tipo favorito | p | p(1+s) |
| tipo sfavorito | 1−p | 1−p |
| totale | 1 | 1+sp |

La terza riga è la fitness media della popolazione, e serve a normalizzare le frequenze.

## La frequenza successiva {#successiva}

Dividendo il contributo del tipo favorito per il totale:

$$p' = \frac{p(1+s)}{1+sp}$$

La variazione per generazione si ottiene sottraendo $p$:

$$\Delta p = \frac{p(1+s) - p(1+sp)}{1+sp} = \frac{sp(1-p)}{1+sp}$$

Il numeratore contiene il prodotto $p(1-p)$, che si annulla agli estremi e vale un quarto a metà, quindi la selezione è più efficace quando entrambi i tipi sono abbondanti.

| p | p(1−p) | Δp con s = 0,2 |
|---|---|---|
| 0,01 | 0,0099 | 0,0020 |
| 0,10 | 0,090 | 0,0176 |
| 0,50 | 0,250 | 0,0455 |
| 0,90 | 0,090 | 0,0153 |
| 0,99 | 0,0099 | 0,0017 |

## Il passaggio al rapporto {#rapporto}

La formula diventa molto più semplice se si considera il rapporto fra le due frequenze invece della frequenza stessa.

$$\frac{p'}{1-p'} = \frac{p(1+s)/(1+sp)}{(1-p)/(1+sp)} = (1+s)\,\frac{p}{1-p}$$

Il denominatore comune si semplifica, e il rapporto si moltiplica per $1+s$ a ogni generazione.

::: legge Crescita geometrica del rapporto
$$\frac{p_t}{1-p_t} = (1+s)^t\,\frac{p_0}{1-p_0}$$
Il rapporto fra le frequenze dei due tipi cresce in progressione geometrica, con ragione pari a uno più il coefficiente di selezione.
:::

Il risultato trasforma un problema non lineare in uno lineare, perché il logaritmo del rapporto cresce di una quantità costante a ogni generazione.

## Il tempo di sostituzione {#tempo}

Prendendo il logaritmo e risolvendo per $t$:

$$t = \frac{\ln\dfrac{p_1}{1-p_1} - \ln\dfrac{p_0}{1-p_0}}{\ln(1+s)}$$

| Passaggio | Numeratore | s = 0,5 | s = 0,2 | s = 0,05 |
|---|---|---|---|---|
| da 0,01 a 0,99 | 9,19 | 23 | 50 | 188 |
| da 0,05 a 0,95 | 5,89 | 15 | 32 | 121 |
| da 0,20 a 0,80 | 2,77 | 7 | 15 | 57 |

Il numeratore dipende soltanto dagli estremi del passaggio, il denominatore soltanto dal coefficiente, quindi la tabella si costruisce con due moltiplicazioni.

## Il caso diploide {#diploide}

Nei diploidi la fitness si assegna ai tre genotipi, e la fitness media vale

$$\bar w = p^2 w_{AA} + 2pq\,w_{Aa} + q^2 w_{aa}$$

La frequenza successiva dell'allele A si ottiene contando le sue copie pesate per la fitness:

$$p' = \frac{p^2 w_{AA} + pq\,w_{Aa}}{\bar w}$$

Nel caso di vantaggio dell'eterozigote, con fitness $1-s_1$, $1$ e $1-s_2$, la frequenza si stabilizza dove la variazione si annulla.

Imponendo $p' = p$ si ottiene, dopo semplificazione,

::: legge Equilibrio con vantaggio dell'eterozigote
$$q^* = \frac{s_1}{s_1+s_2}$$
:::

| s₁ | s₂ | q* | Verifica numerica |
|---|---|---|---|
| 0,1 | 0,9 | 0,100 | stabile |
| 0,3 | 0,3 | 0,500 | stabile |
| 0,6 | 0,2 | 0,750 | stabile |

La terza colonna si ricava dalla formula, e la quarta indica che l'equilibrio è stabile: una deviazione in un verso produce una variazione nell'altro.

| Frequenza iniziale | Dopo 10 generazioni, con s₁ = 0,3 e s₂ = 0,3 |
|---|---|
| 0,10 | 0,40 |
| 0,30 | 0,47 |
| 0,70 | 0,53 |
| 0,90 | 0,60 |

Le quattro righe convergono verso metà, e la convergenza è più lenta vicino all'equilibrio perché la variazione si annulla là.

Jelínková chiude la dimostrazione osservando che l'equilibrio spiega perché una popolazione possa mantenere indefinitamente un allele dannoso in omozigosi, e che il caso dell'orzo della sesta stagione ne è un esempio nelle serre.

## Che cosa la derivazione assume {#assunzioni}

La dimostrazione poggia su quattro ipotesi, e ciascuna esclude un fenomeno reale.

| Ipotesi | Fenomeno escluso | Effetto della sua inclusione |
|---|---|---|
| popolazione infinita | deriva genetica | introduce fluttuazioni casuali |
| generazioni separate | sovrapposizione fra generazioni | complica il calcolo senza cambiare l'esito |
| fitness costante | dipendenza dalla frequenza | può produrre equilibri |
| un solo locus | interazione fra geni | può invertire il verso della selezione |

La terza riga descrive un caso frequente: quando la fitness di un genotipo dipende da quanto è raro, la selezione mantiene entrambi gli alleli invece di eliminarne uno.

| Tipo di dipendenza | Esito |
|---|---|
| il raro è favorito | polimorfismo stabile |
| il comune è favorito | uno dei due si fissa |
| nessuna dipendenza | dinamica della formula |

La prima riga si osserva nelle serre con i patogeni assenti e nelle popolazioni naturali con i parassiti, dove un genotipo raro sfugge al riconoscimento.

La quarta riga dell'elenco è la più insidiosa: un allele favorevole in un contesto genetico può risultare dannoso in un altro, quindi la sua fitness dipende dal resto del genoma.

| Interazione | Effetto sulla selezione |
|---|---|
| geni indipendenti | la formula vale per ciascuno |
| geni che interagiscono | la fitness di un allele dipende dall'altro |
| geni associati sullo stesso cromosoma | la selezione agisce sulla combinazione |

La terza riga è il caso che il programma ha incontrato con il colore del baccello e la posizione dei fiori, e Jelínková annota che in quel caso i due caratteri vanno trattati come un carattere solo finché non si trova un individuo ricombinante.

## Domande {#esercizi}

::: esercizio La variazione massima [base]
Per quale frequenza la variazione per generazione è massima?
>>> soluzione
Attorno a metà, perché il numeratore contiene il prodotto della frequenza per il suo complemento, massimo a 0,5. Il denominatore sposta leggermente il massimo verso valori minori.
:::

::: esercizio Il tempo di sostituzione [medio]
Quante generazioni per passare da 0,05 a 0,95 con s = 0,2?
>>> soluzione
Il numeratore vale $2\ln 19 = 5{,}89$, quindi $t = 5{,}89/\ln 1{,}2 = 32$ generazioni.
:::

::: esercizio La semplificazione del rapporto [avanzato]
Perché passare al rapporto fra le frequenze linearizza il problema?
>>> soluzione
Perché la normalizzazione, cioè la divisione per la fitness media, è comune al numeratore e al denominatore del rapporto e si semplifica. Resta la sola moltiplicazione per il fattore di fitness relativa, quindi il rapporto segue una progressione geometrica esatta invece di una ricorrenza non lineare.
:::
