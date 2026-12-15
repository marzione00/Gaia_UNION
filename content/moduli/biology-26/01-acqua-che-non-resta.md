---
id: m01
titolo: L'acqua che non può restare
sottotitolo: Pressione di vapore, diagramma di fase e punto triplo su un pianeta senz'aria
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: diagramma di fase dell'acqua; punto triplo; pressione di vapore ed ebollizione; sublimazione; acqua liquida e abitabilità
fonti: M. H. Hecht e altri, Detection of perchlorate and the soluble chemistry of martian soil at the Phoenix lander site, Science 325 (2009) 64-67; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; Libro della galassia, capitolo «Marte: acqua e abitabilità passata»
c-pv: 10^(8.07131-1730.63/(233.426+Tc))*133.322
c-pv20: 10^(8.07131-1730.63/(233.426+20))*133.322
c-pv37: 10^(8.07131-1730.63/(233.426+37))*133.322
c-cw: 4.18*Tc
c-lf: 334
c-lv: 2450
c-xe: 100*(cw+lf)/(lv+cw+lf)
c-xf: 100-xe
c-pi210: exp(9.550426-5723.265/210+3.53068*ln(210)-0.00728332*210)
---
## Un bicchiere nella camera stagna {#bicchiere}

Il primo giorno di addestramento a {{colonia}}, Mara Okafor, l'ingegnera responsabile dell'acqua, porta i nuovi arrivati davanti alla camera stagna di servizio. Sul pavimento della camera c'è un bicchiere pieno d'acqua, scaldata a {{Tc|0}} °C, la temperatura della superficie del pianeta. Mara chiude il portello interno e avvia le pompe che portano la camera al vuoto, come accade prima di ogni uscita. Attraverso l'oblò i coloni vedono l'acqua cominciare a bollire con violenza quando la pressione scende sotto qualche migliaio di pascal. Dopo un minuto l'ebollizione rallenta, e sulla superficie si forma una crosta bianca. Quando le pompe si fermano, nel bicchiere resta un blocco di ghiaccio che, nei minuti seguenti, si riduce lentamente senza lasciare acqua.

Nella stessa sequenza l'acqua ha bollito, è congelata e il ghiaccio è passato direttamente a vapore. Tutto è avvenuto senza congelatori, soltanto togliendo l'aria. Per capire perché, e perché sulla superficie del pianeta l'acqua liquida sia impossibile, serve uno strumento della fisica, il diagramma di fase.

## La pressione di vapore {#vapore}

In un recipiente chiuso, sopra un liquido, si forma vapore. Alcune molecole della superficie hanno energia sufficiente per sfuggire ai legami con le vicine e passano nel gas; alcune molecole del gas urtano la superficie e vi restano. All'equilibrio i due flussi si bilanciano, e la pressione del vapore assume un valore che dipende soltanto dalla temperatura. Questa pressione si chiama pressione di vapore saturo, o semplicemente pressione di vapore.

La pressione di vapore dell'acqua cresce rapidamente con la temperatura, perché a temperature più alte una frazione maggiore di molecole ha l'energia necessaria per sfuggire.

| Temperatura | Pressione di vapore dell'acqua |
|---|---|
| 0 °C | circa 611 Pa |
| 20 °C | circa {{pv20|0}} Pa |
| 37 °C, temperatura del corpo umano | circa {{pv37|0}} Pa |
| {{Tc|0}} °C, superficie di {{pianeta}} | circa {{pv}} Pa |
| 100 °C | circa 101 300 Pa |

Un liquido bolle quando la sua pressione di vapore uguaglia la pressione esterna. In quel momento si possono formare bolle di vapore anche all'interno del liquido, perché il vapore nelle bolle ha abbastanza pressione per resistere a quella del liquido che lo circonda. A livello del mare sulla Terra la pressione è di circa 101 300 pascal, e l'acqua bolle a 100 gradi. In alta montagna, dove la pressione è minore, bolle a temperature più basse: sulla vetta dell'Everest, a circa un terzo della pressione del livello del mare, bolle intorno a 70 gradi.

Nella camera stagna la pressione esterna è scesa fino a quasi zero. Quando ha superato in discesa il valore di circa {{pv}} pascal, l'acqua del bicchiere, che era a {{Tc|0}} °C, ha cominciato a bollire.

## Perché l'acqua congela bollendo {#congelamento}

Per passare da liquido a vapore ogni chilogrammo d'acqua assorbe una grande quantità di energia, il calore latente di evaporazione, circa {{lv}} kilojoule. Nella camera stagna nessuno fornisce questa energia dall'esterno: le molecole che evaporano la prendono dal resto del liquido, che si raffredda. Il raffreddamento continua finché l'acqua raggiunge zero gradi e comincia a congelare.

Un bilancio dell'energia dice quale frazione evapora e quale congela. Per portare un chilogrammo d'acqua da {{Tc|0}} a zero gradi bisogna togliere circa {{cw|0}} kilojoule, e per congelarlo altri {{lf}}. Se una frazione $x$ dell'acqua evapora, l'energia che assorbe deve uguagliare quella ceduta dalla parte che congela:

