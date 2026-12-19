---
id: m20
titolo: Problemi sulle tecnofirme
sottotitolo: Radiometro, portate, Drake e paradosso
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: equazione del radiometro; potenza isotropa equivalente; equazione di Drake; paradosso di Fermi; temperatura di sistema; rapporto segnale rumore; durata di una civiltà
fonti: registro dell'osservatorio di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione Problemi
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
c-dayh: dayH
---

Il relitto del primo velivolo da trasporto, collocato accanto al campo di atterraggio come monumento, ospita l'ultima sessione del volume.

## I dati di {{pianeta}} {#dati}

| Grandezza | Valore |
|---|---|
| gravità superficiale | {{g|3}} metri al secondo quadrato |
| velocità di fuga | {{vesc|3}} chilometri al secondo |
| raggio | {{R|1}} chilometri |
| temperatura superficiale | {{T|1}} kelvin |
| distanza dalla stella | {{a|4}} unità astronomiche |
| durata dell'anno | {{year|3}} giorni |
| durata del giorno | {{dayh|2}} ore |
| flusso ricevuto | {{fluxp|1}} per cento di quello terrestre |

Ogni soluzione riporta due o tre cifre significative, mentre i valori intermedi vanno conservati per intero.

## Le costanti ricorrenti {#costanti}

| Costante | Valore |
|---|---|
| area efficace della parabola | 483 metri quadrati |
| temperatura di sistema | 25 kelvin |
| costante di Boltzmann | 1,38 per dieci alla meno ventitreesima joule su kelvin |
| anno luce | 9,46 per dieci alla quindicesima metri |
| soglia a cinque deviazioni standard, canale da 1 hertz, 300 secondi | 4,1 per dieci alla meno venticinquesima watt per metro quadrato |

L'ultima riga discende dalle prime tre e va ricalcolata nel primo problema.

## Come usare la raccolta {#uso}

I problemi si dividono in tre famiglie che seguono l'ordine del ciclo. La prima riguarda lo strumento, cioè l'equazione del radiometro e le grandezze che vi compaiono, e richiede soltanto sostituzioni. La seconda riguarda le portate, cioè il passaggio dalla soglia di rivelazione alla distanza, e richiede di maneggiare la dipendenza dal quadrato della distanza. La terza riguarda le stime sul numero di civiltà, e richiede di tenere separati i fattori misurati da quelli congetturali.

| Famiglia | Problemi | Che cosa esercita |
|---|---|---|
| strumento | dal primo al terzo, più il quinto e il sesto | sostituzione in una relazione e uso dei decibel |
| portate | dal quarto, settimo e ottavo | dipendenza dal quadrato della distanza |
| stime | dal nono all'undicesimo | prodotti di fattori e loro interpretazione |
| pianificazione | dodicesimo e tredicesimo | conseguenze pratiche delle relazioni |

La terza riga comprende i problemi su cui il programma insiste maggiormente, perché il risultato numerico vi conta meno della lettura che se ne dà.

Un avvertimento vale per tutta la raccolta. I problemi sulle stime producono numeri che sembrano precisi e che dipendono da fattori ignoti, quindi ogni soluzione deve indicare quali fattori siano misurati e quali assunti: nel problema sull'equazione di Drake i fattori astronomici sono misurati e i tre biologici sono posti uguali a uno per ipotesi, scelta che non ha giustificazione osservativa e che serve soltanto a isolare l'effetto della durata.

| Fattore del problema sull'equazione | Stato |
|---|---|
| tasso di formazione stellare | misurato, fra una e tre stelle all'anno |
| frazione di stelle con pianeti | misurato, prossimo a uno |
| pianeti adatti per stella | stimato, attorno a 0,2 con ampio margine |
| frazione su cui la vita nasce | posto uguale a uno per ipotesi |
| frazione con intelligenza | posto uguale a uno per ipotesi |
| frazione con comunicazioni rilevabili | posto uguale a uno per ipotesi |
| durata media | posta a diecimila anni per ipotesi |

Le ultime quattro righe sono ipotesi, quindi il risultato di quattromila civiltà va letto come la risposta alla domanda su che cosa accadrebbe se quei valori fossero quelli, invece che come una stima.

