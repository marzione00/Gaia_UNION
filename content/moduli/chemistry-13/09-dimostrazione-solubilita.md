---
id: m09
titolo: Tre formule della solubilità
sottotitolo: In un avamposto abbandonato di {{pianeta}}, Sunniva Bakke ricava la formula generale che lega solubilità e prodotto di solubilità, la soluzione esatta dell'effetto dello ione comune con il limite in cui l'approssimazione regge, e la crescita della solubilità di un sale di un acido debole quando l'acqua diventa acida
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:abbandonato
concetti: prodotto di solubilità; solubilità molare; effetto dello ione comune; solubilità e acidità; ordini di grandezza
fonti: D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitoli 6 e 8; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3ª edizione, Wiley, 1996, capitolo 7; Libro della galassia, capitolo «Solubilità ed equilibrio eterogeneo», sezioni «Dal prodotto di solubilità alla solubilità», «L'effetto dello ione comune» e «Solubilità e acidi»
---
## La lavagna dell'avamposto {#avamposto}

Una tempesta di polvere costringe Sunniva Bakke e Iker Olabarria a fermarsi per la notte in un avamposto abbandonato, una cabina pressurizzata usata nei primi anni della colonia per le prospezioni. Su una parete è rimasta una lavagna. Iker confessa che i suoi studenti imparano a memoria le formule $s^2$ e $4s^3$ senza capire da dove vengano, e che si bloccano davanti a un sale con una formula diversa. Sunniva prende il gesso.

## La formula generale {#generale}

Si consideri un sale $\mathrm{A}_x\mathrm{B}_y$, che sciogliendosi libera $x$ cationi e $y$ anioni:

$$\mathrm{A}_x\mathrm{B}_y\mathrm{(s)} \rightleftharpoons x\,\mathrm{A} + y\,\mathrm{B} .$$

Se in acqua pura se ne sciolgono $s$ moli per litro, le concentrazioni degli ioni sono $[\mathrm{A}] = xs$ e $[\mathrm{B}] = ys$. Il prodotto di solubilità, per definizione, vale

$$K_{\mathrm{sp}} = [\mathrm{A}]^x[\mathrm{B}]^y = (xs)^x(ys)^y = x^x\,y^y\,s^{x+y} ,$$

da cui

$$s = \left(\frac{K_{\mathrm{sp}}}{x^x\,y^y}\right)^{1/(x+y)} .$$

Per il cloruro d'argento, $x = y = 1$, il coefficiente vale 1 e l'esponente $1/2$. Per il fluoruro di calcio, $x = 1$ e $y = 2$, il coefficiente vale $1 \cdot 4 = 4$ e l'esponente $1/3$. Per il fosfato di calcio, $x = 3$ e $y = 2$, il coefficiente vale $27 \cdot 4 = 108$ e l'esponente $1/5$. Le formule da ricordare sono tutte casi della stessa.

## La conseguenza sul confronto {#confronto}

La formula generale spiega anche perché i prodotti di solubilità di sali diversi non si confrontano direttamente. La solubilità è la radice di ordine $x + y$ del prodotto di solubilità, diviso per un coefficiente. Due sali con lo stesso $x + y$ si ordinano come i loro prodotti di solubilità, a parte il coefficiente; due sali con $x + y$ diverso possono invertire l'ordine, perché una radice cubica di un numero piccolo è molto più grande di una radice quadrata dello stesso numero.

## Lo ione comune, esattamente {#esatto}

Nel modulo sull'effetto dello ione comune la solubilità del cloruro d'argento in una soluzione di cloruro $c$ è stata calcolata come $K_{\mathrm{sp}}/c$, trascurando il cloruro portato dal sale stesso. Sunniva mostra il calcolo esatto. Il cloruro totale è $c + s$, l'argento è $s$, e quindi

$$s\,(c + s) = K_{\mathrm{sp}} , \qquad s = \frac{-c + \sqrt{c^2 + 4K_{\mathrm{sp}}}}{2} .$$

Se $c$ è molto più grande di $s$, la radice si approssima e si ritrova $s \approx K_{\mathrm{sp}}/c$. Per $c = 1{,}0\cdot10^{-3}$ M le due formule danno lo stesso risultato, $1{,}77\cdot10^{-7}$, entro una parte su mille. Per $c = 1{,}0\cdot10^{-5}$ M, invece, dello stesso ordine della solubilità in acqua pura, la formula approssimata dà $1{,}77\cdot10^{-5}$ e quella esatta $9{,}2\cdot10^{-6}$: l'approssimazione sbaglia del novanta per cento. La regola pratica è che l'approssimazione vale quando la concentrazione dello ione comune è almeno dieci volte la solubilità che si trova.

## L'acido e il fluoruro {#acido}

Infine Sunniva mostra come l'acidità cambia la solubilità di un sale il cui anione è la base di un acido debole. Il fluoruro di calcio libera ioni fluoruro, che in parte si legano agli ioni idrogeno formando acido fluoridrico, con una costante di acidità $K_a \approx 6{,}8\cdot10^{-4}$:

