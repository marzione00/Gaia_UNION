---
id: m05
titolo: I dati di Huygens
sottotitolo: Due ore e ventisette minuti di discesa, e che cosa ne resta
tipo: dati
livello: applica
minuti: 55
luogo: sito:stazione
concetti: altezza di scala; densità dell'atmosfera; spettrometria di massa
fonti: registro delle pozze di {{colonia}}, tavole di confronto; Libro della galassia, capitolo «Titano, la chimica senza acqua», sezioni Prima di cominciare e Un'atmosfera più densa della nostra
c-gr: g/9.81
c-albp: 100*albedo
---

La stazione meteorologica del porto conserva le tavole di confronto fra le misure di Huygens e quelle locali, affisse accanto ai registri delle pozze.

## La discesa {#discesa}

| Elemento | Valore |
|---|---|
| data | 14 gennaio 2005 |
| distacco da Cassini | tre settimane prima |
| durata della discesa | due ore e ventisette minuti |
| velocità al suolo | circa 4,5 metri al secondo |
| trasmissione dopo l'atterraggio | settantadue minuti |
| motivo della fine | Cassini scese sotto l'orizzonte |

L'ultima riga indica che la sonda smise di trasmettere perché mancava il ripetitore, invece che per un guasto.

Il profilo della discesa fornisce una misura dell'atmosfera che nessuna osservazione da lontano avrebbe dato. La decelerazione del paracadute, registrata dagli accelerometri, dipende dalla densità dell'aria attraversata, quindi dall'integrale della densità lungo la traiettoria: dai dati di decelerazione si ricava il profilo di densità, e da questo, con la legge dei gas, il profilo di temperatura. Le due ore e ventisette minuti di discesa hanno così fornito la struttura verticale dell'atmosfera dai centosessanta chilometri di quota fino al suolo.

## Le misure al suolo {#suolo}

| Grandezza | Valore misurato |
|---|---|
| temperatura | 93,65 kelvin |
| pressione | 1 467 ettopascal |
| umidità relativa del metano | circa il 50 per cento |
| aspetto del terreno | pianura con ciottoli arrotondati di ghiaccio d'acqua |
| colore del cielo | arancione |

La terza riga indica un suolo umido, confermato dal metano che si liberava dal terreno scaldato dalla sonda stessa.

| Grandezza | Titano | {{pianeta}} |
|---|---|---|
| temperatura al suolo | 93,65 kelvin | {{T|1}} |
| pressione al suolo | 1,467 bar | {{pBar|3}} |
| densità dell'aria | 5,2 chilogrammi al metro cubo | 0,73 |
| altezza di scala | 20,6 chilometri | 4,56 |
| gravità | 1,352 metri al secondo quadrato | {{g|2}} |

L'ultima riga separa i due casi di un fattore nove, ed è la causa prima delle differenze nelle righe precedenti.

## La composizione {#composizione}

| Componente | Frazione in volume |
|---|---|
| azoto molecolare | circa il 95 per cento |
| metano al suolo | circa il 5,7 |
| metano nella stratosfera | circa l'1,5 |
| idrogeno molecolare | qualche parte per mille |
| argon-40 | tracce |
| argon-36 primordiale | quasi assente |

Le ultime due righe hanno deciso la questione dell'origine dell'atmosfera, perché l'argon primordiale sarebbe stato catturato insieme all'azoto se l'atmosfera fosse venuta dalla nebulosa.

| Rapporto isotopico | Titano | Terra |
|---|---|---|
| azoto quattordici su azoto quindici | circa 168 | circa 272 |

Il valore minore indica che l'azoto leggero è in parte fuggito nel tempo, oppure che la sorgente aveva una composizione diversa da quella terrestre: in entrambi i casi l'atmosfera ha una storia lunga.

## Le immagini {#immagini}

Le fotografie scattate durante la discesa mostrano colline solcate da canali ramificati, che scendono verso una pianura più scura. La morfologia si legge come un sistema di drenaggio, con affluenti che confluiscono in corsi maggiori, e indica un liquido che ha scorso sulla superficie. La pianura di atterraggio appare cosparsa di ciottoli arrotondati, di dimensioni fra pochi centimetri e qualche decimetro, composti di ghiaccio d'acqua: l'arrotondamento indica trasporto in un liquido, come per i ciottoli dei fiumi terrestri.

| Elemento visibile | Interpretazione |
|---|---|
| canali ramificati | drenaggio di precipitazioni |
| contrasto fra colline chiare e pianura scura | materiali diversi, forse organici nella pianura |
| ciottoli arrotondati | trasporto e levigatura in un liquido |
| assenza di crateri evidenti nelle immagini | superficie rimaneggiata di recente |

