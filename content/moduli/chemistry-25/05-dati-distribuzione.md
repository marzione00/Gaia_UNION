---
id: m05
titolo: La distribuzione dei pesi molecolari
sottotitolo: Leggere un cromatogramma a permeazione di gel
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: massa molare media numerale; massa molare media ponderale; indice di polidispersione; grado di polimerizzazione; polimero
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitolo 28; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitolo 4; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitolo 7; Libro della galassia, capitolo «Polimeri e materiali», sezione «La massa molare media»
---

## Da dove vengono i dati {#provenienza}

La cromatografia a permeazione di gel separa le molecole per dimensione: la colonna contiene un gel poroso, e le molecole grandi, che non entrano nei pori, escono prima di quelle piccole.

Il rivelatore misura la concentrazione in uscita, e la curva che ne risulta è la distribuzione delle masse molari del campione, una volta tarata la colonna con standard di massa nota.

Zainab Osei la esegue su ogni lotto prodotto dall'impianto. La tabella riporta i dati di tre lotti di polietilene, discretizzati in otto classi di massa.

| Massa molare | Lotto 1 (% in massa) | Lotto 2 | Lotto 3 |
|---|---|---|---|
| 5 000 | 2 | 11 | 1 |
| 15 000 | 8 | 18 | 4 |
| 40 000 | 21 | 20 | 13 |
| 80 000 | 32 | 17 | 28 |
| 150 000 | 24 | 14 | 31 |
| 300 000 | 10 | 11 | 17 |
| 600 000 | 3 | 6 | 5 |
| 1 200 000 | 0 | 3 | 1 |

I tre lotti provengono dalla stessa linea, con condizioni leggermente diverse, e il confronto serve a mostrare che cosa le medie nascondono.

## Prima osservazione: le medie {#medie}

Dalle percentuali in massa si calcolano le due medie.

| Lotto | $\bar{M}_n$ | $\bar{M}_w$ | Indice |
|---|---|---|---|
| 1 | 48 600 | 119 300 | 2,45 |
| 2 | 23 500 | 150 900 | 6,42 |
| 3 | 70 700 | 167 800 | 2,37 |

Il lotto 2 ha la media numerale più bassa, perché contiene molte catene corte, e un indice di polidispersione quasi tre volte quello degli altri due.

Il confronto fra i lotti 1 e 3 mostra invece due distribuzioni di forma simile, con indici quasi uguali, spostate l'una rispetto all'altra.

## Seconda osservazione: il calcolo {#calcolo}

Il passaggio dalle percentuali in massa alle medie richiede attenzione, e il registro delle catene riporta il procedimento per esteso.

Le percentuali in massa, indicate con $w_i$, danno direttamente la media ponderale:

$$\bar{M}_w = \sum_i w_i M_i ,$$

con i pesi normalizzati a uno.

Per la media numerale serve passare al numero di molecole, che si ottiene dividendo la massa per la massa molare:

$$\bar{M}_n = \frac{1}{\sum_i w_i/M_i} .$$

Per il lotto 1: $\bar{M}_w = 0{,}02 \times 5\,000 + 0{,}08 \times 15\,000 + \ldots = 1{,}193\times10^{5}$.

E $\sum w_i/M_i = 0{,}02/5\,000 + 0{,}08/15\,000 + \ldots = 2{,}057\times10^{-5}$, da cui $\bar{M}_n = 4{,}86\times10^{4}$.

L'errore più frequente consiste nell'applicare la formula della media numerale alle percentuali in massa senza convertirle, e il risultato che ne esce è la media ponderale con un altro nome.

## Terza osservazione: che cosa le medie nascondono {#nascondono}

Il lotto 2 ha una media ponderale del ventisei per cento superiore al lotto 1, e una resistenza meccanica inferiore.

La spiegazione sta nelle code. Il lotto 2 ha l'undici per cento di massa in catene da 5 000, che corrispondono a un grado di polimerizzazione di 180: troppo corte per intrecciarsi efficacemente con le vicine. Quelle catene si comportano da plastificante, riducendo la resistenza, e in più costituiscono punti deboli.

La media ponderale elevata viene dall'altra coda, il tre per cento di massa in catene da 1 200 000, che alza la viscosità del fuso rendendo il materiale difficile da estrudere.

