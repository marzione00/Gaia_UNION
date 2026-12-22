---
id: m03
titolo: Quoziente, calcoli ed energia di Gibbs
sottotitolo: Prevedere il verso, calcolare la composizione, collegare la costante alla termodinamica
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: quoziente di reazione; tabella delle quantità; approssimazione dei termini piccoli; energia di Gibbs standard di reazione; grado di avanzamento; resa all'equilibrio; costante di equilibrio
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-4 e 15-5; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 6A e 6B; J. W. Gibbs, On the Equilibrium of Heterogeneous Substances, Transactions of the Connecticut Academy 3 (1876-1878) 108-248 e 343-524; Libro della galassia, capitolo «Equilibrio chimico», sezioni «Il quoziente di reazione», «Calcoli di equilibrio» ed «Energia di Gibbs ed equilibrio»
---

## In quale verso andrà {#verso}

La costante dice dove la reazione si ferma, e una domanda viene prima: data una miscela qualsiasi, la reazione procederà verso i prodotti o verso i reagenti?

La risposta si ottiene calcolando la stessa combinazione della costante, con le concentrazioni del momento invece di quelle all'equilibrio. La grandezza che ne risulta si chiama **quoziente di reazione** e si indica con $Q$:

$$Q = \frac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b} \quad \text{(concentrazioni istantanee)} .$$

Il confronto fra $Q$ e $K$ dà il verso. Se $Q$ è minore di $K$ ci sono troppi reagenti rispetto all'equilibrio, e la reazione procede verso i prodotti. Se $Q$ è maggiore di $K$ ci sono troppi prodotti, e la reazione procede all'indietro. Se $Q$ eguaglia $K$ il sistema è già all'equilibrio.

Núria usa il confronto prima di ogni carica. In una prova si trovò con un residuo del lotto precedente nel reattore: 0,40 molari di estere, 0,30 di acqua, e fu aggiunta una carica che portava l'acido a 0,20 e l'alcol a 0,25 molari. Il quoziente valeva $(0{,}40 \times 0{,}30)/(0{,}20 \times 0{,}25) = 2{,}4$, contro una costante di 4,1: la miscela aveva ancora da procedere verso i prodotti, e il reattore fu avviato senza svuotarlo.

::: figura libro-quoziente
{"w":660,"h":290,"items":[{"t":"arrow","p":[60,120,620,120],"c":"ax","w":1.6,"head":9},{"t":"text","p":[620,146],"s":"Q","c":"ax","size":14,"a":"end"},{"t":"line","p":[110,114,110,126],"c":"ax","w":1.4},{"t":"text","p":[110,146],"s":"10⁻⁴","c":"muted","size":12},{"t":"line","p":[220,114,220,126],"c":"ax","w":1.4},{"t":"text","p":[220,146],"s":"10⁻²","c":"muted","size":12},{"t":"line","p":[330,114,330,126],"c":"ax","w":1.4},{"t":"text","p":[330,146],"s":"1","c":"muted","size":12},{"t":"line","p":[440,114,440,126],"c":"ax","w":1.4},{"t":"text","p":[440,146],"s":"10²","c":"muted","size":12},{"t":"line","p":[550,114,550,126],"c":"ax","w":1.4},{"t":"text","p":[550,146],"s":"10⁴","c":"muted","size":12},{"t":"line","p":[385,80,385,160],"c":"force3","w":2.4},{"t":"text","p":[385,70],"s":"K","c":"force3","size":15},{"t":"arrow","p":[365,200,235,200],"c":"force2","w":2.2,"head":9},{"t":"text","p":[295,190],"s":"Q < K","c":"force2","size":13},{"t":"text","p":[295,226],"s":"la reazione procede","c":"ax","size":12},{"t":"text","p":[295,244],"s":"verso i prodotti","c":"ax","size":12},{"t":"arrow","p":[405,200,535,200],"c":"force4","w":2.2,"head":9},{"t":"text","p":[475,190],"s":"Q > K","c":"force4","size":13},{"t":"text","p":[475,226],"s":"la reazione procede","c":"ax","size":12},{"t":"text","p":[475,244],"s":"verso i reagenti","c":"ax","size":12},{"t":"text","p":[385,276],"s":"Q = K: equilibrio, nessuna variazione netta","c":"force3","size":12}]}
---
Il quoziente di reazione $Q$ su una scala logaritmica, confrontato con la costante $K$. A sinistra di $K$ la reazione forma prodotti, a destra li consuma; in entrambi i casi $Q$ si muove verso $K$.
:::

## La tabella delle quantità {#tabella}

Il calcolo della composizione all'equilibrio si organizza con una tabella a tre righe, che il registro chiama tabella delle quantità e i manuali indicano con la sigla ICE, dalle iniziali inglesi di iniziale, cambiamento ed equilibrio.

