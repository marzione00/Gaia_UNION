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
