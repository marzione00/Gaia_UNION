---
id: m06
titolo: La luce in un metro quadrato
sottotitolo: Stima sull'orlo di un cratere, a mezzogiorno, di quanta energia porta la luce della stella su un metro quadrato, di quanto valgono i campi elettrico e magnetico dell'onda luminosa, di quanto spinge la luce sulla superficie che la assorbe e di quanta potenza intercetta il pianeta intero
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: energia e vettore di Poynting; onde elettromagnetiche; equazioni di Maxwell; polarizzazione
fonti: Libro della galassia, capitolo «Induzione elettromagnetica», paragrafo «Onde elettromagnetiche, energia e quantità di moto»; per la costante solare terrestre, il valore di circa 1361 W/m² adottato dalle misure satellitari
c-fl: flux*1361
c-e0: sqrt(2*flux*1361/(3e8*8.854e-12))
c-b0: sqrt(2*flux*1361/(3e8*8.854e-12))/3e8*1e6
c-pr: flux*1361/3e8*1e6
c-pm: flux*1361/3e8/g*1e6
c-pt: pi*(R*1000)^2*flux*1361/1e17
c-pf: pi*(R*1000)^2*flux*1361/3e8/1e8
---
## Il cratere a mezzogiorno {#cratere}

Il cratere Sami è una conca circolare di un paio di chilometri, scavata da un meteorite in un altopiano a qualche ora di cammino dalla colonia. Dal suo orlo, a mezzogiorno, la stella brilla alta in un cielo senza nuvole. Tommaso Rizzi ci è salito con Sindre Aune, il guardiano del faro, che vuole misurare la trasparenza dell'aria per regolare la potenza della lanterna. Tommaso, sudato sotto la maschera, si chiede quanta energia gli stia piovendo addosso. Sindre gli propone di stimarla, e di stimare insieme che cosa siano, in quella luce, i campi elettrico e magnetico di cui parla Maxwell.

## Quanta energia {#intensita}

La Terra riceve dal Sole, fuori dall'atmosfera, circa 1361 watt su ogni metro quadrato perpendicolare ai raggi. Il pianeta, più lontano dalla sua stella in proporzione alla luminosità di quest'ultima, ne riceve circa {{fl|0}} watt al metro quadrato fuori dall'atmosfera, un quinto in meno della Terra. L'atmosfera, densa e ricca d'anidride carbonica, ne assorbe e ne diffonde una parte, e al suolo arriva forse il settanta per cento in una giornata limpida: settecento o ottocento watt al metro quadrato. Su un corpo umano esposto, con una sezione di circa mezzo metro quadrato, arrivano dunque alcune centinaia di watt: più del calore che il corpo produce a riposo, e la ragione per cui Tommaso suda.

## I campi della luce {#campi}

L'intensità di un'onda elettromagnetica è legata all'ampiezza del suo campo elettrico da $I = \frac12 c\varepsilon_0E_0^2$. Rovesciando la formula, $E_0 = \sqrt{2I/c\varepsilon_0}$, fuori dall'atmosfera il campo elettrico ha un'ampiezza di circa {{e0|0}} volt al metro, quasi un kilovolt al metro. Il campo magnetico corrispondente, $B_0 = E_0/c$, è di circa {{b0|1}} microtesla, meno di un decimo del campo magnetico del pianeta. Sono numeri sorprendenti per una cosa che si percepisce soltanto come luce e calore. Il campo elettrico dell'aria limpida della Terra, il campo statico fra il suolo e l'alta atmosfera, vale un centinaio di volt al metro; quello della luce è dieci volte più intenso, ma oscilla seicento milioni di milioni di volte al secondo, e nessuna carica di un corpo macroscopico fa in tempo a seguirlo. Lo seguono gli elettroni degli atomi, ed è così che la luce viene assorbita.

La luce della stella, inoltre, è fatta di onde emesse da miliardi di miliardi di atomi indipendenti, con fasi e polarizzazioni casuali. Il campo elettrico in un punto è la somma di tutte queste onde, e cambia direzione in modo disordinato: i numeri trovati sono ampiezze tipiche, e descrivono un'onda media.

## La spinta della luce {#pressione}

Un'onda trasporta quantità di moto oltre che energia, e una superficie che la assorbe ne riceve una spinta. La pressione di radiazione su una superficie nera perpendicolare ai raggi è l'intensità divisa per la velocità della luce, $p = I/c$, e vale circa {{pr|1}} milionesimi di pascal. Su un metro quadrato è una forza di pochi milionesimi di newton, pari al peso, sul pianeta, di circa {{pm|2}} milligrammi: un granello di sabbia. Una superficie a specchio, che riflette la luce invece di assorbirla, riceve una spinta doppia. Per i corpi della vita quotidiana questa forza è trascurabile, ma su una vela di pellicola sottilissima nello spazio, lontano da ogni attrito, accelera lentamente e senza sosta: le vele solari sperimentali lanciate sulla Terra hanno mostrato che la luce del Sole basta a cambiare l'orbita di un veicolo leggero.