Si consideri la reazione dell'acetato con una carica iniziale di 1,00 molari di acido e 1,00 di alcol, con costante 4,1.

| | acido | alcol | estere | acqua |
|---|---|---|---|---|
| iniziale | 1,00 | 1,00 | 0 | 0 |
| cambiamento | $-x$ | $-x$ | $+x$ | $+x$ |
| equilibrio | $1{,}00-x$ | $1{,}00-x$ | $x$ | $x$ |

La riga del cambiamento segue i coefficienti stechiometrici, con il segno meno per ciò che si consuma. Sostituendo nella costante:

$$4{,}1 = \frac{x^2}{(1{,}00-x)^2} .$$

L'equazione è un quadrato perfetto da entrambe le parti, e conviene estrarre la radice: $\sqrt{4{,}1} = 2{,}025 = x/(1-x)$, da cui $x = 2{,}025/3{,}025 = 0{,}669$. All'equilibrio restano 0,331 molari di acido e di alcol, e si sono formate 0,669 molari di estere e di acqua, in accordo con la prima misura di Núria.

## Quando l'equazione non si semplifica {#quadratica}

La radice quadrata funziona solo quando i coefficienti sono simmetrici. Nel caso generale si arriva a un'equazione di secondo grado, o di grado superiore, e si risolve.

Si consideri la dissoluzione dell'anidride carbonica nell'acqua di irrigazione delle serre, con la prima dissociazione dell'acido carbonico:

$$\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}, \qquad K = 4{,}3\times10^{-7} .$$

Con una concentrazione iniziale di anidride carbonica disciolta di 0,020 molari, la tabella dà $K = x^2/(0{,}020-x)$, cioè $x^2 + 4{,}3\times10^{-7}x - 8{,}6\times10^{-9} = 0$, la cui soluzione positiva vale $9{,}25\times10^{-5}$.

Qui interviene l'**approssimazione dei termini piccoli**. Poiché $x$ risulta molto minore di 0,020, si può trascurare $x$ al denominatore e scrivere $x = \sqrt{K \times 0{,}020} = \sqrt{8{,}6\times10^{-9}} = 9{,}27\times10^{-5}$, con un errore del due per mille.

L'approssimazione va giustificata, e la regola che il registro adotta è il cinque per cento: se $x$ risulta minore del cinque per cento della concentrazione iniziale, l'approssimazione si accetta; altrimenti si risolve l'equazione completa. La verifica si fa dopo, sostituendo il valore trovato, perché prima del calcolo non si sa quanto varrà.

## La costante e l'energia di Gibbs {#gibbs}

Il legame fra l'equilibrio e la termodinamica del pianeta della termochimica è una sola equazione:

$$\Delta G^\circ = -RT\ln K .$$

L'energia di Gibbs standard di reazione, che si calcola dalle tabelle delle energie di formazione, determina la costante di equilibrio, e viceversa una costante misurata dà l'energia di Gibbs.

Tre casi vale la pena di fissare. Se $\Delta G^\circ$ è negativa, il logaritmo è positivo e $K$ è maggiore di uno: all'equilibrio prevalgono i prodotti. Se è positiva, $K$ è minore di uno e prevalgono i reagenti. Se è nulla, $K$ vale esattamente uno.

La scala è ripida. A 298 kelvin, $RT$ vale 2,48 kilojoule per mole, quindi una differenza di 5,7 kilojoule per mole corrisponde a un fattore dieci nella costante. Una reazione con $\Delta G^\circ$ di meno 40 kilojoule per mole ha una costante di $10^7$, e una con più 40 una costante di $10^{-7}$.

Núria fa notare agli studenti la conseguenza pratica: fra una reazione utile e una inutile ci sono spesso poche decine di kilojoule per mole, cioè l'equivalente di un legame debole, e questo spiega perché la progettazione di una sintesi sia un lavoro di precisione.

