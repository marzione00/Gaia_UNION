---
id: m01
titolo: Pressione, composizione e profondità ottica
sottotitolo: Dalla colonna di gas all'opacità nell'infrarosso
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: pressione atmosferica; composizione atmosferica; profondità ottica; legge di Beer e Lambert; emissività; effetto serra
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Pressione e composizione
c-gr: g/9.81
c-co2p: 100*co2
---

{{colonia}} misura ogni giorno la pressione, la composizione e l'attenuazione dell'infrarosso, perché da quelle tre grandezze dipende tutto il quaderno del clima.

## La colonna di gas {#colonna}

| Grandezza | Definizione | Valore su {{pianeta}} |
|---|---|---|
| pressione superficiale | peso della colonna per unità di area | {{pPa|0}} pascal |
| massa per unità di area | pressione divisa per la gravità | 134 chilogrammi al metro quadrato |
| gravità | dalla massa e dal raggio | {{g|2}} metri al secondo quadrato |
| composizione | frazione dei componenti | {{co2p|1}} per cento di anidride carbonica |

La seconda riga discende dalla prima divisa per la terza, e il quaderno del clima annota che è la massa per unità di area, invece della pressione, a determinare l'assorbimento.

| Confronto | {{pianeta}} | Terra | Marte |
|---|---|---|---|
| pressione superficiale | {{pBar|4}} bar | 1,013 | 0,0061 |
| gravità | {{g|2}} metri al secondo quadrato | 9,81 | 3,72 |
| massa per unità di area | 134 chilogrammi al metro quadrato | 10 330 | 164 |
| anidride carbonica in colonna | 131 chilogrammi al metro quadrato | 6,6 | 156 |

L'ultima riga mostra che {{pianeta}} ha venti volte l'anidride carbonica terrestre in colonna, e tuttavia un effetto serra quattro volte minore: la ragione sta nella pressione totale, che determina la larghezza delle righe di assorbimento.

## La legge di Beer e Lambert {#beer}

| Elemento | Contenuto |
|---|---|
| legge | $I=I_0e^{-\tau}$ |
| profondità ottica | grandezza adimensionale che misura l'opacità |
| attenuazione con $\tau=0{,}5$ | passa il 61 per cento |
| attenuazione con $\tau=1$ | passa il 37 per cento |
| attenuazione con $\tau=5$ | passa meno dell'1 per cento |

La terza riga e la quarta sono i valori che il programma usa come riferimento, perché l'atmosfera locale ha profondità ottica infrarossa intermedia fra le due.

| Grandezza | Valore |
|---|---|
| profondità ottica infrarossa di {{pianeta}} | 0,207 |
| frazione della radiazione del suolo che raggiunge lo spazio direttamente | 0,813 |
| frazione assorbita dall'atmosfera | 0,187 |
| confronto con la Terra | profondità ottica 0,84, frazione trasmessa 0,43 |

L'ultima riga mostra una differenza di un fattore quattro nella profondità ottica, e il quaderno del clima la riporta come la misura più sintetica della differenza fra le due atmosfere.

## Perché l'anidride carbonica assorbe {#assorbe}

| Condizione per l'assorbimento infrarosso | Soddisfatta da |
|---|---|
| momento di dipolo variabile durante la vibrazione | anidride carbonica, acqua, metano |
| nessun momento di dipolo in alcun modo di vibrazione | azoto, ossigeno, argon |
| bande nell'intervallo dell'emissione planetaria | anidride carbonica a 15 micrometri |

La seconda riga spiega perché un'atmosfera di solo azoto non produca effetto serra, quale che sia la sua pressione.

| Banda | Lunghezza d'onda | Intensità relativa |
|---|---|---|
| flessione dell'anidride carbonica | 15 micrometri | dominante |
| stiramento asimmetrico | 4,3 micrometri | fuori dall'emissione planetaria |
| bande deboli | da 9 a 11 micrometri | secondarie |

La prima riga coincide con il massimo di emissione di un corpo a 225 kelvin, che la legge di Wien colloca a 12,9 micrometri, e questa coincidenza rende l'anidride carbonica particolarmente efficace su un pianeta freddo.

## La saturazione delle righe {#saturazione}

| Regime | Dipendenza dell'assorbimento dalla quantità di gas |
|---|---|
| righe non saturate | lineare |
| righe saturate al centro | come la radice quadrata |
| banda completamente saturata | come il logaritmo |

La terza riga descrive il regime dell'anidride carbonica nell'atmosfera terrestre, dove raddoppiarne la quantità aggiunge una quantità fissa di effetto serra invece di raddoppiarlo.

| Quantità di anidride carbonica in colonna | Profondità ottica di {{pianeta}} |
|---|---|
| attuale, 131 chilogrammi al metro quadrato | 0,207 |
| doppia | 0,293 |
| quadrupla | 0,414 |
| decupla | 0,655 |

