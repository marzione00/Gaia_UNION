---
id: m01
titolo: Molecole con due facce
sottotitolo: L'effetto idrofobico e gli aggregati che si formano da soli
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: molecola anfifilica; testa idrofilica; coda idrofobica; effetto idrofobico; doppio strato; micella; vescicola
fonti: J. N. Israelachvili, Intermolecular and Surface Forces, 3ª edizione, Academic Press, 2011, capitoli 19 e 20; N. A. Campbell, J. B. Reece, Biology, 12ª edizione, Pearson, 2021, capitoli 5 e 7; B. Alberts e altri, Molecular Biology of the Cell, 7ª edizione, Norton, 2022, capitoli 10 e 11; Libro della galassia, capitolo «Membrane e protocellule», sezioni «Perché la vita ha bisogno di un confine» e «Molecole con due anime: gli anfifili»
c-fluxp: 100*flux
---

## Il problema del confine {#confine}

Il capitolo precedente ha stabilito che ogni cellula possiede una membrana, e che la separazione dall'ambiente è la condizione di tutto il resto.

Resta da capire da dove la prima membrana sia venuta, e la risposta è sorprendente: le membrane si formano da sole, senza che nulla le costruisca.

La condizione è la presenza di molecole con una proprietà particolare, e il resto lo fa l'acqua.

## Le molecole anfifiliche {#anfifili}

Una molecola anfifilica ha due parti con comportamenti opposti verso l'acqua.

**La testa idrofilica** è una parte polare o carica, che l'acqua attira: un gruppo carbossilico, un fosfato, un alcol.

**La coda idrofobica** è una catena di carbonio e idrogeno, priva di cariche, che l'acqua respinge.

L'esempio più semplice è un acido grasso: una catena di dieci o venti atomi di carbonio con un gruppo carbossilico a un'estremità.

I fosfolipidi delle membrane moderne sono più complessi: due code di acido grasso legate a un glicerolo, che porta un gruppo fosfato con un altro sostituente.

| Molecola | Testa | Code | Dove si trova |
|---|---|---|---|
| acido decanoico | carbossile | 1, da 10 carboni | sintesi prebiotica, meteoriti |
| acido oleico | carbossile | 1, da 18 carboni | oli vegetali |
| fosfatidilcolina | fosfato e colina | 2, da 16-18 carboni | membrane animali |
| cardiolipina | due fosfati | 4 | membrane dei mitocondri |

## L'effetto idrofobico {#idrofobico}

La parola «respinge» usata sopra è imprecisa, e la precisazione è il cuore del capitolo.

Fra una coda di idrocarburo e l'acqua agiscono deboli attrazioni, come fra qualunque coppia di molecole, e nessuna repulsione. Quello che accade è un effetto dell'acqua su sé stessa.

Una molecola d'acqua forma in media 3,5 legami a idrogeno con le vicine. Attorno a una coda di idrocarburo, che non può formarne, le molecole d'acqua si dispongono in modo da conservare i propri legami fra loro, formando una gabbia ordinata.

La gabbia ha la stessa energia del resto dell'acqua e molta meno entropia, perché le molecole hanno meno orientazioni possibili.

Riunire due code di idrocarburo riduce la superficie totale a contatto con l'acqua, quindi libera parte delle molecole dalla gabbia, e il risultato è un aumento di entropia.

L'aggregazione delle code è quindi guidata dall'entropia dell'acqua, invece che da un'attrazione fra le code, e questo spiega una caratteristica insolita: l'effetto idrofobico si rafforza all'aumentare della temperatura, fino a circa settanta gradi.

Il dettaglio conta su {{pianeta}}, dove la temperatura media è di {{Tc|1}} gradi e le sorgenti escono a novanta.

## I tre aggregati {#aggregati}

Le molecole anfifiliche in acqua formano tre strutture, e quale si formi dipende dalla forma della molecola.

**La micella.** Una sferetta con le code all'interno e le teste all'esterno, di raggio pari alla lunghezza di una coda, cioè due o tre nanometri. Si forma con molecole a forma di cono, cioè con una testa larga e una coda sola.

