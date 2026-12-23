---
id: m05
titolo: Il cromatogramma della frazione media
sottotitolo: Leggere un'analisi di miscela e ricavarne la composizione
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: isomeria di struttura; serie omologa; alcano; formula bruta; grado di insaturazione; alchene
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7ª edizione, Cengage, 2018, capitoli 27 e 31; A. I. Vogel, Vogel’s Textbook of Practical Organic Chemistry, 5ª edizione, Longman, 1989, capitolo 2; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12ª edizione, Wiley, 2016, capitolo 4; Libro della galassia, capitolo «Chimica organica e scheletri carboniosi», sezione «L’isomeria di struttura»
---

## Da dove viene l'analisi {#provenienza}

Il reattore Fischer-Tropsch dell'impianto, con lo stadio di isomerizzazione che lo segue, produce una miscela di idrocarburi la cui composizione dipende dalla temperatura, dalla pressione e dal catalizzatore. Nadira Haddad la analizza ogni turno con il gascromatografo accoppiato allo spettrometro di massa.

La tabella riporta l'analisi della frazione che bolle fra 60 e 100 gradi, cioè quella da cui l'impianto ricava i solventi.

| Picco | Tempo di ritenzione (min) | Area (%) | Massa molecolare | Identificazione |
|---|---|---|---|---|
| 1 | 3,12 | 2,4 | 72 | 2,2-dimetilpropano |
| 2 | 3,88 | 7,1 | 72 | 2-metilbutano |
| 3 | 4,55 | 11,8 | 72 | pentano |
| 4 | 5,90 | 4,2 | 86 | 2,2-dimetilbutano |
| 5 | 6,41 | 6,8 | 86 | 2,3-dimetilbutano |
| 6 | 6,95 | 9,3 | 86 | 2-metilpentano |
| 7 | 7,20 | 8,1 | 86 | 3-metilpentano |
| 8 | 7,86 | 3,1 | 84 | 1-esene |
| 9 | 8,04 | 18,6 | 86 | esano |
| 10 | 9,88 | 2,2 | 84 | cicloesano |
| 11 | 10,60 | 6,4 | 100 | metilesani sommati |
| 12 | 11,30 | 14,7 | 100 | eptano |
| 13 | 14,60 | 5,3 | 114 | ottano |

L'area percentuale è proporzionale alla massa, con buona approssimazione, perché il rivelatore a ionizzazione di fiamma risponde in modo quasi uguale a tutti gli idrocarburi.

## Prima osservazione: le famiglie {#famiglie}

I tredici picchi si raggruppano per massa molecolare, e ciascun gruppo è una famiglia di isomeri.

I picchi da 1 a 3 hanno massa 72, cioè formula $\mathrm{C_5H_{12}}$: sono i tre isomeri del pentano, tutti presenti. I picchi da 4 a 7 e il 9 hanno massa 86, cioè $\mathrm{C_6H_{14}}$: sono i cinque isomeri dell'esano, anche qui tutti presenti.

La presenza di tutti gli isomeri possibili, in queste due famiglie, è il risultato più informativo dell'analisi. La sintesi Fischer-Tropsch costruisce le catene aggiungendo un atomo di carbonio alla volta, e da sola darebbe catene quasi tutte lineari. Gli scheletri più ramificati vengono dallo stadio di isomerizzazione, dove un catalizzatore acido li riarrangia fino a una miscela di tutti quelli possibili.

## Seconda osservazione: l'ordine di uscita {#ordine}

Dentro ciascuna famiglia, l'ordine dei tempi di ritenzione segue la ramificazione.

Per i pentani: prima esce il 2,2-dimetilpropano, il più ramificato, poi il 2-metilbutano, poi il pentano lineare. Per gli esani: prima il 2,2-dimetilbutano, poi il 2,3-dimetilbutano, poi i due metilpentani, infine l'esano lineare.

La regola è la stessa che governa i punti di ebollizione, e per lo stesso motivo: una molecola ramificata è più compatta, interagisce meno con la fase stazionaria e viene trattenuta meno.

La corrispondenza fra ordine cromatografico e punto di ebollizione vale per una colonna apolare, come quella in uso. Su una colonna polare l'ordine cambia, perché entrano in gioco le interazioni specifiche, e questa è la ragione per cui l'identificazione richiede lo spettrometro di massa oltre al tempo di ritenzione.

