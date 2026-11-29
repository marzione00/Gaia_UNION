---
id: m06
titolo: Quanto scalda il lago di lava
sottotitolo: Stima della potenza che un lago di lava irraggia nello spazio intorno, a partire dalla legge di Stefan e Boltzmann, della distanza a cui una tuta argentata può avvicinarsi, del tempo in cui si forma la prima crosta e del confronto con il fabbisogno di tutta la colonia
tipo: stima
livello: applica
minuti: 35
luogo: raro:lava
concetti: irraggiamento termico; calore latente e cambiamenti di fase; convezione; conduzione termica
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Trasferimento di energia: conduzione, convezione e irraggiamento»
c-rl: 0.9*5.67e-8*1450^4/1000
c-ar: pi*75^2
c-P: 0.9*5.67e-8*1450^4*pi*75^2/1e9
c-i3: 0.9*5.67e-8*1450^4*pi*75^2/(2*pi*300^2)/1000
c-i1: 0.9*5.67e-8*1450^4*pi*75^2/(2*pi*1000^2)/1000
c-ts: 0.05*0.9*5.67e-8*1450^4*pi*75^2/(2*pi*300^2)
c-cr: 2700*0.01*4e5/(0.9*5.67e-8*1450^4)
c-rc: (900/1450)^4*100
c-sun: flux*1361/1000
c-qcv: 20*(1450-T)/1000
c-fcv: 20*(1450-T)/(0.9*5.67e-8*1450^4)*100
---
## Il bagliore sulla caldera {#bagliore}

Il Lago di lava Silza si apre sul fondo di una caldera, a un'ora di rover dall'altopiano di {{colonia}}. Di notte il suo bagliore rosso illumina le nubi basse, e da lontano sembra un'alba ferma. Itzel Ramírez lo studia da anni con una stazione automatica sul bordo della caldera, e ha chiesto a Wanjiru Kamau di progettare una tuta con cui scendere fino a qualche centinaio di metri dalla riva, per prendere campioni di gas.

Wanjiru comincia con una stima. La domanda è semplice: quanta energia irraggia il lago, e quanta ne arriva a chi gli si avvicina?

## La potenza per metro quadrato {#superficie}

La superficie del lago è fatta di lava basaltica fusa, a una temperatura di circa 1450 K, poco meno di 1200 °C. Itzel l'ha misurata con un pirometro ottico, e la sua emissività è di circa 0,9. Con la legge di Stefan e Boltzmann, ogni metro quadrato di lava fusa emette

$$\varepsilon\,\sigma\,T^4 \approx 0{,}9 \times 5{,}67 \times 10^{-8} \times 1450^4 \approx {{rl|0}}\ \text{kW/m}^2.$$

È una potenza enorme. Per confronto, la luce della stella che arriva in cima all'atmosfera del pianeta porta circa {{sun|1}} kW/m², e al suolo, sotto le nubi, molto meno.

## La potenza del lago {#lago}

Il lago è quasi circolare, con un diametro di circa 150 metri, e una superficie di circa {{ar|0}} metri quadrati. Se tutta la superficie fosse lava fusa, il lago irraggerebbe in tutto

$$P \approx {{P|1}}\ \text{GW}.$$

Wanjiru confronta il numero con il fabbisogno della colonia, che fra raffreddamento, cucine, officine e luci si aggira intorno al megawatt. Il lago irraggia migliaia di volte di più. Una frazione minuscola di quell'energia, se si potesse raccogliere, basterebbe a tutta la colonia; il problema è che arriva sotto forma di radiazione infrarossa diffusa in tutte le direzioni, difficile da catturare.

## A quale distanza {#distanza}

Per stimare quanta radiazione arriva a una certa distanza, Wanjiru fa un'approssimazione grossolana: tratta il lago come una sorgente piccola che irraggia in un mezzo spazio, sopra il suolo. A una distanza $d$ molto maggiore del lago, la potenza si distribuisce su una semisfera di area $2\pi d^2$.

A 300 metri dal centro del lago, l'irradianza vale circa

$$I \approx \frac{P}{2\pi d^2} \approx {{i3|1}}\ \text{kW/m}^2,$$

e a un chilometro scende a circa {{i1|2}} kW/m². L'approssimazione sovrastima un poco, perché ignora l'angolo con cui si vede la superficie del lago dal bordo, e perché l'anidride carbonica dell'aria assorbe una parte della radiazione in alcune bande dell'infrarosso; per una stima prudente va bene.

A 300 metri, una tuta con un metro quadrato di superficie rivolta verso il lago e un'emissività esterna di 0,05 assorbirebbe circa {{ts|0}} watt di radiazione. È un carico sopportabile, da aggiungere a quello della convezione e del lavoro fisico; il circuito di raffreddamento della tuta, potenziato, lo può smaltire. Più vicino, a cento metri, l'irradianza sarebbe nove volte più grande, e la tuta andrebbe protetta con uno schermo riflettente portato a mano.

