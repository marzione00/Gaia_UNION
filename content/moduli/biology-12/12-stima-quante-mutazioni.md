---
id: m12
titolo: Quante mutazioni in una colonia
sottotitolo: Quattro stime, dalla cellula al pianeta
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: tasso di mutazione; mutazione; regolarità di Drake; mutazione vantaggiosa
fonti: Rilievi del programma, stagioni 3-6; J. W. Drake, PNAS 88, 7160 (1991); Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezione Stime
c-gr: g/9.81
---

Il frammento di meteorite ferroso davanti all'avamposto pesa duecentoquaranta chilogrammi ed è servito da riferimento per tarare la bilancia della colonia, quindi tutti ne conoscono la massa.

Siv Hovland lo usa come unità di confronto nelle stime che seguono.

## Prima stima: le mutazioni in una coltura {#coltura}

| Grandezza | Valore |
|---|---|
| cellule in una coltura satura | 2,0×10⁸ |
| mutazioni per genoma per generazione | 0,003 |
| generazioni per raggiungere la saturazione | 28 |
| mutazioni totali comparse nella coltura | 1,7×10⁷ |

L'ultima riga si ottiene osservando che il numero di divisioni in una coltura che raggiunge $N$ cellule vale circa $N$, quindi le mutazioni comparse valgono il prodotto fra $N$ e il tasso per genoma.

$$2{,}0\times10^{8} \times 0{,}003 = 6{,}0\times10^{5}$$

Il valore corretto è quindi seicentomila invece di diciassette milioni, e la differenza mostra l'errore più comune: contare le generazioni invece delle divisioni.

| Metodo di conteggio | Risultato | Corretto |
|---|---|---|
| cellule finali per tasso | 6,0×10⁵ | sì |
| generazioni per tasso per cellule | 1,7×10⁷ | no |

La seconda riga conta più volte le stesse divisioni, perché nelle prime generazioni le cellule sono poche.

## Seconda stima: le mutazioni vantaggiose {#vantaggiose}

| Grandezza | Valore |
|---|---|
| mutazioni comparse in una coltura | 6,0×10⁵ |
| frazione vantaggiosa, stima prudente | 10⁻⁴ |
| mutazioni vantaggiose attese | 60 |
| frazione che si fissa, per deriva | 1 su 50 circa |
| fissazioni attese | 1,2 |

L'ultima riga spiega l'osservazione del caso della miniera: in una coltura che cresce fino alla saturazione ci si attende circa una mutazione vantaggiosa fissata, quindi un adattamento per passaggio.

## Terza stima: la colonia intera {#colonia}

La colonia coltiva microrganismi per il riciclo dell'aria e dei rifiuti, e la massa complessiva è nota.

| Grandezza | Valore |
|---|---|
| massa di coltura negli impianti | 4 200 kg |
| cellule per chilogrammo | 10¹³ |
| cellule totali | 4,2×10¹⁶ |
| generazioni al giorno | 1,2 |
| mutazioni nuove al giorno | 1,5×10¹⁴ |

L'ultima riga si ottiene moltiplicando le cellule per il tasso per genoma e per le generazioni giornaliere.

| Confronto | Valore |
|---|---|
| mutazioni nuove al giorno negli impianti | 1,5×10¹⁴ |
| posizioni nel genoma di riferimento | 4,6×10⁶ |
| volte in cui ogni posizione muta al giorno | 3,3×10⁷ |

L'ultima riga è il numero che il quaderno delle sostituzioni riporta a chi propone di eliminare un carattere indesiderato selezionando contro di esso: ogni posizione del genoma muta decine di milioni di volte al giorno negli impianti, quindi qualunque variante possibile è presente in permanenza.

## Quarta stima: la massa di DNA mutato {#massa}

| Grandezza | Valore |
|---|---|
| massa di un genoma batterico | 5,0×10⁻¹⁵ g |
| genomi negli impianti | 4,2×10¹⁶ |
| massa totale di DNA | 210 g |
| massa del meteorite di riferimento | 240 kg |
| rapporto | 1 a 1 140 |

