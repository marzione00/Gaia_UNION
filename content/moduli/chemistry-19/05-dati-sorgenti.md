---
id: m05
titolo: Le acque delle sorgenti
sottotitolo: Leggere sei analisi e ricavare che cosa sia all'equilibrio e che cosa no
tipo: dati
livello: applica
minuti: 45
luogo: raro:stromatoliti
concetti: equilibrio eterogeneo; quoziente di reazione; costante di equilibrio; prodotto di solubilità; miscela di reazione
fonti: W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitoli 4 e 7; A. Pentecost, Travertine, Springer, 2005, capitoli 3 e 5; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 15-4; Libro della galassia, capitolo «Equilibrio chimico», sezione «Il quoziente di reazione»
c-pco2: pBar*co2
---

## Dove sono stati presi i campioni {#campioni}

Le terrazze di travertino si costruiscono lungo il percorso dell'acqua, dalla bocca della sorgente fino alla pozza terminale. Tomás Enquist ha prelevato sei campioni lungo quel percorso, con la squadra di {{villaggio}} che conosce i punti dove l'acqua è accessibile senza danneggiare i gradini.

| Punto | Distanza dalla bocca (m) | T (°C) | $p_{\mathrm{CO_2}}$ (bar) | Ca²⁺ (mmol/L) | HCO₃⁻ (mmol/L) |
|---|---|---|---|---|---|
| S1, bocca | 0 | 61,2 | 0,91 | 14,8 | 29,8 |
| S2 | 12 | 54,8 | 0,74 | 14,6 | 29,3 |
| S3 | 38 | 46,1 | 0,52 | 13,1 | 26,4 |
| S4 | 95 | 37,4 | 0,34 | 10,2 | 20,7 |
| S5 | 210 | 28,0 | 0,25 | 7,6 | 15,4 |
| S6, pozza | 430 | 19,5 | 0,24 | 7,1 | 14,3 |

La pressione parziale indicata è quella misurata nel gas in equilibrio con l'acqua, campionato con una sonda a membrana.

## Prima osservazione: il calcio cala {#calo}

La concentrazione di calcio passa da 14,8 a 7,1 millimoli al litro. Ogni millimole scomparsa è una millimole di carbonato di calcio depositata sulla terrazza, e il conto dà la crescita del deposito.

Il bicarbonato cala in proporzione doppia rispetto al calcio, come richiede la stechiometria della reazione

$$\mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} \rightleftharpoons \mathrm{CaCO_3(s)} + \mathrm{CO_2(g)} + \mathrm{H_2O} .$$

Il controllo si fa sulla differenza: fra S1 e S6 il calcio cala di 7,7 e il bicarbonato di 15,5, cioè il doppio entro l'uno per cento. La stechiometria torna, e questo conferma che la reazione che deposita il travertino è quella scritta e nessun'altra.

## Seconda osservazione: la pressione guida {#pressione}

La pressione parziale dell'anidride carbonica cala da 0,91 a 0,24 bar, e il valore finale è vicino a quello dell'aria del pianeta, che vale {{pco2|3}} bar.

Il meccanismo è chiaro. L'acqua esce dalla sorgente carica di anidride carbonica sotto pressione, perché in profondità il gas è compresso. Appena esce, la pressione cade a quella atmosferica e il gas comincia a sfuggire. Perdendo anidride carbonica, l'acqua perde la capacità di tenere disciolto il carbonato, e il carbonato precipita.

Il travertino si deposita quindi dove l'acqua perde gas, cioè nei punti di turbolenza: le cascatelle, i bordi dei gradini, le superfici ruvide. Questa è la ragione per cui le terrazze crescono verso l'alto sui bordi, formando le vasche a gradini, invece di depositare uno strato uniforme sul fondo.

## Terza osservazione: l'equilibrio con il solido {#solido}

Tomás ha calcolato, per ciascun punto, il quoziente di reazione della dissoluzione del carbonato, cioè il prodotto $[\mathrm{Ca^{2+}}][\mathrm{CO_3^{2-}}]$, ricavando il carbonato dalla concentrazione di bicarbonato e dal pH.

