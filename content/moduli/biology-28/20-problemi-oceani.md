---
id: m20
titolo: Problemi su ghiaccio, maree e pressione
sottotitolo: Quattordici esercizi sulle grandezze dei mondi oceanici
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: pressione idrostatica; flusso di calore; conduzione del calore; riscaldamento mareale; densità del ghiaccio; crosta di ghiaccio
fonti: registro del ghiaccio di {{colonia}}, raccolta di esercizi; Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione Esercizi
c-albp: 100*albedo
c-gr: g/9.81
---

Il relitto del primo modulo di superficie, riadattato a riparo, ospita l'aula in cui si svolgono le sessioni di esercizi.

## Costanti e dati {#costanti}

| Grandezza | Valore |
|---|---|
| densità del ghiaccio | 917 chilogrammi al metro cubo |
| densità dell'acqua dolce | 1 000 |
| densità dell'acqua di mare terrestre | 1 025 |
| conducibilità termica del ghiaccio | circa 3 watt per metro e per kelvin |
| calore latente di fusione del ghiaccio | 334 000 joule al chilogrammo |
| velocità delle onde radar nel ghiaccio | 168 metri al microsecondo |
| soglia dei ghiacci ad alta pressione | circa 210 megapascal |

L'ultima riga è il valore oltre il quale il ghiaccio diventa più denso del liquido, e separa i due casi discussi nel capitolo sulla pressione.

| Corpo | Gravità | Raggio |
|---|---|---|
| Terra | 9,81 metri al secondo quadrato | 6 371 chilometri |
| {{pianeta}} | {{g|2}} | {{R|0}} |
| Europa | 1,315 | 1 560,8 |
| Encelado | 0,113 | 252,1 |

La quarta riga è il corpo con la gravità minore della tavola, e negli esercizi serve a mostrare quanto i conti cambino.

## Metodo {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| usare la gravità del corpo in questione | mai quella terrestre |
| distinguere spessore del ghiaccio e dello strato d'acqua | sono grandezze diverse |
| scegliere la relazione | idrostatica, conduzione, galleggiamento |
| verificare l'ordine di grandezza | con un conto approssimato |

Il secondo passo è quello che evita l'errore più comune, e il capitolo sugli errori ne quantifica le conseguenze.

## Errori ricorrenti {#errori}

| Errore | Effetto |
|---|---|
| usare la gravità terrestre su una luna | fattore otto su Europa, novanta su Encelado |
| confondere spessore del ghiaccio e dello strato d'acqua | fattore da due a cinque |
| trattare la crosta di ghiaccio come acqua nel conto della pressione | più dodici per cento |
| dimenticare che il flusso e lo spessore sono inversamente proporzionali | verso sbagliato della variazione |

L'ultima riga produce una conclusione capovolta invece di un errore numerico, e il registro del ghiaccio la include per questo.

## Le relazioni da ricordare {#relazioni}

| Relazione | Espressione |
|---|---|
| pressione idrostatica | $p=\rho g h$ |
| flusso per conduzione | $q=k(T_b-T_s)/d$ |
| spessore di equilibrio | $d=k(T_b-T_s)/q$ |
| frazione sommersa | rapporto fra le densità |
| velocità di fusione | flusso in eccesso diviso per calore latente e densità |
| profondità da un eco | metà del tempo per la velocità |

La quinta riga è quella che richiede più attenzione alle unità, perché il calore latente si esprime in joule al chilogrammo e la densità in chilogrammi al metro cubo.

| Grandezza | Valore di riferimento |
|---|---|
| pressione del fondo della fossa delle Marianne | circa 110 megapascal |
| pressione massima tollerata da un organismo noto | circa 130 megapascal |
| flusso di calore medio della Terra | circa 86 milliwatt al metro quadrato |
| flusso di calore di Io | circa 2,5 watt al metro quadrato |

L'ultima riga è quasi trenta volte la terza, e serve negli esercizi di confronto fra corpi con riscaldamento mareale diverso.

