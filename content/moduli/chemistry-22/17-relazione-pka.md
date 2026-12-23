---
id: m17
titolo: Relazione sulla determinazione di un pKa
sottotitolo: Come si misura una costante di dissociazione e come si riporta
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: punto di semiequivalenza; titolazione acido-base; curva di titolazione; pKa; forza ionica; pH apparente
fonti: R. G. Bates, Determination of pH: Theory and Practice, 2ª edizione, Wiley, 1973, capitoli 4 e 7; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 14 e 21; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2ª edizione, CRC Press, 1991, capitolo 3; Libro della galassia, capitolo «Soluzioni tampone», sezione «Le titolazioni acido-base»
---

## Scopo {#scopo}

Si determina la costante di dissociazione acida del tampone morfolinico sintetizzato nel laboratorio di {{colonia}}, perché il valore di letteratura vale a 25 gradi e forza ionica 0,1 molari, mentre le serre lavorano a 22 gradi e forza ionica 0,04.

La relazione è quella depositata da Pietro Sandri nel registro dei tamponi, e Linnea Hultgren la usa in classe come modello di una determinazione svolta bene.

## Metodo {#metodo}

Si titolano venticinque millilitri di una soluzione 0,0200 molari del composto con idrossido di sodio 0,1000 molari standardizzato, registrando il pH dopo ogni aggiunta di 0,20 millilitri.

La titolazione si svolge in cella termostatata a 22,0 gradi, sotto flusso di azoto per escludere l'anidride carbonica dell'aria dei moduli, con agitazione magnetica e un'attesa di sessanta secondi per lettura.

Il pH-metro è tarato su tamponi a 4,01 e 7,00 portati alla stessa temperatura, con pendenza verificata al 99,2 per cento.

La determinazione è ripetuta a quattro forze ioniche, ottenute aggiungendo cloruro di potassio: 0,01, 0,04, 0,10 e 0,25 molari.

## Dati {#dati}

| Forza ionica (M) | Volume di equivalenza (mL) | $\mathrm{p}K_a$ apparente |
|---|---|---|
| 0,010 | 5,02 | 6,218 |
| 0,040 | 5,01 | 6,174 |
| 0,100 | 5,03 | 6,141 |
| 0,250 | 5,02 | 6,106 |

Il volume di equivalenza è determinato dal massimo della derivata prima della curva, calcolata per differenze finite, e corrisponde a 0,502 millimoli di base, in accordo con le 0,500 attese entro lo 0,4 per cento.

Il pKa apparente è il pH letto al volume di semiequivalenza, calcolato come metà del volume di equivalenza determinato nella stessa titolazione.

## Elaborazione {#elaborazione}

Il pKa apparente cala al crescere della forza ionica, come la teoria di Debye e Hückel prevede per un acido che produce due ioni di carica opposta.

L'estrapolazione a forza ionica nulla si fa riportando il pKa apparente contro la radice quadrata della forza ionica, che è la variabile della legge limite. La regressione dà un'intercetta di 6,236 e una pendenza di meno 0,273.

Il valore a forza ionica nulla risulta quindi $\mathrm{p}K_a = 6{,}236$, con un'incertezza statistica di 0,006 sull'intercetta.

Il valore interpolato dalla retta alla forza ionica delle serre, 0,04 molari, vale 6,181, contro i 6,174 misurati direttamente; il reparto usa il valore misurato.

## Confronto con la letteratura {#confronto}

Il valore tabulato per questo composto vale 6,15 a 25 gradi e forza ionica 0,1 molari.

La determinazione a 22 gradi e forza ionica 0,1 ha dato 6,141, con uno scarto di 0,009 rispetto al tabulato. La prima spiegazione che viene in mente è la differenza di temperatura: la dipendenza del pKa dalla temperatura, per questo composto, vale meno 0,011 unità per grado, quindi tre gradi in meno dovrebbero alzare il pKa di 0,033.

La correzione va nel verso opposto allo scarto osservato, e la discrepanza residua di 0,042 richiede una spiegazione. Le due ipotesi che la relazione propone sono una differenza nella composizione ionica, perché il valore tabulato è stato determinato in cloruro di sodio invece che di potassio, e un errore sistematico nella taratura.

La verifica proposta consiste nel ripetere la determinazione in cloruro di sodio alla stessa forza ionica, che distinguerebbe fra le due ipotesi in una mattina di lavoro.

## Che cosa la relazione riporta {#riporta}

Il registro prescrive che ogni determinazione di un pKa riporti sei elementi, e la relazione li contiene tutti.

Il valore con la sua incertezza, e la distinzione fra incertezza statistica e scarto dal valore atteso.

Le condizioni: temperatura, forza ionica, elettrolita di fondo, concentrazione del composto.

