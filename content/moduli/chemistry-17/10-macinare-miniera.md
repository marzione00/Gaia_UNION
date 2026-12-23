---
id: m10
titolo: Quanto macinare il minerale
sottotitolo: Il caso che la miniera di {{pianeta}} discute ogni anno: la lisciviazione del minerale procede tanto più in fretta quanto più fine è la macinazione, ma macinare costa energia; il conto della superficie, i dati delle prove e il punto in cui conviene fermarsi
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: fattori che cambiano la velocità; velocità di reazione; reazioni di ordine zero; misura della velocità; ordini di grandezza
fonti: F. Habashi, Principles of Extractive Metallurgy, volume 2, Gordon and Breach, 1970, capitolo 6; J. E. House, Principles of Chemical Kinetics, 2ª edizione, Academic Press, 2007, capitolo 7; Ullmann's Encyclopedia of Industrial Chemistry, voce «Leaching», Wiley-VCH; Libro della galassia, capitolo «Velocità di reazione», sezione «Da che cosa dipende la velocità»
---
## La questione {#questione}

La miniera di {{pianeta}} estrae un minerale di rame che viene trattato con una soluzione acida calda: il rame passa in soluzione e si recupera più avanti. L'operazione si chiama lisciviazione, e la sua durata dipende da quanto fine è la macinazione del minerale, perché la reazione avviene sulla superficie dei granelli.

Dagny Solheim porta la questione alla riunione ogni anno, perché la miniera vorrebbe macinare meno, risparmiando energia, e il reparto chimico vorrebbe macinare di più, risparmiando tempo. Rasmus Thorvald ci porta la classe perché il conto, dice, si fa con la cinetica di prima.

## Perché la finezza conta {#finezza}

Una reazione fra un solido e un liquido avviene al contatto fra le due fasi, e la sua velocità è proporzionale all'area di quel contatto. Per una massa fissa di minerale, l'area cresce quando i granelli rimpiccioliscono: dividendo un cubo di lato $d$ in otto cubi di lato $d/2$ la massa resta la stessa e l'area raddoppia. In generale, l'area per unità di massa è inversamente proporzionale al diametro dei granelli.

$$A \propto \frac{1}{d}$$

Ne segue che dimezzare il diametro raddoppia la velocità, e quindi dimezza il tempo di lisciviazione, finché il contatto resta il fattore limitante.

## I dati delle prove {#dati}

Il laboratorio ha lisciviato cinque campioni dello stesso minerale, macinati a finezze diverse, misurando il tempo necessario per estrarre il novanta per cento del rame.

| Diametro medio (mm) | Tempo per il 90% (h) | Energia di macinazione (kWh/t) |
|---|---|---|
| 4,0 | 96 | 3 |
| 2,0 | 50 | 7 |
| 1,0 | 26 | 15 |
| 0,5 | 14 | 32 |
| 0,25 | 9 | 70 |

## Prima osservazione: la legge regge, fino a un punto {#legge}

Gli studenti verificano la proporzionalità. Fra 4,0 e 2,0 millimetri il tempo passa da 96 a 50 ore, quasi la metà; fra 2,0 e 1,0 da 50 a 26, ancora quasi la metà; fra 1,0 e 0,5 da 26 a 14. Fra 0,5 e 0,25, invece, il tempo passa da 14 a 9 ore, cioè si riduce soltanto di un terzo.

La legge della superficie smette di valere alla fine, e la ragione è che un altro passaggio diventa il più lento: la diffusione del reagente attraverso lo strato di prodotto che si forma intorno ai granelli, oppure il ricambio della soluzione nel letto compattato dalla polvere fine. Quando il passaggio lento cambia, cambia anche la legge, com'era accaduto nel reattore con il catalizzatore saturo.

## Seconda osservazione: l'energia cresce più in fretta {#energia}

La colonna dell'energia racconta l'altra metà della storia. Dimezzando il diametro, il tempo si dimezza e l'energia di macinazione più che raddoppia: da 3 a 7, da 7 a 15, da 15 a 32, da 32 a 70 kilowattora per tonnellata. Macinare finemente costa, e il costo cresce più in fretta del guadagno.

