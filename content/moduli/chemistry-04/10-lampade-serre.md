---
id: m10
titolo: Le lampade delle serre
sottotitolo: Quante moli di fotoni servono a una coltura di lattuga nei mesi nuvolosi di {{pianeta}}, di quali colori, e quanta energia elettrica costano
tipo: caso
livello: applica
minuti: 45
luogo: sito:serre
concetti: energia di una mole di fotoni; fotoni ed energia di Planck; spettri continui, di emissione e di assorbimento; ordini di grandezza
fonti: A. J. Both, L. D. Albright, R. W. Langhans, R. A. Reiser, B. G. Vinzant, Hydroponic lettuce production influenced by integrated supplemental light levels in a controlled environment agriculture facility, Acta Horticulturae 418 (1997) 45-52; P. Kusuma, P. M. Pattison, B. Bugbee, From physics to fixtures to food: current and potential LED efficacy, Horticulture Research 7 (2020) 56; K. J. McCree, The action spectrum, absorptance and quantum yield of photosynthesis in crop plants, Agricultural Meteorology 9 (1972) 191-216; Libro della galassia, capitolo «Livelli atomici e spettri», sezione «La luce come flusso di fotoni»
c-co2p: 100*co2
---
## Il problema {#problema}

Le serre di {{colonia}} producono lattuga, spinaci ed erbe in vasche idroponiche, sotto coperture trasparenti. Per buona parte dell'anno la luce della stella basta. Nei mesi più nuvolosi, però, il quaderno delle serre registra in media soltanto otto moli di fotoni utili per metro quadrato al giorno, e le piante crescono lente e allungate. Le vecchie lampade al sodio ad alta pressione che integravano la luce sono al termine della loro vita, e Andoni Iturbe deve proporre al consiglio della colonia un impianto nuovo per una campata di duecento metri quadrati. Il consiglio pone due condizioni: un raccolto regolare tutto l'anno e un consumo di energia elettrica il più basso possibile.

## Le piante contano fotoni {#fotoni}

La prima decisione riguarda l'unità di misura. Per una lampada da ufficio si misura il flusso luminoso in lumen, che pesa la luce secondo la sensibilità dell'occhio; per una stufa la potenza in watt. Per una pianta nessuna delle due è adatta. Nella fotosintesi ogni fotone assorbito dai pigmenti delle foglie promuove un elettrone a un livello più alto, avviando la catena di reazioni che riduce l'anidride carbonica a zucchero. Un fotone rosso e un fotone blu, una volta assorbiti, producono in prima approssimazione lo stesso effetto, perché l'energia in eccesso del fotone blu si disperde come calore prima di essere usata. Le misure di Keith McCree, nel 1972, mostrarono che la resa per fotone assorbito resta dello stesso ordine fra 400 e 700 nanometri, con valori un poco più bassi nel blu.

Per questo i coltivatori misurano la luce in moli di fotoni compresi fra 400 e 700 nanometri, la cosiddetta radiazione fotosinteticamente attiva. L'intensità si esprime in micromoli di fotoni per metro quadrato al secondo, la quantità giornaliera in moli per metro quadrato al giorno, detta integrale di luce giornaliero. Le ricerche condotte alla Cornell University negli anni novanta indicano che una lattuga idroponica raggiunge in tempi regolari il peso commerciale di 150 grammi con circa 17 moli per metro quadrato al giorno. Mancano quindi nove moli al giorno, da fornire con le lampade.

## Quanto costa un fotone {#costo}

Ogni fotone porta un'energia che dipende dal colore, e quindi una mole di fotoni costa energia diversa a seconda della lunghezza d'onda:

$$E_\mathrm{mol} = \frac{N_Ahc}{\lambda} \simeq \frac{0{,}1196\un{J\,m\,mol^{-1}}}{\lambda}.$$

Una micromole di fotoni rossi a 660 nanometri porta circa 0,181 joule; una di fotoni blu a 450 nanometri circa 0,266 joule. A parità di energia emessa, una lampada rossa fornisce il 47 per cento di fotoni in più di una lampada blu. A questo vantaggio si aggiunge l'efficienza dei diodi: i migliori diodi rossi trasformano in luce circa l'81 per cento dell'energia elettrica, i blu circa il 93, i verdi soltanto il 42. Combinando i due fattori, un diodo rosso fornisce circa 4,5 micromoli di fotoni per joule elettrico, un diodo blu circa 3,5, un diodo verde circa 1,9. Le vecchie lampade al sodio, con la loro luce gialla e arancione e molto calore disperso, si fermavano intorno a 1,7.

## Il progetto {#progetto}

