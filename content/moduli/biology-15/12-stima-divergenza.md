---
id: m12
titolo: Quanto tempo prima di vedere una differenza
sottotitolo: Stima del tempo necessario perché un ceppo disperso diventi distinguibile
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: orologio molecolare; distanza evolutiva; modello di Jukes e Cantor; RNA ribosomiale; saturazione
fonti: J. Ochman, A. C. Wilson, Evolution in bacteria: evidence for a universal substitution rate, Journal of Molecular Evolution, 1987; J. R. Morris et al., Biology: How Life Works, 2ª ed., §22.3; Libro della galassia, capitolo «L'albero universale e LUCA», sezione Quando
c-gr: g/9.81
c-dayh: dayH
---

Il frammento di meteorite a sud della pista segna il punto in cui il programma ha trovato per la prima volta ceppi della colonia nella regolite, e la domanda che ne è seguita riguarda quanto tempo occorra perché quei ceppi diventino riconoscibili come linea separata.

## I dati della stima {#dati}

| Grandezza | Valore |
|---|---|
| posizioni del gene ribosomiale | 1 500 |
| tasso di divergenza del gene, coppia di linee | 1 % per 50 milioni di anni terrestri |
| differenze misurabili sopra l'errore del sequenziatore | 2 posizioni |
| anno locale | {{year|1}} giorni terrestri |
| giorno locale | {{dayh|1}} ore |

La seconda riga è una stima media ricavata da calibrazioni su gruppi diversi, e vale entro un fattore due o tre, quindi tutto il risultato va letto come un ordine di grandezza.

## Il conto {#conto}

Due posizioni su 1 500 corrispondono a una frazione $p=0{,}00133$, e a distanze tanto piccole la correzione è trascurabile, quindi $d\approx p$.

| Passo | Operazione | Risultato |
|---|---|---|
| frazione da raggiungere | $2/1500$ | 0,00133 |
| tasso per posizione e per anno terrestre | $0{,}01/5\times 10^{7}$ | $2\times 10^{-10}$ |
| tempo in anni terrestri | $0{,}00133/2\times 10^{-10}$ | $6{,}7\times 10^{6}$ |
| tempo in anni locali | diviso 0,405 | $1{,}6\times 10^{7}$ |

L'ultimo passo converte nell'anno di {{pianeta}}, che dura meno della metà di quello terrestre, quindi il numero di anni locali è maggiore di quello terrestre.

| Numero di differenze | Anni terrestri | Anni locali |
|---|---|---|
| 1 | 3,3 milioni | 8,2 milioni |
| 2 | 6,7 milioni | 16 milioni |
| 5 | 17 milioni | 41 milioni |
| 15, pari all'1 % | 50 milioni | 124 milioni |

L'ultima riga corrisponde alla soglia convenzionale con cui si distinguono due specie batteriche, e il tempo richiesto eccede di molto la durata di qualunque programma coloniale.

## Che cosa la stima dice {#dice}

| Conclusione | Contenuto |
|---|---|
| i ceppi dispersi restano indistinguibili | per l'intera storia prevedibile della colonia |
| una sequenza divergente trovata oggi | proviene da una linea separata da milioni di anni |
| il gene ribosomiale misura tempi lunghi | inadatto a tracciare la dispersione recente |

La terza riga è la conseguenza operativa: per seguire la dispersione dei ceppi della colonia il programma usa geni a evoluzione rapida invece del gene ribosomiale.

| Marcatore alternativo | Tasso relativo | Uso |
|---|---|---|
| geni a copia singola del metabolismo | 10 volte il ribosomiale | ceppi entro una specie |
| regioni intergeniche | 50 volte | popolazioni locali |
| ripetizioni corte variabili | oltre 1 000 volte | singoli ceppi in pochi anni |

L'ultima riga è il marcatore che il programma impiega per la dispersione, e la stessa proprietà che la rende utile su tempi brevi la rende inservibile sui tempi dell'albero universale, perché satura in fretta.

## I limiti della stima {#limiti}

| Fonte di incertezza | Effetto sul risultato |
|---|---|
| tasso medio fra gruppi diversi | fattore 2-3 |
| dipendenza del tasso dal numero di generazioni | fattore ignoto in questo ambiente |
| selezione sulle posizioni conservate | riduce il tasso osservato |
| errore del sequenziatore | fissa la soglia delle due posizioni |

La seconda riga è l'incertezza maggiore: il tasso si esprime per unità di tempo, mentre le sostituzioni si accumulano per generazione, e il numero di generazioni all'anno nei tappeti delle terrazze resta ignoto.

Pavlović annota che la stima serve soprattutto a fissare un ordine di grandezza: qualunque sia il fattore di correzione, il tempo richiesto resta nei milioni di anni, e la conclusione operativa non cambia.

## Un conto in generazioni {#generazioni}

La stessa stima si può impostare per generazione invece che per unità di tempo, usando il tasso di mutazione per posizione e per replicazione.

| Grandezza | Valore |
|---|---|
| tasso di mutazione per posizione e per generazione | $10^{-9}$ |
| frazione da raggiungere | 0,00133 |
| generazioni richieste | $1{,}3\times 10^{6}$ |

La terza riga discende dalle prime due per divisione, e trasformarla in tempo richiede il numero di generazioni per anno, che è esattamente la grandezza ignota.

| Ipotesi sul ritmo di crescita | Tempo corrispondente |
|---|---|
| una generazione al giorno locale | circa 11 000 anni locali |
| una generazione ogni dieci giorni locali | circa 110 000 anni locali |
| una generazione all'anno locale | 1,3 milioni di anni locali |

Le tre righe coprono due ordini di grandezza, mentre la stima basata sul tempo forniva un valore unico, e la differenza fra i due approcci misura quanto pesi l'ipotesi sul ritmo di crescita.

| Confronto fra i due conti | Esito |
|---|---|
| conto per unità di tempo | 16 milioni di anni locali |
| conto per generazione, una al giorno | 11 000 anni locali |
| rapporto | circa 1 500 |

L'ultima riga sembra una contraddizione e invece indica che il tasso calibrato per unità di tempo incorpora già una selezione: la gran parte delle mutazioni che compaiono nel gene ribosomiale viene eliminata, perché altera la struttura del ribosoma, e il tasso di sostituzione osservato è una piccola frazione del tasso di mutazione.

## Domande {#esercizi}

::: esercizio La frazione di partenza [base]
Perché la stima parte da due posizioni invece che da una?
>>> soluzione
Perché il sequenziatore lascia circa tre errori residui su 1 500 posizioni: una sola differenza rientra nel rumore, e servono almeno due posizioni concordanti fra letture ripetute per dire che la differenza è reale.
:::

::: esercizio Anni locali [medio]
Perché il numero di anni locali è maggiore di quello di anni terrestri?
>>> soluzione
Perché l'anno di {{pianeta}} dura {{year|1}} giorni terrestri, quindi circa 0,405 anni terrestri: lo stesso intervallo di tempo contiene più anni locali che terrestri, e il fattore di conversione è il reciproco di 0,405, cioè circa 2,5.
:::

::: esercizio Tempo o generazioni [avanzato]
Perché l'incertezza sul numero di generazioni all'anno è la maggiore della stima?
>>> soluzione
Perché le mutazioni si accumulano durante la replicazione del DNA, quindi il tasso fondamentale si esprime per generazione. Il valore calibrato deriva da organismi con un ritmo di crescita noto, e applicarlo a organismi che crescono diversamente introduce un errore pari al rapporto fra i due ritmi, che nei tappeti delle terrazze resta ignoto.
:::
