---
id: m12
titolo: La probabilità di transito
sottotitolo: Quante stelle osservare per trovare un pianeta
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: probabilità di transito; preferenze di un metodo
fonti: quaderno della specola di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti
c-albp: 100*albedo
c-dayh: dayH
---

La grotta di lava sotto la specola ospita le sessioni di calcolo del programma, dove la temperatura resta costante e gli strumenti portatili funzionano senza derive.

## Lo schema {#schema}

| Passo | Operazione |
|---|---|
| 1 | calcolare la probabilità geometrica di allineamento |
| 2 | moltiplicare per la frazione di stelle che possiede il tipo di pianeta cercato |
| 3 | moltiplicare per l'efficienza di rilevazione dello strumento |
| 4 | invertire per ottenere il numero di stelle da osservare |

Il terzo passo dipende dalla durata della sorveglianza e dalla precisione fotometrica, e il modulo sul dialogo descrive come si stima iniettando transiti artificiali nei dati.

La probabilità geometrica vale circa il rapporto fra il raggio della stella e il raggio dell'orbita, perché il transito avviene quando l'osservatore si trova entro una fascia di quell'ampiezza angolare attorno al piano orbitale. La relazione vale per orbite circolari e per pianeti piccoli rispetto alla stella; per un pianeta di raggio apprezzabile il numeratore diventa la somma dei due raggi, correzione che per un gigante davanti a una nana rossa supera il dieci per cento.

::: figura libro-geometria
{"w":760,"h":300,"items":[{"t":"circle","p":[250,150,30],"c":"force"},{"t":"poly","pts":[[450.0,150.0],[449.5,152.8],[448.1,155.6],[445.6,158.3],[442.3,161.0],[437.9,163.7],[432.7,166.3],[426.6,168.8],[419.6,171.2],[411.8,173.5],[403.2,175.7],[393.9,177.8],[383.8,179.7],[373.1,181.5],[361.8,183.2],[350.0,184.6],[337.7,186.0],[324.9,187.1],[311.8,188.0],[298.4,188.8],[284.7,189.4],[270.9,189.8],[257.0,190.0],[243.0,190.0],[229.1,189.8],[215.3,189.4],[201.6,188.8],[188.2,188.0],[175.1,187.1],[162.3,186.0],[150.0,184.6],[138.2,183.2],[126.9,181.5],[116.2,179.7],[106.1,177.8],[96.8,175.7],[88.2,173.5],[80.4,171.2],[73.4,168.8],[67.3,166.3],[62.1,163.7],[57.7,161.0],[54.4,158.3],[51.9,155.6],[50.5,152.8],[50.0,150.0],[50.5,147.2],[51.9,144.4],[54.4,141.7],[57.7,139.0],[62.1,136.3],[67.3,133.7],[73.4,131.2],[80.4,128.8],[88.2,126.5],[96.8,124.3],[106.1,122.2],[116.2,120.3],[126.9,118.5],[138.2,116.8],[150.0,115.4],[162.3,114.0],[175.1,112.9],[188.2,112.0],[201.6,111.2],[215.3,110.6],[229.1,110.2],[243.0,110.0],[257.0,110.0],[270.9,110.2],[284.7,110.6],[298.4,111.2],[311.8,112.0],[324.9,112.9],[337.7,114.0],[350.0,115.4],[361.8,116.8],[373.1,118.5],[383.8,120.3],[393.9,122.2],[403.2,124.3],[411.8,126.5],[419.6,128.8],[426.6,131.2],[432.7,133.7],[437.9,136.3],[442.3,139.0],[445.6,141.7],[448.1,144.4],[449.5,147.2]],"c":"muted","w":1.3,"close":true},{"t":"circle","p":[450,150,8],"c":"force2"},{"t":"text","p":[450,134],"s":"pianeta","c":"force2","size":10},{"t":"line","p":[250,150,450,150],"c":"ax","w":1.0,"dash":true},{"t":"text","p":[350,164],"s":"a","c":"ax","size":12},{"t":"poly","pts":[[250,120],[740,46.5]],"c":"force4","w":1.3,"dash":true},{"t":"poly","pts":[[250,180],[740,253.5]],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[600,154],"s":"osservatori che vedono il transito","c":"force4","size":10},{"t":"text","p":[600,170],"s":"angolo circa Rₛ/a","c":"force4","size":10},{"t":"text","p":[250,202],"s":"stella, raggio Rₛ","c":"force","size":10},{"t":"text","p":[380,282],"s":"probabilità di transito circa Rₛ/a: 0,47% per la Terra, circa 10% a 0,05 UA","c":"muted","size":10}]}
---
La geometria di un transito. Un osservatore vede il transito solo se si trova entro un angolo di circa $R_s/a$ radianti dal piano dell'orbita; per orbite strette la fascia è più larga e la probabilità maggiore. Lo schema non è in scala.
:::