Il metodo di determinazione del volume di equivalenza, perché la derivata prima e la derivata seconda danno risultati leggermente diversi.

I parametri di taratura dello strumento, pendenza compresa.

La dipendenza dalla temperatura, se nota, perché permette a chi legge di correggere per le proprie condizioni.

Le discrepanze rimaste e la verifica proposta.

Pietro annota che il quinto elemento è quello che le relazioni omettono più spesso, e che senza di esso un pKa determinato a una temperatura è inutilizzabile a un'altra.

## La dipendenza dalla temperatura {#temperatura}

La relazione include una determinazione aggiuntiva, perché il registro la richiede per ogni pKa destinato all'uso operativo.

Si ripete la titolazione a forza ionica 0,040 molari a quattro temperature, fra 15 e 30 gradi, e si riporta il pKa apparente contro la temperatura.

| T (°C) | $\mathrm{p}K_a$ apparente |
|---|---|
| 15,0 | 6,251 |
| 20,0 | 6,196 |
| 25,0 | 6,141 |
| 30,0 | 6,086 |

La dipendenza è lineare entro l'errore, con una pendenza di meno 0,0110 unità per grado.

Dalla pendenza si ricava l'entalpia di dissociazione, con la relazione di van 't Hoff applicata alla costante di dissociazione:

$$\frac{\mathrm{d\,p}K_a}{\mathrm{d}T} = -\frac{\Delta H^\circ}{2{,}303\,R\,T^2} ,$$

da cui, a 295 kelvin, $\Delta H^\circ = 0{,}0110 \times 2{,}303 \times 8{,}314 \times 295^2 = 18{,}3$ kilojoule per mole.

Il valore positivo indica che la dissociazione assorbe calore, come accade di solito quando il protone lascia un atomo di azoto: qui lascia l'azoto dell'anello. Per gli acidi carbossilici, invece, l'entalpia di dissociazione è vicina a zero e il pKa si muove appena con la temperatura.

Il valore calorimetrico di letteratura per questo composto è di circa 15 kilojoule per mole. Lo scarto, poco più del venti per cento, figura fra le discrepanze rimaste, e la prima cosa da verificare è la taratura dell'elettrodo a ciascuna delle quattro temperature.

## Perché la dipendenza dalla temperatura conta {#conta}

Il registro insiste su questa determinazione per una ragione operativa.

Le serre lavorano a 22 gradi, il laboratorio a 20, i tamponi certificati sono tarati a 25, e la vasca di germinazione a 26. Un pKa che cambia di 0,011 unità per grado si sposta di 0,066 unità fra i due estremi, cioè abbastanza da spiegare uno scostamento che altrimenti verrebbe attribuito a un errore.

La regola che il registro prescrive è di riportare ogni pH insieme alla temperatura di misura, e ogni pKa insieme alla sua dipendenza dalla temperatura. Senza il secondo dato, il primo serve solo a chi lavora alla stessa temperatura.

Pietro Sandri aggiunge che la stessa regola vale per i tamponi di taratura commerciali, le cui etichette riportano una tabella di pH contro temperatura proprio per questo motivo, e che quella tabella viene ignorata più spesso di quanto si pensi.

## Domande {#esercizi}

::: esercizio La forza ionica [medio]
Perché il pKa apparente cala al crescere della forza ionica?
>>> soluzione
Perché i coefficienti di attività degli ioni prodotti dalla dissociazione scendono sotto l'unità, quindi l'acido appare più dissociato di quanto la costante termodinamica suggerisca, e la costante apparente risulta maggiore.
:::

::: esercizio L'estrapolazione [avanzato]
Perché il pKa a forza ionica nulla si ottiene riportando i valori contro la radice quadrata della forza ionica?
>>> soluzione
Perché la legge limite di Debye e Hückel dà il logaritmo del coefficiente di attività come proporzionale alla radice quadrata della forza ionica, quindi in quella variabile la dipendenza è lineare e l'estrapolazione è una retta.
:::

::: esercizio Lo scarto che resta [avanzato]
Dopo la correzione per la temperatura resta uno scarto di 0,042. Quali due ipotesi lo spiegano, e come si distinguono?
>>> soluzione
Una differenza nella composizione dell'elettrolita di fondo, cloruro di sodio invece che di potassio, oppure un errore sistematico di taratura. Si distinguono ripetendo la determinazione in cloruro di sodio alla stessa forza ionica.
:::

::: esercizio L'elemento omesso [medio]
Quale elemento le relazioni omettono più spesso, e perché la sua assenza rende il dato inutilizzabile?
>>> soluzione
La dipendenza del pKa dalla temperatura. Senza di essa, un valore determinato a una temperatura non può essere corretto per le condizioni di chi lo userà.
:::