**Il doppio strato.** Due fogli di molecole affacciate coda contro coda, con le teste rivolte verso l'acqua da entrambi i lati. Si forma con molecole a forma di cilindro, cioè con due code e una testa della stessa larghezza.

**La vescicola.** Un doppio strato chiuso su sé stesso, che racchiude un volume d'acqua. Si forma spontaneamente perché un foglio piatto ha i bordi esposti, dove le code toccherebbero l'acqua, e chiudersi elimina i bordi.

Il parametro che decide si chiama parametro di impacchettamento:

$$P = \frac{v}{a_0 \ell} ,$$

con $v$ il volume della coda, $a_0$ l'area della testa e $\ell$ la lunghezza della coda.

| Valore di $P$ | Forma della molecola | Aggregato |
|---|---|---|
| sotto 1/3 | cono stretto | micella sferica |
| fra 1/3 e 1/2 | cono largo | micella cilindrica |
| fra 1/2 e 1 | cilindro | doppio strato, vescicole |
| sopra 1 | cono rovesciato | fasi inverse |

I fosfolipidi delle membrane hanno $P$ vicino a 1, quindi formano doppi strati; gli acidi grassi a una coda hanno $P$ minore e formano micelle, salvo in condizioni particolari che il modulo sulla concentrazione critica esamina.