## I numeri {#numeri}

| Sistema | Raggio stellare | Raggio dell'orbita | Probabilità |
|---|---|---|---|
| Terra e Sole | 695 700 chilometri | 1 unità astronomica | 0,47 per cento |
| Giove e Sole | 695 700 | 5,2 unità astronomiche | 0,089 |
| gioviano caldo a 0,05 unità astronomiche | 695 700 | 0,05 | circa 9,3 |
| {{pianeta}} e {{stella}} | 136 357 | {{a|4}} | 4,47 |

La terza riga spiega perché i gioviani caldi furono abbondanti nei primi cataloghi dei transiti: quasi un sistema su dieci mostra il transito.

| Obiettivo | Probabilità | Frazione di stelle con quel pianeta | Stelle da osservare per una rilevazione |
|---|---|---|---|
| gioviano caldo | 9,3 per cento | uno per cento | circa 1 100 |
| pianeta terrestre annuale | 0,47 | stima incerta, assunta del venti per cento | circa 1 100 |
| {{pianeta}} attorno a una nana rossa | 4,47 | assunta del cinquanta per cento | circa 45 |

L'ultima riga chiarisce la strategia delle ricerche dedicate alle nane rosse: poche decine di stelle sorvegliate con continuità bastano in linea di principio per una rilevazione.

Il conto resta ottimistico, perché trascura l'efficienza di rilevazione. Un transito di cinquantaquattro minuti ripetuto ogni due giorni e mezzo richiede una copertura temporale elevata, e una sorveglianza che osservi soltanto una notte su tre perde una frazione corrispondente dei transiti. Includendo l'efficienza, il numero di stelle da osservare cresce di un fattore compreso fra due e dieci secondo la strategia.

## La correzione per il raggio del pianeta {#correzione}

| Caso | Numeratore corretto | Variazione della probabilità |
|---|---|---|
| pianeta terrestre davanti al Sole | 695 700 più 6 371 | più 0,9 per cento |
| gigante davanti a una nana rossa | 136 357 più 71 492 | più 52 |
| {{pianeta}} davanti a {{stella}} | 136 357 più 7 008 | più 5,1 |

La seconda riga mostra un caso in cui la correzione cambia il risultato in modo sostanziale, e riguarda i transiti radenti, in cui il pianeta copre soltanto una parte del bordo stellare.

I transiti radenti meritano attenzione perché producono curve di luce di forma diversa, con un profilo a V invece che con un fondo piatto, e con profondità minore di quella prevista dal rapporto fra le aree. La loro inclusione nel conteggio dipende quindi dalla definizione adottata, e il programma li registra in una colonna separata.

## La verifica sul campione locale {#verifica}

| Grandezza | Valore nelle quattro stagioni |
|---|---|
| stelle sorvegliate | 62 |
| ore di sorveglianza complessive | 2 840 |
| candidati individuati | 9 |
| candidati validati | 3 |
| candidati scartati come binarie | 5 |
| candidati ancora in verifica | 1 |

La quinta riga corrisponde a una frazione di falsi positivi del cinquantasei per cento, valore in linea con quello delle prime ricerche da terra e assai superiore a quello delle missioni spaziali.

