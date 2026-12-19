---
id: m07
titolo: Cinque errori sulle atmosfere
sottotitolo: Copertura, spettri piatti, attribuzioni, modelli e significatività
tipo: errore
livello: base
minuti: 50
luogo: sito:avamposto
concetti: spettro di trasmissione; nubi e foschie; contaminazione stellare; inversione bayesiana; significatività
fonti: registro delle occultazioni di {{colonia}}, note didattiche; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Errori frequenti
c-albp: 100*albedo
c-co2p: 100*co2
---

L'avamposto a mezza costa ospita le sessioni didattiche del programma, e sulla parete è affisso l'elenco degli errori raccolti nelle prime stagioni.

## I cinque errori {#cinque}

| Errore | Correzione |
|---|---|
| lo spettro di trasmissione descrive tutto il pianeta | descrive l'anello del terminatore, negli strati alti |
| uno spettro piatto dimostra l'assenza di atmosfera | è compatibile anche con un'atmosfera pesante o con nubi alte |
| ogni banda dello spettro appartiene al pianeta | le macchie stellari producono bande proprie |
| il risultato di un'inversione è la composizione | è la composizione più probabile dato un modello |
| una banda vista è una molecola trovata | serve una significatività elevata e analisi indipendenti |

L'ordine dell'elenco segue la frequenza con cui ciascun errore è comparso nelle relazioni delle classi durante le prime tre stagioni.

## L'errore sulla copertura {#copertura}

La luce stellare attraversa l'atmosfera lungo corde tangenti al lembo, quindi incontra soltanto il gas dell'anello attorno al terminatore, la linea che separa il giorno dalla notte. Le quote sondate stanno fra qualche millibar e qualche decina, perché più in basso l'atmosfera diventa opaca lungo un percorso di centinaia di chilometri. Restano quindi invisibili la superficie, le nubi basse, gli strati profondi e la distinzione fra l'emisfero diurno e quello notturno.

La conseguenza pratica riguarda l'interpretazione delle abbondanze. Un'abbondanza ricavata dalla trasmissione vale per gli strati alti del terminatore, che possono differire dal resto dell'atmosfera per via della condensazione, della fotochimica e della circolazione. Su un pianeta con rotazione sincrona il terminatore è proprio la regione in cui le differenze fra i due emisferi si fanno sentire di più, quindi la misura riguarda una zona particolare invece che tipica.

## L'errore sullo spettro piatto {#piatto}

| Situazione | Perché produce uno spettro piatto |
|---|---|
| pianeta privo di atmosfera | nessun anello di gas |
| atmosfera pesante e compatta | altezza di scala piccola, bande sotto il rumore |
| nubi alte | opacità uniforme sopra una certa quota |

Le tre si distinguono con l'emissione termica, che misura la temperatura dell'emisfero diurno, oppure con misure a lunghezze d'onda molto diverse, dove le nubi hanno opacità differenti.

Il caso di {{pianeta}} illustra la seconda riga con numeri locali. L'atmosfera pesa {{pBar|3}} bar e contiene il {{co2p|1}} per cento di anidride carbonica, quindi ha una massa molare media di 40,2 grammi per mole e un'altezza di scala di 5,11 chilometri: il segnale di un'altezza di scala vale 4,4 parti per milione su una profondità di transito di 3 449, cioè lo 0,13 per cento. Un osservatore lontano con strumenti attuali misurerebbe uno spettro piatto, e concluderebbe correttamente che il pianeta è privo di atmosfera di idrogeno, sbagliando se ne concludesse l'assenza di atmosfera.

## Gli ultimi tre errori {#ultimi}

La contaminazione stellare nasce dal fatto che il pianeta copre una striscia del disco stellare invece dell'intero disco. Se il resto del disco contiene macchie che il pianeta non attraversa, la luce bloccata risulta più brillante della media e il transito appare più profondo del dovuto; l'effetto dipende dalla lunghezza d'onda e può imitare una banda atmosferica. Nelle nane rosse le macchie sono abbastanza fredde da contenere vapore acqueo, e producono bande dell'acqua che non appartengono al pianeta.

L'inversione bayesiana fornisce la distribuzione di probabilità dei parametri di un modello dato lo spettro osservato, quindi il suo risultato dipende dal modello scelto: dalle molecole incluse, dalle ipotesi sulle nubi e dalla riduzione dei dati. Analisi dello stesso spettro con scelte diverse possono condurre a conclusioni diverse, come accaduto per il pianeta K2-18 b, e il modulo sul dialogo ne discute il caso.