::: figura libro-anfifili
{"w":620,"h":245,"items":[{"t":"line","p":[110.0,72.0,110.0,134.0],"c":"force3","w":2},{"t":"circle","p":[110,60,12],"c":"force2"},{"t":"text","p":[150,64],"s":"testa idrofila","c":"force2","size":11,"a":"start"},{"t":"text","p":[150,120],"s":"coda idrofoba","c":"force3","size":11,"a":"start"},{"t":"text","p":[110,190],"s":"acido grasso","c":"ax","size":13},{"t":"text","p":[110,208],"s":"una catena, testa piccola","c":"muted","size":11},{"t":"poly","pts":[[92,44],[128,44],[116,140],[104,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"line","p":[424.0,72.0,424.0,134.0],"c":"force3","w":2},{"t":"line","p":[416.0,72.0,416.0,134.0],"c":"force3","w":2},{"t":"circle","p":[420,60,12],"c":"force2"},{"t":"text","p":[460,64],"s":"testa idrofila","c":"force2","size":11,"a":"start"},{"t":"text","p":[460,120],"s":"coda idrofoba","c":"force3","size":11,"a":"start"},{"t":"text","p":[420,190],"s":"fosfolipide","c":"ax","size":13},{"t":"text","p":[420,208],"s":"due catene, testa grande","c":"muted","size":11},{"t":"poly","pts":[[398,44],[442,44],[442,140],[398,140]],"c":"muted","w":1.2,"close":true,"dash":true},{"t":"text","p":[110,232],"s":"forma a cono: micelle","c":"muted","size":11},{"t":"text","p":[420,232],"s":"forma a cilindro: doppi strati","c":"muted","size":11}]}
---
Due molecole anfifile. L'acido grasso ha una sola catena e una testa piccola, con una forma complessiva a cono; il fosfolipide ha due catene e una testa più larga, con una forma vicina a un cilindro. La forma decide il tipo di aggregato che le molecole formano in acqua.
:::

::: figura libro-aggregati
{"w":620,"h":220,"items":[{"t":"line","p":[152.0,110.0,122.0,110.0],"c":"force3","w":2},{"t":"circle","p":[158.0,110.0,6],"c":"force2"},{"t":"line","p":[148.8,126.1,121.1,114.6],"c":"force3","w":2},{"t":"circle","p":[154.3,128.4,6],"c":"force2"},{"t":"line","p":[139.7,139.7,118.5,118.5],"c":"force3","w":2},{"t":"circle","p":[143.9,143.9,6],"c":"force2"},{"t":"line","p":[126.1,148.8,114.6,121.1],"c":"force3","w":2},{"t":"circle","p":[128.4,154.3,6],"c":"force2"},{"t":"line","p":[110.0,152.0,110.0,122.0],"c":"force3","w":2},{"t":"circle","p":[110.0,158.0,6],"c":"force2"},{"t":"line","p":[93.9,148.8,105.4,121.1],"c":"force3","w":2},{"t":"circle","p":[91.6,154.3,6],"c":"force2"},{"t":"line","p":[80.3,139.7,101.5,118.5],"c":"force3","w":2},{"t":"circle","p":[76.1,143.9,6],"c":"force2"},{"t":"line","p":[71.2,126.1,98.9,114.6],"c":"force3","w":2},{"t":"circle","p":[65.7,128.4,6],"c":"force2"},{"t":"line","p":[68.0,110.0,98.0,110.0],"c":"force3","w":2},{"t":"circle","p":[62.0,110.0,6],"c":"force2"},{"t":"line","p":[71.2,93.9,98.9,105.4],"c":"force3","w":2},{"t":"circle","p":[65.7,91.6,6],"c":"force2"},{"t":"line","p":[80.3,80.3,101.5,101.5],"c":"force3","w":2},{"t":"circle","p":[76.1,76.1,6],"c":"force2"},{"t":"line","p":[93.9,71.2,105.4,98.9],"c":"force3","w":2},{"t":"circle","p":[91.6,65.7,6],"c":"force2"},{"t":"line","p":[110.0,68.0,110.0,98.0],"c":"force3","w":2},{"t":"circle","p":[110.0,62.0,6],"c":"force2"},{"t":"line","p":[126.1,71.2,114.6,98.9],"c":"force3","w":2},{"t":"circle","p":[128.4,65.7,6],"c":"force2"},{"t":"line","p":[139.7,80.3,118.5,101.5],"c":"force3","w":2},{"t":"circle","p":[143.9,76.1,6],"c":"force2"},{"t":"line","p":[148.8,93.9,121.1,105.4],"c":"force3","w":2},{"t":"circle","p":[154.3,91.6,6],"c":"force2"},{"t":"text","p":[110,190],"s":"micella","c":"ax","size":13},{"t":"text","p":[110,207],"s":"interno senza acqua","c":"muted","size":11},{"t":"line","p":[232.5,68.0,232.5,96.0],"c":"force3","w":2},{"t":"line","p":[227.5,68.0,227.5,96.0],"c":"force3","w":2},{"t":"circle","p":[230,62,6],"c":"force2"},{"t":"line","p":[227.5,136.0,227.5,108.0],"c":"force3","w":2},{"t":"line","p":[232.5,136.0,232.5,108.0],"c":"force3","w":2},{"t":"circle","p":[230,142,6],"c":"force2"},{"t":"line","p":[252.5,68.0,252.5,96.0],"c":"force3","w":2},{"t":"line","p":[247.5,68.0,247.5,96.0],"c":"force3","w":2},{"t":"circle","p":[250,62,6],"c":"force2"},{"t":"line","p":[247.5,136.0,247.5,108.0],"c":"force3","w":2},{"t":"line","p":[252.5,136.0,252.5,108.0],"c":"force3","w":2},{"t":"circle","p":[250,142,6],"c":"force2"},{"t":"line","p":[272.5,68.0,272.5,96.0],"c":"force3","w":2},{"t":"line","p":[267.5,68.0,267.5,96.0],"c":"force3","w":2},{"t":"circle","p":[270,62,6],"c":"force2"},{"t":"line","p":[267.5,136.0,267.5,108.0],"c":"force3","w":2},{"t":"line","p":[272.5,136.0,272.5,108.0],"c":"force3","w":2},{"t":"circle","p":[270,142,6],"c":"force2"},{"t":"line","p":[292.5,68.0,292.5,96.0],"c":"force3","w":2},{"t":"line","p":[287.5,68.0,287.5,96.0],"c":"force3","w":2},{"t":"circle","p":[290,62,6],"c":"force2"},{"t":"line","p":[287.5,136.0,287.5,108.0],"c":"force3","w":2},{"t":"line","p":[292.5,136.0,292.5,108.0],"c":"force3","w":2},{"t":"circle","p":[290,142,6],"c":"force2"},{"t":"line","p":[312.5,68.0,312.5,96.0],"c":"force3","w":2},{"t":"line","p":[307.5,68.0,307.5,96.0],"c":"force3","w":2},{"t":"circle","p":[310,62,6],"c":"force2"},{"t":"line","p":[307.5,136.0,307.5,108.0],"c":"force3","w":2},{"t":"line","p":[312.5,136.0,312.5,108.0],"c":"force3","w":2},{"t":"circle","p":[310,142,6],"c":"force2"},{"t":"line","p":[332.5,68.0,332.5,96.0],"c":"force3","w":2},{"t":"line","p":[327.5,68.0,327.5,96.0],"c":"force3","w":2},{"t":"circle","p":[330,62,6],"c":"force2"},{"t":"line","p":[327.5,136.0,327.5,108.0],"c":"force3","w":2},{"t":"line","p":[332.5,136.0,332.5,108.0],"c":"force3","w":2},{"t":"circle","p":[330,142,6],"c":"force2"},{"t":"line","p":[352.5,68.0,352.5,96.0],"c":"force3","w":2},{"t":"line","p":[347.5,68.0,347.5,96.0],"c":"force3","w":2},{"t":"circle","p":[350,62,6],"c":"force2"},{"t":"line","p":[347.5,136.0,347.5,108.0],"c":"force3","w":2},{"t":"line","p":[352.5,136.0,352.5,108.0],"c":"force3","w":2},{"t":"circle","p":[350,142,6],"c":"force2"},{"t":"text","p":[290,190],"s":"doppio strato","c":"ax","size":13},{"t":"text","p":[290,207],"s":"code affacciate","c":"muted","size":11},{"t":"line","p":[557.0,110.0,544.0,110.0],"c":"force3","w":2},{"t":"circle","p":[562.0,110.0,5],"c":"force2"},{"t":"line","p":[554.7,126.1,542.2,122.4],"c":"force3","w":2},{"t":"circle","p":[559.5,127.5,5],"c":"force2"},{"t":"line","p":[548.0,140.8,537.0,133.8],"c":"force3","w":2},{"t":"circle","p":[552.2,143.5,5],"c":"force2"},{"t":"line","p":[537.3,153.1,528.8,143.3],"c":"force3","w":2},{"t":"circle","p":[540.6,156.9,5],"c":"force2"},{"t":"line","p":[523.7,161.8,518.3,150.0],"c":"force3","w":2},{"t":"circle","p":[525.8,166.4,5],"c":"force2"},{"t":"line","p":[508.1,166.4,506.3,153.6],"c":"force3","w":2},{"t":"circle","p":[508.8,171.4,5],"c":"force2"},{"t":"line","p":[491.9,166.4,493.7,153.6],"c":"force3","w":2},{"t":"circle","p":[491.2,171.4,5],"c":"force2"},{"t":"line","p":[476.3,161.8,481.7,150.0],"c":"force3","w":2},{"t":"circle","p":[474.2,166.4,5],"c":"force2"},{"t":"line","p":[462.7,153.1,471.2,143.3],"c":"force3","w":2},{"t":"circle","p":[459.4,156.9,5],"c":"force2"},{"t":"line","p":[452.0,140.8,463.0,133.8],"c":"force3","w":2},{"t":"circle","p":[447.8,143.5,5],"c":"force2"},{"t":"line","p":[445.3,126.1,457.8,122.4],"c":"force3","w":2},{"t":"circle","p":[440.5,127.5,5],"c":"force2"},{"t":"line","p":[443.0,110.0,456.0,110.0],"c":"force3","w":2},{"t":"circle","p":[438.0,110.0,5],"c":"force2"},{"t":"line","p":[445.3,93.9,457.8,97.6],"c":"force3","w":2},{"t":"circle","p":[440.5,92.5,5],"c":"force2"},{"t":"line","p":[452.0,79.2,463.0,86.2],"c":"force3","w":2},{"t":"circle","p":[447.8,76.5,5],"c":"force2"},{"t":"line","p":[462.7,66.9,471.2,76.7],"c":"force3","w":2},{"t":"circle","p":[459.4,63.1,5],"c":"force2"},{"t":"line","p":[476.3,58.2,481.7,70.0],"c":"force3","w":2},{"t":"circle","p":[474.2,53.6,5],"c":"force2"},{"t":"line","p":[491.9,53.6,493.7,66.4],"c":"force3","w":2},{"t":"circle","p":[491.2,48.6,5],"c":"force2"},{"t":"line","p":[508.1,53.6,506.3,66.4],"c":"force3","w":2},{"t":"circle","p":[508.8,48.6,5],"c":"force2"},{"t":"line","p":[523.7,58.2,518.3,70.0],"c":"force3","w":2},{"t":"circle","p":[525.8,53.6,5],"c":"force2"},{"t":"line","p":[537.3,66.9,528.8,76.7],"c":"force3","w":2},{"t":"circle","p":[540.6,63.1,5],"c":"force2"},{"t":"line","p":[548.0,79.2,537.0,86.2],"c":"force3","w":2},{"t":"circle","p":[552.2,76.5,5],"c":"force2"},{"t":"line","p":[554.7,93.9,542.2,97.6],"c":"force3","w":2},{"t":"circle","p":[559.5,92.5,5],"c":"force2"},{"t":"line","p":[534.1,117.8,546.8,120.7],"c":"force3","w":2},{"t":"circle","p":[529.2,116.7,5],"c":"force2"},{"t":"line","p":[527.4,131.8,537.5,139.9],"c":"force3","w":2},{"t":"circle","p":[523.5,128.7,5],"c":"force2"},{"t":"line","p":[515.2,141.5,520.8,153.2],"c":"force3","w":2},{"t":"circle","p":[513.0,137.0,5],"c":"force2"},{"t":"line","p":[500.0,145.0,500.0,158.0],"c":"force3","w":2},{"t":"circle","p":[500.0,140.0,5],"c":"force2"},{"t":"line","p":[484.8,141.5,479.2,153.2],"c":"force3","w":2},{"t":"circle","p":[487.0,137.0,5],"c":"force2"},{"t":"line","p":[472.6,131.8,462.5,139.9],"c":"force3","w":2},{"t":"circle","p":[476.5,128.7,5],"c":"force2"},{"t":"line","p":[465.9,117.8,453.2,120.7],"c":"force3","w":2},{"t":"circle","p":[470.8,116.7,5],"c":"force2"},{"t":"line","p":[465.9,102.2,453.2,99.3],"c":"force3","w":2},{"t":"circle","p":[470.8,103.3,5],"c":"force2"},{"t":"line","p":[472.6,88.2,462.5,80.1],"c":"force3","w":2},{"t":"circle","p":[476.5,91.3,5],"c":"force2"},{"t":"line","p":[484.8,78.5,479.2,66.8],"c":"force3","w":2},{"t":"circle","p":[487.0,83.0,5],"c":"force2"},{"t":"line","p":[500.0,75.0,500.0,62.0],"c":"force3","w":2},{"t":"circle","p":[500.0,80.0,5],"c":"force2"},{"t":"line","p":[515.2,78.5,520.8,66.8],"c":"force3","w":2},{"t":"circle","p":[513.0,83.0,5],"c":"force2"},{"t":"line","p":[527.4,88.2,537.5,80.1],"c":"force3","w":2},{"t":"circle","p":[523.5,91.3,5],"c":"force2"},{"t":"line","p":[534.1,102.2,546.8,99.3],"c":"force3","w":2},{"t":"circle","p":[529.2,103.3,5],"c":"force2"},{"t":"text","p":[500,190],"s":"vescicola","c":"ax","size":13},{"t":"text","p":[500,207],"s":"acqua dentro e fuori","c":"muted","size":11}]}
---
Sezioni dei tre aggregati principali. La micella ha un interno di sole catene; il doppio strato espone teste su entrambe le facce; la vescicola è un doppio strato chiuso che racchiude un volume d'acqua. Solo la vescicola separa due soluzioni acquose, e per questo è il modello delle membrane cellulari.
:::

## Perché una vescicola somiglia a una cellula {#somiglia}

Una vescicola possiede quattro delle caratteristiche che si attribuiscono alle cellule.

**Un confine.** Separa un interno da un esterno.

**Una composizione interna diversa.** Quello che si trovava in soluzione al momento della chiusura resta dentro, e il resto fuori.

**La crescita.** Aggiungendo molecole anfifiliche al mezzo, la vescicola le incorpora e aumenta di superficie.

**La divisione.** Una vescicola cresciuta oltre una certa dimensione si divide, spontaneamente oppure sotto una sollecitazione meccanica.

Quello che le manca è l'oggetto del modulo sul dialogo, e la risposta breve è il metabolismo e l'informazione.

## Che cosa si osserva nelle pozze {#pozze}

Anselm Weiss campiona le pozze del campo termale da nove anni, e la tabella riporta che cosa contengono.

| Pozza | Temperatura (°C) | pH | Acidi grassi (mmol/L) | Vescicole osservate |
|---|---|---|---|---|
| sorgente principale | 91 | 9,4 | 0,02 | no |
| primo terrazzo | 74 | 9,1 | 0,31 | poche |
| secondo terrazzo | 58 | 8,6 | 1,8 | molte |
| pozze laterali | 41 | 8,2 | 4,6 | moltissime |
| pozze essiccate | variabile | 7,9 | 22 | film e vescicole |

La concentrazione cresce allontanandosi dalla sorgente, perché l'acqua evapora e le molecole si concentrano, e le vescicole compaiono quando la concentrazione supera una soglia.

La soglia si chiama concentrazione micellare critica, e il modulo sull'esperimento la misura.

## Come si misura l'effetto idrofobico {#misura}

L'affermazione che l'aggregazione sia guidata dall'entropia si verifica con misure termodinamiche, e vale la pena di vedere come.

Il trasferimento di un idrocarburo dall'acqua a una fase di idrocarburo puro ha una variazione di energia libera negativa, cioè è spontaneo. Scomponendola nei due termini si ottiene un risultato notevole.

| Soluto | $\Delta G$ (kJ/mol) | $\Delta H$ (kJ/mol) | $-T\Delta S$ (kJ/mol) |
|---|---|---|---|
| metano | −11,6 | +2,5 | −14,1 |
| etano | −16,3 | +2,2 | −18,5 |
| propano | −20,4 | +2,0 | −22,4 |
| butano | −24,6 | +1,5 | −26,1 |
| benzene | −19,4 | −2,1 | −17,3 |

L'entalpia è piccola, e per quattro composti su cinque è positiva, quindi il trasferimento libera poco calore o addirittura ne assorbe.

Quasi tutto il guadagno viene dal termine entropico, che è negativo e grande.

Il risultato dimostra che l'aggregazione delle code non è dovuta a un'attrazione fra esse, perché un'attrazione libererebbe molto calore e darebbe un'entalpia fortemente negativa.

La colonna delle differenze fra righe successive dà un altro numero utile: aggiungendo un gruppo metilenico, l'energia libera cala di circa 4 chilojoule per mole in questo esperimento, che diventano 3,1 nelle condizioni degli aggregati, dove la coda resta parzialmente esposta.

## Perché l'effetto cambia con la temperatura {#temperatura}

La dipendenza dalla temperatura è il secondo argomento a favore dell'origine entropica.

Un'attrazione fra molecole si indebolisce scaldando, perché l'agitazione termica la vince.

L'effetto idrofobico, invece, si rafforza fra zero e settanta gradi circa, perché il termine entropico continua a pagare mentre l'entalpia, quasi nulla a temperatura ambiente, diventa a sua volta favorevole.

Oltre i settanta gradi il guadagno si riduce, perché la struttura dell'acqua è ormai disordinata, la gabbia attorno alla coda costa meno entropia e l'agitazione termica favorisce le molecole libere.

La conseguenza su {{pianeta}}, dove la temperatura media vale {{Tc|1}} gradi e le sorgenti escono a novanta, è che le pozze attraversano il massimo dell'effetto nel loro raffreddamento.

Le misure di Anselm Weiss confermano la previsione: la concentrazione critica degli acidi grassi delle pozze ha un minimo attorno ai sessantacinque gradi, con un valore il venti per cento più basso di quello a quaranta.

## Le dimensioni degli aggregati {#dimensioni}

Gli aggregati hanno dimensioni fissate dalla geometria delle molecole, e vale la pena di fissare i numeri.

**Una micella** ha raggio pari alla lunghezza della coda distesa, perché le code devono raggiungere il centro. Per una catena di $n$ carboni la lunghezza vale circa $0{,}15 + 0{,}127n$ nanometri, quindi una micella di acido decanoico ha raggio 1,42 nanometri.

Il numero di molecole in una micella, detto numero di aggregazione, si ricava dividendo il volume della sfera per quello di una coda. Per l'acido decanoico, con volume di coda pari a 0,27 nanometri cubi, si ottiene

$$N = \frac{\frac{4}{3}\pi (1{,}42)^3}{0{,}27} = \frac{12{,}0}{0{,}27} = 44 \ \text{molecole} .$$

**Un doppio strato** ha spessore pari a due volte la lunghezza della coda, meno una sovrapposizione: per catene da sedici carboni, circa 4 nanometri.

**Una vescicola** può avere qualunque raggio sopra un minimo, fissato dalla curvatura che il doppio strato tollera. Il minimo osservato è di circa 15 nanometri di raggio.

| Aggregato | Dimensione tipica | Molecole |
|---|---|---|
| micella di acido decanoico | raggio 1,4 nm | 44 |
| micella di acido oleico | raggio 2,2 nm | 92 |
| vescicola piccola | raggio 15-25 nm | 7×10³ - 2×10⁴ |
| vescicola media | raggio 50-100 nm | 10⁵ - 4×10⁵ |
| vescicola grande | raggio 1-10 μm | 10⁷ - 10⁹ |

L'ultima riga spiega perché le vescicole grandi si vedano al microscopio ottico e quelle piccole no, e perché il modulo sullo strumento sia necessario.

## Perché una vescicola ha un raggio minimo {#minimo}

Il limite inferiore merita una spiegazione, perché è un caso di geometria che vincola la chimica.

In un doppio strato curvo, le molecole dello strato esterno sono più distanziate alle teste e più compresse alle code rispetto a quelle dello strato interno.

Più piccolo è il raggio, maggiore è la differenza, e oltre un certo punto lo strato interno non può impacchettarsi.

Il raggio minimo si stima uguagliando l'area per molecola dei due strati con la geometria sferica, e per un doppio strato spesso 4 nanometri il risultato è attorno ai 15 nanometri.

Le vescicole di raggio minore esistono e sono instabili: si fondono fra loro entro minuti, perché la fusione riduce la curvatura.

Il fenomeno ha una conseguenza pratica nei reattori della colonia, dove le sospensioni di vescicole piccole aumentano di dimensione media con il tempo anche senza aggiunta di materiale.

## Domande {#esercizi}

::: esercizio Le due parti [base]
Che cosa rende anfifilica una molecola?
>>> soluzione
La presenza di una testa polare o carica, che l'acqua attira, e di una coda di idrocarburo priva di cariche, che l'acqua tratta in modo opposto.
:::

::: esercizio L'effetto idrofobico [avanzato]
Perché l'aggregazione delle code è guidata dall'entropia dell'acqua?
>>> soluzione
Perché attorno a una coda l'acqua forma una gabbia ordinata per conservare i propri legami a idrogeno, con entropia minore. Riunire le code riduce la superficie esposta e libera quelle molecole, aumentando l'entropia complessiva.
:::

::: esercizio Il parametro di impacchettamento [avanzato]
Perché un fosfolipide forma doppi strati e un acido grasso micelle?
>>> soluzione
Perché il parametro $P = v/(a_0\ell)$ vale circa 1 per un fosfolipide, che ha due code e una testa della stessa larghezza, quindi la molecola è cilindrica; vale meno di 1/2 per un acido grasso a una coda, che è conico e si impacchetta in sfere.
:::

::: esercizio Perché si chiudono [medio]
Perché un doppio strato piatto si chiude in una vescicola?
>>> soluzione
Perché un foglio piatto espone i bordi, dove le code toccherebbero l'acqua. Chiudersi elimina i bordi, quindi riduce la superficie idrofobica esposta.
:::
