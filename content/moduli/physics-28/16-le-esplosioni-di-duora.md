---
id: m16
titolo: Le esplosioni di Duora
sottotitolo: Società, nella sala riunioni della miniera di Duora, dove il consiglio della colonia discute le esplosioni che servono a scavare il metallo delle nuove cupole e che fanno tremare il suolo sotto i telescopi dell'interferometro, e deve pesare con i sismometri e con le frange il valore del minerale, quello delle notti di osservazione e il costo di ciascun rimedio
tipo: societa
livello: applica
minuti: 35
luogo: sito:miniera
concetti: interferometri astronomici; coerenza; misure di lunghezza con la luce; sovrapposizione e fase
fonti: Libro della galassia, capitolo «Interferenza e interferometri», paragrafi «Gli interferometri astronomici» e «Le onde gravitazionali»; per l'isolamento sismico del rivelatore LIGO di Livingston, i documenti pubblici della collaborazione LIGO sul sistema installato nel 2004; la riunione del consiglio e i nomi sono di fantasia
c-dh: dayH
c-perc: 4*3/(dayH*60)*100
c-gt: sqrt(g*3000)
---
## La lamentela {#lamentela}

La miniera di Duora fornisce al borgo di {{colonia}} il titanio per le travi e i sigilli delle nuove cupole, e per staccarlo dalla roccia usa cariche esplosive, quattro volte al giorno. A tre chilometri di distanza, sulla piana, stanno i telescopi dell'interferometro della colonia. Aurelio Brambilla, che lo dirige, ha portato in consiglio un registro di tre mesi: ogni esplosione interrompe le osservazioni, e alcune delle misure più lunghe, che richiedono ore di frange stabili su una stella debole, sono rimaste incompiute. Teodoro Brandani, il direttore della miniera, risponde che senza le esplosioni il cantiere delle cupole si ferma. Il consiglio si riunisce nella sala della miniera e chiede a Galina Petrova, la geofisica della stazione, di misurare il problema.

## Che cosa arriva ai telescopi {#misura}

Galina ha messo un sismometro accanto a ciascun telescopio. Un'esplosione di Duora produce alla piana un treno di onde che dura una decina di secondi, con una velocità massima del suolo di circa mezzo millimetro al secondo e una frequenza dominante di circa quindici hertz. Per un'oscillazione di frequenza $f$ e velocità massima $v$ lo spostamento massimo vale

$$x = \frac{v}{2\pi f} = \frac{0{,}5 \times 10^{-3}}{2\pi \times 15} \approx 5 \times 10^{-6}\ \text{m}.$$

Cinque micrometri sembrano poca cosa, ma sono circa dieci lunghezze d'onda della luce visibile. L'interferometro combina la luce di telescopi distanti centinaia di metri dopo averla fatta passare nelle linee di ritardo, che pareggiano i cammini; per avere frange visibili i cammini devono restare uguali entro la lunghezza di coerenza della luce filtrata, pochi micrometri, e stabili entro un decimo di lunghezza d'onda durante ogni posa. Quando due telescopi oscillano in modo diverso di cinque micrometri, le frange escono dalla finestra di coerenza e il sistema che le insegue le perde. Dopo la scossa le frange vanno ritrovate e la misura in corso va ripetuta.

## Quanto costa davvero {#costo}

Il direttore della miniera ha fatto un conto: se ogni esplosione fa perdere tre minuti, quattro esplosioni costano {{perc|1}} per cento di un giorno di {{dh|1}} ore, una frazione minima. Aurelio ha mostrato che il conto è giusto per le misure brevi e sbagliato per quelle lunghe. Una misura che richiede tre ore di frange continue, iniziata in un momento qualsiasi, viene quasi sempre interrotta da un'esplosione, perché fra un'esplosione e l'altra passano circa quattro ore. Senza atmosfera il cielo è nero anche di giorno, e l'interferometro osserva a ogni ora, lontano dalla stella: per questo non esistono ore morte in cui la miniera possa lavorare senza disturbare.

## Il rimedio dei minatori {#ritardi}

Brandani ha proposto un rimedio che i minatori conoscono da tempo. Una volata è fatta di molte cariche, e la vibrazione dipende soprattutto dalla carica che esplode nello stesso istante. Le leggi empiriche delle miniere descrivono la velocità massima del suolo con una formula del tipo

$$v = K\left(\frac{D}{\sqrt{W}}\right)^{-\beta},$$

dove $D$ è la distanza, $W$ la carica che esplode insieme, $K$ una costante del terreno e $\beta$ un esponente che vale spesso intorno a 1,6. Dividendo la stessa carica in otto parti che esplodono a qualche decina di millisecondi l'una dall'altra, $W$ diventa otto volte più piccola, e la velocità del suolo si riduce di un fattore $8^{0{,}8} \approx 5$. La roccia staccata è la stessa, e i detonatori elettronici costano poco.

## Gli altri rimedi {#altri}

