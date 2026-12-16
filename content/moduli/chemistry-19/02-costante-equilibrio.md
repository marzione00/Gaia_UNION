---
id: m02
titolo: La costante di equilibrio
sottotitolo: Legge dell'azione di massa, espressione della costante, Kc e Kp
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: legge dell'azione di massa; costante di equilibrio; costante in concentrazione; costante in pressione; costante combinata; stato standard; equilibrio eterogeneo
fonti: C. M. Guldberg, P. Waage, Über die chemische Affinität, Journal für praktische Chemie 19 (1879) 69-114; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-2 e 15-3; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6B; Libro della galassia, capitolo «Equilibrio chimico», sezioni «La legge dell’azione di massa», «Scrivere la costante» e «Costanti in pressione»
c-pco2: pBar*co2
---

## Quattro cariche, un rapporto {#rapporto}

Núria Bastida ripeté la sintesi dell'acetato con quattro cariche diverse, misurando ogni volta la composizione finale. I risultati sembravano scorrelati finché non calcolò, per ciascuna prova, il rapporto fra il prodotto delle concentrazioni dei prodotti e quello delle concentrazioni dei reagenti.

| Prova | [acido] | [alcol] | [estere] | [acqua] | Rapporto |
|---|---|---|---|---|---|
| 1 | 0,33 | 0,33 | 0,67 | 0,67 | 4,1 |
| 2 | 0,15 | 0,85 | 0,85 | 0,15 | 1,0 |
| 3 | 0,22 | 0,46 | 0,78 | 0,54 | 4,2 |
| 4 | 0,10 | 1,25 | 0,90 | 0,45 | 3,2 |

La prova 2 e la prova 4 davano valori discordi. Il motivo si scoprì rileggendo il quaderno, dove risultava che in quelle due cariche l'acqua di partenza era stata misurata male. Rifatte le misure, tutte e quattro le prove diedero un rapporto compreso fra 4,0 e 4,2.

Il rapporto è costante. La composizione all'equilibrio cambia da una carica all'altra, e la combinazione delle concentrazioni che compare in quel rapporto resta la stessa.

## La legge dell'azione di massa {#legge}

Il risultato si generalizza. Per una reazione

$$a\,\mathrm{A} + b\,\mathrm{B} \rightleftharpoons c\,\mathrm{C} + d\,\mathrm{D}$$

la combinazione che resta costante all'equilibrio è

$$K_c = \frac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b} ,$$

dove le parentesi quadre indicano le concentrazioni molari all'equilibrio e gli esponenti sono i coefficienti stechiometrici. La grandezza $K_c$ si chiama **costante di equilibrio** in concentrazione, e dipende soltanto dalla reazione e dalla temperatura.

L'enunciato prende il nome di **legge dell'azione di massa**. Tre avvertenze accompagnano la formula, e il registro le riporta in grassetto.

I prodotti stanno al numeratore e i reagenti al denominatore, secondo il verso in cui la reazione è scritta. Invertire il verso significa invertire la costante.

Gli esponenti sono i coefficienti dell'equazione bilanciata come è stata scritta, e cambiano se l'equazione si moltiplica per un fattore.

Le concentrazioni sono quelle all'equilibrio invece di quelle iniziali, e il calcolo richiede quindi di conoscere la composizione finale o di ricavarla.

## Perché la costante è adimensionale {#adimensionale}

Nella tabella della prima sezione il rapporto vale 4,1 senza unità, e il motivo richiede una precisazione che gli studenti trovano pedante finché non sbagliano un esercizio.

Nella forma rigorosa, al posto delle concentrazioni compaiono le **attività**, cioè le concentrazioni divise per quella dello stato standard, che per un soluto vale una mole al litro. Il rapporto fra una concentrazione e quella standard è un numero puro, e la costante che ne risulta è adimensionale.

Nella pratica si scrivono le concentrazioni in moli al litro e si omette la divisione, perché dividere per uno non cambia il numero. Quando i coefficienti al numeratore e al denominatore si bilanciano fra loro, l'omissione è innocua; quando restano scompensati, lascia una traccia, perché una costante di equilibrio scritta "in molari" ha un valore numerico che dipende dall'unità scelta. Riportando una costante conviene quindi dichiarare l'unità di riferimento usata per le concentrazioni, cioè la mole al litro, e trattarla poi come un numero puro.

## Le costanti si combinano {#combinano}

La costante di una reazione si ricava da quelle di reazioni collegate, e questo risparmia molte misure. Tre regole bastano.

Invertendo una reazione, la costante si inverte: se $K$ vale 4,1 nel verso diretto, vale $1/4{,}1 = 0{,}24$ nel verso inverso.