## Che cosa controllare prima di concludere {#controllare}

| Controllo | Domanda |
|---|---|
| unità | megapascal oppure pascal, metri oppure chilometri |
| gravità | quella del corpo giusto |
| densità | ghiaccio oppure acqua, dolce oppure salata |
| grandezza | spessore del ghiaccio oppure dello strato d'acqua |
| verso della variazione | più flusso significa meno ghiaccio |

L'ultima riga è il controllo che il registro del ghiaccio considera più utile, perché un risultato con il verso sbagliato è peggiore di uno con il valore sbagliato.

| Grandezza | Ordine di grandezza da attendersi |
|---|---|
| pressione sul fondo di un oceano lunare | decine o centinaia di megapascal |
| flusso di calore su un satellite ghiacciato | decine di milliwatt al metro quadrato |
| spessore di una crosta di ghiaccio | chilometri o decine di chilometri |
| velocità di fusione alla base | millimetri all'anno |

Le quattro righe servono come verifica rapida, e il registro prescrive di confrontare ogni risultato con la riga corrispondente prima di riportarlo.

## Esercizi {#esercizi}

::: esercizio La pressione su Europa [base]
Calcola la pressione a 50 chilometri di profondità nell'oceano di Europa.
>>> soluzione
$p=1000\cdot1{,}315\cdot50000=6{,}58\times10^{7}$ pascal, cioè 65,8 megapascal.
:::

::: esercizio La frazione sommersa [base]
Calcola la frazione sommersa di un blocco di ghiaccio in acqua di mare terrestre.
>>> soluzione
$917/1025=0{,}895$, cioè l'89,5 per cento del volume.
:::

::: esercizio Il flusso per conduzione [base]
Calcola il flusso attraverso uno strato di ghiaccio spesso 20 chilometri con temperature di 100 e 270 kelvin.
>>> soluzione
$q=3\cdot170/20000=0{,}0255$ watt al metro quadrato, cioè 25,5 milliwatt.
:::

::: esercizio La profondità da un eco [base]
Un eco radar torna dopo 40 microsecondi. Calcola la profondità.
>>> soluzione
$h=168\cdot40/2=3\,360$ metri.
:::

::: esercizio La pressione su Encelado [base]
Calcola la pressione a 30 chilometri di profondità su Encelado.
>>> soluzione
$p=1000\cdot0{,}113\cdot30000=3{,}39\times10^{6}$ pascal, cioè 3,39 megapascal.
:::

::: esercizio Lo spessore di equilibrio [medio]
Calcola lo spessore di equilibrio su Europa con un flusso di 40 milliwatt al metro quadrato.
>>> soluzione
$d=3\cdot170/0{,}040=12\,750$ metri, cioè 12,75 chilometri.
:::

::: esercizio La profondità equivalente terrestre [medio]
A quale profondità sulla Terra si raggiunge la pressione del fondo dell'oceano di Europa, 220 megapascal?
>>> soluzione
$h=220\times10^{6}/(1025\cdot9{,}81)=21{,}9$ chilometri, cioè il doppio della fossa delle Marianne.
:::

::: esercizio La velocità di fusione [medio]
Un flusso in eccesso di 0,030 watt al metro quadrato fonde ghiaccio alla base. Calcola la velocità di fusione in millimetri all'anno.
>>> soluzione
$v=0{,}030/(334000\cdot917)=9{,}8\times10^{-11}$ metri al secondo, cioè 3,1 millimetri all'anno.
:::

::: esercizio Il peso della crosta [medio]
Calcola la pressione alla base di una crosta di ghiaccio spessa 4 chilometri su {{pianeta}}.
>>> soluzione
$p=917\cdot{{g|2}}\cdot4000=4{,}03\times10^{7}$ pascal, cioè 40,3 megapascal.
:::

