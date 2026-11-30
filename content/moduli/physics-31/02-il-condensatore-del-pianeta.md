---
id: m02
titolo: Il condensatore del pianeta
sottotitolo: Capitolo di campo nella stazione di Elva, dove un mulino di campo sul tetto registra giorno e notte il campo elettrico dell'aria e un contatore di fulmini segue i temporali del pianeta, per capire come il suolo e l'alta atmosfera formano un condensatore sferico, perché l'aria serena è attraversata da una corrente che lo scaricherebbe in pochi minuti e come i temporali di tutto il pianeta lo tengono carico
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: circuito elettrico globale; capacità e condensatori; legge di Gauss; energia nel campo elettrico
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «Potenziale e capacità», «Energia nel campo elettrico» e «Il condensatore globale: Terra e ionosfera»
c-cp: 4*pi*8.854e-12*(R*1000)^2/6e4
c-up: 0.5*4*pi*8.854e-12*(R*1000)^2/6e4*(3e5)^2/1e9
c-ip: 1.5e-14*120*4*pi*(R*1000)^2
c-dh: dayH
---
## Il mulino di Elva {#mulino}

La stazione di Elva sorge su un dosso spoglio fra {{colonia}} e la pianura erbosa, lontana da alberi e da edifici alti che disturberebbero le misure. Sul tetto, Lucía Ibarra mostra a Viola Sartirana lo strumento a cui tiene di più: un mulino di campo, un disco metallico diviso in settori, sopra il quale gira una seconda ruota a settori collegata a terra. Quando la ruota scopre il disco, le linee del campo elettrico dell'aria vi arrivano e vi inducono una carica; quando lo copre, la carica se ne va. Per la legge di Gauss la carica indotta per metro quadrato vale $\varepsilon_0 E$, e misurando la piccola corrente che va e viene a ogni giro il mulino legge il campo. In una giornata serena il registro segna circa 120 volt al metro, con il campo diretto verso il basso, notte e giorno.

## Il suolo e il cielo {#suolo}

Lucía spiega a Viola che cosa significa quel campo. Il suolo del pianeta è carico negativamente, con una densità di poco più di un miliardesimo di coulomb per metro quadrato. A qualche decina di chilometri di quota, invece, l'aria è ionizzata dalla radiazione della stella e dai raggi cosmici, e diventa un buon conduttore: è la ionosfera, carica positivamente. Fra il suolo e la ionosfera c'è una differenza di potenziale di circa trecentomila volt sul pianeta, circa 250 000 sulla Terra. Due conduttori con cariche opposte separati da un isolante formano un condensatore, e il pianeta ne è uno, sferico e gigantesco.

## La capacità {#capacita}

Due conduttori con cariche $+q$ e $-q$ hanno una differenza di potenziale $V$ proporzionale alla carica: raddoppiando la carica raddoppia il campo in ogni punto, e con esso il lavoro per portare una carica di prova da un conduttore all'altro. Il rapporto

$$C = \frac{q}{V}$$

si chiama capacità, dipende soltanto dalla geometria e dal materiale fra i conduttori, e si misura in farad, coulomb per volt. Per un condensatore sferico, con armature di raggi $a$ e $b$, la legge di Gauss dà fra le armature il campo di una carica puntiforme, e il calcolo del potenziale dà

$$C = 4\pi\varepsilon_0\frac{ab}{b - a}.$$

Quando la distanza fra le armature, $h = b - a$, è molto più piccola del raggio, la formula si riduce a quella di un condensatore piano con area pari alla superficie della sfera, $C \approx \varepsilon_0 \cdot 4\pi a^2/h$. Con il raggio del pianeta e una ionosfera a circa sessanta chilometri, la capacità vale circa {{cp|3}} farad. Il farad è un'unità enorme: un intero pianeta, con le sue armature distanti sessanta chilometri, arriva a qualche centesimo.

## L'energia nel campo {#energia}

