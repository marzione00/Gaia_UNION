---
id: m02
titolo: Le velocità radiali
sottotitolo: Dall'effetto Doppler alla massa minima di un pianeta
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: velocità radiale; effetto Doppler; semiampiezza; massa minima
fonti: quaderno della specola di {{colonia}}, modulo delle velocità; A. M. Shaw, Astrochemistry, paragrafo 7.8; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali
c-albp: 100*albedo
c-dayh: dayH
---

La base strumentale sotto la cresta ospita lo spettrografo del programma, e vi si tiene la sessione sulle velocità radiali.

## Il principio {#principio}

La stella e il pianeta orbitano attorno al centro di massa comune con lo stesso periodo, quindi la stella si avvicina e si allontana periodicamente dall'osservatore. Le righe del suo spettro si spostano di conseguenza verso il blu e verso il rosso, e dallo spostamento si ricava la componente della velocità lungo la linea di vista, detta velocità radiale. Una variazione periodica di quella componente indica la presenza di un compagno, e il metodo funziona anche quando il pianeta passa lontano dal disco stellare, perché richiede soltanto una componente del moto lungo la linea di vista.

| Grandezza | Relazione |
|---|---|
| spostamento Doppler | il rapporto fra la variazione di lunghezza d'onda e la lunghezza d'onda uguaglia il rapporto fra la velocità e quella della luce |
| semiampiezza | $K=\left(\dfrac{2\pi G}{P}\right)^{1/3}\dfrac{m\sin i}{M^{2/3}}$ |
| grandezza misurata | il prodotto della massa per il seno dell'inclinazione, cioè una massa minima |

La terza riga indica il limite strutturale del metodo, e il modulo sugli errori lo riprende perché viene dimenticato con facilità.

## Gli ordini di grandezza {#ordini}

| Sistema | Semiampiezza | Periodo |
|---|---|---|
| Sole e Giove | circa 12,5 metri al secondo | quasi dodici anni |
| Sole e Terra | circa 9 centimetri al secondo | un anno |
| 51 Pegasi e il suo pianeta | circa 56 metri al secondo | 4,23 giorni |
| {{stella}} e {{pianeta}} | 2,07 metri al secondo | {{year|4}} giorni |

La terza riga spiega la prima scoperta: un pianeta massiccio in un'orbita stretta produce un segnale grande, e i gioviani caldi furono perciò i primi a essere trovati.

La quarta riga merita un confronto con la seconda. {{pianeta}} ha una massa di {{MRel|3}} volte quella terrestre, poco più di quella della Terra, e produce un segnale ventitré volte maggiore: il guadagno viene dalla stella leggera, la cui massa compare al denominatore elevata a due terzi, e dall'orbita stretta, il cui periodo breve compare a numeratore elevato a meno un terzo. Il modulo sulla dimostrazione ricava la relazione e ne discute gli esponenti.

## Le misure {#misure}

| Grandezza | Valore |
|---|---|
| spostamento prodotto da un metro al secondo su una riga a 500 nanometri | circa 1,7 femtometri |
| frazione della lunghezza d'onda | circa un trecentomilionesimo |
| righe combinate in una misura | migliaia |

L'ultima riga indica la strada seguita per raggiungere quella precisione: nessuna riga singola basta, e la misura combina l'informazione di tutto lo spettro.

| Spettrografo | Precisione | Note |
|---|---|---|
| ELODIE | circa dieci metri al secondo | con esso fu trovato 51 Pegasi b nel 1995 |
| HARPS | circa un metro al secondo | in funzione dal 2003 a La Silla |
| ESPRESSO | obiettivo di 0,1 metri al secondo | al Very Large Telescope dal 2018 |

Le tre righe coprono vent'anni di progresso strumentale, con un guadagno di due ordini di grandezza.

Gli strumenti di questa classe lavorano sotto vuoto, a temperatura controllata, con una sorgente di calibrazione che fornisce un reticolo di righe di riferimento. Lo spettrografo della specola appartiene a una classe inferiore, con una precisione di tre metri al secondo, sufficiente per i gioviani caldi delle stelle vicine e insufficiente per un pianeta come {{pianeta}}: il segnale di 2,07 metri al secondo resta sotto la soglia, e il programma lo cita come esempio di misura appena fuori portata.