Il lotto 2 è quindi insieme fragile e difficile da lavorare, che è esattamente la combinazione che un indice di polidispersione di 6,4 predice.

## Quarta osservazione: la diagnosi {#diagnosi}

Zainab ha ricostruito la causa confrontando i parametri di processo dei tre lotti.

Il lotto 2 era stato prodotto con una temperatura di reattore più alta di dodici gradi, per un guasto al controllo.

La temperatura più alta ha due effetti opposti sulla distribuzione. Accelera la decomposizione dell'iniziatore, quindi avvia più catene e le accorcia; e accelera le reazioni di trasferimento di catena al polimero, che producono ramificazioni e catene molto lunghe.

I due effetti insieme allargano la distribuzione dalle due parti, che è esattamente ciò che la tabella mostra.

## Quinta osservazione: che cosa manca {#manca}

Zainab chiude con l'elenco di ciò che la misura non dice.

Le ramificazioni. La cromatografia separa per dimensione in soluzione, e una catena ramificata è più compatta di una lineare della stessa massa: viene quindi attribuita a una massa minore del vero. La correzione richiede un rivelatore di luce diffusa, che l'avamposto non ha.

La composizione. Per un copolimero la distribuzione delle masse non dice nulla sulla distribuzione della composizione fra le catene, e due catene della stessa massa possono avere composizioni diverse.

La struttura terminale. I gruppi all'estremità delle catene determinano la stabilità termica, e la cromatografia non li vede.

Ingmar usa il primo punto in classe per discutere che cosa significhi tarare uno strumento: la colonna è tarata con standard lineari, e applicarla a un polimero ramificato significa usare una taratura fuori dal suo campo di validità.

## Che cosa i tre lotti insegnano sul processo {#processo}

Il confronto fra le tre curve chiude il discorso con un'osservazione sul reattore invece che sul prodotto.

Il lotto con indice 6,42 proveniva dall'autoclave con il sistema di agitazione parzialmente guasto, scoperto due settimane dopo. Un'agitazione insufficiente crea zone a concentrazione e temperatura diverse, e ciascuna zona produce catene di lunghezza propria: la distribuzione complessiva è la somma di distribuzioni diverse, quindi è larga.

Il lotto con indice 2,37 veniva dalla linea metallocenica, con un solo tipo di sito attivo.

Il lotto intermedio, con indice 2,45, era stato prodotto con il sistema Ziegler nel reattore tubolare, in condizioni nominali.

La lezione pratica che il reparto ne ha tratto è che l'indice di polidispersione funziona da spia del reattore prima ancora che da specifica del prodotto. Un indice che si allontana dal valore abituale per quella linea segnala che qualcosa nel reattore è cambiato, e il registro delle catene riporta che negli undici anni dell'impianto quella spia ha anticipato quattro guasti.

## Domande {#esercizi}

::: esercizio Le due formule [medio]
Perché la media numerale si calcola come inverso della somma dei rapporti $w_i/M_i$?
>>> soluzione
Perché $w_i/M_i$ è proporzionale al numero di molecole nella classe $i$, e la media numerale è la massa totale divisa per il numero totale di molecole. Normalizzando le masse a uno, il denominatore diventa quella somma.
:::

::: esercizio Le due code [medio]
Perché il lotto 2 è insieme fragile e difficile da lavorare?
>>> soluzione
Perché contiene entrambe le code: le catene da 5 000, troppo corte per intrecciarsi, riducono la resistenza; le catene da 1 200 000 alzano la viscosità del fuso.
:::

::: esercizio La causa [avanzato]
Perché una temperatura più alta allarga la distribuzione da entrambe le parti?
>>> soluzione
Perché accelera la decomposizione dell'iniziatore, avviando più catene e accorciandole, e insieme accelera il trasferimento di catena al polimero, che produce ramificazioni e catene molto lunghe. I due effetti agiscono sulle due code.
:::

::: esercizio La taratura fuori campo [avanzato]
Perché la cromatografia a permeazione di gel sottostima la massa di un polimero ramificato?
>>> soluzione
Perché separa per dimensione in soluzione, e una catena ramificata occupa un volume minore di una lineare della stessa massa. La colonna, tarata con standard lineari, la attribuisce quindi a una massa inferiore.
:::