Le quattro righe crescono come la radice quadrata della quantità, che è il regime delle righe saturate al centro, e il quaderno del clima annota che per decuplicare la profondità ottica servirebbe cento volte il gas attuale, cioè un'atmosfera di un bar e mezzo.

## Che cosa la pressione aggiunge {#pressione}

| Meccanismo | Dipendenza dalla pressione |
|---|---|
| allargamento delle righe per collisione | proporzionale alla pressione totale |
| assorbimento di continuo per coppie di molecole | proporzionale al quadrato della densità |
| sovrapposizione delle bande | cresce con l'allargamento |

La seconda riga è il meccanismo che rende opache le atmosfere dense, e su {{pianeta}}, a {{pBar|4}} bar, è del tutto trascurabile.

| Pressione totale | Larghezza di riga tipica | Contributo del continuo |
|---|---|---|
| 0,015 bar | 0,001 numeri d'onda | trascurabile |
| 0,15 | 0,01 | trascurabile |
| 1,5 | 0,1 | apprezzabile |
| 15 | 1,0 | dominante |

L'ultima riga descrive il regime delle atmosfere dense, e Sparacino annota nel quaderno del clima che su {{pianeta}} la stessa massa di gas, compressa in un'atmosfera di quindici bar, produrrebbe un effetto serra di un ordine di grandezza maggiore.

## La composizione misurata {#composizione}

| Componente | Frazione | Pressione parziale |
|---|---|---|
| anidride carbonica | {{co2p|1}} per cento | 14,98 millibar |
| azoto | 1,4 | 0,21 |
| argon | 0,5 | 0,08 |
| vapore acqueo | sotto 0,01 | sotto 0,002 |

L'ultima riga è la grandezza che il programma considera più significativa, perché a {{Tc|1}} gradi la tensione di vapore del ghiaccio vale 0,05 millibar e l'atmosfera ne contiene molto meno: il vapore acqueo, che sulla Terra produce i due terzi dell'effetto serra, qui non esiste.

| Grandezza | {{pianeta}} | Terra |
|---|---|---|
| vapore acqueo in colonna | sotto 0,02 millimetri di acqua precipitabile | circa 25 |
| contributo del vapore all'effetto serra | trascurabile | circa due terzi |
| contributo dell'anidride carbonica | tutto | circa un quinto |

La seconda riga spiega perché su {{pianeta}} l'effetto serra dipenda da un solo gas, e questo rende il bilancio più semplice da modellare di quello terrestre.

## Che cosa la misura richiede {#misura}

| Grandezza | Strumento | Incertezza |
|---|---|---|
| pressione superficiale | barometro a capacità | 1,2 per cento |
| composizione | spettrometro di massa | 0,8 per cento sui componenti maggiori |
| profondità ottica infrarossa | radiometro con filtri a banda | 7 per cento |
| temperatura superficiale | rete di sonde nel ghiaccio | 0,2 gradi |

La terza riga ha l'incertezza maggiore, e il quaderno del clima annota che deriva dalla necessità di separare l'emissione del suolo da quella dell'atmosfera su una banda stretta.

| Metodo per la profondità ottica | Grandezza misurata | Valore ottenuto |
|---|---|---|
| attenuazione dell'emissione del suolo | rapporto fra due quote | 0,21 |
| radiazione discendente dal cielo | emissione dell'atmosfera | 0,20 |
| inversione del modello grigio dalle temperature | rapporto fra le due temperature | 0,207 |

Le tre righe concordano entro il cinque per cento, e Sparacino annota che l'accordo è migliore di quanto l'incertezza del singolo metodo lasci sperare.

## Il confronto con il pianeta caldo {#caldo}

| Grandezza | {{pianeta}} | Il pianeta dentro il bordo interno |
|---|---|---|
| flusso in unità terrestri | {{flux|4}} | 2,246 |
| albedo | {{albedo|2}} | 0,240 |
| temperatura di equilibrio | {{Teq|2}} kelvin | 318,19 |
| pressione | {{pBar|4}} bar | 0,009 |
| anidride carbonica in colonna | 131 chilogrammi al metro quadrato | 3,7 |
| profondità ottica | 0,207 | 0,035 |
| effetto serra | 7,99 gradi | 2,84 |

Le due colonne descrivono i due modi in cui un pianeta può mancare l'acqua liquida: per eccesso di flusso e per eccesso di albedo.

| Elemento comune | Contenuto |
|---|---|
| atmosfera di pochi millibar | sì, in entrambi |
| nessun vapore acqueo | sì |
| nessuna nube | sì |
| bilancio radiativo leggibile con pochi parametri | sì |

L'ultima riga è il motivo per cui il programma del settore li studia insieme, e il quaderno del clima li chiama i due banchi di prova del bilancio radiativo.

