---
id: m04
titolo: I chilowattora di una giornata
sottotitolo: Una stima di Fermi del fabbisogno di energia della colonia, voce per voce, con le ipotesi dichiarate e il confronto con la superficie di pannelli necessaria, preparata alla stazione meteorologica
tipo: stima
livello: applica
minuti: 35
luogo: sito:stazione
concetti: costo energetico; potenza; rendimento; lavoro di una forza costante
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafo [«Potenza, rendimento e costo energetico»](unit:physics-08#s-3-6); registro dei consumi della centrale di {{colonia}}; D. J. C. MacKay, Sustainable Energy, Without the Hot Air (UIT Cambridge, 2009)
c-hh: 40*2*24
c-gg: 1000*0.15*14
c-rr: 10*20*0.3
c-ww: 200*30*0.12
c-ss: 200*0.3*24
c-tot: 40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24
c-pm: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)/24
c-sf: flux*1361
c-pp: flux*1361*0.22*0.25
c-ap: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)/24*1000/(flux*1361*0.22*0.25)
c-ll: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)*3.6e6/(1000*g)/1e6
c-tj: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)*3.6e6/1e9
---
## La domanda {#domanda}

La stazione meteorologica, a un'ora di rover dalla colonia, misura la luce della stella, le nubi di brina e le eclissi, e i suoi dati servono alla centrale per prevedere la produzione dei pannelli. Durante una riunione alla stazione, Oksana Hrytsenko pone ai tecnici una domanda che sembra impossibile: quanti chilowattora consuma la colonia in un giorno? Il registro della centrale dà il totale, ma Oksana vuole sapere se il totale si capisce, voce per voce, con stime semplici. Una stima di Fermi, con ipotesi dichiarate e numeri arrotondati, è il modo giusto di cominciare.

## Le ipotesi {#ipotesi}

La colonia ospita duecento persone in quaranta moduli abitativi sigillati, ha un migliaio di metri quadrati di serre, una flotta di dieci rover e la miniera. Le stime che seguono usano valori arrotondati, presi in parte dal registro, in parte da confronti con impianti terrestri simili, e ognuno è dichiarato.

## Le voci {#voci}

**Riscaldamento dei moduli.** Fuori la temperatura media è di circa {{Tc|0}} gradi. Secondo le misure della centrale, ogni modulo, con il suo isolamento, perde calore attraverso le pareti al ritmo di circa due chilowatt, che le resistenze elettriche devono reintegrare. Quaranta moduli per due chilowatt per ventiquattro ore danno circa {{hh|0}} kWh al giorno.

**Serre.** Le piante ricevono luce artificiale da lampade a diodi, con circa 150 watt per metro quadrato per quattordici ore al giorno: su mille metri quadrati, circa {{gg|0}} kWh.

**Rover.** Ogni rover percorre in media venti chilometri al giorno, con un consumo di circa 0,3 kWh per chilometro, un valore tipico per un veicolo elettrico pesante su terreno accidentato. Dieci rover consumano circa {{rr|0}} kWh.

**Miniera.** L'argano, come mostra il capitolo sulla potenza, consuma circa 11 kWh al giorno. Le altre macchine della miniera sono escluse dalla stima.

**Acqua.** Ogni persona usa circa trenta litri d'acqua al giorno, ricavati fondendo ghiaccio del ghiacciaio. Fondere un chilogrammo di ghiaccio, riscaldandolo prima da {{Tc|0}} a zero gradi, richiede circa un decimo di chilowattora, compreso il rendimento del fusore. Per duecento persone servono circa {{ww|0}} kWh.

**Servizi.** Ventilazione, riciclo dell'aria, illuminazione, cucine, calcolatori e laboratori: circa trecento watt per persona, in media, giorno e notte, cioè circa {{ss|0}} kWh.

## Il totale {#totale}

La somma delle voci dà circa {{tot|0}} kWh al giorno, una potenza media di circa {{pm|0}} kW. Il registro della centrale, per lo stesso mese, riporta un consumo medio di 6100 kWh al giorno, molto vicino alla stima. L'accordo va preso con cautela, perché alcune voci sono state stimate guardando proprio il registro. La stima ha comunque un valore preciso, perché mostra quali voci contano. Il riscaldamento, le serre e i servizi fanno insieme quasi il novanta per cento del totale; i rover e la miniera, che a prima vista sembrano le attività più energetiche, contano pochissimo.

