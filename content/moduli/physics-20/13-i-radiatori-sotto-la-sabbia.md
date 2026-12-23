---
id: m13
titolo: I radiatori sotto la sabbia
sottotitolo: Caso dell'avamposto abbandonato dopo che una tempesta seppellì a metà i suoi radiatori, ricostruito con il bilancio di una pompa di calore che deve cedere più calore a una superficie più piccola, con il coefficiente di prestazione che crolla quando la sorgente calda si scalda, accanto al guasto del circuito di raffreddamento della Stazione spaziale internazionale nell'estate del 2010
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: frigoriferi e pompe di calore; ciclo di Carnot; secondo principio; primo principio della termodinamica; produzione di entropia e qualità dell'energia
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Cicli, motori, frigoriferi e pompe di calore»; per la Stazione spaziale internazionale, i resoconti delle uscite extraveicolari dell'agosto 2010 pubblicati dalla NASA
c-cc: 285/(323-285)
c-cd: 285/(374-285)
---
## La tempesta {#tempesta}

L'Excubitorium Tomar era un laboratorio di geologia in mezzo alle dune, a una giornata di rover da {{colonia}}, abitato da tre ricercatori. Come ogni modulo del pianeta, era raffreddato da una pompa di calore: un circuito che toglieva calore all'aria interna e lo cedeva a una fila di radiatori posati sulla sabbia, quaranta metri quadrati di pannelli neri che irraggiavano verso il cielo.

Una tempesta di vento durò due giorni. Quando finì, le dune si erano spostate, e tre quinti dei radiatori erano coperti di sabbia. Nelle ore successive la temperatura interna cominciò a salire, prima lentamente, poi più in fretta; la sera il compressore si fermò, bloccato dalla protezione termica. I ricercatori raggiunsero la colonia con il rover, e l'avamposto non fu più riaperto. Hamid Rahimi, che curò l'indagine, ricostruisce il caso con Fatou Ndiaye.

## Il bilancio della pompa di calore {#bilancio}

In condizioni normali la pompa di calore toglieva al modulo circa 6 kW, la somma del calore che entrava dalle pareti, di quello degli strumenti e di quello delle persone. Il fluido del circuito, nell'evaporatore interno, lavorava a circa 285 K, qualche grado sotto l'aria del modulo, per poterne assorbire il calore.

Per il primo principio, i radiatori dovevano cedere all'esterno il calore tolto al modulo più il lavoro del compressore. Per riuscirci per irraggiamento, dovevano stare abbastanza caldi: con quaranta metri quadrati, un'emissività di 0,9 e un ambiente che, di giorno, fra il cielo e la sabbia rovente, irraggiava verso di loro come un corpo a circa 290 K, i radiatori lavoravano intorno ai 323 K. Il limite di Carnot del coefficiente di prestazione era $285/(323-285) \approx {{cc|1}}$, e la macchina reale ne otteneva circa il 45 per cento, intorno a 3,4: il compressore assorbiva circa 1,8 kW, e i radiatori cedevano circa 7,8 kW.

## Dopo la tempesta {#dopo}

Con i radiatori sepolti per tre quinti, la superficie utile scese a sedici metri quadrati. La sabbia sopra i pannelli, calda e isolante, impediva loro di irraggiare. Per cedere lo stesso calore con meno superficie, i radiatori dovevano scaldarsi di più, perché la potenza irraggiata cresce con la quarta potenza della temperatura.

Ma più i radiatori si scaldano, più cresce il salto di temperatura che la pompa deve superare, e più cala il suo coefficiente di prestazione. Hamid risolve il bilancio con i numeri dell'avamposto: per smaltire i 6 kW del modulo con sedici metri quadrati, i radiatori avrebbero dovuto salire a circa 374 K, il limite di Carnot sarebbe sceso a circa {{cd|1}}, e il compressore avrebbe dovuto assorbire circa 4,2 kW, più del doppio del normale. I radiatori, a loro volta, avrebbero dovuto cedere oltre 10 kW.

Il compressore dell'avamposto non poteva superare i 2,5 kW. Al massimo della sua potenza, con i radiatori sepolti, la pompa riusciva a togliere al modulo circa 4,6 kW invece di 6. Nel modulo restavano circa 1,4 kW di calore in eccesso, e la temperatura saliva. Il compressore, costretto a lavorare sempre al massimo, si scaldò fino a far intervenire la protezione: a quel punto il raffreddamento si fermò del tutto.

## Perché la sabbia isola {#sabbia}

