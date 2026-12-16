---
id: m04
titolo: Il messaggio ricopiato a mano
sottotitolo: Venti copiature successive e una statistica di errori
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: mutazione; sostituzione; inserzione; delezione; tasso di mutazione; distribuzione di Poisson
fonti: Procedura del programma, scheda 2; J. R. Morris et al., Biology: How Life Works, 2ª ed., §12.3; Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Un'esperienza
c-gr: g/9.81
---

Le serre di {{colonia}} hanno la stanza più ampia della trincea, e Camillo Garofani vi conduce il primo esperimento dell'anno perché richiede venti persone sedute in fila.

L'esperimento dura un'ora e produce una tavola di dati reale.

## La procedura {#procedura}

1. Il primo della fila riceve un foglio con quaranta caratteri scritti a macchina, ad esempio una sequenza di lettere A, C, G e T.
2. Lo ricopia a mano su un foglio nuovo, senza rileggere il proprio lavoro, e passa soltanto la propria copia al secondo.
3. Ogni partecipante ricopia la copia ricevuta e passa la propria al successivo.
4. Al ventesimo passaggio il foglio torna a Garofani, che lo confronta con l'originale.
5. Si ripete con quattro file in parallelo, partendo tutte dalla stessa sequenza.

La seconda operazione contiene la regola che rende l'esperimento significativo: nessuno rilegge, quindi non esiste correzione delle bozze.

## I risultati {#risultati}

| Fila | Differenze dall'originale dopo 20 copiature |
|---|---|
| prima | 7 |
| seconda | 4 |
| terza | 11 |
| quarta | 6 |

La media vale sette differenze su quaranta caratteri dopo venti passaggi, cioè un tasso di

$$\mu = \frac{7}{40 \times 20} = 8{,}8\times10^{-3}$$

errori per carattere per copiatura.

| Tipo di errore | Conteggio complessivo sulle quattro file |
|---|---|
| sostituzione di una lettera | 19 |
| omissione di una lettera | 5 |
| ripetizione di una lettera | 3 |
| scambio di due lettere adiacenti | 1 |

La prima riga domina, come nella copiatura biologica, e le due successive corrispondono a delezioni e inserzioni.

| Lettere coinvolte nelle sostituzioni | Conteggio |
|---|---|
| C scritta al posto di G | 6 |
| G al posto di C | 5 |
| A al posto di G | 3 |
| T al posto di A | 2 |
| altre combinazioni | 3 |

Le prime due righe raccolgono più della metà delle sostituzioni, perché le lettere C e G hanno forma simile nella grafia corsiva, e Garofani fa notare l'analogia con le transizioni fra basi di forma simile.

## Il confronto con la distribuzione attesa {#poisson}

Con un tasso di $8{,}8\times10^{-3}$ per carattere, il numero atteso di errori introdotti da un singolo partecipante vale

$$\lambda = 40 \times 8{,}8\times10^{-3} = 0{,}35$$

| Errori introdotti da un partecipante | Partecipanti attesi su 80 | Osservati |
|---|---|---|
| 0 | 56 | 58 |
| 1 | 20 | 17 |
| 2 | 3,4 | 4 |
| 3 o più | 0,4 | 1 |

Le due colonne concordano, quindi la distribuzione degli errori fra i partecipanti è compatibile con quella di Poisson.

Il conteggio richiede di confrontare ogni copia con la precedente invece che con l'originale, operazione che Garofani fa eseguire alla classe come parte dell'esperimento.

## La variante con la correzione {#correzione}

La seconda tornata aggiunge una regola: ogni partecipante rilegge la propria copia una volta prima di passarla.

| Condizione | Differenze dopo 20 copiature, media |
|---|---|
| senza rilettura | 7,0 |
| con una rilettura | 1,8 |
| con due riletture | 1,2 |
| con rilettura da parte di un secondo lettore | 0,4 |