| Diametro (mm) | Tempo (h) | Energia (kWh/t) | Prodotto tempo × energia |
|---|---|---|---|
| 4,0 | 96 | 3 | 288 |
| 2,0 | 50 | 7 | 350 |
| 1,0 | 26 | 15 | 390 |
| 0,5 | 14 | 32 | 448 |
| 0,25 | 9 | 70 | 630 |

## Terza osservazione: qual è il criterio {#criterio}

La tabella da sola non decide, perché tempo ed energia si pagano in monete diverse. Dagny spiega come la riunione sceglie.

Il tempo si traduce in volume d'impianto: le vasche di lisciviazione occupano spazio scavato, e una lisciviazione di 96 ore richiede quattro volte le vasche di una da 24, a parità di produzione. L'energia si traduce in ore di pannelli e in usura dei mulini.

Con i prezzi interni della colonia, un'ora di vasca vale all'incirca quanto un kilowattora per tonnellata. Sommando le due voci con questo cambio, il costo complessivo risulta minimo intorno a un millimetro di diametro, ed è la finezza che la miniera usa.

## Quarta osservazione: che cosa cambierebbe le cose {#cambia}

La classe prova a immaginare che cosa sposterebbe il punto di minimo. Una temperatura più alta nelle vasche accelererebbe tutto, e sposterebbe la convenienza verso granelli più grossi; un catalizzatore farebbe lo stesso. Un mulino più efficiente abbasserebbe la colonna dell'energia e sposterebbe la scelta verso la macinazione fine. Una scoperta di minerale più ricco permetterebbe di trattarne meno, riducendo entrambe le voci.

Dagny aggiunge l'osservazione che tiene per ultima: su {{pianeta}}, dove la temperatura ambiente è di {{Tc|0}} gradi, le vasche vanno scaldate, e il calore è la voce che in realtà domina tutte le altre. Il prossimo capitolo, sulla temperatura e l'attivazione, dirà quanto.

## Un controllo con i dati della vasca {#vasca}

Dagny mostra alla classe un controllo che la miniera fa ogni anno sulla vasca in esercizio, per verificare che il modello regga. Si preleva un campione di soluzione ogni sei ore e si misura il rame disciolto.

| Ore | Rame estratto (% del totale) |
|---|---|
| 0 | 0 |
| 6 | 22 |
| 12 | 43 |
| 18 | 62 |
| 24 | 78 |
| 30 | 87 |

Il primo tratto è quasi lineare, con circa 3,6 punti percentuali all'ora: è l'ordine zero atteso, perché la superficie esposta cambia poco finché i granelli sono grandi. Verso la fine la curva si appiattisce, perché i granelli si consumano e la loro superficie diminuisce, e perché il rame rimasto è quello chiuso nelle parti meno accessibili.

Il modello usato per il progetto prevede entrambi i tratti, e la miniera lo tara ogni anno sui dati della vasca. Dagny fa notare l'uso pratico del controllo: se un anno la velocità iniziale cala, la causa sta nella macinazione o nella temperatura, e si corregge; se cala soltanto la coda, la causa sta nel minerale, che ha una tessitura diversa, e allora conviene rivedere il tempo di ciclo invece della macinazione.

## Domande {#esercizi}

::: esercizio La finezza doppia [medio]
Secondo la legge della superficie, quanto tempo richiederebbe un minerale macinato a 0,125 millimetri? Il dato reale sarebbe maggiore o minore?
>>> soluzione
La legge prevede la metà di 9 ore, cioè 4,5. Il dato reale sarebbe maggiore, perché alla fine un altro passaggio diventa limitante.
:::

::: esercizio L'area per tonnellata [medio]
Di quante volte cresce l'area di contatto passando da granelli di 4,0 a granelli di 0,25 millimetri, a parità di massa?
>>> soluzione
Di sedici volte, perché l'area per unità di massa è inversamente proporzionale al diametro e il diametro si riduce di sedici volte.
:::

::: esercizio La velocità iniziale della vasca [medio]
Dai dati della vasca, quale velocità iniziale di estrazione risulta, in punti percentuali all'ora? Quanto tempo servirebbe per arrivare al cento per cento se quel ritmo restasse costante?
>>> soluzione
Circa 3,6 punti all'ora; a ritmo costante servirebbero 28 ore, mentre la curva reale si appiattisce e alla trentesima ora è all'87 per cento.
:::
