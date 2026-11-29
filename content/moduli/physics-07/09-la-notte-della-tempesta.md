---
id: m09
titolo: La notte della tempesta
sottotitolo: Cronaca di una tempesta all'avamposto sulla costa, con un rover spinto di lato dal vento e un container che scivola sul piazzale bagnato, e la soglia di vento oltre la quale l'attrito cede
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:avamposto
concetti: attrito statico e soglia di scorrimento; resistenza quadratica; condizione di equilibrio; reazioni vincolari; attrito dinamico
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Attrito statico e dinamico»](unit:physics-07#s-2-6-5) e [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6); rapporto dell'avamposto sulla tempesta e quaderno della stazione meteorologica di {{colonia}}; la cronaca è di fantasia
c-rho: pPa*0.029/(8.314*T)
c-fr: 0.5*pPa*0.029/(8.314*T)*1*6*64
c-fa: 0.6*1500*g
c-vr: sqrt(2*0.6*1500*g/(pPa*0.029/(8.314*T)*1*6))
c-vrd: sqrt(2*0.8*1500*g/(pPa*0.029/(8.314*T)*1*6))
c-fc: 0.5*pPa*0.029/(8.314*T)*1.2*31*64
c-vc: sqrt(2*0.55*4000*g/(pPa*0.029/(8.314*T)*1.2*31))
c-vcw: sqrt(2*0.3*4000*g/(pPa*0.029/(8.314*T)*1.2*31))
c-vce: sqrt(2*0.55*4000*9.80665/(1.2*1.2*31))
c-ac: (0.5*pPa*0.029/(8.314*T)*1.2*31*25-0.25*4000*g)/4000
---
## I fatti {#fatti}

L'avamposto sulla costa nord, a due ore di rover dal porto, è un gruppo di moduli abitativi intorno a un piazzale di basalto, dove i container di materiale aspettano di essere caricati. Il rapporto della notte della tempesta, firmato dal responsabile dell'avamposto e allegato al quaderno della stazione meteorologica, comincia così: alle nove di sera il vento sale da tre a sei metri al secondo in mezz'ora, alle undici raggiunge gli otto metri al secondo con raffiche più forti, mentre una pioggia fitta bagna il piazzale. Alle undici e venti un rover parcheggiato di traverso al vento si sposta di lato di tre metri, con il freno di stazionamento inserito, e si ferma contro un paracarri. Alle undici e quaranta un container vuoto, appoggiato sul piazzale senza ancoraggi, scivola per dodici metri e si blocca contro il muro di un modulo, senza danni alle persone.

Il giorno dopo Farida Nazari arriva dal porto con Tomás Ortega, che porta le registrazioni del vento, per capire che cosa è successo e che cosa cambiare.

## Il rover {#rover}

Il rover ha una massa di 1500 chilogrammi e una fiancata di circa sei metri quadrati, con un coefficiente di resistenza vicino a 1 per il vento che la investe di lato. A otto metri al secondo il vento esercita sulla fiancata una forza di circa {{fr|0}} N. A trattenere il rover c'è l'attrito statico degli pneumatici frenati sul basalto. Asciutto, il coefficiente varrebbe circa 0,8; bagnato dalla pioggia, Farida lo stima intorno a 0,6. La soglia dell'attrito vale quindi circa {{fa|0}} N, appena meno della spinta del vento.

Il conto rovesciato dà la soglia di vento. Il rover resta fermo finché la forza del vento resta sotto l'attrito massimo, cioè per venti inferiori a circa {{vr|1}} m/s sul piazzale bagnato. Sul piazzale asciutto la soglia sarebbe salita a circa {{vrd|1}} m/s, e il rover sarebbe rimasto al suo posto. La pioggia ha fatto la differenza.

Una volta in moto, il rover ha cominciato a strisciare con attrito dinamico, più basso di quello statico, e il vento ha continuato a spingerlo finché il paracarri, un vincolo, ha fornito la reazione necessaria a fermarlo.

## Il container {#container}

Il container vuoto è il caso più istruttivo. È lungo dodici metri e alto due metri e mezzo, e la sua fiancata, di circa 31 metri quadrati, è un'ottima vela. Vuoto, ha una massa di circa quattro tonnellate, comprese le attrezzature fissate all'interno. Con un coefficiente di resistenza di circa 1,2 per una parete piatta, il vento di otto metri al secondo lo spinge con circa {{fc|0}} N.

La soglia di vento per il container si ottiene nello stesso modo del rover. Con un attrito statico acciaio su basalto asciutto di circa 0,55, il container resta fermo per venti inferiori a circa {{vc|1}} m/s. Sul basalto bagnato, con un coefficiente di circa 0,3, la soglia scende a circa {{vcw|1}} m/s, una brezza che sul pianeta soffia quasi ogni giorno. La notte della tempesta, già alle nove di sera, il container aveva superato la sua soglia. Che non si sia mosso prima delle undici e quaranta, secondo Farida, dipende probabilmente dal fango e dalla ghiaia sotto gli spigoli, che hanno funzionato da piccoli ancoraggi finché la pioggia non li ha lavati via.

Sulla Terra, lo stesso container vuoto sullo stesso piazzale asciutto resterebbe fermo fino a venti di circa {{vce|0}} m/s, quasi la forza di un uragano. È il confronto che fa più impressione ai colonisti appena arrivati: sul pianeta, un container appoggiato e privo di ancoraggi è un oggetto che il vento può spostare in qualunque pomeriggio di brezza.

## La corsa del container {#corsa}

Il container ha percorso dodici metri prima di fermarsi contro il muro. Una volta in moto, l'attrito dinamico sul basalto bagnato, con un coefficiente di circa 0,25, vale una frazione della spinta del vento, e il container ha accelerato. La resistenza dell'aria, però, dipende dalla velocità del vento rispetto al container: più il container accelera, meno il vento lo spinge. Con un vento di cinque metri al secondo, all'inizio della corsa l'accelerazione vale circa {{ac|2}} m/s², e il container, se il muro non l'avesse fermato, avrebbe raggiunto in pochi secondi una velocità vicina a quella per cui la spinta residua eguaglia l'attrito dinamico.

## Le registrazioni del vento {#registrazioni}

Le registrazioni di Tomás, scaricate dall'anemometro dell'avamposto, raccontano la tempesta minuto per minuto, e permettono di controllare la ricostruzione di Farida. Il vento medio supera i cinque metri al secondo alle nove e mezza, e da quel momento, secondo il calcolo, il container sul piazzale bagnato avrebbe dovuto muoversi. Le raffiche, brevi aumenti del vento della durata di pochi secondi, raggiungono gli undici metri al secondo poco dopo le undici. La prima raffica sopra gli otto metri al secondo arriva alle undici e diciotto, due minuti prima dello spostamento del rover. Il container si muove alle undici e quaranta, durante la raffica più lunga della notte.

Il confronto mostra due cose. Per il rover, la soglia calcolata è confermata con buona precisione: il rover si sposta alla prima raffica che la supera. Per il container, la soglia calcolata è superata per due ore senza effetti, e la spiegazione degli ancoraggi casuali, il fango e la ghiaia sotto gli spigoli, resta l'ipotesi più plausibile. Una ricostruzione onesta lo dichiara: il modello spiega bene l'evento del rover e soltanto in parte quello del container.

## Le decisioni {#decisioni}

Il rapporto si chiude con tre decisioni, che il porto ha esteso a tutti gli insediamenti della costa.

1. I container sul piazzale sono ancorati a golfari fissati nel basalto, con catene che reggono, ciascuna, più della spinta di un vento di quindici metri al secondo. Il vincolo della catena sostituisce l'attrito, che sul pianeta è una protezione insufficiente.
2. I rover si parcheggiano con il muso al vento, in modo da esporre la sezione minore, e con le ruote bloccate da cunei. La sezione frontale di un rover è circa un terzo della fiancata, e la soglia di vento sale di conseguenza.
3. Il quaderno della stazione meteorologica invia un allarme agli avamposti quando le previsioni indicano venti sopra i cinque metri al secondo con pioggia.

## Esercizi {#esercizi}

::: esercizio Il rover con il muso al vento [medio]
Con il muso al vento, il rover espone una sezione di circa 2 m², con un coefficiente di resistenza di circa 0,8. Qual è la soglia di vento sul piazzale bagnato?
>>> soluzione
$v = \sqrt{2 \times 0{,}6 \times 1500 \times {{g|2}}/({{rho|1}} \times 0{,}8 \times 2)} \approx 15{,}2$ m/s, quasi il doppio della soglia con la fiancata esposta.
:::

::: esercizio Il container carico [base]
Con un carico di dieci tonnellate, la massa del container sale a quattordici tonnellate. Come cambia la soglia di vento?
>>> soluzione
La soglia è proporzionale alla radice della massa: con una massa 3,5 volte maggiore cresce di circa $\sqrt{3{,}5} \approx 1{,}87$ volte. Sul basalto bagnato passa da circa {{vcw|1}} a circa 6,8 m/s.
:::