Moltiplicando i coefficienti di una reazione per un numero $n$, la costante si eleva alla $n$: raddoppiando i coefficienti, la costante si eleva al quadrato.

Sommando due reazioni, le costanti si moltiplicano. Questa regola è la più utile, perché permette di costruire la costante di una reazione complicata da quelle di passaggi semplici tabulati.

Tomás Enquist la usa per le sorgenti. La dissoluzione del calcare in acqua carbonica,

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} ,$$

si ottiene sommando la dissoluzione del carbonato, la prima e la seconda dissociazione dell'acido carbonico combinate opportunamente. La costante risultante, a 25 gradi, vale circa $4{,}5\times10^{-5}$, e il valore è il cardine di tutti i conti sulle terrazze di travertino.

## Dalla concentrazione alla pressione {#kp}

Per le reazioni fra gas conviene esprimere la costante con le pressioni parziali invece che con le concentrazioni:

$$K_p = \frac{p_\mathrm{C}^c\,p_\mathrm{D}^d}{p_\mathrm{A}^a\,p_\mathrm{B}^b} ,$$

dove le pressioni sono divise per quella dello stato standard, un bar. Le due costanti sono legate dall'equazione di stato dei gas:

$$K_p = K_c\,(RT)^{\Delta n} ,$$

con $\Delta n$ pari alla differenza fra le moli di gas dei prodotti e quelle dei reagenti, e $R$ espresso in modo coerente con le unità scelte.

Quando $\Delta n$ vale zero le due costanti coincidono, come nella formazione dell'acido iodidrico da idrogeno e iodio. Quando il numero di moli gassose cambia, le due differiscono, e confondere una costante in pressione con una in concentrazione produce errori di diversi ordini di grandezza.

Rohan Mistry lavora quasi sempre in pressione, perché nelle serre le grandezze misurate sono le pressioni parziali dell'anidride carbonica e del vapore. L'aria di {{pianeta}}, con {{pco2|3}} bar di anidride carbonica, rende il valore di riferimento alto rispetto a quello terrestre, e tutti i conti sulle serre partono da lì.

## Gli equilibri eterogenei {#eterogenei}

Quando nella reazione compaiono solidi o liquidi puri, le loro attività valgono uno per definizione, perché il loro stato standard è la sostanza pura stessa. Dalla costante, quindi, restano fuori.

La decomposizione del carbonato di calcio,

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)} ,$$

ha come costante la sola pressione dell'anidride carbonica: $K_p = p_{\mathrm{CO_2}}$. Il fatto ha una conseguenza che sorprende: la quantità di calcare nel forno non influisce sulla pressione raggiunta all'equilibrio. Un grammo e una tonnellata danno la stessa pressione, purché ne resti un po'.

La ragione è che l'attività di un solido puro dipende dalla sua natura e non dalla sua quantità. Raddoppiare il calcare raddoppia la superficie, quindi la velocità, e raddoppia anche la velocità inversa; il pareggio resta dove era.

Il forno da calce di {{colonia}} lavora su questo principio. Perché il calcare si decomponga occorre che la pressione dell'anidride carbonica nel forno resti sotto il valore di $K_p$ alla temperatura di lavoro, e con l'aria del pianeta che ne contiene già {{pco2|3}} bar la ventilazione del forno è un problema serio.

## Le unità della costante nella pratica {#unita}

La sezione sull'adimensionalità lascia una questione aperta, e vale la pena di chiuderla con una regola operativa, perché è la fonte di metà degli errori degli studenti.

Nella letteratura si trovano costanti riportate in tre modi. Alcune sono numeri puri, e sono quelle calcolate con le attività rispetto agli stati standard dichiarati. Altre portano un'unità, per esempio molari o bar elevati a una potenza, e sono quelle calcolate con le concentrazioni o le pressioni senza dividere per lo stato standard. Altre ancora non dichiarano nulla, e richiedono di dedurre la convenzione dal contesto.

La regola che il registro adotta è questa: si riporta sempre la costante come numero puro, e accanto si dichiara l'unità di riferimento, cioè la mole al litro per i soluti e il bar per i gas. Chi riceve il dato può allora ricostruire il calcolo senza ambiguità.

Il caso che genera più confusione riguarda il passaggio da bar ad atmosfere. Una costante in pressione con $\Delta n = 2$ cambia di un fattore $1{,}013^2 = 1{,}026$ passando da un riferimento all'altro, cioè del due e sei per cento, che è spesso dentro l'errore sperimentale e talvolta no. Per $\Delta n = -4$, il fattore diventa 0,949, cioè il cinque per cento.