$$x \cdot L_\mathrm{v} = (1 - x)\,(c\,\Delta T + L_\mathrm{f}) \qquad \Rightarrow \qquad x = \frac{c\,\Delta T + L_\mathrm{f}}{L_\mathrm{v} + c\,\Delta T + L_\mathrm{f}} .$$

Con i valori dell'acqua si ottiene che evapora circa il {{xe|0}}% della massa e congela il restante {{xf|0}}%. Il calcolo è approssimato, perché il calore latente cambia un poco con la temperatura e una parte dell'evaporazione continua durante il congelamento; il risultato spiega però l'osservazione. Lo stesso fenomeno è stato osservato sulle navicelle spaziali: l'acqua scaricata nel vuoto forma una nuvola di minuscoli cristalli di ghiaccio.

## Il diagramma di fase {#diagramma}

Il comportamento dell'acqua a pressioni e temperature diverse si riassume in un grafico con la temperatura sull'asse orizzontale e la pressione su quello verticale, discusso nel paragrafo [Marte oggi](unit:biology-26#oggi) del libro. Il piano è diviso in tre regioni, in cui l'acqua è solida, liquida o gassosa. Le linee che separano le regioni indicano le condizioni in cui due fasi coesistono: la curva di fusione fra ghiaccio e liquido, la curva di evaporazione fra liquido e vapore, la curva di sublimazione fra ghiaccio e vapore.

Le tre curve si incontrano in un punto, il punto triplo, in cui ghiaccio, acqua liquida e vapore coesistono in equilibrio. Per l'acqua il punto triplo si trova a 273,16 kelvin, cioè 0,01 gradi, e a una pressione di 611,657 pascal. Sotto quella pressione la regione del liquido scompare: il ghiaccio, scaldandosi, passa direttamente a vapore, cioè sublima. All'altra estremità la curva di evaporazione termina nel punto critico, a circa 374 gradi e 22 milioni di pascal, oltre il quale liquido e vapore non si distinguono più.

Il punto triplo dell'acqua è così riproducibile che fino al 2019 è servito a definire il kelvin, l'unità della temperatura nel Sistema internazionale. Oggi il kelvin è definito fissando il valore della costante di Boltzmann, e il punto triplo resta uno dei riferimenti più precisi per tarare i termometri.

## Il punto triplo in una cella di vetro {#cella}

Nel laboratorio di metrologia della colonia, dove si tarano i termometri delle serre e delle sonde, c'è un oggetto che i tecnici trattano con particolare cura: una cella a punto triplo. È un cilindro di vetro chiuso, che contiene acqua purissima e il suo vapore, senza aria. Per usarla si raffredda l'interno con un dito di ghiaccio secco o con un liquido freddo, finché intorno al pozzetto centrale si forma un manicotto di ghiaccio; poi si toglie la sorgente di freddo e si lascia che un sottile strato di ghiaccio fonda vicino al vetro del pozzetto. Da quel momento nella cella coesistono ghiaccio, acqua e vapore, e la temperatura resta fissa a 273,16 kelvin per settimane, con un'incertezza di decimillesimi di grado.

La cella funziona perché nel punto triplo pressione e temperatura sono entrambe fissate dalla natura dell'acqua. Un termometro inserito nel pozzetto centrale legge la stessa temperatura in ogni laboratorio del mondo, purché l'acqua sia pura e della composizione isotopica di riferimento. Quest'ultima precisazione conta: l'acqua pesante ha un punto triplo diverso, e le norme internazionali fissano la composizione isotopica dell'acqua da usare, proprio come i geochimici fissano un'acqua di riferimento per misurare il rapporto fra deuterio e idrogeno di cui si parla nei moduli sulla perdita dell'atmosfera.

## La superficie di {{pianeta}} sul diagramma {#superficie}

Sul diagramma di fase la superficie di {{pianeta}} si trova in un punto preciso: temperatura di circa {{Tc|0}} gradi, pressione praticamente nulla. È ben dentro la regione del vapore, lontano dalla regione del liquido. Qualunque acqua esposta alla superficie evapora, se è liquida, o sublima, se è ghiaccio. Il ghiaccio può resistere soltanto dove la temperatura è così bassa che la sua pressione di vapore diventa piccolissima, come accade sul fondo dei crateri polari che non vedono mai la luce della stella, un argomento discusso nel modulo sul progetto di ricerca del ghiaccio.

Marte si trova in una situazione intermedia e per questo più interessante. La sua pressione media, circa 600 pascal, è vicina a quella del punto triplo. Nelle depressioni più profonde supera il valore del punto triplo e il ghiaccio potrebbe fondere appena sopra lo zero. L'aria marziana, però, è così secca che l'acqua liquida evaporerebbe in poco tempo: a 210 kelvin, la temperatura media di Marte, la pressione di vapore del ghiaccio è di circa {{pi210|1}} pascal, e il vapore presente nell'atmosfera è ancora meno. Su Marte l'acqua pura può essere liquida soltanto per brevi periodi e in luoghi particolari; le soluzioni molto salate, le salamoie, resistono di più, perché i sali abbassano la temperatura di congelamento e la pressione di vapore.

## Le salamoie di Marte {#salamoie}

Sulla Terra l'acqua di mare congela a circa due gradi sotto zero, perché i sali disciolti ostacolano la formazione del reticolo del ghiaccio. Sali più efficaci abbassano la temperatura di congelamento molto di più. Nel 2008 la sonda Phoenix, atterrata nelle pianure polari settentrionali di Marte, trovò nel suolo perclorati, sali dell'acido perclorico che assorbono avidamente l'acqua e formano soluzioni che restano liquide fino a circa settanta gradi sotto zero. Le stesse sostanze abbassano la pressione di vapore dell'acqua e rallentano l'evaporazione.

Le salamoie di perclorati sono quindi il candidato migliore per l'acqua liquida sulla superficie di Marte oggi, in film sottili e per poche ore nelle stagioni favorevoli. Sono però ambienti difficili per la vita: molto fredde, con pochissima acqua disponibile e con ioni che, in concentrazioni elevate, danneggiano le molecole biologiche. Il modulo sull'abitabilità introduce la grandezza che misura questa disponibilità, l'attività dell'acqua. Su {{pianeta}}, senza atmosfera, nemmeno le salamoie possono restare liquide alla superficie, perché la loro pressione di vapore, per quanto ridotta, resta molto più grande della pressione esterna, che è nulla.

## Che cosa significa per la vita {#vita}

La vita che conosciamo ha bisogno di acqua liquida. Le reazioni chimiche delle cellule avvengono in soluzione acquosa, le membrane si organizzano grazie all'acqua, le molecole si spostano attraverso di essa. Su un pianeta dove l'acqua liquida è impossibile alla superficie, come {{pianeta}} oggi, una vita simile a quella terrestre può esistere soltanto altrove, in profondità o in nicchie protette. La domanda diventa allora storica e geografica: c'è stata acqua liquida in passato, quando l'atmosfera era più densa? Esistono oggi, sotto la superficie, luoghi dove la pressione e la temperatura permettono l'acqua liquida?

La foresta pietrificata a qualche ora dalla colonia dà già una risposta alla prima domanda. Gli alberi crescono soltanto con acqua liquida e con un'atmosfera, e quei tronchi sono diventati pietra in un ambiente in cui l'acqua scorreva e trasportava minerali disciolti. Il pianeta, in un passato lontano, si trovava in una regione diversa del suo diagramma di fase.

::: sintesi Che cosa portarsi via
- La pressione di vapore di un liquido dipende soltanto dalla temperatura; il liquido bolle quando essa uguaglia la pressione esterna.
- Nel vuoto l'acqua bolle a qualunque temperatura e si raffredda evaporando fino a congelare.
- Il punto triplo dell'acqua, 273,16 K e 611,657 Pa, è la pressione minima a cui l'acqua può essere liquida.
- La superficie di {{pianeta}} si trova nella regione del vapore; quella di Marte vicino al punto triplo.
- Senza acqua liquida la vita conosciuta è impossibile, e le domande sull'abitabilità diventano domande sul passato e sul sottosuolo.
:::

## Domande di controllo {#controllo}

::: esercizio Il bicchiere in montagna [base]
Perché in alta montagna la pasta cuoce più lentamente? Usa il concetto di pressione di vapore.
>>> soluzione
La pressione esterna è più bassa, quindi l'acqua bolle quando la sua pressione di vapore raggiunge quel valore più basso, cioè a una temperatura inferiore a 100 °C. La pasta cuoce in acqua meno calda e i processi di cottura sono più lenti.
:::

::: esercizio Quale fase [base]
In quale fase si trova l'acqua a 250 K e 100 Pa? E a 280 K e 1000 Pa? Ragiona con il punto triplo.
>>> soluzione
A 100 Pa, sotto il punto triplo, l'acqua può essere soltanto ghiaccio o vapore; a 250 K la pressione di vapore del ghiaccio è circa 76 Pa, minore di 100 Pa, quindi il ghiaccio è stabile. A 280 K e 1000 Pa la pressione supera quella del punto triplo e la pressione di vapore del liquido a 280 K è circa 990 Pa: l'acqua liquida è appena stabile, al limite dell'evaporazione.
:::

::: esercizio La frazione che congela [medio]
Ripeti il bilancio dell'energia per un bicchiere d'acqua a 20 °C portato nel vuoto. Evapora una frazione maggiore o minore che a {{Tc|0}} °C?
>>> soluzione
Con $c\,\Delta T = 4{,}18 \times 20 \approx 84$ kJ/kg, $x = (84 + 334)/(2450 + 84 + 334) \approx 0{,}146$: evapora circa il 15%, meno che a {{Tc|0}} °C, perché c'è meno calore da togliere prima del congelamento.
:::