Galina ha messo sul tavolo altre tre possibilità. La prima è allontanare i telescopi: con lo stesso esponente, raddoppiare la distanza riduce la vibrazione di un fattore $2^{1{,}6} \approx 3$, ma spostare l'interferometro costa anni di lavoro. La seconda è isolare i telescopi dal suolo con supporti attivi, che misurano il moto del terreno e lo compensano. Sulla Terra il rivelatore LIGO di Livingston, in Louisiana, perdeva spesso il controllo dei suoi bracci di giorno, disturbato dal taglio dei boschi e dai treni merci dei dintorni; nel 2004 vi fu installato un sistema idraulico di isolamento attivo che ridusse il moto di circa dieci volte e gli permise di funzionare anche durante il passaggio dei treni. La terza è un calendario: esplosioni a orari fissi, annunciati con un giorno di anticipo, così che le misure lunghe possano essere programmate negli intervalli più ampi.

## Una questione in più {#assestamento}

Galina ha aggiunto un dato che nessuno aveva chiesto. Le mappe radar della sonda di Para mostrano che il suolo sopra le gallerie più profonde di Duora si sta abbassando, di oltre venti centimetri in poco più di un anno. Per un interferometro astronomico anche la posizione dei telescopi conta: la distanza fra due telescopi va conosciuta con una precisione molto migliore del millimetro, e un telescopio costruito sopra un terreno che sprofonda andrebbe rimisurato di continuo. Il consiglio ha deciso di vietare nuovi telescopi in quella zona.

## La polvere che vola {#polvere}

Ilario Ravelli, che cura la manutenzione dei telescopi, ha sollevato un altro problema. Senza aria i frammenti e la polvere lanciati da un'esplosione seguono traiettorie paraboliche come proiettili. Sulla Terra l'aria frena in pochi metri i granelli più fini e li tiene sospesi; qui anche la polvere più sottile vola lontano quanto i sassi. Per arrivare a tre chilometri con un lancio a 45° basta una velocità di circa {{gt|0}} metri al secondo, che le schegge più veloci di una volata possono raggiungere. Gli specchi dei telescopi portano rivestimenti a strati spessi meno di un micrometro, e un granello che li colpisce a quella velocità vi scava un piccolo cratere che diffonde la luce. Ravelli ha mostrato al consiglio uno specchio della piana con una fitta punteggiatura sul lato rivolto verso la miniera. Il rimedio è antico: le cariche si coprono con pesanti stuoie di gomma e di cavi, che trattengono i frammenti, e i telescopi chiudono le loro coperture all'ora delle esplosioni.

## Il piano {#piano}

Il consiglio ha approvato quattro misure. Da subito la miniera usa detonatori in sequenza, e Galina verifica con i sismometri che la vibrazione alla piana scenda sotto un decimo di millimetro al secondo. Le esplosioni avvengono a orari fissi, pubblicati dal calendario della colonia, e all'ora di ogni volata i telescopi chiudono le loro coperture. Nessun telescopio nuovo sorgerà sopra le gallerie. Entro due anni i telescopi più vicini alla miniera riceveranno supporti attivi, pagati in parte con il titanio della stessa miniera. Il consiglio ha deciso anche di riesaminare la questione dopo un anno, con i dati dei sismometri e il registro delle misure interrotte.

## Che cosa resta {#bilancio}

Un'esplosione lontana tre chilometri muove il suolo di pochi micrometri, abbastanza per far uscire le frange dalla finestra di coerenza di un interferometro stellare. Il costo per l'osservazione si misura sulle misure lunghe, che un'interruzione ogni poche ore rende impossibili, più che sul tempo perso. Le leggi empiriche delle miniere indicano che la vibrazione dipende dalla carica che esplode insieme, e i detonatori in sequenza la riducono di parecchie volte a parità di roccia scavata. Isolamento attivo, distanza e calendario completano i rimedi. Il caso del rivelatore di Livingston mostra che un problema simile si è posto anche sulla Terra, e che è stato risolto con l'ingegneria più che con i divieti.

## Domande di controllo {#controllo}

::: esercizio Lo spostamento del suolo [base]
Con una velocità massima di 0,1 mm/s alla frequenza di 15 Hz, di quanto si sposta il suolo?
>>> soluzione
$x = 10^{-4}/(2\pi \times 15) \approx 1{,}1 \times 10^{-6}$ m, circa un micrometro, cinque volte meno di prima.
:::

::: esercizio Sedici cariche [medio]
Con $\beta = 1{,}6$, di quanto si riduce la velocità del suolo dividendo la stessa carica in sedici parti in sequenza?
>>> soluzione
$W$ diventa sedici volte più piccola, $\sqrt W$ quattro volte, e la velocità si riduce di $4^{1{,}6} \approx 9{,}2$ volte.
:::

::: esercizio La misura di tre ore [avanzato]
Le esplosioni avvengono ogni quattro ore circa. Una misura di tre ore inizia in un momento scelto a caso: qual è la probabilità che finisca senza interruzioni? E con un calendario che la fa partire subito dopo un'esplosione?
>>> soluzione
La misura riesce soltanto se inizia nella prima ora dopo un'esplosione, quindi la probabilità vale circa $1/4$. Con il calendario la misura parte subito dopo un'esplosione e finisce un'ora prima della successiva: la probabilità sale quasi al cento per cento.
:::