## Terza osservazione: i due intrusi {#intrusi}

I picchi 8 e 10 hanno massa 84 invece di 86, cioè due idrogeni in meno: hanno un grado di insaturazione.

Lo spettro di massa li distingue. Il picco 8 è l'1-esene, un alchene lineare con un doppio legame terminale; il picco 10 è il cicloesano, un anello. Entrambi hanno formula $\mathrm{C_6H_{12}}$, e la differenza sta nel tipo di insaturazione.

La loro presenza dice qualcosa sul reattore. Gli alcheni sono gli intermedi della sintesi Fischer-Tropsch, e la loro presenza nel prodotto significa che una parte della catena si è staccata dal catalizzatore prima di essere idrogenata. La frazione di alcheni misura quindi quanto il catalizzatore sia vicino al suo regime ottimale.

Il valore misurato, 3,1 per cento di alcheni, è dentro l'intervallo normale, che il taccuino fissa fra il 2 e il 6 per cento. Valori più alti segnalano una carenza di idrogeno, valori più bassi un'idrogenazione eccessiva che consuma idrogeno senza produrre nulla di utile.

## Quarta osservazione: il bilancio delle frazioni {#bilancio}

Sommando le aree per famiglia si ottiene la distribuzione delle lunghezze di catena.

| Atomi di carbonio | Area totale (%) |
|---|---|
| 5 | 21,3 |
| 6 | 52,3 |
| 7 | 21,1 |
| 8 | 5,3 |

La distribuzione ha un massimo a sei atomi, come ci si aspetta da una frazione tagliata fra 60 e 100 gradi, e le code a cinque e a sette sono il trascinamento della distillazione.

La presenza dell'ottano al 5,3 per cento è il dato che Nadira segnala: la colonna di distillazione sta lasciando passare troppo materiale pesante, e il taglio superiore va abbassato di qualche grado.

## Quinta osservazione: che cosa manca {#manca}

Nadira chiude l'analisi con l'elenco di ciò che il cromatogramma non dice.

I composti ossigenati. La sintesi Fischer-Tropsch produce anche alcoli, in quantità dell'ordine dell'uno per cento, e il metodo in uso non li rileva perché su una colonna apolare escono allargati e nascosti sotto i picchi degli idrocarburi. Serve una seconda analisi su colonna polare.

Gli isomeri non separati. Il picco 11 contiene i metilesani sommati, perché la colonna non li risolve. La loro separazione richiede una colonna più lunga e un tempo di analisi triplo.

Le quantità assolute. L'area percentuale dà la composizione, e la portata del reattore richiede una misura indipendente.

Emil Brandt usa il secondo punto in classe per una discussione sul compromesso analitico: una colonna più lunga risolve meglio e richiede più tempo, e in un impianto che analizza ogni turno il tempo è il vincolo.

## Domande {#esercizi}

::: esercizio Le famiglie di isomeri [base]
Quanti isomeri del pentano e dell'esano compaiono nel cromatogramma, e quanti ne esistono?
>>> soluzione
Tre pentani e cinque esani, cioè tutti quelli possibili per entrambe le formule.
:::

::: esercizio L'ordine di uscita [medio]
Perché il 2,2-dimetilbutano esce prima dell'esano lineare?
>>> soluzione
Perché è più ramificato e più compatto, quindi interagisce meno con la fase stazionaria apolare della colonna e viene trattenuto meno. La stessa compattezza gli dà un punto di ebollizione più basso.
:::

::: esercizio I due picchi a massa 84 [medio]
Che cosa hanno in comune l'1-esene e il cicloesano, e come li si distingue?
>>> soluzione
Entrambi hanno formula $\mathrm{C_6H_{12}}$, cioè un grado di insaturazione rispetto all'esano. Si distinguono con lo spettro di massa, perché il doppio legame e l'anello danno frammentazioni diverse.
:::

::: esercizio La diagnosi del reattore [avanzato]
Che cosa indicherebbe una frazione di alcheni dell'otto per cento invece del tre?
>>> soluzione
Una carenza di idrogeno nel reattore: le catene si staccano dal catalizzatore prima di essere idrogenate. Il rimedio è aumentare il rapporto fra idrogeno e monossido di carbonio in ingresso.
:::