## Perché la banda a quindici micrometri conta {#banda}

| Grandezza | Valore |
|---|---|
| temperatura superficiale | {{T|2}} kelvin |
| massimo di emissione dalla legge di Wien | 12,9 micrometri |
| centro della banda dell'anidride carbonica | 15,0 micrometri |
| frazione dell'emissione fra 13 e 17 micrometri | 0,19 |

L'ultima riga discende dall'integrazione dello spettro di corpo nero sull'intervallo da 13 a 17 micrometri, e il quaderno del clima la riporta perché misura quanta parte dell'emissione planetaria l'anidride carbonica possa intercettare.

| Temperatura del corpo emittente | Massimo di emissione | Frazione nella banda a 15 micrometri |
|---|---|---|
| 150 kelvin | 19,3 micrometri | 0,114 |
| 225 kelvin | 12,9 | 0,192 |
| 288 kelvin | 10,1 | 0,188 |
| 464 kelvin | 6,2 | 0,111 |

La seconda riga è il massimo della frazione, e la coincidenza fra il massimo di emissione di {{pianeta}} e la banda dell'anidride carbonica rende questo gas più efficace qui che su un pianeta molto più freddo o molto più caldo, dove la frazione scende sotto 0,12.

## La misura della pressione {#misura-pressione}

| Grandezza | Valore |
|---|---|
| pressione media al livello di riferimento | {{pPa|0}} pascal |
| escursione giornaliera | 11 pascal |
| escursione stagionale | 47 pascal |
| variazione con la quota, al suolo | 4,6 pascal per metro |

La quarta riga discende dalla legge idrostatica, e il quaderno del clima annota che basta un dislivello di dieci metri a produrre una differenza superiore all'escursione giornaliera.

| Sito di misura | Quota rispetto al riferimento | Pressione media |
|---|---|---|
| insediamento | 0 metri | 1 528 pascal |
| avamposto orientale | più 310 | 1 390 |
| base di sondaggio | meno 85 | 1 567 |
| cratere | meno 640 | 1 854 |

Le quattro righe seguono la legge idrostatica entro l'uno per cento, e il programma le usa per tarare gli altimetri barometrici delle squadre in uscita.

## La perdita dell'atmosfera {#perdita}

| Meccanismo | Dipendenza | Efficacia su {{pianeta}} |
|---|---|---|
| fuga termica di Jeans | dalla temperatura e dalla massa molecolare | trascurabile per l'anidride carbonica |
| fuga idrodinamica | dal flusso ultravioletto | possibile in passato |
| erosione dal vento stellare | dall'assenza di campo magnetico | elevata |
| impatti | episodica | sconosciuta |

La terza riga è il meccanismo che il programma considera dominante, perché {{stella}} è una stella di classe A con vento intenso e {{pianeta}} non ha magnetosfera.

| Grandezza | Valore |
|---|---|
| velocità di fuga | {{vesc|2}} chilometri al secondo |
| velocità termica media dell'anidride carbonica a 225 kelvin | 0,33 chilometri al secondo |
| rapporto | 39,6 |
| perdita per fuga termica in un miliardo di anni | trascurabile |

L'ultima riga discende dal rapporto della riga precedente, perché la fuga termica diventa significativa solo quando la velocità termica supera un sesto circa di quella di fuga.

## Domande {#esercizi}

::: esercizio La massa della colonna [base]
Calcola la massa atmosferica per unità di area su {{pianeta}}.
>>> soluzione
Dividendo la pressione per la gravità: $1\,528/11{,}42=134$ chilogrammi al metro quadrato.
:::

::: esercizio Colonna e serra [medio]
Perché {{pianeta}} ha venti volte l'anidride carbonica terrestre e un effetto serra quattro volte minore?
>>> soluzione
Perché l'assorbimento dipende anche dalla larghezza delle righe, che cresce con la pressione totale per effetto delle collisioni: a {{pBar|4}} bar le righe restano strettissime e la radiazione passa negli intervalli fra l'una e l'altra.
:::

::: esercizio La saturazione [avanzato]
Perché raddoppiare l'anidride carbonica aumenta la profondità ottica di meno del doppio?
>>> soluzione
Perché al centro delle righe l'assorbimento è già completo: aggiungere gas non toglie altra radiazione da quelle lunghezze d'onda, e l'aumento proviene solo dalle ali delle righe, dove l'assorbimento è ancora parziale. L'effetto complessivo cresce come la radice quadrata della quantità nel regime intermedio e come il logaritmo quando anche le ali si saturano. Su {{pianeta}} il passaggio da 131 a 262 chilogrammi al metro quadrato porta la profondità ottica da 0,207 a 0,293, cioè del quarantuno per cento invece del cento.
:::
