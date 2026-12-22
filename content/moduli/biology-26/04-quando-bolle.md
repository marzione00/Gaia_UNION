---
id: m04
titolo: A quale pressione bolle l'acqua del corpo
sottotitolo: L'equazione di Clausius e Clapeyron con i numeri dell'habitat, delle tute e del limite di Armstrong
tipo: esempio
livello: applica
minuti: 35
luogo: sito:stazione
concetti: pressione di vapore ed ebollizione; diagramma di fase dell'acqua; punto triplo
fonti: W. Wagner, A. Pruß, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, per le proprietà dell'acqua; NASA, Exploration Atmospheres Working Group, raccomandazione di un'atmosfera a 8,2 psia e 34% di ossigeno per le missioni di superficie; Libro della galassia, capitolo «Marte: acqua e abitabilità passata», paragrafo sull'acqua che bolle a temperatura ambiente
c-lv: 42000
c-p37: 101.3*exp(-lv/8.314*(1/310.15-1/373.15))
c-pv37: 10^(8.07131-1730.63/(233.426+37))*133.322/1000
c-p43: 101.3*exp(-lv/8.314*(1/T-1/373.15))
c-tb: 1/(1/373.15-8.314/lv*ln(56.5/101.3))-273.15
c-po2: 0.34*56.5
c-tbm: 1/(1/373.15-8.314/lv*ln(0.6/101.3))-273.15
c-err: 100*(p37-pv37)/pv37
---
## Il problema {#problema}

Nella stazione meteorologica, a qualche chilometro da {{colonia}}, si prepara una manutenzione delle antenne. Due tecnici lavoreranno all'esterno con le tute pressurizzate. Durante il corso di sicurezza un allievo chiede che cosa accadrebbe se una tuta perdesse pressione. Mara Okafor risponde con un calcolo, perché una delle conseguenze più temute, l'ebollizione dei liquidi del corpo, si può prevedere con un'equazione della termodinamica.

Il calcolo segue tre domande. A quale pressione l'acqua bolle a 37 gradi, la temperatura del corpo umano? A quale temperatura bolle nell'atmosfera dell'habitat, che per ragioni tecniche ha una pressione più bassa di quella terrestre? Che cosa accade alla stessa equazione quando la si applica alla pressione di Marte?

## Lo strumento: l'equazione di Clausius e Clapeyron {#equazione}

La pressione di vapore di un liquido cresce con la temperatura in modo esponenziale. L'equazione di Clausius e Clapeyron, nella forma integrata e con l'approssimazione che il calore di evaporazione resti costante, collega le pressioni di vapore a due temperature:

$$\ln\frac{p_2}{p_1} = -\frac{L}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

Qui $L$ è il calore molare di evaporazione, che per l'acqua vale circa 41 kilojoule per mole a 100 gradi e circa 44 a 25 gradi; nel calcolo si usa un valore medio di {{lv|0}} joule per mole. $R$ è la costante dei gas, 8,314 joule per mole e per kelvin; le temperature sono in kelvin. Come punto di riferimento si usa l'ebollizione a livello del mare: a 373,15 kelvin la pressione di vapore dell'acqua vale 101,3 kilopascal.

## Primo calcolo: il limite di Armstrong {#armstrong}

Per $T_2 = 310{,}15$ kelvin, cioè 37 gradi:

$$\ln\frac{p_2}{101{,}3\ \mathrm{kPa}} = -\frac{42\,000}{8{,}314}\left(\frac{1}{310{,}15} - \frac{1}{373{,}15}\right) \qquad \Rightarrow \qquad p_2 \approx {{p37|2}}\ \mathrm{kPa} .$$