## La crosta {#crosta}

Itzel aggiunge un'osservazione. La superficie del lago è fusa soltanto in alcune zone; altrove galleggiano placche di crosta scura, più fredde. La crosta si forma perché la lava che arriva in superficie perde calore per irraggiamento così in fretta da solidificare.

Wanjiru stima quanto in fretta. Per solidificare uno strato di un centimetro di lava, con una densità di circa 2700 kg/m³, bisogna sottrargli il calore latente di cristallizzazione, circa 400 kJ/kg: per ogni metro quadrato, circa 27 kg per 400 kJ, quasi undici milioni di joule. Al ritmo di {{rl|0}} kW/m², la superficie li perde in circa {{cr|0}} secondi.

Il primo centimetro di crosta si forma quindi in meno di un minuto. Lo strato successivo richiede molto più tempo, perché la crosta già formata isola la lava sottostante: il calore deve attraversarla per conduzione, e la superficie della crosta si raffredda. Una crosta con la superficie a 900 K irraggia appena il {{rc|0}} per cento di quanto irraggia la lava fusa. Per questo il lago, nel suo insieme, irraggia meno della stima iniziale: le zone di lava fusa sono le fessure fra le placche, dove la crosta si rompe e affonda.

## Le altre vie {#convezione}

Itzel chiede se il lago perda calore soltanto per irraggiamento. Wanjiru risponde che anche la convezione porta via la sua parte: l'aria a contatto con la lava si scalda di centinaia di gradi, diventa molto meno densa e sale in un pennacchio che, nelle notti calme, si vede tremolare sopra la caldera. Nell'aria densa del pianeta il coefficiente di scambio per la convezione naturale sopra una superficie così calda può arrivare a una ventina di W/(m²·K).

Con una differenza di temperatura di circa mille kelvin fra la lava e l'aria, la convezione porta via circa {{qcv|0}} kW/m², circa il {{fcv|0}} per cento di quanto se ne va per irraggiamento. La quarta potenza della temperatura rende l'irraggiamento dominante per i corpi molto caldi, mentre per i corpi vicini alla temperatura ambiente, come le tute o le foglie, è la convezione a contare di più.

Il pennacchio caldo ha però un'importanza pratica per la discesa di Itzel: porta con sé i gas che escono dalla lava, e il vento può spingerlo verso il bordo della caldera. La tuta deve quindi restare sopravento, dove l'aria arriva dalla piana e non dal lago.

## Il bilancio della stima {#bilancio}

Wanjiru riassume la stima in poche righe. Il lago irraggia potenze dell'ordine del gigawatt, migliaia di volte il fabbisogno della colonia. A trecento metri l'irradianza è di qualche kilowatt per metro quadrato, sopportabile con una tuta riflettente. La crosta riduce la potenza reale, forse di un fattore due o tre, a seconda di quanta superficie è coperta. Le incertezze sono grandi, ma l'ordine di grandezza basta per decidere: la tuta si può fare, e la discesa si farà a trecento metri, con uno schermo di riserva.

## Riassunto {#riassunto}

Con la legge di Stefan e Boltzmann, la lava fusa a circa 1450 K irraggia oltre duecento kilowatt per metro quadrato, e un lago di 150 metri di diametro irraggia potenze dell'ordine del gigawatt. Trattando il lago come una sorgente che irraggia in un mezzo spazio, l'irradianza cala come l'inverso del quadrato della distanza: a trecento metri è di qualche kilowatt per metro quadrato. Una tuta con un'emissività bassa ne assorbe poche centinaia di watt. La crosta si forma in meno di un minuto, perché la lava perde molto calore per irraggiamento, e una crosta più fredda irraggia molto meno, riducendo la potenza reale del lago.

## Domande di controllo {#controllo}

::: esercizio Il doppio della distanza [base]
Se Itzel si allontana dal lago da 300 a 600 metri, di quanto cala l'irradianza che riceve?
>>> soluzione
Di un fattore quattro, perché cala come l'inverso del quadrato della distanza.
:::

::: esercizio La lava più fredda [medio]
Di quanto cala la potenza irraggiata da un metro quadrato di lava se la sua temperatura scende da 1450 a 1200 K?
>>> soluzione
Il rapporto vale $(1200/1450)^4 \approx 0{,}47$: la potenza si riduce a meno della metà.
:::

::: esercizio La tuta nera [medio]
Con una superficie esterna nera, di emissività 0,95, quanta radiazione assorbirebbe la tuta a 300 metri, sul metro quadrato rivolto al lago?
>>> soluzione
Circa diciannove volte di più di quella argentata: $0{,}95 \times {{i3|1}}$ kW, cioè alcuni kilowatt, troppi per qualunque circuito di raffreddamento portatile.
:::