## Il lavoro meccanico a confronto {#meccanico}

Un modo di rendere concreto il numero è tradurlo in lavoro meccanico. Con l'energia consumata in un giorno, un argano ideale potrebbe sollevare di un metro, su {{pianeta}}, circa {{ll|1}} milioni di tonnellate di ghiaccio. Il confronto spiega perché la miniera pesa poco nel bilancio: sollevare minerale per qualche decina di metri richiede poca energia, rispetto a quella necessaria per tenere caldi quaranta moduli in un ambiente così freddo.

## Quanti pannelli servono {#pannelli}

La luce della stella, sopra l'atmosfera, arriva con un'intensità di circa {{sf|0}} watt per metro quadrato. I pannelli solari della colonia convertono in elettricità circa il 22 per cento della luce che li colpisce. Fra il giorno e la notte, l'inclinazione della luce, le nubi di brina e le eclissi, un pannello riceve in media circa un quarto della luce che riceverebbe se fosse sempre esposto perpendicolarmente al sole. Ogni metro quadrato di pannello produce quindi, in media, circa {{pp|0}} watt. Per una potenza media di {{pm|0}} kW servono circa {{ap|0}} metri quadrati di pannelli, senza contare le perdite degli accumulatori che coprono le notti e le eclissi.

La superficie è grande, e spiega una scelta della colonia che a prima vista sorprende: la centrale affianca ai pannelli un piccolo reattore a fissione, che fornisce di notte la potenza di base. Il bilancio dell'energia, anche così approssimato, aiuta a capire scelte che altrimenti sembrerebbero arbitrarie.

## Che cosa insegna una stima {#lezione}

Una stima di Fermi vale soprattutto per ciò che rivela sulle proporzioni. La voce dei rover, che i nuovi arrivati immaginano fra le più pesanti, vale meno dell'uno per cento del totale; la voce delle serre, che sembra un dettaglio agricolo, ne vale un terzo. Il confronto suggerisce dove conviene cercare risparmi: ridurre del dieci per cento il consumo delle serre risparmia più energia che fermare del tutto i rover. La stima, inoltre, dice quali ipotesi pesano di più sul risultato. Un errore del venti per cento sulle perdite dei moduli sposta il totale di circa quattrocento chilowattora al giorno; lo stesso errore sul consumo dei rover lo sposta di una dozzina. Per migliorare la stima conviene quindi misurare meglio le perdite dei moduli e la potenza delle lampade, e lasciare le altre voci come sono.

Un'ultima osservazione riguarda le unità. Il chilowattora è comodo per il registro della centrale, perché esprime l'energia come il prodotto di una potenza per un tempo, i due numeri che chi gestisce un impianto conosce. Nei conti di fisica conviene invece tornare ai joule, per confrontare l'energia elettrica con il lavoro meccanico o con l'energia cinetica: un chilowattora vale 3,6 milioni di joule, e la colonia consuma ogni giorno circa {{tj|0}} miliardi di joule.

## Esercizi {#esercizi}

::: esercizio Un isolamento migliore [base]
Se un isolamento migliore riducesse le perdite di ogni modulo da 2 a 1,5 kW, quanti chilowattora al giorno risparmierebbe la colonia? Quale frazione del totale?
>>> soluzione
$40 \times 0{,}5 \times 24 = 480$ kWh al giorno, circa l'8 per cento del totale.
:::

::: esercizio Le lampade più efficienti [medio]
Lampade nuove producono la stessa luce con il 30 per cento di potenza in meno. Di quanti metri quadrati si ridurrebbe la superficie di pannelli necessaria?
>>> soluzione
Le serre consumerebbero circa 630 kWh in meno al giorno, cioè circa 26 kW di potenza media in meno. Con circa {{pp|0}} W per metro quadrato, servirebbero circa 460 metri quadrati di pannelli in meno.
:::