Il valore misurato è di circa {{pv37|2}} kilopascal: l'approssimazione del calore costante sbaglia di circa il {{err|0}}%, un risultato più che accettabile per un calcolo di questo tipo. Sotto una pressione di circa 6,3 kilopascal l'acqua a 37 gradi bolle. Questo valore si chiama limite di Armstrong, dal medico militare statunitense Harry Armstrong, che negli anni Trenta studiò gli effetti dell'alta quota sui piloti; nell'atmosfera terrestre si raggiunge fra 18 e 19 chilometri di quota.

Che cosa significa per un corpo esposto a una pressione inferiore? Bollono i liquidi esposti, come la saliva, le lacrime e l'acqua nei polmoni. Il sangue nelle arterie e nelle vene resta liquido più a lungo, perché il cuore e le pareti dei vasi lo mantengono a una pressione superiore a quella esterna di diversi kilopascal. I tessuti si gonfiano per la formazione di vapore, una condizione chiamata ebullismo. La perdita di coscienza, però, arriva prima per un'altra ragione: senza pressione esterna l'ossigeno abbandona i polmoni e il sangue, e in una quindicina di secondi il cervello resta senza ossigeno. Le tute spaziali mantengono per questo una pressione interna di circa 30 kilopascal di ossigeno quasi puro, ben sopra il limite di Armstrong.

## Secondo calcolo: l'acqua nell'habitat {#habitat}

L'habitat di {{colonia}} non ha la pressione di una casa terrestre. Una pressione interna più bassa riduce le perdite attraverso le pareti e i tempi di preparazione per le uscite, perché il passaggio dalla pressione dell'habitat a quella delle tute è meno brusco. L'habitat segue la raccomandazione formulata dalla NASA per le future basi di superficie: 56,5 kilopascal, poco più di metà della pressione terrestre, con il 34% di ossigeno. La pressione parziale dell'ossigeno è quindi di circa {{po2|1}} kilopascal, vicina ai 21 del livello del mare, e i coloni respirano senza difficoltà.

A quale temperatura bolle l'acqua nella cucina dell'habitat? Si risolve l'equazione rispetto a $T_2$:

$$\frac{1}{T_2} = \frac{1}{373{,}15\ \mathrm{K}} - \frac{R}{L}\ln\frac{56{,}5}{101{,}3} \qquad \Rightarrow \qquad T_2 - 273{,}15 \approx {{tb|0}}\ ^\circ\mathrm{C}.$$

L'acqua bolle a circa {{tb|0}} gradi, come in una località terrestre a quasi cinquemila metri di quota. I cuochi della colonia allungano i tempi di cottura della pasta e dei legumi e usano pentole a pressione per le cotture lunghe.

## Terzo calcolo: alla pressione di Marte {#marte}

Si applichi la stessa formula alla pressione media di Marte, circa 0,6 kilopascal. Il calcolo dà una temperatura di ebollizione di circa {{tbm|0}} gradi. Il risultato è sotto lo zero, ed è privo di significato fisico: l'equazione descrive l'equilibrio fra liquido e vapore, e sotto la pressione del punto triplo, 0,61 kilopascal, la fase liquida non esiste. L'equazione segue la curva di evaporazione oltre il punto triplo, dove quella curva non c'è più e il suo posto è preso dalla curva di sublimazione fra ghiaccio e vapore.

L'esempio mostra un'abitudine utile: dopo ogni calcolo conviene chiedersi se il risultato cade dentro il campo di validità del modello. Il diagramma di fase, discusso nel capitolo sull'acqua che non può restare, dice dove l'equazione si può usare. Alla pressione di Marte, come sulla superficie di {{pianeta}}, il ghiaccio passa direttamente a vapore.

