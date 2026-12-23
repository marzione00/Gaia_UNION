---
id: m02
titolo: Dal ghiaccio all'ossigeno
sottotitolo: L'elettrolisi dell'acqua letta in moli: rapporti molari, moli di elettroni, corrente, energia e volume dei gas nei serbatoi di {{colonia}}
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: rapporti molari nelle reazioni; moli di elettroni e costante di Faraday; conversioni fra massa, moli e particelle; volume molare dei gas; massa molare; quantità di sostanza
fonti: M. Faraday, Experimental researches in electricity. Seventh series, Philosophical Transactions of the Royal Society 124 (1834) 77-122; E. Tiesinga e altri, CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; NASA, Human Integration Design Handbook, NASA/SP-2010-3407, 2014, per il consumo di ossigeno di una persona; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafi «Una prima reazione letta in moli» e «Uno sguardo ai gas: il volume molare»
c-pers: 60
c-mo2: pers*0.84
c-no2: mo2*1000/31.998
c-nw: 2*no2
c-mw: nw*18.015/1000
c-ne: 4*no2
c-q: ne*96485.33
c-day: dayH*3600
c-i: q/day
c-en: q*1.8/3.6e6
c-ent: q*1.23/3.6e6
c-eff: 1.23/1.8*100
c-vt: no2*8.314*T/2e7
c-vr: no2*8.314*293.15/2e7
c-vs: no2*0.022711
c-nh: 2*no2
c-mh: nh*2.016/1000
---
## Il fabbisogno {#fabbisogno}

Ogni mattina Amara Okonkwo apre il registro dell'impianto di elettrolisi di {{colonia}} e controlla una sola cifra: l'ossigeno prodotto nel giorno precedente. La colonia ha {{pers|0}} abitanti, e una persona adulta a riposo e al lavoro leggero consuma in media circa 0,84 chilogrammi di ossigeno al giorno, il valore che le agenzie spaziali usano per dimensionare i sistemi di supporto vitale. Il valore cambia con l'attività fisica, da poco più di mezzo chilogrammo per chi dorme a oltre un chilogrammo per chi lavora duramente, ma la media su molte persone e molti giorni è stabile. Il fabbisogno della colonia è quindi di circa {{mo2|1}} chilogrammi di ossigeno per ogni giorno terrestre. Il giorno di {{pianeta}}, però, dura circa {{dayH|1}} ore, e il registro conta per giorni del pianeta: per semplicità Amara pianifica la produzione su giorni terrestri e la converte alla fine.

Questo capitolo segue il calcolo che Amara fa ogni volta che il numero dei coloni cambia: quanta acqua serve, quanti elettroni devono attraversare le celle, quale corrente e quanta energia occorrono, quanto spazio occuperanno i gas prodotti.

## La reazione in moli {#reazione}

L'elettrolisi scompone l'acqua in idrogeno e ossigeno:

$$2\,\mathrm{H_2O(l)} \rightarrow 2\,\mathrm{H_2(g)} + \mathrm{O_2(g)} .$$

L'equazione dice quante molecole reagiscono e si formano, e quindi quante moli: per ogni mole di ossigeno si consumano due moli d'acqua e si formano due moli di idrogeno. I coefficienti sono rapporti fra quantità di sostanza; le masse stanno in rapporti diversi, perché le molecole hanno masse diverse. Per sapere quanta acqua serve si passa quindi per le moli.

Il fabbisogno giornaliero di {{mo2|1}} chilogrammi di ossigeno corrisponde a

$$n_{\mathrm{O_2}} = \frac{{{mo2|1}}\cdot 10^{3}\un{g}}{31{,}998\un{g/mol}} \approx {{no2|0}}\un{mol} .$$

Servono il doppio di moli d'acqua, circa {{nw|0}}, cioè circa {{mw|1}} chilogrammi d'acqua al giorno. Dalla reazione si ottengono anche circa {{nh|0}} moli di idrogeno, cioè {{mh|2}} chilogrammi: un sottoprodotto prezioso, che la colonia conserva come propellente per la navetta e come combustibile per le celle che producono elettricità nelle notti lunghe.

## Le moli di elettroni {#elettroni}