::: figura libro-ampiezze
{"w":760,"h":250,"items":[{"t":"text","p":[256,44],"s":"51 Pegasi b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,33,393.6,14],"c":"force","r":3},{"t":"text","p":[671.6,44],"s":"56 m/s","c":"force","size":10,"a":"start"},{"t":"text","p":[256,80],"s":"Giove attorno al Sole","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,69,325.2,14],"c":"force","r":3},{"t":"text","p":[603.2,80],"s":"12,5 m/s","c":"force","size":10,"a":"start"},{"t":"text","p":[256,116],"s":"Terra attorno a una nana rossa","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,105,234.2,14],"c":"force3","r":3},{"t":"text","p":[512.2,116],"s":"1,7 m/s","c":"force3","size":10,"a":"start"},{"t":"text","p":[256,152],"s":"Terra attorno al Sole","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,141,99.7,14],"c":"force2","r":3},{"t":"text","p":[377.7,152],"s":"0,089 m/s","c":"force2","size":10,"a":"start"},{"t":"line","p":[585.0,26,585.0,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[588.0,218],"s":"ELODIE, 1995","c":"force4","size":9,"a":"start"},{"t":"line","p":[480.0,26,480.0,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[483.0,218],"s":"HARPS, 2003","c":"force4","size":9,"a":"start"},{"t":"line","p":[375.0,26,375.0,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[378.0,218],"s":"ESPRESSO, obiettivo","c":"force4","size":9,"a":"start"},{"t":"line","p":[270,184,690,184],"c":"ax","w":1.2},{"t":"line","p":[270.0,180,270.0,188],"c":"ax","w":1.2},{"t":"text","p":[270.0,202],"s":"0,01","c":"muted","size":10},{"t":"line","p":[375.0,180,375.0,188],"c":"ax","w":1.2},{"t":"text","p":[375.0,202],"s":"0,1","c":"muted","size":10},{"t":"line","p":[480.0,180,480.0,188],"c":"ax","w":1.2},{"t":"text","p":[480.0,202],"s":"1","c":"muted","size":10},{"t":"line","p":[585.0,180,585.0,188],"c":"ax","w":1.2},{"t":"text","p":[585.0,202],"s":"10","c":"muted","size":10},{"t":"line","p":[690.0,180,690.0,188],"c":"ax","w":1.2},{"t":"text","p":[690.0,202],"s":"100","c":"muted","size":10},{"t":"text","p":[480.0,238],"s":"semiampiezza K, m/s, scala logaritmica","c":"muted","size":11}]}
---
Semiampiezza della velocità radiale prodotta da alcuni pianeti, in scala logaritmica, confrontata con la precisione di tre spettrografi. Un pianeta come la Terra attorno a una stella come il Sole resta sotto la precisione attuale; attorno a una nana rossa leggera, con un'orbita più stretta, il segnale cresce di un fattore venti.
:::

## Il limite che viene dalla stella {#stella}

| Fenomeno stellare | Effetto sulla velocità apparente |
|---|---|
| macchie che ruotano con la stella | fino a qualche metro al secondo |
| granulazione della superficie | qualche decina di centimetri al secondo |
| oscillazioni acustiche | qualche decina di centimetri al secondo |

La prima riga costituisce oggi il limite principale per i pianeti piccoli, perché una macchia che entra ed esce dal disco visibile deforma le righe spettrali e imita uno spostamento Doppler.

La distinzione fra un segnale planetario e un segnale stellare passa per tre controlli. Il primo riguarda il periodo: una macchia produce un segnale con il periodo di rotazione della stella o con i suoi sottomultipli, quindi un segnale planetario con un periodo diverso resta credibile. Il secondo riguarda la dipendenza dalla lunghezza d'onda: le macchie, più fredde della fotosfera, producono effetti diversi nel blu e nel rosso, mentre uno spostamento Doppler agisce ugualmente su tutte le righe. Il terzo riguarda la forma delle righe, che una macchia deforma in modo asimmetrico misurabile con il cosiddetto bisettore.

Nelle nane rosse il problema si aggrava, perché queste stelle hanno campi magnetici intensi, macchie estese e rotazioni lente, con periodi di settimane o mesi. Awa Diagne annota che proprio le stelle più favorevoli per l'ampiezza del segnale sono le più rumorose, e che il bilancio fra i due effetti va valutato caso per caso invece di essere assunto a priori.

## Perché il metodo resta indispensabile {#indispensabile}

Il metodo dei transiti ha prodotto la maggior parte dei pianeti confermati, e le velocità radiali restano indispensabili per tre ragioni. La prima è la massa, che i transiti lasciano indeterminata, e senza di essa mancano la densità e ogni indicazione sulla composizione. La seconda è la verifica dei candidati, perché un segnale di velocità radiale con il periodo del transito esclude quasi tutti i falsi positivi. La terza è la copertura dei pianeti privi di transito, che sono la grande maggioranza, perché con una probabilità di allineamento del 4,5 per cento, come per {{pianeta}}, su venti sistemi simili uno solo mostrerebbe transiti.

## Come si costruisce una curva di velocità {#curva}

Una misura singola di velocità radiale resta muta, perché serve una serie di misure distribuite nel tempo da cui cercare una periodicità. La ricerca procede calcolando, per ogni periodo di prova entro un intervallo, quanto bene una sinusoide con quel periodo descriva i dati, e costruendo così un diagramma che mostra la qualità dell'accordo in funzione del periodo. Il picco più alto indica il periodo candidato, e la sua altezza va confrontata con quella dei picchi prodotti dal solo rumore, stimata rimescolando i dati molte volte e ripetendo il calcolo.

Il campionamento introduce segnali spuri. Se le misure si fanno soltanto di notte, la serie contiene una periodicità di un giorno imposta dall'osservatore, e un segnale vero con periodo vicino a un giorno diventa indistinguibile da quella cadenza. Lo stesso accade con la periodicità mensile imposta dalla Luna sulla Terra e con quella annuale imposta dalle stagioni di visibilità: i periodi che cadono vicino a quei valori richiedono cautela, e la letteratura contiene casi di pianeti annunciati e poi ritirati per questo motivo.

Sulla specola di {{colonia}} il problema assume una forma particolare, perché il giorno locale dura {{dayh|2}} ore e l'anno {{year|4}} giorni terrestri. La finestra di osservazione si ripete quindi ogni diciassette ore circa, e qualunque segnale con periodo vicino a quel valore o ai suoi multipli va trattato con sospetto. Taavi Rinne mantiene per questo un registro delle periodicità strumentali e di osservazione, che il programma consulta prima di annunciare un periodo.

| Origine di una periodicità spuria | Periodo imposto |
|---|---|
| alternanza fra giorno e notte locali | {{dayh|2}} ore |
| ciclo di calibrazione dello spettrografo | 6 ore |
| stagione di visibilità di una stella | frazioni dell'anno locale |
| rotazione della stella osservata | settimane o mesi |

L'ultima riga riguarda la stella invece dell'osservatore, e il modulo sui limiti la riprende.

## Che cosa si ottiene dalla forma della curva {#forma}

Una curva di velocità radiale contiene più informazione del solo periodo. La sua ampiezza fornisce la semiampiezza, da cui la massa minima; la sua forma fornisce l'eccentricità dell'orbita, perché un'orbita circolare produce una sinusoide mentre un'orbita allungata produce una curva asimmetrica, con una salita rapida e una discesa lenta o viceversa. L'orientamento dell'asse maggiore dell'orbita rispetto alla linea di vista si ricava dalla fase in cui cade il massimo, e il valore medio della velocità fornisce il moto del centro di massa del sistema rispetto all'osservatore.

Un sistema con più pianeti produce la somma di più curve, e la separazione richiede di sottrarre il segnale del pianeta più evidente e di cercare periodicità nei residui. La procedura si ripete finché i residui restano compatibili con il rumore, e ogni passaggio introduce il rischio di attribuire a un pianeta una periodicità residua di origine stellare. Awa Diagne conserva per questo una regola del programma: un pianeta annunciato a partire dal terzo passaggio di sottrazione richiede una conferma indipendente, per esempio un transito o una variazione dei tempi di transito di un altro pianeta del sistema.

| Caratteristica della curva | Grandezza che fornisce |
|---|---|
| periodo | periodo orbitale |
| semiampiezza | massa minima |
| asimmetria | eccentricità |
| fase del massimo | orientamento dell'orbita |
| valore medio | velocità del sistema |

La terza riga ha conseguenze sull'abitabilità, perché un'orbita allungata fa variare il flusso ricevuto lungo l'anno.

## Domande {#esercizi}

::: esercizio La massa minima [base]
Perché le velocità radiali forniscono una massa minima?
>>> soluzione
Perché misurano soltanto la componente del moto lungo la linea di vista, quindi il prodotto della massa per il seno dell'inclinazione: la massa vera si ottiene se l'inclinazione è nota, per esempio da un transito.
:::

::: esercizio Il guadagno delle nane rosse [medio]
Perché {{pianeta}}, poco più massiccio della Terra, produce un segnale ventitré volte maggiore?
>>> soluzione
Perché la massa stellare compare al denominatore elevata a due terzi e vale 0,162 masse solari, e il periodo compare a numeratore elevato a meno un terzo e vale {{year|4}} giorni invece di un anno: entrambi i fattori agiscono nella stessa direzione.
:::

::: esercizio Il rumore stellare [avanzato]
Come si distingue un segnale planetario da uno prodotto dalle macchie?
>>> soluzione
Con tre controlli. Il periodo: una macchia produce un segnale con il periodo di rotazione della stella o con i suoi sottomultipli, quindi un periodo nettamente diverso sostiene l'origine planetaria. La dipendenza dalla lunghezza d'onda: le macchie sono più fredde della fotosfera e alterano in modo diverso le righe nel blu e nel rosso, mentre uno spostamento Doppler agisce in proporzione su tutte. La forma delle righe: una macchia che attraversa il disco deforma il profilo in modo asimmetrico, misurabile con il bisettore, mentre un moto della stella trasla il profilo senza deformarlo. I tre controlli vanno applicati insieme, perché ciascuno ammette eccezioni.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, modulo delle velocità. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali.
