---
id: m11
titolo: Il rilevatore che conta le molecole
sottotitolo: Come funzionano i sensori di anidride carbonica e di ossigeno che i minatori di {{pianeta}} portano sulle tute, perché misurano pressioni parziali invece di percentuali, e come si correggono quando la pressione cambia di sedici volte
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: pressioni parziali e frazioni molari; equazione di stato dei gas ideali; legge di Avogadro e volume molare; ordini di grandezza
fonti: J. Hodgkinson, R. P. Tatam, Optical gas sensing: a review, Measurement Science and Technology 24 (2013) 012004; IEC 60079-29-2:2015, Explosive atmospheres. Part 29-2: Gas detectors. Selection, installation, use and maintenance of detectors for flammable gases and oxygen; World Meteorological Organization, Guide to Instruments and Methods of Observation, WMO-No. 8, edizione 2018, volume I, capitolo 16; Libro della galassia, capitolo «Gas e stato aeriforme», sezione «Le miscele di gas»
c-pco2: pBar*co2
c-co2p: 100*co2
c-fat: pBar/1.01325
---
## A che cosa serve {#scopo}

Nella seconda miniera di {{colonia}}, scavata in una collina a nord, ogni minatore porta sulla spalla della tuta un rilevatore grande come un telefono. Lo strumento misura due cose: l'anidride carbonica dell'aria esterna, per avvertire se una sacca di gas più concentrata si è raccolta in un punto basso della galleria, e l'ossigeno dentro la tuta, per avvertire se il sistema di respirazione funziona male. Darko Vuković, il chimico del laboratorio dei gas, li tara uno per uno ogni settimana, e ha dovuto spiegare a più di un minatore perché le loro letture, fuori, sembravano impazzite.

## Il sensore di anidride carbonica {#infrarosso}

Il sensore di anidride carbonica è una piccola camera attraversata da un fascio di luce infrarossa. Le molecole di anidride carbonica assorbono la radiazione a 4,26 micrometri, la lunghezza d'onda della loro vibrazione di allungamento antisimmetrico, e un filtro lascia arrivare al rivelatore soltanto quella lunghezza d'onda. Più molecole ci sono nella camera, meno luce arriva. Il sensore, dunque, conta le molecole di anidride carbonica presenti in un volume dato, cioè la loro concentrazione in moli per litro. Per l'equazione di stato, quella concentrazione è proporzionale alla pressione parziale del gas: $n/V = P_{\mathrm{CO_2}}/RT$.

## Il problema della pressione {#problema}

Il rilevatore è tarato nel laboratorio della colonia, a un bar, per mostrare la frazione di anidride carbonica in percentuale. Fuori, nella miniera, l'aria ha il {{co2p|1}} per cento di anidride carbonica, ma una pressione totale di circa {{pBar|1}} bar: la pressione parziale del gas è circa {{pco2|2}} bar, e la camera del sensore contiene circa {{fat|0}} volte più molecole di anidride carbonica di quante ne conterrebbe la stessa miscela a un bar. Uno strumento tarato in percentuale a un bar, se nessuno lo correggesse, mostrerebbe fuori una percentuale circa {{fat|0}} volte maggiore di quella vera: oltre il quaranta per cento, un valore che farebbe scattare tutti gli allarmi.

Per questo i rilevatori della colonia hanno anche un piccolo sensore di pressione, e lo strumento divide la concentrazione misurata per la concentrazione totale del gas, $P/RT$, calcolata dalla pressione e dalla temperatura. Il risultato è la frazione molare vera. Per la sicurezza di chi respira, però, il valore che conta è la pressione parziale, più della frazione, perché sono le molecole presenti, a qualunque pressione, a decidere gli effetti sul corpo. Il display mostra quindi entrambe le grandezze, con l'allarme legato alla pressione parziale.

## Il sensore di ossigeno {#ossigeno}

