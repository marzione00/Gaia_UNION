---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dal calore specifico alle misure con i due calorimetri, dalla legge di Hess alle entalpie di formazione e di legame, dai poteri calorifici ai cambiamenti di stato, con i numeri degli impianti di {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: capacità termica e calore specifico; calore e lavoro; lavoro di espansione; primo principio della termodinamica; entalpia e variazione di entalpia; calorimetro a pressione costante; bomba calorimetrica; legge di Hess; entalpie standard di formazione; potere calorifico dei combustibili; entalpia dei cambiamenti di stato; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; entalpie di formazione da M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; Libro della galassia, capitolo «Termochimica e calorimetria», esercizi
c-rt: 8.314*T/1000
---
## I dati {#dati}

Entalpie standard di formazione in kilojoule per mole: $\mathrm{CO_2}$ gas $-393{,}5$; $\mathrm{H_2O}$ liquida $-285{,}8$; $\mathrm{H_2O}$ gas $-241{,}8$; $\mathrm{CO}$ gas $-110{,}5$; $\mathrm{CH_4}$ gas $-74{,}6$; $\mathrm{C_2H_5OH}$ liquido $-277{,}6$; $\mathrm{CaO}$ solido $-635{,}1$; $\mathrm{Ca(OH)_2}$ solido $-985{,}2$; $\mathrm{Fe_2O_3}$ solido $-824{,}2$. Calore specifico dell'acqua 4,186 joule per grammo e per kelvin; entalpia di fusione del ghiaccio 334 kilojoule per chilogrammo; entalpia di vaporizzazione dell'acqua 2257 kilojoule per chilogrammo. Alla temperatura media di {{pianeta}}, $RT$ vale {{rt|2}} kilojoule per mole. Dove non è detto altro, le reazioni avvengono a pressione costante e i poteri calorifici si intendono riferiti all'acqua liquida.

## Come affrontarli {#metodo}

Conviene scrivere per prima cosa qual è il sistema e quale lo scambio da calcolare. Le misure calorimetriche si risolvono con $q = (m c + C_{\text{cal}}) \Delta T$ seguito da una divisione per le moli. I calcoli con le entalpie di formazione richiedono l'equazione bilanciata e i coefficienti. Nei problemi sui combustibili la prima domanda da porsi è dove finisce il vapore d'acqua.

## Livello base {#base}

::: esercizio L'acqua del circuito [base]
Quanta energia serve per scaldare 250 chilogrammi d'acqua da 15 a 50 gradi?
>>> soluzione
$250\,000 \times 4{,}186 \times 35 \approx 3{,}66 \times 10^7$ joule, cioè 36,6 megajoule.
:::

::: esercizio La neutralizzazione [base]
Quanto calore libera la neutralizzazione di 0,0500 moli d'acido forte con una base forte, con $\Delta H = -57{,}3$ kilojoule per mole?
>>> soluzione
$0{,}0500 \times 57{,}3 \approx 2{,}87$ kilojoule.
:::

::: esercizio La combustione del metano [base]
Calcola l'entalpia di combustione del metano dalle entalpie di formazione, con l'acqua liquida.
>>> soluzione
$[-393{,}5 + 2(-285{,}8)] - (-74{,}6) = -890{,}5$ kilojoule per mole.
:::

::: esercizio Il ghiaccio della cella [base]
Quanta energia serve per fondere 2,5 chilogrammi di ghiaccio già a zero gradi?
>>> soluzione
$2{,}5 \times 334 = 835$ kilojoule.
:::

::: esercizio Esotermica o endotermica [base]
La reazione $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$ ha $\Delta H = -64{,}3$ kilojoule per mole. Il recipiente si scalda o si raffredda?
>>> soluzione
Si scalda: l'entalpia negativa significa che la reazione cede calore all'ambiente, cioè al recipiente e a chi lo tocca.
:::

## Livello medio {#medio}

::: esercizio La misura nella tazza [medio]
In un calorimetro con costante 25 joule per kelvin si mescolano cento millilitri di soluzioni che reagiscono dando 0,0500 moli di prodotto, e la temperatura sale di 7,2 gradi. Qual è l'entalpia di reazione per mole?
>>> soluzione
$q = (100 \times 4{,}186 + 25) \times 7{,}2 \approx 3190$ joule, quindi $-63{,}9$ kilojoule per mole.
:::

::: esercizio La caldaia del mattino [medio]
Una caldaia brucia 2,5 chilogrammi di metano con rendimento dell'88 per cento, condensando il vapore. Quanta acqua scalda di quaranta gradi?
>>> soluzione
$2{,}5 \times 55{,}5 \times 0{,}88 = 122$ megajoule; divisi per $4186 \times 40$ danno circa 729 chilogrammi.
:::

::: esercizio Il monossido [medio]
Dalle entalpie di formazione, quanto calore libera la combustione di una mole di monossido di carbonio ad anidride carbonica?
>>> soluzione
$-393{,}5 - (-110{,}5) = -283{,}0$ kilojoule per mole.
:::

::: esercizio La bomba tarata [medio]
Una bomba la cui capacità termica è stata determinata bruciando un grammo d'acido benzoico, con 26,43 kilojoule per grammo e un aumento di 2,59 gradi, brucia poi 1,20 grammi di un combustibile e sale di 1,20 gradi. Qual è il potere calorifico del combustibile?
>>> soluzione
La capacità termica è $26{,}43/2{,}59 = 10{,}2$ kilojoule per kelvin; il calore è $1{,}20 \times 10{,}2 = 12{,}2$ kilojoule, cioè circa 10,2 kilojoule per grammo.
:::

::: esercizio L'etanolo [medio]
Calcola l'entalpia di combustione dell'etanolo liquido, $\mathrm{C_2H_5OH + 3\,O_2 \rightarrow 2\,CO_2 + 3\,H_2O(l)}$.
>>> soluzione
$[2(-393{,}5) + 3(-285{,}8)] - (-277{,}6) = -1366{,}8$ kilojoule per mole.
:::

::: esercizio Il vapore della caldaia [medio]
Quanta energia si recupera condensando il vapore prodotto dalla combustione di un chilogrammo di metano, se ogni mole di metano produce due moli d'acqua?
>>> soluzione
Un chilogrammo è 62,3 moli, che danno 124,6 moli d'acqua, cioè 2,25 chilogrammi: $2{,}25 \times 2257 \approx 5{,}1$ megajoule, circa il dieci per cento dell'energia del metano.
:::

::: esercizio La notte senza caldaia [medio]
Le gallerie disperdono 1,2 kilowatt per kelvin. Quanta energia perdono in una notte di ventidue ore con un salto medio di ventidue gradi?
>>> soluzione
$1{,}2 \times 22 = 26{,}4$ kilowatt, per 79 200 secondi: circa 2,1 gigajoule, cioè l'equivalente di 38 chilogrammi di metano bruciato in una caldaia al cento per cento.
:::

::: esercizio Il lavoro di una combustione [medio]
Nella combustione del metano con acqua liquida le moli di gas passano da tre a una. Quanto lavoro riceve il sistema dall'atmosfera di {{pianeta}}, e quanto vale $\Delta U$?
>>> soluzione
$\Delta n_{\text{gas}} = -2$, quindi $w = +2 \times {{rt|2}} \approx +4{,}8$ kilojoule e $\Delta U = -890{,}5 + 4{,}8 \approx -885{,}7$ kilojoule per mole.
:::

## Livello avanzato {#avanzato}

::: esercizio La legge di Hess in tre passaggi [avanzato]
Dalle entalpie di combustione del carbonio ($-393{,}5$), dell'idrogeno ($-285{,}8$) e dell'etanolo ($-1366{,}8$), ricava l'entalpia di formazione dell'etanolo liquido.
>>> soluzione
$\Delta H^\circ_{\mathrm{f}} = 2(-393{,}5) + 3(-285{,}8) - (-1366{,}8) = -277{,}6$ kilojoule per mole.
:::

::: esercizio L'ossigeno dell'elettrolisi [avanzato]
Quanta energia serve, come minimo, per produrre un chilogrammo d'ossigeno scindendo acqua liquida, e a quanti kilowattora corrisponde?
>>> soluzione
Per ogni mole d'ossigeno servono due moli d'acqua, cioè 571,6 kilojoule. Un chilogrammo d'ossigeno sono 31,25 moli: $31{,}25 \times 571{,}6 \approx 17{,}9$ megajoule, cioè 4,96 kilowattora.
:::

::: esercizio Il recupero della roccia [avanzato]
Una massa di roccia con capacità termica di 158 megajoule per kelvin va riportata da 14 a 20 gradi mentre le gallerie continuano a disperdere 34 kilowatt. Con una caldaia che consegna 120 kilowatt, quanto tempo serve?
>>> soluzione
L'energia da restituire è $158 \times 6 = 948$ megajoule; la potenza netta è $120 - 34 = 86$ kilowatt, quindi servono circa 11 000 secondi, poco più di tre ore.
:::

::: esercizio La stufa e la pompa [avanzato]
Per consegnare 1500 kilowattora termici al giorno, quanta elettricità serve con resistenze, con una pompa di calore di coefficiente 3,2, e con una stufa a metano alimentata da metano prodotto con un rendimento del 55 per cento e bruciato con rendimento del 90?
>>> soluzione
Resistenze: 1500 kilowattora. Pompa: $1500/3{,}2 \approx 469$. Stufa: $1500/(0{,}55 \times 0{,}90) \approx 3030$.
:::
