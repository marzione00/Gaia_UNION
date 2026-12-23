---
id: m07
titolo: Il tampone preparato fuori intervallo
sottotitolo: Un errore di scelta della coppia, con il suo costo
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: intervallo di tamponamento; pKa; capacità tamponante; preparazione di un tampone; equazione di Henderson-Hasselbalch
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 9; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 17-2; R. G. Bates, Determination of pH: Theory and Practice, 2ª edizione, Wiley, 1973, capitolo 4; Libro della galassia, capitolo «Soluzioni tampone», sezione «Errori frequenti»
---

## L'episodio {#episodio}

Il registro dei tamponi riporta l'episodio alla pagina diciotto, con la firma di Amara Sissoko e la data del terzo anno.

Una vasca di germinazione delle serre richiedeva pH 5,0, perché le piantine di quel ciclo soffrivano a valori più alti. Il tecnico di turno preparò un tampone con la coppia fosfato, che era quella in uso nel resto delle serre, calcolando il rapporto con l'equazione di Henderson-Hasselbalch.

Il calcolo era corretto. Con pKa 7,20 e pH voluto 5,0, il rapporto fra idrogenofosfato e diidrogenofosfato vale $10^{5{,}0-7{,}2} = 6{,}3\times10^{-3}$, cioè una parte su centosessanta.

La soluzione fu preparata, il pH misurato risultò 5,05, e la vasca fu caricata. Tre giorni dopo il pH era 6,4, e le piantine mostravano i sintomi che si volevano evitare.

## Che cosa era sbagliato {#sbagliato}

L'errore sta nella scelta della coppia invece che nel calcolo.

A pH 5,0, cioè 2,2 unità sotto il pKa, il sistema fosfato è quasi interamente nella forma acida: su 160 parti di diidrogenofosfato ce n'è una di idrogenofosfato. Uno dei due serbatoi, la base coniugata, è praticamente vuoto, e la soluzione sta sull'orlo della propria curva, dove ogni aggiunta di base sposta molto il rapporto.

La capacità tamponante lo quantifica. Con la formula di Van Slyke, a 2,2 unità dal pKa la capacità vale il due e mezzo per cento del massimo. Un tampone fosfato 0,050 molari a pH 5,0 ha una capacità di 0,00072 moli al litro per unità di pH, contro gli 0,0288 che avrebbe a pH 7,2.

Le radici delle piantine rilasciano acidi organici e consumano nitrato, e il bilancio netto nella vasca di germinazione è basico, con circa 0,002 moli al litro al giorno. Per assorbirne poco più di un terzo di giornata il tampone doveva già spostarsi di un'unità intera di pH.

## Il pH misurato che ingannava {#ingannava}

L'aspetto più istruttivo dell'episodio è che il pH misurato era giusto.

Il tecnico aveva verificato il pH con il pH-metro e aveva trovato 5,05, cioè il valore voluto. La misura confermava il calcolo e diceva nulla sulla capacità.

Il registro enuncia la lezione in una riga. Un pH-metro misura dove la soluzione sta, mentre quanto resiste a muoversi resta fuori dalla sua portata. Le due grandezze sono indipendenti, come i dati del circuito mostrano, e il pH-metro ne misura una sola.

La verifica della capacità richiede una titolazione, cioè aggiungere quantità note di base e misurare lo spostamento. Il registro prescrive oggi questa verifica per ogni tampone nuovo, e la procedura richiede dieci minuti.

## La correzione {#correzione}

La soluzione corretta richiedeva una coppia con il pKa vicino a 5,0, e il magazzino ne conteneva una: l'acido acetico con l'acetato, pKa 4,74.

La coppia fu scartata in prima battuta per una ragione agronomica: l'acetato viene metabolizzato dai batteri della rizosfera, che lo consumano e alterano il tampone nel giro di una settimana.

La scelta finale fu una coppia che la colonia non aveva in magazzino e che fu sintetizzata nel laboratorio di Pietro Sandri: l'acido citrico con il citrato, che ha tre pKa a 3,13, 4,76 e 6,40 e quindi copre un intervallo ampio. Anche il citrato viene metabolizzato, più lentamente dell'acetato, e la vasca di germinazione richiede ricariche mensili.

| Coppia | pKa | Capacità a pH 5,0, per 0,050 M | Problema |
|---|---|---|---|
| fosfato | 7,20 | 0,00072 | capacità insufficiente |
| acetato | 4,74 | 0,0264 | metabolizzato in una settimana |
| citrato, secondo pKa | 4,76 | 0,0267 | metabolizzato in un mese |

## La forma generale dell'errore {#forma}

L'errore ha una forma che il registro enuncia così: usare la coppia che si ha invece della coppia che serve, perché il calcolo del rapporto riesce comunque.

L'equazione di Henderson-Hasselbalch dà un rapporto per qualunque pH, senza avvertire quando quel rapporto è assurdo. Chiedere a una coppia con pKa 7,2 di lavorare a pH 5,0 produce un numero, e il numero descrive una soluzione che ha quel pH e nessuna capacità.

Il controllo che lo intercetta è il confronto fra pH voluto e pKa: se la differenza supera una unità, la coppia è sbagliata e va cercata un'altra. Il controllo costa una sottrazione.

Amara fa notare ai tecnici nuovi che la tentazione nasce dal magazzino: la coppia disponibile è lì, quella giusta va ordinata o sintetizzata, e la differenza fra le due si paga tre giorni dopo.

## Domande {#esercizi}

::: esercizio Il rapporto assurdo [base]
Perché un rapporto di una parte su centosessanta rende inutile un tampone?
>>> soluzione
Perché una delle due specie della coppia è presente in quantità trascurabile, quindi basta una piccola aggiunta per cambiare il rapporto di parecchie volte. Il pH è quello voluto e la capacità è quasi nulla.
:::

::: esercizio Il controllo che basta [medio]
Quale controllo avrebbe intercettato l'errore, e quanto costa?
>>> soluzione
Il confronto fra il pH voluto e il pKa della coppia: una differenza superiore a una unità segnala che la coppia è sbagliata. Costa una sottrazione.
:::

::: esercizio pH e capacità [medio]
Perché il pH-metro non poteva segnalare il problema?
>>> soluzione
Perché misura dove la soluzione sta, mentre la resistenza a muoversi è un'altra grandezza. La capacità si verifica con una titolazione, aggiungendo quantità note di base e misurando lo spostamento del pH.
:::

::: esercizio La scelta finale [avanzato]
Perché fu scelto il citrato invece dell'acetato, a parità di capacità?
>>> soluzione
Perché l'acetato viene metabolizzato dai batteri della rizosfera in una settimana, mentre il citrato resiste circa un mese. La scelta dipende dalla stabilità del tampone nell'ambiente d'uso, oltre che dal pKa e dalla capacità.
:::