L'ultima riga va presa con cautela, perché le immagini coprono un'area limitata e la risoluzione varia con la quota.

## Che cosa le tavole lasciano fuori {#fuori}

Le misure di Huygens riguardano un punto e un momento. Il punto cade a circa dieci gradi di latitudine sud, in una regione equatoriale secca, e il momento corrisponde all'inverno boreale di Titano: le grandezze misurate valgono per quella posizione e per quella stagione, e il loro uso come valori globali richiede un modello. Le squadre di {{colonia}} affrontano lo stesso problema su scala minore, perché le ventitré pozze del campo differiscono fra loro in temperatura, viscosità e composizione, e una misura su una pozza sola descriverebbe male l'insieme.

| Grandezza | Pozza maggiore | Media delle ventitré | Scarto fra le pozze |
|---|---|---|---|
| temperatura del liquido | 14,2 gradi | 13,1 | 1,8 |
| viscosità relativa all'acqua | 420 | 260 | 190 |
| frazione di aromatici | 0,24 | 0,21 | 0,06 |

La seconda riga mostra lo scarto maggiore, e il registro delle pozze annota che la viscosità dipende fortemente dalla temperatura, quindi dall'ora del prelievo.

## Come si ricava un profilo di temperatura da una decelerazione {#profilo}

La sonda misurava la propria decelerazione con tre accelerometri, e da quella serie si ricava la struttura dell'atmosfera attraversata. Il procedimento parte dall'equazione del moto: la forza di resistenza vale il prodotto della densità dell'aria, del quadrato della velocità, dell'area frontale e di un coefficiente di resistenza, diviso per due. Noti l'area, il coefficiente e la massa della sonda, la decelerazione misurata fornisce il prodotto della densità per il quadrato della velocità, e integrando la decelerazione nel tempo si ottiene la velocità: la densità segue per divisione.

Dalla densità si risale alla pressione con l'equilibrio idrostatico, integrando il peso della colonna sovrastante dall'alto verso il basso, e dalla coppia di densità e pressione si ricava la temperatura con la legge dei gas, nota la massa molare. La catena comprende quindi tre integrazioni e due costanti strumentali, e ciascun passaggio introduce un'incertezza che si propaga: il profilo pubblicato riporta barre d'errore che crescono verso l'alto, dove la densità è piccola e la decelerazione appena misurabile.

Huygens disponeva inoltre di sensori diretti di pressione e temperatura, attivi nella parte bassa della discesa, e il confronto fra il profilo ricostruito e quello misurato direttamente costituisce la verifica del metodo. L'accordo nei trenta chilometri inferiori risultò buono, e la concordanza sostiene l'uso del metodo nella parte alta, dove misure dirette mancavano. Il registro delle pozze riporta il caso come esempio di una grandezza dedotta che viene convalidata in un intervallo e poi estesa oltre, pratica legittima quando l'estensione viene dichiarata.

## Domande {#esercizi}

::: esercizio La fine della trasmissione [base]
Perché Huygens smise di trasmettere dopo settantadue minuti?
>>> soluzione
Perché Cassini, che faceva da ripetitore verso la Terra, scese sotto l'orizzonte della sonda: il collegamento si interruppe senza che la sonda avesse un guasto.
:::

::: esercizio L'argon mancante [medio]
Che cosa indica la quasi assenza di argon-36 nell'atmosfera di Titano?
>>> soluzione
Che l'atmosfera non fu catturata come gas dalla nebulosa solare, perché in quel caso l'argon primordiale sarebbe presente insieme all'azoto. L'azoto deriva quindi probabilmente da ammoniaca contenuta nei ghiacci originari, trasformata in azoto molecolare.
:::

::: esercizio Un punto e un momento [avanzato]
Perché le misure di Huygens richiedono cautela quando si usano come valori globali?
>>> soluzione
Perché provengono da un unico punto di atterraggio, a circa dieci gradi di latitudine sud in una regione equatoriale secca, e da un unico momento dell'anno di Saturno, che dura ventinove anni e mezzo. La temperatura al suolo, l'umidità del metano e l'aspetto del terreno dipendono dalla latitudine e dalla stagione: ai poli si trovano laghi, all'equatore dune, e il bilancio fra pioggia ed evaporazione cambia con l'inclinazione della luce. L'estensione dei valori a tutto il satellite passa quindi per un modello climatico, che va dichiarato insieme al dato. Le ventitré pozze locali mostrano la stessa difficoltà su scala piccola, con una viscosità che varia di un fattore due fra una pozza e l'altra.
:::

## Fonti {#fonti}

Registro delle pozze di {{colonia}}, tavole di confronto, prima stagione. Libro della galassia, capitolo «Titano, la chimica senza acqua», sezioni Prima di cominciare e Un'atmosfera più densa della nostra.