## Il pianeta intero {#pianeta}

Il pianeta intercetta la luce della stella con il suo disco, di area $\pi R^2$. Con un raggio di {{R|0}} km la potenza intercettata, $P = \pi R^2 I$, è di circa {{pt|2}} × 10¹⁷ watt, migliaia di volte la potenza consumata dall'intera umanità sulla Terra. È questa potenza a scaldare il pianeta, muovere i suoi venti, alimentare le tempeste che salgono dal mare e far crescere le foreste della valle. La stessa luce spinge il pianeta lontano dalla stella con una forza di circa {{pf|1}} × 10⁸ newton, che sembra grande ed è invece minuscola rispetto all'attrazione gravitazionale della stella, più piccola di essa di molti ordini di grandezza.

## Quanti fotoni {#fotoni}

Sindre aggiunge un'ultima stima, che apre la strada al pianeta successivo. Se la luce è fatta di pacchetti d'energia, i fotoni, e un fotone di luce visibile porta in media circa due elettronvolt, cioè $3{,}2 \times 10^{-19}$ joule, allora su ogni metro quadrato fuori dall'atmosfera arrivano ogni secondo circa $3 \times 10^{21}$ fotoni. Il numero è così grande che la luce sembra un'onda continua; per vedere i singoli pacchetti bisogna ridurre l'intensità di molti ordini di grandezza, come mostrerà il percorso sui [fotoni](unit:physics-25).

## La luce sotto le nuvole {#nuvole}

Il conto dell'intensità vale per il cielo limpido. Su {{pianeta}} le tempeste che salgono dal mare coprono spesso il cielo, e sotto una coltre spessa di nuvole arriva al suolo forse un decimo della luce di una giornata serena. Le nuvole sono fatte di goccioline d'acqua di qualche micrometro, più grandi della lunghezza d'onda della luce visibile, e la diffondono quasi allo stesso modo a tutti i colori: per questo appaiono bianche o grigie, mentre il cielo sereno, dove a diffondere sono le molecole dell'aria, molto più piccole della lunghezza d'onda, è azzurro. L'energia che le nuvole rimandano verso lo spazio non scalda il suolo, e una giornata coperta è più fresca di una serena. I campi solari della colonia, nelle settimane delle tempeste, producono così una frazione della loro potenza, e la centrale sul fiume diventa la fonte principale.

::: esercizio La potenza sotto le nuvole [base]
Un pannello di 2,0 m² converte il 20% della luce che riceve. Quanta potenza dà con 750 W/m² e con 75 W/m²?
>>> soluzione
$0{,}20 \cdot 750 \cdot 2{,}0 = 300$ W in una giornata serena, 30 W sotto le nuvole.
:::

## Riassunto {#riassunto}

La luce della stella porta fuori dall'atmosfera del pianeta poco più di mille watt per metro quadrato, settecento o ottocento al suolo in una giornata limpida. I campi dell'onda corrispondente valgono quasi un kilovolt al metro per il campo elettrico e qualche microtesla per quello magnetico. La luce esercita una pressione di pochi milionesimi di pascal, pari all'intensità divisa per $c$, il doppio su uno specchio. Il pianeta intercetta più di $10^{17}$ watt. Con circa due elettronvolt per fotone, un metro quadrato riceve qualche migliaio di miliardi di miliardi di fotoni al secondo.

## Domande di controllo {#controllo}

::: esercizio La lampada [base]
A due metri da una lampada che emette 100 W di luce in tutte le direzioni, quale intensità si riceve?
>>> soluzione
$I = 100/(4\pi \cdot 2^2) \approx 2{,}0$ W/m².
:::

::: esercizio Il campo della lampada [medio]
Quale ampiezza del campo elettrico corrisponde all'intensità dell'esercizio precedente?
>>> soluzione
$E_0 = \sqrt{2 \cdot 2{,}0/(3{,}0 \times 10^8 \cdot 8{,}85 \times 10^{-12})} \approx 39$ V/m.
:::

::: esercizio La vela [medio]
Una vela riflettente di 100 m² e 1,0 kg, nello spazio vicino al pianeta e perpendicolare ai raggi, riceve una spinta doppia rispetto a una superficie nera. Quale accelerazione riceve?
>>> soluzione
$F = 2IA/c \approx 2 \cdot 1093 \cdot 100/3{,}0 \times 10^8 \approx 7{,}3 \times 10^{-4}$ N, e $a = F/m \approx 7 \times 10^{-4}$ m/s²: poco, ma in un giorno la velocità cresce di circa sessanta metri al secondo.
:::