L'ultima riga chiude il confronto: tutto il DNA degli impianti della colonia pesa duecentodieci grammi, cioè un millesimo del meteorite all'ingresso.

Il contrasto fra la piccolezza della massa e la grandezza del numero di mutazioni è il punto che Hovland vuole stabilire, e il quaderno lo riporta nella forma che lei usa a lezione: un sistema biologico esplora lo spazio delle sequenze con una quantità di materia trascurabile, perché l'informazione sta nell'ordine invece che nella quantità.

## Quinta stima: il tempo di sterilizzazione {#sterilizzazione}

Una stima che il programma esegue per conto della colonia riguarda la decontaminazione: quanto tempo un oggetto deve restare in superficie perché la sua carica microbica scenda sotto una soglia.

| Grandezza | Valore |
|---|---|
| carica iniziale su una superficie sporca | 10⁶ cellule per cm² |
| soglia richiesta per i laboratori | 1 cellula per cm² |
| riduzione necessaria | 6 ordini di grandezza |
| dose per ridurre di un ordine, ceppo medio | 0,25 kGy |
| dose necessaria | 1,5 kGy |

L'ultima riga si converte in tempo dividendo per la dose giornaliera.

$$t = \frac{1\,500\ \text{Gy}}{4{,}2\times10^{-4}\ \text{Gy/giorno}} = 3{,}6\times10^{6}\ \text{giorni}$$

cioè novemilasettecento anni terrestri, un tempo che rende il metodo inutilizzabile.

| Metodo di decontaminazione | Tempo per 6 ordini di grandezza |
|---|---|
| esposizione alla superficie | 9 700 anni |
| ultravioletto concentrato | 40 min |
| calore a 160 °C | 2 h |
| perossido in fase vapore | 30 min |

La prima riga è di quattro ordini di grandezza peggiore delle altre, e il quaderno delle sostituzioni la riporta perché la proposta di usare la superficie come sterilizzatore naturale ricorre ogni due o tre stagioni.

La ragione dell'inefficacia è quantitativa: la dose giornaliera di quattro decimi di milligray è sessantaquattro volte quella terrestre e resta quasi otto ordini di grandezza sotto le dosi usate in sterilizzazione, che valgono chilogray.

| Confronto | Dose |
|---|---|
| un giorno in superficie | 0,42 mGy |
| una seduta di sterilizzazione industriale | 25 kGy |
| rapporto | 6×10⁷ |

L'ultima riga chiude la questione, e il quaderno annota che la superficie di questo pianeta è pericolosa per un organismo esposto per millenni e del tutto innocua su scala di giorni.

## Domande {#esercizi}

::: esercizio Il conteggio corretto [base]
Quante mutazioni compaiono in una coltura che raggiunge 2,0×10⁸ cellule, con 0,003 mutazioni per genoma per generazione?
>>> soluzione
$2{,}0\times10^{8} \times 0{,}003 = 6{,}0\times10^{5}$, perché il numero di divisioni vale circa il numero di cellule finali.
:::

::: esercizio Le fissazioni attese [medio]
Con 60 mutazioni vantaggiose attese e una probabilità di fissazione di 1 su 50, quante se ne fissano?
>>> soluzione
Circa 1,2 fissazioni per coltura, cioè un adattamento per passaggio.
:::

::: esercizio L'errore del conteggio per generazioni [avanzato]
Perché moltiplicare il tasso per il numero di generazioni e per le cellule finali sovrastima le mutazioni?
>>> soluzione
Perché attribuisce a tutte le generazioni il numero di cellule dell'ultima. In una coltura che raddoppia, la generazione finale contiene metà di tutte le cellule mai esistite, la penultima un quarto, e così via: la somma di tutte le divisioni vale circa il numero di cellule finali invece del prodotto fra quel numero e le generazioni.
:::