::: figura libro-logk
{"w":660,"h":300,"items":[{"t":"line","p":[66,150,620,150],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,28],"s":"log₁₀ K","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,138],"s":"ΔG° (kJ/mol)","c":"ax","size":12,"a":"end"},{"t":"line","p":[66.0,146,66.0,154],"c":"ax","w":1.2},{"t":"text","p":[66.0,170],"s":"−60","c":"muted","size":11},{"t":"line","p":[154.0,146,154.0,154],"c":"ax","w":1.2},{"t":"text","p":[154.0,170],"s":"−40","c":"muted","size":11},{"t":"line","p":[242.0,146,242.0,154],"c":"ax","w":1.2},{"t":"text","p":[242.0,170],"s":"−20","c":"muted","size":11},{"t":"line","p":[418.0,146,418.0,154],"c":"ax","w":1.2},{"t":"text","p":[418.0,170],"s":"20","c":"muted","size":11},{"t":"line","p":[506.0,146,506.0,154],"c":"ax","w":1.2},{"t":"text","p":[506.0,170],"s":"40","c":"muted","size":11},{"t":"line","p":[594.0,146,594.0,154],"c":"ax","w":1.2},{"t":"text","p":[594.0,170],"s":"60","c":"muted","size":11},{"t":"line","p":[326,215.0,334,215.0],"c":"ax","w":1.2},{"t":"text","p":[320,219.0],"s":"−10","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,182.5,334,182.5],"c":"ax","w":1.2},{"t":"text","p":[320,186.5],"s":"−5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,117.5,334,117.5],"c":"ax","w":1.2},{"t":"text","p":[320,121.5],"s":"5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,85.0,334,85.0],"c":"ax","w":1.2},{"t":"text","p":[320,89.0],"s":"10","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,150],"sx":4.4,"sy":6.5,"pts":[[-60,10.5115452],[60,-10.5115452]],"c":"force2","w":2.6},{"t":"text","p":[164.0,98.4],"s":"prodotti favoriti","c":"force3","size":12,"a":"start"},{"t":"text","p":[462.0,229.9],"s":"reagenti favoriti","c":"force4","size":12,"a":"start"},{"t":"text","p":[79.2,189.0],"s":"ogni 5,71 kJ/mol: un fattore 10 in K","c":"muted","size":11,"a":"start"}]}
---
Logaritmo decimale della costante di equilibrio in funzione dell'energia di Gibbs standard di reazione, a $25\,^\circ\mathrm C$. La retta ha pendenza $-1/(RT\ln10)$: un'energia di Gibbs standard negativa corrisponde a $K>1$, una positiva a $K<1$.
:::

## Dalla costante alla resa {#resa}

L'ultimo passaggio traduce la costante in ciò che interessa a un impianto, cioè la frazione di reagente convertita.

Per una reazione $\mathrm{A} \rightleftharpoons \mathrm{B}$ con costante $K$, partendo da A puro, la conversione all'equilibrio vale $K/(1+K)$. Una costante di 1 dà il cinquanta per cento, una di 10 il novantuno, una di 100 il novantanove.

La relazione mostra perché le costanti grandi smettano di fare differenza. Passare da 10 a 100 guadagna otto punti di conversione; passare da 100 a 1000 ne guadagna uno. Per contro, nella regione delle costanti piccole ogni fattore conta: da 0,01 a 0,1 la conversione passa dall'uno al nove per cento.

Per reazioni con stechiometrie diverse la formula cambia, e il metodo resta la tabella delle quantità. Il registro riporta una tabella pronta per i tre casi più frequenti negli impianti di {{colonia}}, e Nadia la fa ricostruire agli studenti come esercizio di fine capitolo.

## Il caso in cui l'avanzamento è grande {#grande}

L'approssimazione dei termini piccoli copre i casi in cui la costante è molto minore della concentrazione iniziale. Esiste il caso simmetrico, in cui la costante è molto grande, e merita la stessa attenzione perché il trucco è analogo con una torsione.

Si consideri $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C}$ con $K = 2{,}5\times10^{6}$ e una carica di 0,10 molari di A e di B. La tabella dà

$$2{,}5\times10^{6} = \frac{x}{(0{,}10-x)^2} ,$$

e tentare di trascurare $x$ al denominatore produce un risultato assurdo, perché $x$ vale quasi 0,10.

Il metodo corretto consiste nel ragionare al contrario: si suppone la reazione completa, portando A e B a zero e C a 0,10 molari, e poi si calcola quanto la reazione torna indietro. Sia $y$ la quantità che ritorna; all'equilibrio si ha C a $0{,}10-y$, A e B a $y$ ciascuno. Sostituendo,

$$2{,}5\times10^{6} = \frac{0{,}10-y}{y^2} \approx \frac{0{,}10}{y^2} ,$$

da cui $y = \sqrt{0{,}10/2{,}5\times10^{6}} = 2{,}0\times10^{-4}$ molari. L'approssimazione si verifica come prima: $y$ vale lo 0,2 per cento di 0,10, quindi è lecita.

La regola generale è di partire dalla composizione più vicina a quella di equilibrio, e di trattare lo scostamento come termine piccolo. Con costanti grandi si parte dai prodotti, con costanti piccole dai reagenti.

## I tre controlli sul risultato {#controlli}

Ogni calcolo di equilibrio si chiude con tre verifiche, che il registro prescrive e che gli studenti imparano a svolgere a memoria.

Tutte le concentrazioni finali devono essere positive. Una concentrazione negativa segnala un errore di segno nell'avanzamento o la scelta della radice sbagliata nell'equazione di secondo grado.

Il quoziente calcolato con le concentrazioni finali deve riprodurre la costante. È il controllo più efficace, costa una divisione, e scopre quasi tutti gli errori algebrici.