Awa Diagne attribuisce la frazione elevata alla risoluzione angolare limitata della specola, che somma la luce entro un'apertura di quattro secondi d'arco: in un campo ricco di stelle la probabilità di includere una binaria a eclisse diluita resta alta. Il rimedio consiste nel fotografare ciascun candidato con l'apertura più piccola disponibile nelle notti di buona trasparenza, operazione che ha scartato tre dei cinque falsi positivi.

## Che cosa si guadagna osservando più a lungo {#durata}

La probabilità geometrica fissa un limite che nessuna strategia aggira, e l'efficienza di rilevazione dipende invece dal tempo di sorveglianza e dalla sua distribuzione. Per stabilire un periodo occorrono almeno tre transiti osservati, quindi la sorveglianza deve coprire almeno due periodi con una copertura temporale sufficiente a cogliere i transiti. Per un periodo di due giorni e mezzo bastano una decina di giorni di osservazione quasi continua; per un periodo di ottanta giorni ne servono oltre duecento.

| Periodo del pianeta | Durata minima della sorveglianza | Copertura richiesta |
|---|---|---|
| 2,5 giorni | circa 10 giorni | moderata, i transiti si ripetono spesso |
| 20 giorni | circa 60 | elevata, pochi transiti disponibili |
| 80 giorni | oltre 200 | elevata e continua |

La terza riga spiega perché le ricerche da terra trovino quasi soltanto pianeti con periodi brevi, e perché le missioni spaziali con campi fissi, come Kepler, siano state necessarie per i periodi lunghi.

La distribuzione temporale conta quanto la durata. Una sorveglianza che osservi dodici ore su ventiquattro perde sistematicamente i transiti che cadono nella metà non coperta, e per periodi prossimi a numeri interi di giorni la perdita diventa totale invece che parziale: un pianeta con periodo di esattamente due giorni transiterebbe sempre alla stessa ora locale, quindi sempre di giorno oppure sempre di notte. Le reti di telescopi distribuiti in longitudine nascono proprio per eliminare questa cecità.

| Periodo in giorni locali | Rischio di cecità |
|---|---|
| vicino a un numero intero | elevato, i transiti cadono sempre alla stessa ora |
| vicino a un semintero | moderato, metà dei transiti cade di notte |
| incommensurabile con il giorno | nullo, i transiti scorrono nella fase locale |

La prima riga impone al programma di {{colonia}} una cautela particolare, perché il giorno locale dura {{dayh|2}} ore e i periodi multipli di quel valore risultano mal campionati.

## Domande {#esercizi}

::: esercizio La probabilità geometrica [base]
Da che cosa dipende la probabilità che un pianeta transiti?
>>> soluzione
Dal rapporto fra il raggio della stella e il raggio dell'orbita: le stelle grandi e le orbite strette la rendono maggiore.
:::

::: esercizio Le quarantacinque stelle [medio]
Perché bastano poche decine di nane rosse sorvegliate per una rilevazione?
>>> soluzione
Perché la probabilità di allineamento vale il 4,47 per cento e la frazione di nane rosse con un pianeta di quel tipo si assume attorno al cinquanta per cento: il prodotto dà circa una rilevazione ogni quarantacinque stelle, prima di tenere conto dell'efficienza.
:::

::: esercizio La correzione del raggio [avanzato]
Quando la dimensione del pianeta modifica in modo sostanziale la probabilità?
>>> soluzione
Quando il raggio del pianeta è una frazione apprezzabile di quello della stella. La condizione per un transito, anche solo radente, è che la distanza fra i centri dei dischi proiettati resti inferiore alla somma dei raggi, quindi il numeratore della probabilità diventa quella somma invece del solo raggio stellare. Per un pianeta terrestre davanti al Sole la correzione vale meno dell'uno per cento; per un gigante davanti a una nana rossa, con 71 492 chilometri di raggio contro 136 357, vale il cinquantadue per cento. I transiti così inclusi sono però radenti, con profili a V e profondità ridotte, quindi la loro rilevazione richiede una fotometria migliore e il conteggio dipende dalla definizione adottata.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione I transiti.
