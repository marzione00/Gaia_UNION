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

::: figura libro-fasi
{"w":760,"h":300,"items":[{"t":"rect","p":[80.0,107.8,261.0,32.5],"c":"muted","r":0},{"t":"axes","o":[80,250],"x":[640,"temperatura, K"],"y":[235,"pressione, Pa"],"sx":1.8,"sy":28,"xt":[[0,"150"],[50,"200"],[100,"250"],[150,"300"],[200,"350"],[250,"400"]],"yt":[[0,"0,01"],[2,"1"],[4,"100"],[6,"10⁴"],[8,"10⁶"]]},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[33.5,0.0140338],[34.0,0.0534328],[34.5,0.092621],[35.0,0.1316001],[35.5,0.1703716],[36.0,0.2089373],[36.5,0.2472988],[37.0,0.2854577],[37.5,0.3234156],[38.0,0.3611741],[38.5,0.3987346],[39.0,0.4360988],[39.5,0.4732682],[40.0,0.5102443],[40.5,0.5470286],[41.0,0.5836226],[41.5,0.6200276],[42.0,0.6562453],[42.5,0.692277],[43.0,0.7281241],[43.5,0.763788],[44.0,0.7992702],[44.5,0.8345719],[45.0,0.8696947],[45.5,0.9046397],[46.0,0.9394084],[46.5,0.974002],[47.0,1.0084219],[47.5,1.0426694],[48.0,1.0767457],[48.5,1.1106522],[49.0,1.14439],[49.5,1.1779604],[50.0,1.2113647],[50.5,1.2446041],[51.0,1.2776797],[51.5,1.3105928],[52.0,1.3433445],[52.5,1.3759361],[53.0,1.4083687],[53.5,1.4406433],[54.0,1.4727613],[54.5,1.5047237],[55.0,1.5365315],[55.5,1.568186],[56.0,1.5996882],[56.5,1.6310392],[57.0,1.6622401],[57.5,1.693292],[58.0,1.7241958],[58.5,1.7549526],[59.0,1.7855635],[59.5,1.8160295],[60.0,1.8463516],[60.5,1.8765309],[61.0,1.9065682],[61.5,1.9364646],[62.0,1.9662211],[62.5,1.9958386],[63.0,2.0253181],[63.5,2.0546606],[64.0,2.0838669],[64.5,2.1129381],[65.0,2.141875],[65.5,2.1706786],[66.0,2.1993497],[66.5,2.2278893],[67.0,2.2562982],[67.5,2.2845774],[68.0,2.3127277],[68.5,2.3407499],[69.0,2.368645],[69.5,2.3964138],[70.0,2.4240571],[70.5,2.4515758],[71.0,2.4789706],[71.5,2.5062425],[72.0,2.5333922],[72.5,2.5604205],[73.0,2.5873283],[73.5,2.6141163],[74.0,2.6407853],[74.5,2.6673361],[75.0,2.6937694],[75.5,2.720086],[76.0,2.7462868],[76.5,2.7723723],[77.0,2.7983435],[77.5,2.8242009],[78.0,2.8499454],[78.5,2.8755777],[79.0,2.9010984],[79.5,2.9265083],[80.0,2.9518082],[80.5,2.9769987],[81.0,3.0020804],[81.5,3.0270542],[82.0,3.0519206],[82.5,3.0766804],[83.0,3.1013342],[83.5,3.1258827],[84.0,3.1503266],[84.5,3.1746664],[85.0,3.1989029],[85.5,3.2230367],[86.0,3.2470685],[86.5,3.2709988],[87.0,3.2948283],[87.5,3.3185576],[88.0,3.3421873],[88.5,3.3657181],[89.0,3.3891506],[89.5,3.4124853],[90.0,3.4357228],[90.5,3.4588638],[91.0,3.4819088],[91.5,3.5048585],[92.0,3.5277133],[92.5,3.5504739],[93.0,3.5731408],[93.5,3.5957146],[94.0,3.6181959],[94.5,3.6405852],[95.0,3.662883],[95.5,3.68509],[96.0,3.7072065],[96.5,3.7292333],[97.0,3.7511708],[97.5,3.7730195],[98.0,3.7947801],[98.5,3.8164528],[99.0,3.8380384],[99.5,3.8595374],[100.0,3.8809501],[100.5,3.9022772],[101.0,3.923519],[101.5,3.9446763],[102.0,3.9657493],[102.5,3.9867386],[103.0,4.0076447],[103.5,4.0284681],[104.0,4.0492093],[104.5,4.0698686],[105.0,4.0904467],[105.5,4.1109438],[106.0,4.1313607],[106.5,4.1516975],[107.0,4.171955],[107.5,4.1921333],[108.0,4.2122332],[108.5,4.2322549],[109.0,4.2521989],[109.5,4.2720656],[110.0,4.2918556],[110.5,4.3115692],[111.0,4.3312068],[111.5,4.3507689],[112.0,4.3702559],[112.5,4.3896682],[113.0,4.4090062],[113.5,4.4282704],[114.0,4.4474611],[114.5,4.4665788],[115.0,4.4856238],[115.5,4.5045966],[116.0,4.5234975],[116.5,4.542327],[117.0,4.5610855],[117.5,4.5797732],[118.0,4.5983907],[118.5,4.6169383],[119.0,4.6354164],[119.5,4.6538253],[120.0,4.6721654],[120.5,4.6904372],[121.0,4.7086409],[121.5,4.7267769],[122.0,4.7448457],[122.5,4.7628475],[123.0,4.7807827],[123.16,4.786508]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[124,4.8129199],[125,4.8441265],[126,4.8750791],[127,4.9057806],[128,4.9362338],[129,4.9664413],[130,4.9964061],[131,5.0261308],[132,5.0556179],[133,5.0848703],[134,5.1138903],[135,5.1426807],[136,5.1712438],[137,5.1995823],[138,5.2276984],[139,5.2555947],[140,5.2832734],[141,5.3107371],[142,5.3379879],[143,5.3650282],[144,5.3918602],[145,5.4184861],[146,5.4449081],[147,5.4711284],[148,5.4971492],[149,5.5229725],[150,5.5486004],[151,5.574035],[152,5.5992782],[153,5.6243322],[154,5.6491988],[155,5.6738801],[156,5.6983778],[157,5.7226941],[158,5.7468306],[159,5.7707893],[160,5.7945719],[161,5.8181804],[162,5.8416164],[163,5.8648818],[164,5.8879782],[165,5.9109074],[166,5.9336711],[167,5.9562709],[168,5.9787085],[169,6.0009855],[170,6.0231036],[171,6.0450643],[172,6.0668691],[173,6.0885197],[174,6.1100176],[175,6.1313643],[176,6.1525612],[177,6.1736099],[178,6.1945118],[179,6.2152684],[180,6.2358811],[181,6.2563512],[182,6.2766802],[183,6.2968695],[184,6.3169204],[185,6.3368342],[186,6.3566123],[187,6.3762559],[188,6.3957665],[189,6.4151452],[190,6.4343933],[191,6.4535121],[192,6.4725027],[193,6.4913665],[194,6.5101046],[195,6.5287182],[196,6.5472085],[197,6.5655767],[198,6.5838238],[199,6.6019511],[200,6.6199597],[201,6.6378506],[202,6.655625],[203,6.673284],[204,6.6908286],[205,6.7082599],[206,6.7255789],[207,6.7427867],[208,6.7598844],[209,6.7768728],[210,6.7937531],[211,6.8105262],[212,6.8271931],[213,6.8437547],[214,6.8602121],[215,6.8765661],[216,6.8928178],[217,6.908968],[218,6.9250177],[219,6.9409677],[220,6.956819],[221,6.9725724],[222,6.9882288],[223,7.0037892],[224,7.0192543],[225,7.034625],[226,7.0499022],[227,7.0650866],[228,7.0801791],[229,7.0951805],[230,7.1100917],[231,7.1249133],[232,7.1396463],[233,7.1542913],[234,7.1688492],[235,7.1833206],[236,7.1977065],[237,7.2120074],[238,7.2262242],[239,7.2403576],[240,7.2544083],[241,7.268377],[242,7.2822644],[243,7.2960713],[244,7.3097983],[245,7.323446],[246,7.3370153],[247,7.3505067],[248,7.3639209],[249,7.3772587],[250,7.3905205]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[123.16,8]],"c":"ax","w":2.0},{"t":"circle","p":[301.7,116.0,5],"c":"force"},{"t":"text","p":[309.7,132.0],"s":"punto triplo","c":"force","size":10,"a":"start"},{"t":"circle","p":[188.0,116.0,5],"c":"force2"},{"t":"text","p":[188.0,102.0],"s":"Marte, valori medi","c":"force2","size":10},{"t":"circle","p":[328.4,53.8,5],"c":"force4"},{"t":"text","p":[336.4,57.8],"s":"Terra","c":"force4","size":10,"a":"start"},{"t":"text","p":[161.0,65.2],"s":"ghiaccio","c":"ax","size":12},{"t":"text","p":[350.0,34.4],"s":"acqua liquida","c":"ax","size":12},{"t":"text","p":[431.0,177.2],"s":"vapore","c":"ax","size":12},{"t":"text","p":[83.6,162.6],"s":"condizioni di Marte","c":"force2","size":10,"a":"start"}]}
---
Diagramma di fase dell'acqua, con la pressione in scala logaritmica. Le curve separano ghiaccio, acqua liquida e vapore; si incontrano nel punto triplo, a $273{,}16$ K e $611{,}657$ Pa. La fascia indica le condizioni della superficie di Marte, con pressione media vicina a quella del punto triplo; il punto indica la Terra.
:::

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