Lo stesso avvertimento vale per il problema sulla distanza tipica fra civiltà, il cui risultato di milleduecentocinquanta anni luce eredita l'arbitrarietà dei fattori precedenti e aggiunge l'ipotesi di una distribuzione uniforme nel disco. La distribuzione reale delle stelle non è uniforme, perché la densità cresce verso il centro e cala con la distanza dal piano, quindi anche a parità di numero la distanza tipica varierebbe con la posizione.

| Regione del disco | Densità stellare relativa | Effetto sulla distanza tipica |
|---|---|---|
| vicinanze del Sole | 1 | riferimento |
| a metà strada verso il centro | circa 3 | distanza minore di 1,4 volte |
| regioni esterne | circa 0,3 | distanza maggiore di 1,5 volte |
| fuori dal piano, a mille anni luce | circa 0,1 | distanza maggiore di 2,2 volte |

Le quattro righe mostrano che l'ipotesi di uniformità introduce un'incertezza di un fattore due circa sulla distanza tipica, assai minore di quella dovuta ai fattori biologici e comunque da dichiarare.

## Domande {#esercizi}

::: esercizio La sensibilità della parabola [base]
Calcola la densità di flusso minima rilevabile con un canale da 1 hertz e 300 secondi di integrazione.
>>> soluzione
La relazione dà il doppio del prodotto fra costante di Boltzmann e temperatura di sistema, diviso per il prodotto fra area efficace e radice del prodotto fra banda e tempo: 2 per 1,38 per dieci alla meno ventitreesima per 25, diviso per 483 per la radice di 300, cioè 8,3 per dieci alla meno ventiseiesima watt per metro quadrato per hertz, pari a 8,3 jansky.
:::

::: esercizio Dalla sensibilità alla soglia [base]
Ricava la soglia di rivelazione a cinque deviazioni standard.
>>> soluzione
Cinque volte la densità di flusso minima, moltiplicata per la larghezza del canale: 5 per 8,3 per dieci alla meno ventiseiesima per 1 hertz, cioè 4,1 per dieci alla meno venticinquesima watt per metro quadrato.
:::

::: esercizio L'effetto del tempo [base]
Quanto migliora la sensibilità integrando per un'ora invece che per 300 secondi?
>>> soluzione
Il tempo passa da 300 a 3 600 secondi, cioè un fattore dodici, e la sensibilità migliora con la radice: la radice di dodici vale 3,46, quindi la densità di flusso minima scende da 8,3 a 2,4 jansky.
:::

::: esercizio La portata di un faro [medio]
A che distanza resta rilevabile un faro con potenza isotropa equivalente di 20 terawatt?
>>> soluzione
La distanza vale la radice del rapporto fra la potenza e il prodotto fra quattro pi greco e la soglia: la radice di 20 per dieci alla dodicesima diviso per 4 pi greco per 4,1 per dieci alla meno venticinquesima dà 1,96 per dieci alla diciottesima metri, cioè 208 anni luce.
:::

::: esercizio Il guadagno della parabola [medio]
Calcola il guadagno della parabola a 2,38 gigahertz.
>>> soluzione
Il guadagno vale quattro pi greco volte l'area efficace diviso per il quadrato della lunghezza d'onda. A 2,38 gigahertz la lunghezza d'onda vale 0,126 metri, quindi il guadagno vale 4 pi greco per 483 diviso 0,0159, cioè 382 000, pari a 55,8 decibel.
:::

::: esercizio La potenza isotropa equivalente [medio]
Quale potenza isotropa equivalente produce un trasmettitore da 300 kilowatt collegato a quella parabola?
>>> soluzione
Il prodotto fra potenza e guadagno: 300 000 per 382 000 dà 1,15 per dieci alla undicesima watt, cioè 0,115 terawatt.
:::

::: esercizio La visibilità della Terra [medio]
A che distanza un osservatore con la nostra parabola rileverebbe un trasmettitore televisivo terrestre da 5 megawatt?
>>> soluzione
La radice di 5 per dieci alla sesta diviso per 4 pi greco per 4,1 per dieci alla meno venticinquesima dà 9,8 per dieci alla quattordicesima metri, cioè 0,10 anni luce: assai meno della distanza della stella più vicina.
:::