Nadia assegna come controllo un esercizio semplice: riportare lo stesso valore misurato nelle due convenzioni e dire a partire da quale valore di $\Delta n$ la differenza supera il cinque per cento. La risposta è quattro, e la verifica richiede tre righe di calcolo.

## Che cosa cambia la costante e che cosa no {#cosa}

L'elenco che segue riassume il capitolo e anticipa il pianeta successivo.

Cambiano la costante: la temperatura, il verso in cui la reazione è scritta, i coefficienti scelti per bilanciarla, la convenzione sullo stato standard.

Lasciano invariata la costante: le quantità caricate nel recipiente, la presenza di un catalizzatore, il volume del recipiente, la quantità di solido o di liquido puro presente, l'aggiunta di un gas inerte a volume costante.

La seconda lista è quella che gli studenti trovano controintuitiva, perché molte di quelle grandezze cambiano la composizione all'equilibrio. Cambiare le quantità caricate, per esempio, sposta la composizione finale e lascia costante il rapporto che la costante esprime: è esattamente il contenuto della tabella con cui questo modulo si è aperto.

## Un esercizio di combinazione {#combinazione}

L'uso più frequente delle regole di combinazione è la costruzione di una costante che nessuno ha misurato direttamente, e vale la pena di svolgerne uno per esteso.

Tomás Enquist vuole la costante della reazione

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} ,$$

che governa le terrazze. Le costanti tabulate sono tre.

La dissoluzione della calcite, $\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{Ca^{2+}} + \mathrm{CO_3^{2-}}$, con $K_{ps} = 3{,}3\times10^{-9}$.

La prima dissociazione dell'acido carbonico, $\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}$, con $K_1 = 4{,}3\times10^{-7}$.

La seconda dissociazione, $\mathrm{HCO_3^-} \rightleftharpoons \mathrm{H^+} + \mathrm{CO_3^{2-}}$, con $K_2 = 4{,}7\times10^{-11}$.

La reazione voluta si ottiene sommando la prima, la seconda e l'inverso della terza. Il controllo si fa sulle specie: lo ione idrogeno compare come prodotto nella seconda e come reagente nella terza invertita, quindi si semplifica; il carbonato compare come prodotto nella prima e come reagente nella terza invertita, e si semplifica anch'esso.

La costante risultante vale

$$K = \frac{K_{ps} K_1}{K_2} = \frac{3{,}3\times10^{-9} \times 4{,}3\times10^{-7}}{4{,}7\times10^{-11}} = 3{,}0\times10^{-5} ,$$

in accordo con il valore riportato più sopra entro l'incertezza delle costanti tabulate.

Il procedimento merita due osservazioni. La prima è che le specie da semplificare indicano quali reazioni combinare: si parte dalla reazione voluta e si cercano i passaggi che eliminano le specie indesiderate. La seconda è che le incertezze si moltiplicano insieme alle costanti, quindi una costante combinata da tre valori al cinque per cento porta un'incertezza vicina al quindici.

## Domande {#esercizi}

::: esercizio Scrivere la costante [base]
Scrivi l'espressione di $K_c$ per la reazione $2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3}$.
>>> soluzione
$K_c = [\mathrm{SO_3}]^2 / ([\mathrm{SO_2}]^2[\mathrm{O_2}])$, con le concentrazioni all'equilibrio espresse in moli al litro.
:::

::: esercizio Invertire e raddoppiare [medio]
Se per $\mathrm{A} \rightleftharpoons \mathrm{B}$ la costante vale 25, quanto vale per $2\,\mathrm{B} \rightleftharpoons 2\,\mathrm{A}$?
>>> soluzione
Invertendo si ottiene $1/25 = 0{,}04$; raddoppiando i coefficienti si eleva al quadrato: $0{,}04^2 = 1{,}6\times10^{-3}$.
:::

::: esercizio Il solido che non compare [medio]
Nella decomposizione del calcare, perché raddoppiare la quantità di solido lascia invariata la pressione di equilibrio?
>>> soluzione
Perché l'attività di un solido puro vale uno indipendentemente dalla quantità. Raddoppiando il solido raddoppiano sia la velocità di decomposizione sia quella di ricombinazione, e il pareggio resta alla stessa pressione.
:::

::: esercizio Da Kc a Kp [avanzato]
Per $\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$ a 700 kelvin si misura $K_c = 0{,}025$ con le concentrazioni in moli al litro. Quanto vale $K_p$ in bar?
>>> soluzione
$\Delta n = 2 - 4 = -2$, quindi $K_p = K_c (RT)^{-2}$ con $R = 0{,}08314$ litri per bar su mole e kelvin. $RT = 58{,}2$, quindi $K_p = 0{,}025/58{,}2^2 = 7{,}4\times10^{-6}$.
:::