L'ultimo errore riguarda la soglia di prova. Molti autori richiedono una significatività di almeno cinque deviazioni standard prima di parlare di rivelazione, e chiedono inoltre bande in più intervalli spettrali, preferibilmente con strumenti diversi, e analisi indipendenti che giungano allo stesso risultato. Una banda vista una volta con una significatività modesta costituisce un indizio invece di una scoperta.

## Come il programma corregge gli errori {#correzione}

Ogni relazione di campagna viene letta da un membro del programma diverso dall'autore, con l'elenco degli errori a fianco. Nelle prime tre stagioni la lettura incrociata ha trovato quarantasette occorrenze su trentotto relazioni, con una prevalenza del primo e del quarto errore, e nella quarta stagione le occorrenze sono scese a tredici su trentadue relazioni. La riduzione segue una modifica del modello di relazione, che ora richiede di indicare per ogni abbondanza riportata a quale quota e a quale regione si riferisca.

| Errore | Occorrenze nelle prime tre stagioni | Occorrenze nella quarta |
|---|---|---|
| lo spettro descrive tutto il pianeta | 16 | 3 |
| spettro piatto letto come assenza di atmosfera | 9 | 2 |
| bande attribuite al pianeta senza verifica | 7 | 2 |
| risultato di un'inversione letto come misura | 11 | 4 |
| banda vista letta come rivelazione | 4 | 2 |

Il quarto errore resta il più frequente dopo la correzione, e la ragione sta nella forma in cui i risultati vengono presentati: un'inversione fornisce un valore centrale con un intervallo di confidenza, e quella forma somiglia a una misura diretta pur dipendendo dal modello scelto.

Il programma ha adottato per questo una convenzione di scrittura: ogni abbondanza ricavata da un'inversione viene riportata insieme all'elenco delle molecole incluse nel modello e alle ipotesi sulle nubi, nella stessa riga della tavola. La convenzione allunga le tavole e rende impossibile leggere un valore senza vedere le sue condizioni, e Ilario Bevilacqua la considera l'intervento più efficace fra quelli tentati.

| Intervento | Effetto misurato |
|---|---|
| lettura incrociata con l'elenco a fianco | riduzione del 40 per cento nelle prime due stagioni |
| indicazione obbligatoria di quota e regione | quasi azzerato il primo errore |
| condizioni del modello nella stessa riga | riduzione del quarto errore da 11 a 4 |
| soglia di cinque deviazioni standard dichiarata | quinto errore ridotto a 2 |

Le quattro righe mostrano che gli interventi sul formato dei documenti hanno prodotto più dell'insistenza sui contenuti, osservazione che il registro riporta nelle note metodologiche di ogni stagione.

## Domande {#esercizi}

::: esercizio La regione sondata [base]
Quale parte dell'atmosfera di un pianeta sonda uno spettro di trasmissione?
>>> soluzione
L'anello attorno al terminatore, negli strati alti, a pressioni di qualche millibar o poche decine: la superficie, le nubi basse e i due emisferi restano invisibili.
:::

::: esercizio Lo spettro piatto di {{pianeta}} [medio]
Che cosa concluderebbe correttamente, e che cosa sbaglierebbe, un osservatore lontano davanti a uno spettro piatto di {{pianeta}}?
>>> soluzione
Concluderebbe correttamente l'assenza di un'atmosfera leggera ricca di idrogeno, che produrrebbe bande grandi. Sbaglierebbe concludendo l'assenza di atmosfera, perché quella locale, pesante e compatta, produce un segnale di 4,4 parti per milione per altezza di scala.
:::

::: esercizio Le false bande dell'acqua [avanzato]
Perché le macchie di una nana rossa producono bande dell'acqua nello spettro di un pianeta?
>>> soluzione
Perché il transito misura il rapporto fra la luce bloccata dal pianeta e la luce media del disco stellare, e quel rapporto dipende da quanto la striscia coperta differisce dal resto del disco. Le macchie di una nana rossa hanno temperature di qualche centinaio di kelvin inferiori alla fotosfera, abbastanza basse perché il vapore acqueo vi resti stabile e vi produca bande di assorbimento. Se il pianeta attraversa una regione priva di macchie mentre il resto del disco ne contiene, la luce bloccata manca di quelle bande rispetto alla media, e il rapporto mostra un eccesso di profondità proprio alle lunghezze d'onda dell'acqua. Il segnale ha la forma di una banda atmosferica e appartiene alla stella, e nelle nane rosse più piccole può superare di più volte il segnale atmosferico di un pianeta roccioso.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, note didattiche. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Errori frequenti.