::: esercizio Il confronto fra due lune [medio]
Di quanto differisce la pressione a parità di profondità fra Europa ed Encelado?
>>> soluzione
Il rapporto è quello fra le gravità: $1{,}315/0{,}113=11{,}6$ volte.
:::

::: esercizio Il raddoppio dell'eccentricità [avanzato]
Come cambierebbe il riscaldamento mareale di Europa se l'eccentricità raddoppiasse?
>>> soluzione
La potenza dissipata è proporzionale al quadrato dell'eccentricità, quindi quadruplicherebbe, passando da un intervallo di 15-150 a uno di 60-600 milliwatt al metro quadrato. Lo spessore di equilibrio della crosta, inversamente proporzionale al flusso, si ridurrebbe di quattro volte, da 3,4-34 chilometri a 0,85-8,5. Un'eccentricità doppia renderebbe quindi la crosta molto più sottile e lo scambio fra superficie e oceano molto più facile, al prezzo di una maggiore instabilità: la dissipazione maggiore consumerebbe l'eccentricità più in fretta, e servirebbe una risonanza più efficace per mantenerla.
:::

::: esercizio Il limite dei ghiacci ad alta pressione [avanzato]
Fino a quale profondità l'oceano di un satellite resta libero da ghiacci ad alta pressione?
>>> soluzione
La condizione è che la pressione sul fondo resti sotto i 210 megapascal circa. Con la legge idrostatica e densità mille chilogrammi al metro cubo, la profondità limite vale $h=210\times10^{6}/(1000\,g)$. Per Europa, con gravità 1,315, dà 160 chilometri, confrontabile con lo spessore massimo stimato dello strato d'acqua: per questo i ghiacci ad alta pressione sono assenti o marginali. Per Ganimede la gravità vale 1,428 e lo strato d'acqua è spesso molte centinaia di chilometri, quindi la soglia viene superata e l'oceano risulta racchiuso fra due strati di ghiaccio. La condizione dipende dal prodotto fra gravità e spessore invece che dalla sola quantità d'acqua.
:::

::: esercizio Perché lo spessore misurato non è quello di equilibrio [avanzato]
Perché su {{pianeta}} le calotte misurate superano lo spessore di equilibrio?
>>> soluzione
Perché il bilancio di conduzione descrive uno stato stazionario, in cui tutto il calore che arriva dal basso attraversa il ghiaccio e nulla viene speso in fusione. Una calotta costruita dall'alto da un accumulo nevoso rapido supera quello spessore, e da quel momento il gradiente di temperatura al suo interno diventa troppo dolce per smaltire tutto il calore: la differenza fonde ghiaccio alla base. Nella calotta occidentale il gradiente trasporta 0,018 watt al metro quadrato contro i 0,061 che arrivano, e i 0,043 di differenza fondono 4,4 millimetri di ghiaccio all'anno. Lo spessore misurato è quindi un residuo in lento riassorbimento, e servirebbero quasi un milione di anni per raggiungere l'equilibrio.
:::

::: esercizio Progettare una misura [avanzato]
Quale misura distinguerebbe una crosta spessa da una crosta con salamoia, se il radar non desse echi profondi?
>>> soluzione
La sismica a riflessione, che usa onde elastiche invece che elettromagnetiche. Le onde elastiche non risentono della conducibilità elettrica, quindi la salamoia non le attenua in modo apprezzabile, mentre riflettono fortemente al passaggio dal ghiaccio all'acqua per il contrasto di impedenza acustica. Su {{pianeta}} il programma la usa già dove il radar si ferma, con un'incertezza di venticinque metri sullo spessore. Il limite è pratico: richiede sorgenti e ricevitori a contatto con la superficie, quindi un lander invece di un orbiter, e questa è una delle ragioni per cui un lander su Europa resta nei programmi di studio.
:::

## Fonti {#fonti}

Registro del ghiaccio di {{colonia}}, raccolta di esercizi della quinta stagione. Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione Esercizi.