Andoni sceglie di accendere le lampade per dodici ore durante la lunga notte di {{pianeta}}: le prove di Cornell indicano che la lattuga cresce allo stesso modo con luce di giorno o di notte, purché l'integrale giornaliero sia lo stesso. Nove moli in dodici ore richiedono un flusso di

$$\frac{9\cdot10^{6}\un{\mu mol}}{43\,200\un{s}} \simeq 208\un{\mu mol\,m^{-2}\,s^{-1}}.$$

Per duecento metri quadrati servono circa 41 700 micromoli al secondo. Con una miscela di fotoni per l'85 per cento rossi e per il 15 per cento blu, e tenendo conto delle perdite degli alimentatori e delle ottiche, un apparecchio completo fornisce circa 3,4 micromoli per joule. La potenza elettrica è quindi di circa 12 kilowatt, e l'energia consumata in una notte di dodici ore di circa 147 kilowattora. Con le vecchie lampade al sodio, per la stessa luce, sarebbero serviti circa 24,5 kilowatt e 294 kilowattora: il nuovo impianto dimezza il consumo.

## Perché anche il blu {#blu}

Una domanda nasce spontanea: se i fotoni rossi costano meno, perché non usare soltanto diodi rossi? La risposta viene dalla biologia delle piante più che dalla fisica dei fotoni. Le foglie hanno pigmenti fotorecettori che regolano la forma della pianta, l'apertura degli stomi e lo sviluppo delle foglie, e alcuni di essi rispondono soprattutto al blu. Una lattuga cresciuta sotto la sola luce rossa si allunga, forma foglie sottili e pallide e può svilupparsi in modo anomalo. Una piccola frazione di blu, fra il dieci e il venti per cento dei fotoni, basta a evitarlo.

Anche il verde ha un ruolo, nonostante il colore delle foglie faccia pensare che venga rifiutato. Le foglie assorbono la luce verde meno della rossa e della blu, ma ne assorbono comunque gran parte; e proprio perché è assorbita meno, la luce verde penetra più a fondo nella chioma e raggiunge le foglie in basso. C'è infine una ragione pratica: sotto una luce rossa e blu le foglie appaiono grigio violacee, e gli operatori non riescono a riconoscere le macchie delle malattie o le carenze di nutrienti. Andoni prevede quindi qualche apparecchio a luce bianca, da accendere durante le ispezioni.

## Un vantaggio del pianeta {#co2}

L'aria esterna di {{pianeta}} contiene circa il {{co2p|0}}% di anidride carbonica, una concentrazione letale per le persone e preziosa per le serre. Con una luce abbondante, la fotosintesi della lattuga è limitata dalla scarsità di anidride carbonica nell'aria delle serre. Arricchendo l'aria interna fino a circa mille parti per milione, un valore innocuo per chi lavora, la crescita accelera. Sulla Terra l'anidride carbonica per le serre si produce bruciando gas o si acquista in bombole; a {{colonia}} basta filtrare e dosare una piccola quantità di aria esterna. È uno dei rari casi in cui l'atmosfera del pianeta lavora a favore della colonia.

## La decisione {#decisione}

La proposta di Andoni al consiglio si riassume in quattro punti: misurare la luce in moli di fotoni, scegliere i colori in base al costo per fotone e ai bisogni della pianta, dimensionare l'impianto sull'integrale giornaliero mancante e controllare ogni settimana il flusso reale con un sensore quantico, che conta i fotoni fra 400 e 700 nanometri. Il caso mostra come un concetto nato per spiegare le righe degli atomi, il fotone con la sua energia $h\nu$, diventi un criterio per spendere bene l'energia di una colonia.

## Domande {#esercizi}

::: esercizio Il costo del verde [base]
Calcola l'energia di una micromole di fotoni verdi a 530 nanometri. Perché, nonostante l'energia intermedia, i diodi verdi forniscono meno fotoni per joule dei blu?
>>> soluzione
$0{,}1196/(530\cdot10^{-9}) \times 10^{-6} \approx 0{,}226$ joule. I diodi verdi convertono in luce soltanto il 42 per cento dell'energia elettrica, contro il 93 dei blu; il basso rendimento prevale sul minore costo per fotone.
:::

::: esercizio Una stagione più buia [medio]
In un mese eccezionalmente nuvoloso la stella fornisce soltanto cinque moli per metro quadrato al giorno. Quanto deve durare l'illuminazione notturna, con lo stesso flusso di 208 micromoli per metro quadrato al secondo, e quanta energia consuma la campata?
>>> soluzione
Mancano dodici moli: $12\cdot10^{6}/208 \approx 57\,700$ secondi, cioè circa 16 ore. Con 12,3 kilowatt l'energia sale a circa 197 kilowattora per notte.
:::