L'elettrolisi è una reazione guidata dalla corrente elettrica, e la corrente si misura anch'essa in moli: moli di elettroni. Nelle celle avvengono due semireazioni. All'anodo l'acqua cede elettroni e libera ossigeno; al catodo l'acqua acquista elettroni e libera idrogeno. Nelle celle alcaline della colonia le due semireazioni si scrivono

$$4\,\mathrm{OH^-} \rightarrow \mathrm{O_2} + 2\,\mathrm{H_2O} + 4\,e^-, \qquad 4\,\mathrm{H_2O} + 4\,e^- \rightarrow 2\,\mathrm{H_2} + 4\,\mathrm{OH^-} .$$

Per ogni molecola di ossigeno passano nel circuito quattro elettroni, quindi per ogni mole di ossigeno quattro moli di elettroni. La carica di una mole di elettroni è la costante di Faraday,

$$F = N_A\, e \approx 96\,485\un{C/mol} ,$$

dal nome di Michael Faraday, che negli anni Trenta dell'Ottocento scoprì che la massa di sostanza liberata in un'elettrolisi è proporzionale alla carica che attraversa la cella. Le sue leggi dell'elettrolisi sono, in linguaggio moderno, l'affermazione che ogni elettrone che passa compie una trasformazione chimica.

Per {{no2|0}} moli di ossigeno servono {{ne|0}} moli di elettroni, cioè una carica di circa {{q}} coulomb al giorno. Distribuita su un giorno terrestre di 86 400 secondi richiederebbe una corrente media di circa sette migliaia di ampere; distribuita sul giorno del pianeta, di {{day|0}} secondi, una corrente di circa {{i|0}} ampere. Sono correnti grandi, che l'impianto ottiene collegando molte celle in serie: la stessa corrente attraversa tutte le celle, e ciascuna produce la sua parte di gas.

## Quanta corrente diventa gas {#resa}

Il calcolo presuppone che ogni elettrone che attraversa una cella produca la sua parte di gas. Nelle celle reali una piccola frazione della corrente va perduta: qualche molecola di idrogeno attraversa la membrana che separa i due compartimenti e si ricombina con l'ossigeno, qualche elettrone partecipa a reazioni secondarie con le impurità dell'acqua. Il rapporto fra il gas prodotto davvero e quello previsto dalla carica si chiama rendimento faradico. Amara lo misura ogni settimana confrontando la lettura dei contatori di gas con la carica registrata dagli alimentatori: nelle celle della colonia vale di solito fra il 96 e il 98%. Un calo improvviso è il primo segnale di una membrana danneggiata, e la mole di elettroni diventa così anche uno strumento di diagnosi.

Il rendimento faradico va distinto dal rendimento energetico discusso più avanti. Il primo dice quanta carica diventa gas; il secondo quanta energia elettrica diventa energia chimica dei gas. Una cella può avere un rendimento faradico quasi perfetto e un rendimento energetico modesto, se lavora a una tensione molto superiore al minimo teorico.

## L'acqua che entra nelle celle {#impurita}

Il ghiaccio fuso contiene sali disciolti, portati dalla polvere del regolito, e va purificato prima di entrare nelle celle. Gli ioni cloruro, in particolare, all'anodo possono cedere elettroni al posto dell'acqua e liberare cloro, un gas tossico che contaminerebbe l'ossigeno respirabile. Prima dell'elettrolisi l'acqua passa quindi per una distillazione e per una colonna a scambio ionico. Nelle celle alcaline l'elettrolita è una soluzione concentrata di idrossido di potassio, che resta nelle celle e conduce la corrente; l'acqua consumata viene reintegrata con acqua purissima, perché ogni impurità aggiunta si accumulerebbe nell'elettrolita giorno dopo giorno. Anche questo è un bilancio in moli: per ogni mole di ossigeno prodotto bisogna aggiungere due moli d'acqua, né più né meno, se si vuole che la concentrazione dell'elettrolita resti costante.

## L'energia {#energia}

L'energia elettrica spesa è il prodotto della carica per la tensione applicata a ogni cella. La tensione minima teorica per scomporre l'acqua a temperatura ambiente è di circa 1,23 volt; le celle reali lavorano intorno a 1,8 volt, perché una parte dell'energia si perde nel superare le barriere delle reazioni agli elettrodi e la resistenza dell'elettrolita. Con 1,8 volt l'energia giornaliera è di circa