Caricare un condensatore costa lavoro. Quando l'armatura porta già una carica $q'$, aggiungere una carica $dq'$ attraverso la differenza di potenziale $q'/C$ costa $(q'/C)\,dq'$, e sommando da zero a $q$ si ottiene l'energia immagazzinata:

$$U = \frac{q^2}{2C} = \frac12 CV^2.$$

Per il condensatore del pianeta, con trecentomila volt, sono circa {{up|1}} miliardi di joule: l'energia che una centrale da un gigawatt produce in un paio di secondi. Dividendo l'energia di un condensatore piano per il volume fra le armature si trova una densità di energia che dipende soltanto dal campo, $u = \tfrac12\varepsilon_0 E^2$. Il risultato è generale: l'energia di un campo elettrico si può pensare distribuita nello spazio che il campo occupa. Il campo di bel tempo vicino al suolo contiene appena circa $6 \times 10^{-8}$ joule per metro cubo.

## L'aria che perde {#perde}

Viola chiede perché il condensatore non si scarichi. Lucía le mostra un secondo strumento della stazione, che misura la conducibilità dell'aria: l'aria non è un isolante perfetto, perché i raggi cosmici e la radioattività delle rocce vi producono ioni, e gli ioni si muovono nel campo. Vicino al suolo la conducibilità del pianeta vale circa $1{,}5 \times 10^{-14}$ siemens al metro, e cresce con la quota. Con un campo di 120 volt al metro, la legge di Ohm in forma locale, $J = \sigma E$, dà una corrente di circa due picoampere per ogni metro quadrato, diretta verso il basso. Sommata su tutta la superficie del pianeta, sono circa {{ip|0}} ampere.

Il conto più sorprendente è quello del tempo. Una carica superficiale $\sigma_s = \varepsilon_0 E$ portata via da una corrente $J = \sigma E$ si esaurisce in un tempo dell'ordine di $\varepsilon_0/\sigma$, circa seicento secondi. In una decina di minuti il condensatore del pianeta si scaricherebbe del tutto. Eppure il mulino di Elva segna lo stesso campo da anni. Qualcosa lo ricarica continuamente.

## La conducibilità misurata {#conducibilita}

Lucía mostra a Viola come la stazione misura la conducibilità. Lo strumento è un cilindro metallico aperto alle estremità, con un elettrodo isolato lungo l'asse, attraverso cui un piccolo ventilatore aspira l'aria. Fra l'elettrodo e il cilindro c'è una tensione di qualche volt, e gli ioni dell'aria aspirata vengono raccolti dall'elettrodo e producono una corrente minuscola, di picoampere. Dalla corrente, dalla portata dell'aria e dalla geometria si ricavano il numero degli ioni e la loro mobilità, e da questi la conducibilità. Con due tensioni di segno opposto lo strumento misura separatamente gli ioni positivi e quelli negativi. Lucía annota che la conducibilità cambia molto con il tempo: cala nelle giornate di foschia, quando le goccioline catturano gli ioni, e cresce dopo la pioggia, quando l'aria è pulita.

## I temporali come batteria {#temporali}

Nel 1920 il fisico scozzese Charles Thomson Rees Wilson propose la risposta per la Terra: il generatore sono i temporali. Nelle nubi temporalesche le correnti d'aria e le collisioni fra chicchi di grandine e cristalli di ghiaccio separano le cariche, portando cariche positive in alto e negative in basso. Sopra la nube la corrente positiva sale verso la ionosfera; sotto la nube i fulmini e le scariche dalle punte portano al suolo cariche negative. Mentre in un punto del pianeta piove e tuona, nel resto del pianeta, dove il tempo è sereno, la corrente scende lentamente e chiude il circuito.

La prova venne dagli oceani. La nave Carnegie, costruita senza parti magnetiche per misurare il campo magnetico terrestre, misurò durante le sue crociere, concluse nel 1929, anche il campo elettrico dell'aria. Le misure mostrarono che il campo di bel tempo oscilla nello stesso istante in ogni punto della Terra, con un massimo verso le diciannove del tempo universale e un minimo verso le tre. Il massimo cade quando i temporali pomeridiani delle Americhe e dell'Africa sono più attivi: il campo sereno sopra gli oceani segue l'orologio dei temporali di tutto il mondo. Oggi i satelliti contano sulla Terra circa quarantaquattro fulmini al secondo.

## I temporali del pianeta {#pianeta}

Il contatore di fulmini di Elva, collegato a una rete di antenne sparse sul pianeta, conta in media un centinaio di fulmini al secondo, più del doppio della Terra: l'aria densa e calda delle regioni equatoriali produce temporali quasi ogni pomeriggio. Lucía mostra a Viola che anche sul pianeta il campo di bel tempo ha un ciclo quotidiano sincrono, con il massimo quando le pianure equatoriali più estese attraversano il pomeriggio. Il pianeta ruota in {{dh|1}} ore, e il ciclo del campo segue quella durata.

## L'armatura alta {#aurore}

L'armatura superiore del condensatore si vede, a volte, di notte. Le aurore che Lucía fotografa dalla stazione nascono a un centinaio di chilometri di quota, dove le particelle cariche del vento della stella, guidate dal campo magnetico del pianeta, scendono verso le regioni vicine ai poli e urtano le molecole dell'aria, ionizzandole ed eccitandole. Le molecole eccitate emettono luce, e nell'aria di anidride carbonica le aurore hanno colori diversi da quelle terrestri, dominate dal verde e dal rosso dell'ossigeno. Le stesse particelle mantengono ionizzata l'alta atmosfera, e il mulino di Elva registra, nelle notti di aurora intensa, piccole variazioni del campo di bel tempo.

## Il campo che cala salendo {#quota}

Un ultimo dettaglio sorprende Viola. Se il campo restasse 120 volt al metro fino alla ionosfera, sessanta chilometri sopra, la differenza di potenziale sarebbe di oltre sette milioni di volt, molto più dei trecentomila misurati. Il campo deve calare con la quota. La ragione sta nella corrente: in condizioni stazionarie la stessa corrente attraversa ogni strato dell'aria, e dove la conducibilità è maggiore basta un campo minore per farla passare. La conducibilità cresce di molte volte salendo, e il campo, a dieci chilometri di quota, è già sceso a pochi volt al metro. Il condensatore del pianeta è pieno di un dielettrico che perde, e che perde sempre di più salendo.

## Riassunto {#riassunto}

Un mulino di campo misura il campo elettrico dell'aria dalla carica che il campo induce su un disco, $\varepsilon_0 E$ per metro quadrato. Il suolo carico negativamente e la ionosfera carica positivamente formano un condensatore sferico, con capacità $4\pi\varepsilon_0 ab/(b - a)$, circa 0,06 F per il pianeta, e con circa 300 kV fra le armature immagazzina circa 3 miliardi di joule, con densità $\tfrac12\varepsilon_0E^2$. L'aria conduce debolmente: con $1{,}5 \times 10^{-14}$ S/m e 120 V/m scendono circa 2 pA/m², alcune centinaia di ampere sul pianeta, che scaricherebbero il condensatore in una decina di minuti. I temporali, come propose Wilson nel 1920, lo ricaricano, e il campo di bel tempo segue ovunque lo stesso ciclo quotidiano, come mostrarono le misure della Carnegie. Il campo cala con la quota perché la conducibilità cresce.

## Domande di controllo {#controllo}

::: esercizio La capacità della Terra [base]
Con un raggio di 6371 km e una ionosfera a 60 km, quale capacità ha il condensatore terrestre?
>>> soluzione
$C \approx 4\pi\varepsilon_0 a^2/h = 1{,}113 \times 10^{-10} \times (6{,}371 \times 10^{6})^2/6{,}0 \times 10^{4} \approx 0{,}075$ F.
:::

::: esercizio La carica del condensatore [medio]
Con la capacità del pianeta, circa 0,061 F, e 300 kV fra le armature, quanta carica porta il suolo?
>>> soluzione
$q = CV \approx 0{,}061 \times 3{,}0 \times 10^{5} \approx 1{,}8 \times 10^{4}$ C. È meno della carica ricavata dal campo al suolo, perché il campo è tutt'altro che uniforme, intenso vicino al suolo e debole in alto, e il modello a campo uniforme sottostima la carica.
:::

::: esercizio Il tempo di scarica [avanzato]
Con una conducibilità dell'aria di $1{,}5 \times 10^{-14}$ S/m, quanto vale il tempo $\varepsilon_0/\sigma$? Quanti temporali devono essere attivi contemporaneamente per ricaricare il condensatore, se ciascuno fornisce al circuito circa un ampere?
>>> soluzione
$\varepsilon_0/\sigma = 8{,}854 \times 10^{-12}/1{,}5 \times 10^{-14} \approx 590$ s, circa dieci minuti. Per bilanciare circa 740 A servono circa 740 temporali attivi in ogni momento; sulla Terra se ne contano un migliaio o due.
:::