::: figura libro-fasi
{"w":760,"h":300,"items":[{"t":"rect","p":[80.0,107.8,261.0,32.5],"c":"muted","r":0},{"t":"axes","o":[80,250],"x":[640,"temperatura, K"],"y":[235,"pressione, Pa"],"sx":1.8,"sy":28,"xt":[[0,"150"],[50,"200"],[100,"250"],[150,"300"],[200,"350"],[250,"400"]],"yt":[[0,"0,01"],[2,"1"],[4,"100"],[6,"10⁴"],[8,"10⁶"]]},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[33.5,0.0140338],[34.0,0.0534328],[34.5,0.092621],[35.0,0.1316001],[35.5,0.1703716],[36.0,0.2089373],[36.5,0.2472988],[37.0,0.2854577],[37.5,0.3234156],[38.0,0.3611741],[38.5,0.3987346],[39.0,0.4360988],[39.5,0.4732682],[40.0,0.5102443],[40.5,0.5470286],[41.0,0.5836226],[41.5,0.6200276],[42.0,0.6562453],[42.5,0.692277],[43.0,0.7281241],[43.5,0.763788],[44.0,0.7992702],[44.5,0.8345719],[45.0,0.8696947],[45.5,0.9046397],[46.0,0.9394084],[46.5,0.974002],[47.0,1.0084219],[47.5,1.0426694],[48.0,1.0767457],[48.5,1.1106522],[49.0,1.14439],[49.5,1.1779604],[50.0,1.2113647],[50.5,1.2446041],[51.0,1.2776797],[51.5,1.3105928],[52.0,1.3433445],[52.5,1.3759361],[53.0,1.4083687],[53.5,1.4406433],[54.0,1.4727613],[54.5,1.5047237],[55.0,1.5365315],[55.5,1.568186],[56.0,1.5996882],[56.5,1.6310392],[57.0,1.6622401],[57.5,1.693292],[58.0,1.7241958],[58.5,1.7549526],[59.0,1.7855635],[59.5,1.8160295],[60.0,1.8463516],[60.5,1.8765309],[61.0,1.9065682],[61.5,1.9364646],[62.0,1.9662211],[62.5,1.9958386],[63.0,2.0253181],[63.5,2.0546606],[64.0,2.0838669],[64.5,2.1129381],[65.0,2.141875],[65.5,2.1706786],[66.0,2.1993497],[66.5,2.2278893],[67.0,2.2562982],[67.5,2.2845774],[68.0,2.3127277],[68.5,2.3407499],[69.0,2.368645],[69.5,2.3964138],[70.0,2.4240571],[70.5,2.4515758],[71.0,2.4789706],[71.5,2.5062425],[72.0,2.5333922],[72.5,2.5604205],[73.0,2.5873283],[73.5,2.6141163],[74.0,2.6407853],[74.5,2.6673361],[75.0,2.6937694],[75.5,2.720086],[76.0,2.7462868],[76.5,2.7723723],[77.0,2.7983435],[77.5,2.8242009],[78.0,2.8499454],[78.5,2.8755777],[79.0,2.9010984],[79.5,2.9265083],[80.0,2.9518082],[80.5,2.9769987],[81.0,3.0020804],[81.5,3.0270542],[82.0,3.0519206],[82.5,3.0766804],[83.0,3.1013342],[83.5,3.1258827],[84.0,3.1503266],[84.5,3.1746664],[85.0,3.1989029],[85.5,3.2230367],[86.0,3.2470685],[86.5,3.2709988],[87.0,3.2948283],[87.5,3.3185576],[88.0,3.3421873],[88.5,3.3657181],[89.0,3.3891506],[89.5,3.4124853],[90.0,3.4357228],[90.5,3.4588638],[91.0,3.4819088],[91.5,3.5048585],[92.0,3.5277133],[92.5,3.5504739],[93.0,3.5731408],[93.5,3.5957146],[94.0,3.6181959],[94.5,3.6405852],[95.0,3.662883],[95.5,3.68509],[96.0,3.7072065],[96.5,3.7292333],[97.0,3.7511708],[97.5,3.7730195],[98.0,3.7947801],[98.5,3.8164528],[99.0,3.8380384],[99.5,3.8595374],[100.0,3.8809501],[100.5,3.9022772],[101.0,3.923519],[101.5,3.9446763],[102.0,3.9657493],[102.5,3.9867386],[103.0,4.0076447],[103.5,4.0284681],[104.0,4.0492093],[104.5,4.0698686],[105.0,4.0904467],[105.5,4.1109438],[106.0,4.1313607],[106.5,4.1516975],[107.0,4.171955],[107.5,4.1921333],[108.0,4.2122332],[108.5,4.2322549],[109.0,4.2521989],[109.5,4.2720656],[110.0,4.2918556],[110.5,4.3115692],[111.0,4.3312068],[111.5,4.3507689],[112.0,4.3702559],[112.5,4.3896682],[113.0,4.4090062],[113.5,4.4282704],[114.0,4.4474611],[114.5,4.4665788],[115.0,4.4856238],[115.5,4.5045966],[116.0,4.5234975],[116.5,4.542327],[117.0,4.5610855],[117.5,4.5797732],[118.0,4.5983907],[118.5,4.6169383],[119.0,4.6354164],[119.5,4.6538253],[120.0,4.6721654],[120.5,4.6904372],[121.0,4.7086409],[121.5,4.7267769],[122.0,4.7448457],[122.5,4.7628475],[123.0,4.7807827],[123.16,4.786508]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[124,4.8129199],[125,4.8441265],[126,4.8750791],[127,4.9057806],[128,4.9362338],[129,4.9664413],[130,4.9964061],[131,5.0261308],[132,5.0556179],[133,5.0848703],[134,5.1138903],[135,5.1426807],[136,5.1712438],[137,5.1995823],[138,5.2276984],[139,5.2555947],[140,5.2832734],[141,5.3107371],[142,5.3379879],[143,5.3650282],[144,5.3918602],[145,5.4184861],[146,5.4449081],[147,5.4711284],[148,5.4971492],[149,5.5229725],[150,5.5486004],[151,5.574035],[152,5.5992782],[153,5.6243322],[154,5.6491988],[155,5.6738801],[156,5.6983778],[157,5.7226941],[158,5.7468306],[159,5.7707893],[160,5.7945719],[161,5.8181804],[162,5.8416164],[163,5.8648818],[164,5.8879782],[165,5.9109074],[166,5.9336711],[167,5.9562709],[168,5.9787085],[169,6.0009855],[170,6.0231036],[171,6.0450643],[172,6.0668691],[173,6.0885197],[174,6.1100176],[175,6.1313643],[176,6.1525612],[177,6.1736099],[178,6.1945118],[179,6.2152684],[180,6.2358811],[181,6.2563512],[182,6.2766802],[183,6.2968695],[184,6.3169204],[185,6.3368342],[186,6.3566123],[187,6.3762559],[188,6.3957665],[189,6.4151452],[190,6.4343933],[191,6.4535121],[192,6.4725027],[193,6.4913665],[194,6.5101046],[195,6.5287182],[196,6.5472085],[197,6.5655767],[198,6.5838238],[199,6.6019511],[200,6.6199597],[201,6.6378506],[202,6.655625],[203,6.673284],[204,6.6908286],[205,6.7082599],[206,6.7255789],[207,6.7427867],[208,6.7598844],[209,6.7768728],[210,6.7937531],[211,6.8105262],[212,6.8271931],[213,6.8437547],[214,6.8602121],[215,6.8765661],[216,6.8928178],[217,6.908968],[218,6.9250177],[219,6.9409677],[220,6.956819],[221,6.9725724],[222,6.9882288],[223,7.0037892],[224,7.0192543],[225,7.034625],[226,7.0499022],[227,7.0650866],[228,7.0801791],[229,7.0951805],[230,7.1100917],[231,7.1249133],[232,7.1396463],[233,7.1542913],[234,7.1688492],[235,7.1833206],[236,7.1977065],[237,7.2120074],[238,7.2262242],[239,7.2403576],[240,7.2544083],[241,7.268377],[242,7.2822644],[243,7.2960713],[244,7.3097983],[245,7.323446],[246,7.3370153],[247,7.3505067],[248,7.3639209],[249,7.3772587],[250,7.3905205]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[123.16,8]],"c":"ax","w":2.0},{"t":"circle","p":[301.7,116.0,5],"c":"force"},{"t":"text","p":[309.7,132.0],"s":"punto triplo","c":"force","size":10,"a":"start"},{"t":"circle","p":[188.0,116.0,5],"c":"force2"},{"t":"text","p":[188.0,102.0],"s":"Marte, valori medi","c":"force2","size":10},{"t":"circle","p":[328.4,53.8,5],"c":"force4"},{"t":"text","p":[336.4,57.8],"s":"Terra","c":"force4","size":10,"a":"start"},{"t":"text","p":[161.0,65.2],"s":"ghiaccio","c":"ax","size":12},{"t":"text","p":[350.0,34.4],"s":"acqua liquida","c":"ax","size":12},{"t":"text","p":[431.0,177.2],"s":"vapore","c":"ax","size":12},{"t":"text","p":[83.6,162.6],"s":"condizioni di Marte","c":"force2","size":10,"a":"start"}]}
---
Diagramma di fase dell'acqua, con la pressione in scala logaritmica. Le curve separano ghiaccio, acqua liquida e vapore; si incontrano nel punto triplo, a $273{,}16$ K e $611{,}657$ Pa. La fascia indica le condizioni della superficie di Marte, con pressione media vicina a quella del punto triplo; il punto indica la Terra.
:::