$$E = Q\,V \approx {{en|0}}\un{kWh} ,$$

contro un minimo teorico di circa {{ent|0}} chilowattora. Il rendimento rispetto alla tensione minima è di circa il {{eff|0}}%. Su {{pianeta}}, dove la stella è lontana e i pannelli solari raccolgono poca energia, l'elettrolisi è una delle voci principali del bilancio energetico della colonia, e ogni decimo di volt risparmiato sulle celle si traduce in circa diciassette chilowattora al giorno.

## Il volume dei gas {#gas}

Rimane da decidere dove mettere i gas. Per un gas ideale il volume occupato da $n$ moli è $V = nRT/p$. L'ossigeno di un giorno, compresso a 200 bar nei serbatoi esterni, che restano alla temperatura del suolo di circa {{T|0}} kelvin, occupa circa {{vt|3}} metri cubi; nei serbatoi interni, a 20 gradi, occuperebbe circa {{vr|3}} metri cubi alla stessa pressione. Il freddo del pianeta riduce il volume, perché a pressione costante il volume di un gas è proporzionale alla temperatura assoluta.

Alla pressione di un bar e a zero gradi una mole di gas ideale occupa circa 22,7 litri, il volume molare di riferimento. L'ossigeno di un giorno, a queste condizioni, occuperebbe circa {{vs|1}} metri cubi: la compressione a 200 bar lo riduce di circa duecento volte. A pressioni così alte i gas reali si discostano dal comportamento ideale: nei serbatoi interni il volume reale è minore di qualche per cento, in quelli esterni, più freddi, di quasi un terzo. Per dimensionare i serbatoi Amara usa le tabelle delle proprietà dell'ossigeno reale, ma il conto ideale le basta per l'ordine di grandezza.

## Il conto di un anno {#anno}

L'anno di {{pianeta}} dura circa {{year|0}} giorni terrestri. Moltiplicando il fabbisogno giornaliero per la durata dell'anno, la colonia deve estrarre ed elettrolizzare in un anno circa {{year|0}} volte {{mw|1}} chilogrammi d'acqua, cioè una quarantina di tonnellate, a cui si aggiunge l'acqua da bere e quella per le serre. Le scorte di ghiaccio dei crateri vicini, stimate in milioni di tonnellate, bastano per millenni; il vero limite è l'energia per estrarre, fondere e scomporre il ghiaccio, e su quel limite si decidono i piani di crescita della colonia.

## Il controllo di Amara {#controllo-amara}

Prima di firmare un piano di produzione, Amara verifica sempre due cose. La prima è la conservazione della massa: l'acqua consumata deve essere uguale alla somma dell'ossigeno e dell'idrogeno prodotti. Con i numeri del capitolo, {{mw|1}} chilogrammi d'acqua danno {{mo2|1}} chilogrammi di ossigeno e {{mh|2}} di idrogeno, e la somma torna. La seconda è la coerenza fra moli e cariche: quattro moli di elettroni per ogni mole di ossigeno, due per ogni mole di idrogeno. Se uno dei due controlli fallisce, c'è un errore nel calcolo, oppure, nel registro reale, una perdita di gas o una corrente che non attraversa le celle.

## Domande di controllo {#controllo}

::: esercizio Venti coloni in più [medio]
Se la colonia passa a 80 abitanti, di quanto aumentano l'acqua da elettrolizzare e la carica giornaliera? Rispondi senza rifare tutto il calcolo.
>>> soluzione
Tutte le quantità sono proporzionali al fabbisogno di ossigeno, che cresce di un terzo. Acqua, carica, corrente ed energia aumentano quindi di un terzo, a circa 75,7 chilogrammi d'acqua e circa $8{,}1\cdot10^{8}$ coulomb al giorno.
:::

::: esercizio Elettroni per l'idrogeno [base]
Quante moli di elettroni servono per produrre una mole di idrogeno molecolare? Spiega con la semireazione al catodo.
>>> soluzione
Due. Al catodo quattro elettroni producono due molecole di $\mathrm{H_2}$, quindi due elettroni per molecola. È coerente con i quattro elettroni per molecola di ossigeno, perché l'elettrolisi produce due molecole di idrogeno per ogni molecola di ossigeno.
:::