Il bilancio di materia deve tornare. Per ciascun elemento, la quantità totale all'equilibrio deve eguagliare quella caricata; nella pratica basta verificarlo su una specie, perché la tabella delle quantità lo garantisce per costruzione quando è scritta bene.

Nadia aggiunge un quarto controllo, di buon senso: il risultato deve essere plausibile. Una conversione del novantanove per cento con una costante di 0,5 è impossibile, e riconoscerlo prima di rifare il conto risparmia tempo.

## Un calcolo svolto per esteso {#svolto}

Vale la pena di seguire un caso completo, con tutti i passaggi e i controlli, perché nessuna descrizione del metodo sostituisce averlo visto applicare.

Il problema è quello che Rohan Mistry pose a Núria. Una vasca delle serre contiene 500 litri di acqua in equilibrio con l'aria della serra, che ha una pressione parziale di anidride carbonica di $6{,}3\times10^{-4}$ bar. Quanto carbonio inorganico contiene la vasca, a pH 7,5?

**Reazioni.** La dissoluzione segue la legge di Henry, $\mathrm{CO_2(g)} \rightleftharpoons \mathrm{CO_2(aq)}$, con costante 0,034 moli al litro per bar a venti gradi. La prima dissociazione è $\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}$, con $K_1 = 4{,}3\times10^{-7}$.

**Prima specie.** L'anidride carbonica disciolta vale $0{,}034 \times 6{,}3\times10^{-4} = 2{,}14\times10^{-5}$ molari.

**Seconda specie.** Il rapporto fra bicarbonato e anidride carbonica disciolta vale $K_1/[\mathrm{H^+}]$, cioè $4{,}3\times10^{-7}/3{,}16\times10^{-8} = 13{,}6$. Il bicarbonato vale quindi $2{,}14\times10^{-5} \times 13{,}6 = 2{,}91\times10^{-4}$ molari.

**Terza specie.** Il carbonato si ricava dalla seconda dissociazione, con $K_2 = 4{,}7\times10^{-11}$: vale $[\mathrm{HCO_3^-}] K_2/[\mathrm{H^+}] = 2{,}91\times10^{-4} \times 4{,}7\times10^{-11}/3{,}16\times10^{-8} = 4{,}3\times10^{-7}$ molari, cioè lo 0,14 per cento del totale, trascurabile.

**Totale.** Il carbonio inorganico vale $2{,}14\times10^{-5} + 2{,}91\times10^{-4} = 3{,}12\times10^{-4}$ molari, cioè 0,156 moli nei 500 litri, pari a 6,9 grammi di anidride carbonica equivalente.

**Controlli.** Tutte le concentrazioni sono positive. Il quoziente della prima dissociazione, ricalcolato, dà $3{,}16\times10^{-8} \times 2{,}91\times10^{-4}/2{,}14\times10^{-5} = 4{,}3\times10^{-7}$, cioè la costante. Il risultato è plausibile: poche grammi di gas in mezza tonnellata d'acqua, in accordo con l'ordine di grandezza del modulo sulle serre.

## Domande {#esercizi}

::: esercizio Il verso della reazione [base]
Per una reazione con $K = 50$, una miscela ha $Q = 120$. In quale verso procede?
>>> soluzione
Verso i reagenti, perché $Q$ è maggiore di $K$: ci sono troppi prodotti rispetto alla composizione di equilibrio.
:::

::: esercizio La tabella delle quantità [medio]
Si caricano 2,00 molari di A e 2,00 di B nella reazione $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$, con $K = 9{,}0$. Quanto C si forma?
>>> soluzione
$9{,}0 = x^2/(2{,}00-x)^2$, da cui $3{,}0 = x/(2{,}00-x)$ e $x = 1{,}50$ molari. All'equilibrio restano 0,50 molari di A e di B.
:::

::: esercizio L'approssimazione giustificata [medio]
Con $K = 1{,}8\times10^{-5}$ e una concentrazione iniziale di 0,10 molari, l'approssimazione dei termini piccoli è accettabile?
>>> soluzione
$x = \sqrt{1{,}8\times10^{-6}} = 1{,}34\times10^{-3}$, cioè l'1,3 per cento di 0,10: sotto il cinque per cento, quindi l'approssimazione si accetta.
:::

::: esercizio Dalla Gibbs alla costante [avanzato]
Una reazione ha $\Delta G^\circ = +18{,}0$ kilojoule per mole a 298 kelvin. Quanto vale $K$, e quale conversione dà partendo dal reagente puro in una reazione uno a uno?
>>> soluzione
$\ln K = -18\,000/(8{,}314 \times 298) = -7{,}27$, quindi $K = 7{,}0\times10^{-4}$. La conversione vale $K/(1+K) = 7{,}0\times10^{-4}$, cioè lo 0,07 per cento: la reazione è praticamente ferma.
:::