$$\mathrm{HF \rightleftharpoons H^+ + F^-} , \qquad K_a = \frac{[\mathrm{H^+}][\mathrm{F^-}]}{[\mathrm{HF}]} .$$

Il fluoro disciolto totale è la somma del fluoruro libero e dell'acido, $[\mathrm{F^-}] + [\mathrm{HF}] = [\mathrm{F^-}](1 + [\mathrm{H^+}]/K_a)$. Il bilancio della dissoluzione dice che il fluoro totale è il doppio del calcio, $2s$. Quindi $[\mathrm{F^-}] = 2s/(1 + [\mathrm{H^+}]/K_a)$, e sostituendo nel prodotto di solubilità,

$$K_{\mathrm{sp}} = s \left(\frac{2s}{1 + [\mathrm{H^+}]/K_a}\right)^2 , \qquad s = \sqrt[3]{\frac{K_{\mathrm{sp}}}{4}\left(1 + \frac{[\mathrm{H^+}]}{K_a}\right)^2} .$$

In acqua neutra il fattore fra parentesi vale quasi uno, e si ritrova la solubilità in acqua pura, $2{,}05\cdot10^{-4}$. A un pH di 3, il fattore vale circa 2,5, e la solubilità quasi raddoppia; a un pH di 2 vale circa 16, e la solubilità cresce di oltre sei volte. Per il cloruro d'argento, il cui anione non si lega all'idrogeno, il fattore resta uno a ogni acidità.

## La separazione in formula {#separazione}

Iker chiede un'ultima formula, quella che dice se due ioni si possono separare per precipitazione frazionata. Sunniva prende due anioni, X e Y, con concentrazioni iniziali $c_X$ e $c_Y$, che formano con l'argento due sali, AgX e $\mathrm{Ag_2Y}$. Il primo comincia a precipitare quando $[\mathrm{Ag^+}] = K_X/c_X$; il secondo quando $[\mathrm{Ag^+}]^2 c_Y = K_Y$, cioè quando $[\mathrm{Ag^+}] = \sqrt{K_Y/c_Y}$. In quell'istante, la frazione dell'anione X rimasta in soluzione vale

$$f = \frac{[\mathrm{X}]}{c_X} = \frac{K_X}{c_X\,\sqrt{K_Y/c_Y}} .$$

Per il metodo di Mohr, con cloruro 0,010 M e cromato 0,0050 M, si ottiene $f \approx 1{,}2\cdot10^{-3}$: quando il cromato d'argento comincia a colorare la soluzione, resta in soluzione poco più di un millesimo del cloruro. La separazione si considera buona quando $f$ è minore di un millesimo, cioè quando più del 99,9 per cento del primo ione è precipitato prima che cominci il secondo. La formula mostra anche come migliorarla: aumentando la concentrazione dell'indicatore $c_Y$, il secondo sale comincia prima, e $f$ cresce; diminuendola, comincia dopo, e $f$ diminuisce, ma il colore diventa più difficile da vedere. Il metodo di Mohr usa un compromesso fra le due esigenze, e il bianco corregge l'errore che ne resta.

## Che cosa ha richiesto la dimostrazione {#richiesto}

Le tre formule usano soltanto la definizione del prodotto di solubilità, il bilancio delle moli che si sciolgono e, per l'ultima, la costante di acidità. Le approssimazioni sono dichiarate: nello ione comune si trascura il contributo del sale, nell'acido si trascurano le coppie ioniche e le attività. Prima di ripartire, Iker copia la lavagna sul quaderno: la userà per mostrare agli studenti che dietro ogni formula da imparare c'è una sola definizione.

## Domande {#esercizi}

::: esercizio Il fosfato di calcio [avanzato]
Calcola la solubilità molare del fosfato di calcio, $K_{\mathrm{sp}} = 2{,}07\cdot10^{-33}$, in acqua pura, trascurando la reazione del fosfato con l'acqua.
>>> soluzione
$s = (2{,}07\cdot10^{-33}/108)^{1/5} \approx 1{,}1\cdot10^{-7}$ moli per litro.
:::

::: esercizio Il calcolo esatto [avanzato]
Calcola con la formula esatta la solubilità del cloruro d'argento in una soluzione $5{,}0\cdot10^{-5}$ M di cloruro di sodio, e confrontala con quella approssimata.
>>> soluzione
$s = (-5{,}0\cdot10^{-5} + \sqrt{2{,}5\cdot10^{-9} + 7{,}08\cdot10^{-10}})/2 \approx 3{,}3\cdot10^{-6}$ moli per litro; l'approssimazione dà $3{,}5\cdot10^{-6}$, circa il sette per cento in più.
:::

::: esercizio La separazione [avanzato]
Con la formula della separazione, calcola la frazione di cloruro rimasta quando comincia il cromato d'argento, con cloruro 0,010 M e cromato 0,0020 M.
>>> soluzione
$f = 1{,}77\cdot10^{-10}/(0{,}010 \times \sqrt{1{,}12\cdot10^{-12}/0{,}0020}) \approx 1{,}77\cdot10^{-10}/(0{,}010 \times 2{,}37\cdot10^{-5}) \approx 7{,}5\cdot10^{-4}$: meno di un millesimo.
:::