## Che cosa si è imparato {#lezione}

Un'equazione semplice, con una sola costante presa dalle tabelle, permette di stimare il limite di pressione per la sicurezza delle tute, la temperatura di ebollizione in un habitat e il punto in cui l'acqua smette di poter essere liquida. L'errore dell'approssimazione, qualche per cento, è piccolo rispetto ai margini di sicurezza che gli ingegneri adottano. A {{Tc|0}} gradi, la temperatura media della superficie di {{pianeta}}, la stessa equazione dà una pressione di vapore di circa {{p43|1}} kilopascal: è la pressione che un serbatoio d'acqua esposto alla temperatura della superficie dovrebbe sopportare per restare liquido.

## Domande di controllo {#controllo}

::: esercizio La quota della pentola [base]
Perché i cuochi della colonia usano la pentola a pressione per i legumi? Esprimi la risposta con la pressione di vapore.
>>> soluzione
Nella pentola chiusa la pressione cresce sopra quella dell'habitat, e l'acqua bolle quando la sua pressione di vapore raggiunge quel valore più alto, cioè a una temperatura maggiore di {{tb|0}} °C. I legumi cuociono in acqua più calda e quindi più in fretta.
:::

::: esercizio Il limite in una tuta [medio]
Una tuta mantiene 30 kPa di ossigeno. Di quanto la pressione dovrebbe calare, in percentuale, prima di raggiungere il limite di Armstrong?
>>> soluzione
Il limite è circa 6,3 kPa: la pressione dovrebbe scendere di $(30 - 6{,}3)/30 \approx 79\%$. Il problema di una perdita di pressione, molto prima, è la mancanza di ossigeno, perché la pressione parziale dell'ossigeno scende con quella totale.
:::

::: esercizio Fuori dal campo di validità [medio]
Spiega perché il risultato di {{tbm|0}} °C per l'ebollizione alla pressione di Marte va scartato, anche se il calcolo è stato fatto correttamente.
>>> soluzione
L'equazione descrive l'equilibrio fra liquido e vapore, che esiste soltanto sopra la pressione del punto triplo, 611 Pa. A 600 Pa il liquido è instabile a ogni temperatura e il ghiaccio sublima: il risultato viene da un'estrapolazione oltre il campo di validità del modello.
:::