Fatou chiede perché la sabbia sopra i pannelli fosse un problema così grave: un radiatore coperto non potrebbe cedere il suo calore alla sabbia per conduzione, e la sabbia all'aria? Hamid risponde che la sabbia è un ottimo isolante. I suoi granelli si toccano in pochi punti, e fra di essi c'è aria, che su questo pianeta è così rarefatta da condurre il calore ancora peggio che sulla Terra, perché il cammino libero medio delle molecole diventa paragonabile agli spazi fra i granelli. Uno strato di qualche centimetro di sabbia secca ha una conducibilità termica molto bassa, e oppone al calore una resistenza decine di volte più grande di quella dell'irraggiamento diretto verso il cielo.

Per di più, la superficie della sabbia è scaldata dalla stella. Un pannello sepolto vede sopra di sé uno strato caldo invece del cielo freddo, e il salto di temperatura su cui contava per smaltire il calore scompare. Dal punto di vista del radiatore, la sabbia sostituì il cielo con una coperta.

## Che cosa insegna {#lezioni}

Hamid riassume il caso in due lezioni di termodinamica.

La prima è che una pompa di calore è sensibile alla temperatura della sua sorgente calda. Il coefficiente di prestazione dipende dalla differenza di temperatura che la macchina deve superare, e un radiatore che si scalda di cinquanta gradi può dimezzarlo. Ogni ostacolo allo smaltimento del calore, una superficie coperta, un'aria più calda, un sole più forte, costa lavoro in più al compressore.

La seconda è che il calore di scarto è sempre più grande del calore tolto. Il primo principio aggiunge il lavoro del compressore al calore da smaltire, e il secondo principio fa crescere quel lavoro quando le condizioni peggiorano. Un sistema di raffreddamento va progettato con un margine ampio sulla superficie dei radiatori, oltre che sulla potenza del compressore.

Dopo l'incidente, tutti i radiatori della colonia sono stati montati su sostegni alti un metro, inclinati perché la sabbia scivoli via, e ogni modulo isolato ha un secondo circuito di riserva.

## La stazione spaziale {#iss}

Un guasto con la stessa fisica accadde nell'estate del 2010 sulla Stazione spaziale internazionale. La stazione è raffreddata da due circuiti indipendenti di ammoniaca liquida, che raccolgono il calore dei moduli e lo portano a grandi radiatori esterni, che lo irraggiano nello spazio. Il 31 luglio una delle pompe del primo circuito si fermò, e la stazione perse metà della sua capacità di raffreddamento.

Gli equipaggi spensero gli strumenti non essenziali per ridurre il calore da smaltire, e il controllo a terra ridistribuì il carico sul circuito rimasto. Per sostituire la pompa servirono tre uscite extraveicolari, in agosto, degli astronauti Douglas Wheelock e Tracy Caldwell Dyson, ostacolate da un raccordo dell'ammoniaca bloccato. Alla fine la pompa nuova fu installata, e il raffreddamento tornò normale. Anche lì, finché il calore non poteva uscire, l'unica difesa fu produrne meno.

## Riassunto {#riassunto}

Una pompa di calore deve cedere ai radiatori il calore tolto al modulo più il lavoro del compressore. Quando una tempesta seppellì tre quinti dei radiatori dell'Excubitorium Tomar, i pannelli rimasti dovettero scaldarsi molto per irraggiare lo stesso calore; il salto di temperatura che la pompa doveva superare crebbe, il suo coefficiente di prestazione crollò, e il compressore, al limite della sua potenza, riusciva a togliere soltanto una parte del calore, finché si fermò. La lezione è che il coefficiente di prestazione dipende dalla temperatura della sorgente calda, e che la superficie dei radiatori va progettata con un ampio margine. Nel 2010 la Stazione spaziale internazionale perse metà del suo raffreddamento per il guasto di una pompa, e lo recuperò con tre uscite extraveicolari.

## Domande di controllo {#controllo}

::: esercizio Il calore dei radiatori [base]
Una pompa di calore toglie 6 kW a un modulo con un coefficiente di prestazione di 3. Quanto lavoro assorbe, e quanto calore cedono i radiatori?
>>> soluzione
$W = 6/3 = 2$ kW; $Q_h = 6 + 2 = 8$ kW.
:::

::: esercizio Il radiatore più caldo [medio]
Di quanto cala il limite di Carnot del coefficiente di prestazione se i radiatori passano da 323 a 374 K, con l'evaporatore a 285 K?
>>> soluzione
Da $285/38 \approx 7{,}5$ a $285/89 \approx 3{,}2$: si riduce a meno della metà.
:::

::: esercizio Spegnere gli strumenti [medio]
Perché sulla stazione spaziale, dopo il guasto, la prima mossa fu spegnere gli strumenti non essenziali?
>>> soluzione
Ogni watt di potenza elettrica usata dagli strumenti diventa calore dentro la stazione, e va smaltito. Con metà del raffreddamento disponibile, ridurre il calore prodotto era l'unico modo di mantenere il bilancio.
:::
