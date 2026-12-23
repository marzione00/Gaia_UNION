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

::: figura libro-spettro
{"w":800,"h":305,"items":[{"t":"rect","p":[91.0,96.6,28.0,173.4],"c":"muted","r":0},{"t":"rect","p":[117.6,96.6,8.4,173.4],"c":"muted","r":0},{"t":"rect","p":[145.6,96.6,7.0,173.4],"c":"muted","r":0},{"t":"rect","p":[203.0,96.6,49.0,173.4],"c":"muted","r":0},{"t":"rect","p":[294,96.6,280,173.4],"c":"muted","r":0},{"t":"text","p":[105.0,86.4],"s":"H₂O","c":"ax","size":10},{"t":"text","p":[121.8,66.0],"s":"CH₄","c":"ax","size":10},{"t":"text","p":[149.1,86.4],"s":"O₃","c":"ax","size":10},{"t":"text","p":[227.5,86.4],"s":"CO₂","c":"ax","size":10},{"t":"text","p":[434.0,86.4],"s":"H₂O","c":"ax","size":10},{"t":"axes","o":[70,270],"x":[700,"lunghezza d'onda, μm"],"y":[245,"emissione, normalizzata"],"sx":14,"sy":170,"xt":[[0,"4"],[6,"10"],[16,"20"],[26,"30"],[36,"40"]],"yt":[[0,"0"],[0.5,"0,5"],[1,"1"]]},{"t":"plot","o":[70,270],"sx":14,"sy":170,"pts":[[0.0,0.0539897],[0.2,0.0766752],[0.4,0.1043394],[0.6,0.1368724],[0.8,0.1739514],[1.0,0.2150766],[1.2,0.2596153],[1.4,0.3068475],[1.6,0.3560094],[1.8,0.4063313],[2.0,0.4570688],[2.2,0.5075261],[2.4,0.5570737],[2.6,0.6051578],[2.8,0.6513065],[3.0,0.6951301],[3.2,0.7363189],[3.4,0.7746388],[3.6,0.8099251],[3.8,0.8420748],[4.0,0.8710399],[4.2,0.8968191],[4.4,0.9194511],[4.6,0.9390069],[4.8,0.9555845],[5.0,0.9693021],[5.2,0.9802939],[5.4,0.988705],[5.6,0.9946883],[5.8,0.9984005],[6.0,1.0],[6.2,0.9996442],[6.4,0.9974882],[6.6,0.9936829],[6.8,0.9883742],[7.0,0.9817019],[7.2,0.9737995],[7.4,0.9647934],[7.6,0.9548028],[7.8,0.9439398],[8.0,0.9323092],[8.2,0.9200085],[8.4,0.9071284],[8.6,0.8937528],[8.8,0.879959],[9.0,0.8658183],[9.2,0.8513958],[9.4,0.8367514],[9.6,0.8219394],[9.8,0.8070092],[10.0,0.7920059],[10.2,0.7769699],[10.4,0.7619379],[10.6,0.7469425],[10.8,0.7320133],[11.0,0.7171764],[11.2,0.7024552],[11.4,0.6878701],[11.6,0.6734394],[11.8,0.6591787],[12.0,0.645102],[12.2,0.631221],[12.4,0.6175459],[12.6,0.6040853],[12.8,0.5908462],[13.0,0.5778345],[13.2,0.5650548],[13.4,0.5525108],[13.6,0.5402052],[13.8,0.5281396],[14.0,0.5163151],[14.2,0.504732],[14.4,0.4933901],[14.6,0.4822884],[14.8,0.4714257],[15.0,0.4608003],[15.2,0.4504098],[15.4,0.440252],[15.6,0.4303241],[15.8,0.4206229],[16.0,0.4111454],[16.2,0.4018881],[16.4,0.3928474],[16.6,0.3840196],[16.8,0.3754011],[17.0,0.3669878],[17.2,0.3587759],[17.4,0.3507613],[17.6,0.34294],[17.8,0.3353081],[18.0,0.3278613],[18.2,0.3205958],[18.4,0.3135075],[18.6,0.3065924],[18.8,0.2998464],[19.0,0.2932658],[19.2,0.2868465],[19.4,0.2805848],[19.6,0.2744768],[19.8,0.2685188],[20.0,0.2627071],[20.2,0.2570382],[20.4,0.2515084],[20.6,0.2461144],[20.8,0.2408526],[21.0,0.2357197],[21.2,0.2307125],[21.4,0.2258277],[21.6,0.2210622],[21.8,0.2164129],[22.0,0.2118769],[22.2,0.2074511],[22.4,0.2031328],[22.6,0.1989191],[22.8,0.1948073],[23.0,0.1907948],[23.2,0.186879],[23.4,0.1830572],[23.6,0.1793272],[23.8,0.1756864],[24.0,0.1721326],[24.2,0.1686634],[24.4,0.1652766],[24.6,0.1619701],[24.8,0.1587418],[25.0,0.1555897],[25.2,0.1525116],[25.4,0.1495058],[25.6,0.1465702],[25.8,0.1437031],[26.0,0.1409028],[26.2,0.1381673],[26.4,0.1354952],[26.6,0.1328846],[26.8,0.1303341],[27.0,0.127842],[27.2,0.1254069],[27.4,0.1230273],[27.6,0.1207017],[27.8,0.1184288],[28.0,0.1162072],[28.2,0.1140356],[28.4,0.1119127],[28.6,0.1098372],[28.8,0.1078081],[29.0,0.105824],[29.2,0.1038839],[29.4,0.1019866],[29.6,0.100131],[29.8,0.0983162],[30.0,0.096541],[30.2,0.0948045],[30.4,0.0931057],[30.6,0.0914437],[30.8,0.0898176],[31.0,0.0882264],[31.2,0.0866693],[31.4,0.0851455],[31.6,0.0836542],[31.8,0.0821945],[32.0,0.0807656],[32.2,0.0793669],[32.4,0.0779975],[32.6,0.0766569],[32.8,0.0753442],[33.0,0.0740588],[33.2,0.0728],[33.4,0.0715672],[33.6,0.0703599],[33.8,0.0691773],[34.0,0.0680189],[34.2,0.066884],[34.4,0.0657723],[34.6,0.064683],[34.8,0.0636158],[35.0,0.0625699],[35.2,0.0615451],[35.4,0.0605407],[35.6,0.0595563],[35.8,0.0585914],[36.0,0.0576457]],"c":"force","w":2.6},{"t":"text","p":[177.8,219.0],"s":"finestra","c":"force2","size":11},{"t":"text","p":[177.8,233.0],"s":"8-13 μm","c":"force2","size":10}]}
---
Emissione di un corpo nero a $288$ K in funzione della lunghezza d'onda, con le principali bande di assorbimento dell'atmosfera terrestre indicate in modo schematico. Fra circa $8$ e $13$ micrometri si apre la finestra atmosferica, interrotta dalla banda dell'ozono.
:::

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
| variazione con la quota, al suolo | 0,46 pascal per metro |

La quarta riga discende dalla legge idrostatica, e il quaderno del clima annota che basta un dislivello di venticinque metri a produrre una differenza superiore all'escursione giornaliera.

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