::: esercizio L'area necessaria [avanzato]
Quale area efficace servirebbe per rilevare quel trasmettitore da dieci anni luce?
>>> soluzione
Il flusso a dieci anni luce vale 5 per dieci alla sesta diviso per quattro pi greco per il quadrato di 9,46 per dieci alla sedicesima metri, cioè 4,4 per dieci alla meno ventinovesima watt per metro quadrato. Ponendo quel valore uguale alla soglia e risolvendo per l'area si ottiene 4,5 per dieci alla sesta metri quadrati, cioè una parabola da 2 400 metri di diametro.
:::

::: esercizio L'equazione di Drake [avanzato]
Con un tasso di formazione stellare di due stelle all'anno, frazione con pianeti pari a uno e 0,2 pianeti adatti per stella, quante civiltà rilevabili esistono se i fattori biologici valgono tutti uno e la durata media vale diecimila anni?
>>> soluzione
Il prodotto dei fattori astronomici vale 2 per 1 per 0,2, cioè 0,4 pianeti adatti per anno. Moltiplicando per i tre fattori biologici pari a uno e per la durata di diecimila anni si ottiene quattromila civiltà rilevabili.
:::

::: esercizio La distanza fra civiltà [avanzato]
Con quelle quattromila civiltà distribuite in un disco di centomila anni luce di diametro e mille di spessore, quale distanza tipica le separa?
>>> soluzione
Il volume del disco vale pi greco per il quadrato di cinquantamila anni luce per mille, cioè 7,85 per dieci alla dodicesima anni luce cubici. Dividendo per quattromila si ottiene 1,96 per dieci alla nona anni luce cubici per civiltà, e la radice cubica di quel valore dà 1 250 anni luce: oltre sei volte la portata della parabola per un faro da venti terawatt.
:::

::: esercizio Il tempo di attraversamento [avanzato]
Quanto tempo occorre ad attraversare il disco galattico a un centesimo della velocità della luce, e come si confronta con l'età della Galassia?
>>> soluzione
Centomila anni luce percorsi a un centesimo della velocità della luce richiedono dieci milioni di anni. L'età della Galassia supera i dieci miliardi di anni, quindi il rapporto supera il fattore mille: anche includendo pause per insediarsi, che portano la stima fra cinque e cinquanta milioni di anni, il tempo disponibile resta oltre duecento volte quello necessario.
:::

::: esercizio Il costo delle stelle sul piano galattico [avanzato]
Una stella che si proietta sul piano galattico porta la temperatura di sistema effettiva da 25 a 38 kelvin. Quanto tempo serve per raggiungere la stessa sensibilità, e perché?
>>> soluzione
La densità di flusso minima è proporzionale alla temperatura di sistema e inversamente proporzionale alla radice del tempo, quindi mantenere la stessa sensibilità con una temperatura maggiore richiede un tempo proporzionale al quadrato del rapporto fra le temperature. Il rapporto vale 38 diviso 25, cioè 1,52, e il suo quadrato vale 2,31: trecento secondi diventano seicentonovanta. Il programma ne tiene conto nella pianificazione, assegnando tempi diversi alle stelle secondo la loro posizione rispetto al piano galattico, e per le stelle verso il centro galattico, dove la temperatura effettiva raggiunge i cinquantacinque kelvin, il tempo necessario sale a millequattrocentocinquanta secondi.
:::

::: esercizio La schermatura in decibel [avanzato]
Il rilievo che separa l'osservatorio dalla colonia fornisce una schermatura di settanta decibel. Di quale fattore attenua un segnale, e che cosa questo comporta per un impianto da un kilowatt a quattro chilometri?
>>> soluzione
Settanta decibel corrispondono a dieci elevato a sette, cioè un'attenuazione di dieci milioni di volte. Un impianto da un kilowatt che irradi in modo isotropo produce a quattro chilometri un flusso pari a 1 000 diviso per quattro pi greco per il quadrato di 4 000 metri, cioè 5 per dieci alla meno sesta watt per metro quadrato; attenuato di dieci milioni di volte scende a 5 per dieci alla meno tredicesima watt per metro quadrato, valore ancora enormemente superiore alla soglia di rivelazione di 4,1 per dieci alla meno venticinquesima. La schermatura rende quindi trattabili le interferenze e non le elimina, e questo spiega perché il catalogo delle sorgenti locali conti oltre quattromila voci.
:::

## Fonti {#fonti}

Registro dell'osservatorio di {{colonia}}, raccolta di problemi. Libro della galassia, capitolo «Tecnofirme, SETI ed equazione di Drake», sezione Problemi.