Il sensore di ossigeno della tuta è una piccola cella elettrochimica: l'ossigeno diffonde attraverso una membrana sottile e reagisce su un elettrodo, producendo una corrente proporzionale al numero di molecole che arrivano ogni secondo. Anche questo sensore, quindi, misura una pressione parziale, perché la velocità con cui l'ossigeno attraversa la membrana è proporzionale alla sua pressione parziale. Dentro la tuta, alla pressione della colonia, il sensore segna il 21 per cento; se la tuta perdesse pressione, il sensore segnerebbe meno ossigeno anche senza che la composizione dell'aria cambi. È esattamente ciò che si vuole: un'aria al 21 per cento ma a mezzo bar avrebbe una pressione parziale d'ossigeno di 0,1 bar, troppo bassa per respirare.

## La taratura {#taratura}

Ogni settimana Darko espone ogni rilevatore a due miscele di riferimento contenute in bombole: aria pura e aria con una quantità nota di anidride carbonica, preparata pesando i gas. Le espone sia a un bar sia, in una piccola camera a pressione, a sedici bar, e controlla che la correzione di pressione funzioni. Un rilevatore che sbaglia di più del 5 per cento viene ritirato. Il registro della taratura conserva per ogni strumento le due letture, a bassa e ad alta pressione, e la loro storia mese per mese: un sensore che invecchia comincia a perdere precisione proprio ad alta pressione.

## Cautele {#cautele}

Ad alta pressione le righe di assorbimento dell'anidride carbonica si allargano, perché gli urti frequenti disturbano le molecole mentre vibrano, e il sensore infrarosso risponde in modo un poco diverso da come farebbe a un bar: la correzione tiene conto anche di questo effetto, misurato in laboratorio. Il sensore di ossigeno risente della temperatura, perché la diffusione attraverso la membrana accelera con il caldo. Infine, nessun rilevatore sostituisce la prudenza: in una galleria dove l'aria non circola, Darko raccomanda di misurare sempre vicino al pavimento, dove l'anidride carbonica, più densa dell'aria, si raccoglie.

## Il rilevatore di elio {#elio}

Nel laboratorio di Darko c'è un terzo strumento, più grande, usato per cercare le perdite: il rilevatore di elio. Si riempie di elio il recipiente da controllare, e con una sonda si aspira l'aria lungo le guarnizioni e le saldature. L'aria aspirata entra in una piccola camera a vuoto, dove le molecole vengono ionizzate, cioè private di un elettrone, e accelerate da un campo elettrico; un magnete devia gli ioni secondo il rapporto fra massa e carica, e soltanto quelli di massa quattro raggiungono il rivelatore. L'elio è il gas ideale per questo uso: è inerte, piccolo e leggero, quindi attraversa le fessure più sottili, ed è scarsissimo nell'aria, così che anche pochi atomi spiccano sul fondo. Lo strumento rivela perdite molto più piccole di un miliardesimo di mole al secondo. È lo strumento con cui la squadra cercherà la fessura della vecchia camera stagna della miniera abbandonata.

## Domande {#esercizi}

::: esercizio Lo strumento non corretto [medio]
Un rilevatore tarato a un bar segna, all'esterno, il 46 per cento di anidride carbonica. Qual è la frazione vera, se la pressione esterna vale 16 bar?
>>> soluzione
Lo strumento conta sedici volte più molecole di quante ne conterebbe a un bar: la frazione vera è $46/16 \approx 2{,}9$ per cento.
:::

::: esercizio La tuta che perde [medio]
Il sensore di ossigeno di una tuta segna un valore equivalente al 15 per cento, ma la composizione dell'aria della tuta non è cambiata. Che pressione c'è nella tuta, se normalmente vale un bar con il 21 per cento di ossigeno?
>>> soluzione
Il sensore misura la pressione parziale, scesa da 0,21 a 0,15 bar: la pressione totale nella tuta è circa $0{,}15/0{,}21 \approx 0{,}71$ bar. La tuta sta perdendo aria.
:::