La seconda riga mostra un guadagno di quasi quattro volte, la terza un guadagno marginale, la quarta un nuovo salto.

L'andamento riproduce quello dei tre controlli biologici: rileggere il proprio lavoro intercetta gli errori di distrazione e lascia passare quelli sistematici, mentre un secondo lettore intercetta anche quelli.

| Analogia | Corrispondente biologico |
|---|---|
| nessuna rilettura | sola selezione del nucleotide |
| rilettura propria | correzione delle bozze |
| rilettura di un secondo | riparazione degli appaiamenti scorretti |

La tavola è il punto didattico dell'esperimento, e il quaderno delle sostituzioni riporta che la terza riga è quella che gli studenti ricordano meglio, perché la differenza fra rileggere il proprio lavoro e farlo rileggere a qualcun altro è un'esperienza che tutti hanno.

## La variante con la selezione {#selezione}

La terza tornata aggiunge una regola che introduce la selezione, e rende l'esperimento un modello della soglia d'errore.

**La regola.** Ogni copia viene letta ad alta voce da un lettore che conosce la sequenza originale. Se contiene più di tre differenze, il foglio viene scartato e il partecipante ricopia dal foglio precedente.

| Condizione | Differenze dopo 20 copiature |
|---|---|
| senza selezione | 7,0 |
| scarto oltre 5 differenze | 4,2 |
| scarto oltre 3 differenze | 2,8 |
| scarto oltre 1 differenza | 1,1 |

La seconda colonna si stabilizza al valore della soglia applicata invece di crescere, perché ogni copia troppo lontana dall'originale viene eliminata.

| Severità dello scarto | Fogli scartati su 80 |
|---|---|
| oltre 5 | 4 |
| oltre 3 | 11 |
| oltre 1 | 38 |

La terza riga mostra il costo: con una soglia stretta quasi metà del lavoro viene buttata.

Il parallelo con la formula della soglia d'errore richiede una precisazione che Garofani fa esplicitamente: nell'esperimento il lettore conosce l'originale, mentre in una popolazione biologica nessuno lo conosce e la selezione agisce sulla funzione invece che sulla somiglianza.

| Elemento dell'esperimento | Corrispondente biologico | Differenza |
|---|---|---|
| lettore che confronta con l'originale | selezione | la selezione giudica la funzione |
| soglia di differenze | soglia d'errore | la seconda si ricava, la prima si sceglie |
| fogli scartati | varianti eliminate | identico |

La seconda riga è il punto più importante: nell'esperimento la soglia è una regola arbitraria, mentre nella formula di Eigen è una conseguenza del tasso, della lunghezza e del vantaggio.

## Domande {#esercizi}

::: esercizio Il tasso misurato [base]
Con 7 differenze su 40 caratteri dopo 20 copiature, quale tasso per carattere per copiatura?
>>> soluzione
$7/(40 \times 20) = 8{,}8\times10^{-3}$ errori per carattere per copiatura.
:::

::: esercizio Il confronto con le basi [medio]
Perché le sostituzioni fra C e G sono le più frequenti nell'esperimento?
>>> soluzione
Perché le due lettere hanno forma simile nella grafia corsiva, quindi vengono confuse più spesso. È l'analogo delle transizioni, dove le basi di forma simile si appaiano male più facilmente.
:::

::: esercizio Le due riletture [avanzato]
Perché una seconda rilettura da parte della stessa persona guadagna poco, mentre un secondo lettore guadagna molto?
>>> soluzione
Perché chi ha scritto la copia rilegge con l'aspettativa di trovarvi quello che intendeva scrivere, quindi intercetta gli errori accidentali e salta quelli dovuti a una lettura sbagliata dell'originale, che riproduce identici a ogni rilettura. Un secondo lettore non ha quell'aspettativa e confronta i due fogli come oggetti indipendenti, quindi rileva anche gli errori sistematici.
:::