| Punto | $Q$ rispetto a $K_{ps}$ |
|---|---|
| S1 | 0,9 |
| S2 | 1,8 |
| S3 | 4,1 |
| S4 | 6,8 |
| S5 | 3,2 |
| S6 | 1,1 |

Alla bocca l'acqua è appena sottosatura, e infatti lì il travertino non si deposita. Nei punti intermedi il quoziente supera la costante di parecchie volte: l'acqua è sovrasatura, e il carbonato dovrebbe precipitare subito. Nella pozza terminale il quoziente torna vicino a uno.

Il fatto notevole è la sovrasaturazione dei punti intermedi. Un sistema all'equilibrio avrebbe $Q$ uguale a $K$ ovunque, e qui il rapporto arriva a sette. La spiegazione è cinetica: la precipitazione del carbonato è lenta, e l'acqua scorre più in fretta di quanto il solido si formi. Il quoziente misura quanto il sistema sia lontano dall'equilibrio, e lungo il percorso quella distanza prima cresce, perché la perdita di gas è rapida, e poi cala, perché la precipitazione recupera.

## Quarta osservazione: la temperatura {#temperatura}

La temperatura cala da 61 a 19,5 gradi, e l'effetto va nel verso opposto a quello intuitivo.

La solubilità del carbonato di calcio diminuisce al crescere della temperatura, al contrario di quella della maggior parte dei sali. Il raffreddamento dell'acqua, quindi, aumenta la solubilità e tende a sciogliere il deposito.

I due effetti, perdita di gas e raffreddamento, lavorano in versi opposti, e il bilancio osservato dice che il primo prevale largamente. Nella pozza terminale, dove la temperatura è minima e la pressione ha smesso di calare, il quoziente è tornato vicino a uno, e il travertino smette di crescere.

## Quinta osservazione: che cosa manca {#manca}

Tomás elenca tre informazioni che l'analisi non contiene e che servirebbero per chiudere il bilancio.

La portata della sorgente, che converte le concentrazioni in quantità al giorno. Senza di essa si sa quanto calcio lascia l'acqua per litro, senza sapere quanto travertino cresce.

Il pH misurato sul posto, invece che calcolato. Il carbonato è stato ricavato da un pH stimato, e un errore di 0,2 unità sposta il quoziente del sessanta per cento.

La composizione del solido. Il travertino delle terrazze contiene magnesio, e un carbonato misto ha una costante diversa da quella della calcite pura.

Nadia fa notare che l'elenco di ciò che manca è parte della lettura di una tabella, e che un'analisi senza quell'elenco invita a conclusioni che i dati non reggono.

## Domande {#esercizi}

::: esercizio Il travertino depositato [base]
Fra S1 e S6 il calcio cala di 7,7 millimoli al litro. Quanti grammi di carbonato di calcio si depositano per metro cubo di acqua?
>>> soluzione
7,7 millimoli al litro sono 7,7 moli al metro cubo; con massa molare 100,1 grammi su mole si ottengono 771 grammi, cioè poco meno di otto etti per metro cubo.
:::

::: esercizio Il bordo delle vasche [medio]
Perché il travertino cresce sui bordi dei gradini invece che sul fondo delle vasche?
>>> soluzione
Perché sui bordi l'acqua è turbolenta e perde anidride carbonica più in fretta, quindi la sovrasaturazione locale è maggiore. Sul fondo, dove l'acqua è calma, il gas resta disciolto più a lungo.
:::

::: esercizio La sovrasaturazione [medio]
Che cosa significa un quoziente di reazione pari a 6,8 volte la costante, e perché il sistema non vi rimedia subito?
>>> soluzione
Significa che l'acqua contiene molto più calcio e carbonato di quanto l'equilibrio consenta. Il rimedio è lento perché la precipitazione del carbonato richiede la formazione di nuclei solidi, un processo con la sua barriera cinetica.
:::

::: esercizio I due effetti opposti [avanzato]
Se si riscaldasse l'acqua della pozza terminale da 19,5 a 60 gradi mantenendo la pressione del gas, che cosa accadrebbe?
>>> soluzione
La solubilità del carbonato diminuirebbe, quindi il quoziente supererebbe la costante e il carbonato precipiterebbe. È il principio delle incrostazioni nelle tubazioni di acqua calda.
:::
