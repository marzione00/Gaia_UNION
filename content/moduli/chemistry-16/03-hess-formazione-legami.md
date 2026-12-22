---
id: m03
titolo: Calcolare un calore che nessuno ha misurato
sottotitolo: La legge di Hess e le sue tre applicazioni nell'avamposto di {{pianeta}}: sommare reazioni per ottenerne una terza, calcolare un'entalpia di reazione dalle entalpie standard di formazione, stimarla dalle energie di legame, e il confronto fra i poteri calorifici dei combustibili che la colonia può produrre
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: legge di Hess; entalpie standard di formazione; entalpie di legame; potere calorifico dei combustibili; entalpia e variazione di entalpia; entalpia dei cambiamenti di stato
fonti: G. H. Hess, Thermochemische Untersuchungen, Annalen der Physik und Chemie 50 (1840) 385-404; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998; J. D. Cox, D. D. Wagman, V. A. Medvedev, CODATA Key Values for Thermodynamics, Hemisphere, 1989; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «La legge di Hess», «Le entalpie standard di formazione» ed «Entalpie di legame»
---
## Il problema dell'avamposto {#problema}

L'avamposto che presidia il giacimento a est di {{colonia}} brucia monossido di carbonio in una stufa catalitica, perché il monossido è il sottoprodotto di un processo dell'impianto e costa meno del metano. Eleni Vasilakis, che decide i combustibili, vuole sapere quanta energia libera la formazione del monossido a partire dal carbonio, perché quel numero le serve per il bilancio complessivo del processo. Il guaio è che quella reazione sfugge alla misura diretta. Bruciando carbonio in poco ossigeno si ottiene sempre una miscela di monossido e diossido, e nessun calorimetro sa separare i due contributi.

Kiran Mehta le risponde che il numero si calcola, e che la strada fu aperta nel 1840 da un chimico russo di nome German Henri Hess.

## La legge di Hess {#hess}

Hess, studiando i calori di neutralizzazione e di diluizione, osservò che il calore complessivo di una trasformazione è lo stesso sia che avvenga in un solo passaggio sia che avvenga in più passaggi successivi. In linguaggio moderno:

> la variazione di entalpia di una reazione è la somma delle variazioni di entalpia dei passaggi in cui la si può scomporre, qualunque sia il cammino scelto.

La legge discende da una proprietà già vista: l'entalpia è una funzione di stato, e la sua variazione dipende soltanto dallo stato iniziale e da quello finale. Hess la stabilì sperimentalmente quasi trent'anni prima che il primo principio fosse formulato in modo generale, ed è un esempio di legge scoperta dalla misura prima che dalla teoria.

Le conseguenze operative sono tre. Un'equazione si può invertire, cambiando il segno della sua entalpia. Si può moltiplicare per un numero, moltiplicando l'entalpia per lo stesso numero. Due equazioni si possono sommare, sommando le entalpie.

## Prima applicazione: sommare reazioni {#sommare}

Il problema di Eleni si risolve con due misure che il calorimetro sa fare. La combustione completa del carbonio dà

$$\mathrm{C(s) + O_2 \longrightarrow CO_2} \qquad \Delta H = -393{,}5\ \text{kJ mol}^{-1} ,$$

e la combustione del monossido, che brucia pulito in ossigeno, dà

$$\mathrm{CO + \tfrac{1}{2}\,O_2 \longrightarrow CO_2} \qquad \Delta H = -283{,}0\ \text{kJ mol}^{-1} .$$

La reazione cercata, $\mathrm{C(s) + \tfrac{1}{2}O_2 \rightarrow CO}$, si ottiene sommando la prima con l'inversa della seconda:

$$\Delta H = -393{,}5 - (-283{,}0) = -110{,}5\ \text{kJ mol}^{-1} .$$

Il numero che nessun calorimetro poteva dare esce da una sottrazione. Eleni ne ricava subito la conseguenza pratica: bruciare carbonio fino a monossido libera appena un quarto dell'energia della combustione completa, e il monossido conserva i tre quarti restanti. Come combustibile vale poco per chilogrammo, perché è una molecola pesante già in parte ossidata, e la stufa dell'avamposto ha senso solo perché quel gas sarebbe altrimenti uno scarto.

## Seconda applicazione: le entalpie di formazione {#formazione}

Sommare reazioni caso per caso è faticoso, e i chimici hanno trovato un modo per farlo una volta per tutte. L'**entalpia standard di formazione** $\Delta H^\circ_{\mathrm{f}}$ di un composto è la variazione di entalpia della reazione che lo forma, nello stato standard, a partire dagli elementi nei loro stati più stabili. Per definizione, l'entalpia di formazione di un elemento nel suo stato più stabile vale zero.

Da queste grandezze l'entalpia di qualunque reazione si ottiene con una sola formula:

$$\Delta H^\circ = \sum \Delta H^\circ_{\mathrm{f}}(\text{prodotti}) - \sum \Delta H^\circ_{\mathrm{f}}(\text{reagenti}) ,$$

ciascuna moltiplicata per il proprio coefficiente. È la legge di Hess applicata a un cammino immaginario che passa dagli elementi: si scompongono i reagenti nei loro elementi, e con quegli elementi si costruiscono i prodotti.

| Sostanza | $\Delta H^\circ_{\mathrm{f}}$ (kJ mol⁻¹) |
|---|---|
| $\mathrm{CO_2}$ gas | −393,5 |
| $\mathrm{H_2O}$ liquida | −285,8 |
| $\mathrm{H_2O}$ gas | −241,8 |
| $\mathrm{CO}$ gas | −110,5 |
| $\mathrm{CH_4}$ gas | −74,6 |
| $\mathrm{C_2H_2}$ gas | +227,4 |
| $\mathrm{C_2H_5OH}$ liquido | −277,6 |
| $\mathrm{CaO}$ solido | −635,1 |
| $\mathrm{CaCO_3}$ solido | −1207,6 |
| $\mathrm{Fe_2O_3}$ solido | −824,2 |

Kiran applica la formula alla combustione del metano. I prodotti sono una mole d'anidride carbonica e due d'acqua liquida, i reagenti una mole di metano e due d'ossigeno, che vale zero:

$$\Delta H^\circ = [-393{,}5 + 2(-285{,}8)] - (-74{,}6) = -890{,}5\ \text{kJ mol}^{-1} ,$$

il valore usato nel primo capitolo. Poi la applica alla decomposizione del calcare, che la colonia usa per produrre calce:

$$\mathrm{CaCO_3 \rightarrow CaO + CO_2} \qquad \Delta H^\circ = -635{,}1 - 393{,}5 + 1207{,}6 = +179{,}0\ \text{kJ mol}^{-1} ,$$

fortemente endotermica, come conferma il consumo del forno della calce.

Gli studenti notano il segno positivo dell'acetilene, che è una delle poche sostanze con entalpia di formazione maggiore di zero: formarla dagli elementi richiede energia, e quella energia resta immagazzinata nella molecola, che la restituisce bruciando.

::: figura libro-formazione
{"w":640,"h":290,"items":[{"t":"arrow","p":[40,270,40,25],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,30],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,60,330,60],"c":"ax","w":2.6},{"t":"text","p":[338,65],"s":"C(grafite) + 2 H₂(g) + 2 O₂(g)   (H = 0)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,76.4582,250,76.4582],"c":"ax","w":2.6},{"t":"text","p":[258,81.4582],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,272.322,330,272.322],"c":"ax","w":2.6},{"t":"text","p":[338,277.322],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[200,63,200,73.4582],"c":"force2","w":2,"head":6},{"t":"text","p":[188,72],"s":"−74,8","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[300,64,300,268.322],"c":"force3","w":2.4,"head":9},{"t":"text","p":[308,206.2],"s":"−393,5 + 2(−285,8) = −965,1","c":"force3","size":12,"a":"start"},{"t":"arrow","p":[140,80.4582,140,268.322],"c":"force4","w":2.4,"head":9},{"t":"text","p":[148,174.4],"s":"ΔH° = −890,3 kJ","c":"force4","size":13,"a":"start"}]}
---
Il calcolo dell'entalpia di combustione del metano passando per gli elementi. Il livello zero è quello degli elementi nelle forme di riferimento; il metano si trova $74{,}8\un{kJ}$ più in basso, i prodotti $965{,}1\un{kJ}$ più in basso. La differenza è l'entalpia di reazione.
:::

## Lo stato conta {#stato}

La tabella elenca l'acqua due volte, liquida e gassosa, con una differenza di 44 kilojoule per mole: è l'entalpia di vaporizzazione. La distinzione produce i due poteri calorifici dei combustibili. Il potere calorifico superiore conta l'acqua prodotta come liquida, cioè include il calore che si recupera condensando il vapore; quello inferiore la conta come vapore, perché nelle caldaie comuni il vapore esce dal camino. Per il metano i due valori differiscono del dieci per cento, e confondere l'uno con l'altro è l'errore più frequente nei conti sui combustibili.

Nelle caldaie di {{colonia}} il vapore viene condensato di proposito, perché l'acqua recuperata rientra nel ciclo dell'elettrolizzatore insieme al suo calore: la caldaia è, insieme, una fonte di energia e una fonte d'acqua.

## Terza applicazione: le energie di legame {#legami}

Quando le entalpie di formazione mancano, come per un composto appena sintetizzato, resta una stima. Rompere un legame richiede energia, formarne uno ne libera, e per ogni tipo di legame esiste un valore medio tabulato, ricavato da molte molecole diverse. L'entalpia di reazione si stima allora come

$$\Delta H \approx \sum E(\text{legami rotti}) - \sum E(\text{legami formati}) .$$

Kiran avverte subito che si tratta di una stima: le energie di legame sono medie, e il valore di un legame carbonio-idrogeno cambia di qualche decina di kilojoule a seconda della molecola che lo contiene. Applicata alla combustione del metano, la stima dà un risultato che si discosta di alcune decine di kilojoule dal valore esatto, perché usa medie e trascura gli stati di aggregazione. Serve per capire perché una reazione è esotermica, più che per calcolare quanto.

La regola generale che se ne ricava è utile: una reazione è esotermica quando i legami che si formano sono complessivamente più forti di quelli che si rompono. Le combustioni liberano molta energia perché i legami dell'anidride carbonica e dell'acqua sono fra i più forti della chimica del carbonio.

::: figura libro-legami
{"w":640,"h":295,"items":[{"t":"arrow","p":[40,280,40,15],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,22],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,55.3,380,55.3],"c":"ax","w":2.6},{"t":"text","p":[388,60.3],"s":"C(g) + 4 H(g) + 4 O(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,220.3,220,220.3],"c":"ax","w":2.6},{"t":"text","p":[228,225.3],"s":"CH₄ + 2 O₂","c":"ax","size":12,"a":"start"},{"t":"line","p":[240,270,380,270],"c":"ax","w":2.6},{"t":"text","p":[388,275],"s":"CO₂ + 2 H₂O(g)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[120,216.3,120,59.3],"c":"force2","w":2.4,"head":9},{"t":"text","p":[112,137.8],"s":"+2660","c":"force2","size":12,"a":"end"},{"t":"text","p":[112,153.8],"s":"legami rotti","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[330,59.3,330,266],"c":"force4","w":2.4,"head":9},{"t":"text","p":[338,162.7],"s":"−3463","c":"force4","size":12,"a":"start"},{"t":"text","p":[338,178.7],"s":"legami formati","c":"muted","size":11,"a":"start"},{"t":"arrow","p":[200,224.3,200,266],"c":"force3","w":2,"head":7},{"t":"text","p":[208,263.1],"s":"−802","c":"force3","size":12,"a":"start"}]}
---
La combustione del metano scomposta in due passaggi immaginari: la rottura di tutti i legami dei reagenti, fino agli atomi gassosi, e la formazione dei legami dei prodotti. I valori in kilojoule si riferiscono alla reazione con acqua allo stato di vapore.
:::

## I combustibili della colonia {#combustibili}

Eleni mette in tabella i candidati, con il potere calorifico calcolato dalle entalpie di formazione e riferito alla massa, che è ciò che conta quando un combustibile va trasportato.

| Combustibile | $\Delta H$ di combustione (kJ mol⁻¹) | Per grammo (kJ) |
|---|---|---|
| idrogeno, acqua liquida | −285,8 | 141,8 |
| metano | −890,5 | 55,5 |
| etanolo | −1366,8 | 29,7 |
| acetilene | −1300,2 | 49,9 |
| monossido di carbonio | −283,0 | 10,1 |

L'idrogeno vince per massa di un fattore due e mezzo, e perde per volume, perché a parità di pressione occupa molto più spazio e richiede serbatoi pesanti: il conto per unità di massa, nelle applicazioni reali, va sempre accompagnato da quello per unità di volume del serbatoio pieno. Il metano è il compromesso che la colonia ha scelto, perché si produce dall'anidride carbonica dell'aria e si liquefa senza difficoltà eccessive. L'etanolo rende meno per grammo perché contiene già un atomo d'ossigeno, cioè è parzialmente ossidato, ed è lo stesso motivo per cui il monossido di carbonio sta in fondo alla tabella.

## Un cammino immaginario {#cammino}

Tiago chiede perché la formula con le entalpie di formazione funzioni, visto che nessuna reazione passa davvero per gli elementi liberi. Kiran disegna alla lavagna il diagramma che si usa per spiegarlo: in basso i reagenti, in alto gli elementi separati, in basso a destra i prodotti. Dai reagenti agli elementi la variazione d'entalpia è l'opposto della somma delle loro entalpie di formazione; dagli elementi ai prodotti è la somma delle entalpie di formazione dei prodotti. La somma dei due tratti dà il tratto diretto dai reagenti ai prodotti.

Il cammino per gli elementi è immaginario, e questo non toglie nulla al risultato, perché l'entalpia è una funzione di stato e la sua variazione dipende soltanto dagli estremi. È la stessa ragione per cui si può calcolare il dislivello fra due punti sommando i dislivelli di un percorso qualsiasi che li unisca, anche di un percorso che nessuno ha mai fatto. L'analogia del sentiero, nel modulo della grotta, torna proprio su questo.

Gli studenti provano il diagramma sulla reazione del forno della calce e ritrovano i 179 kilojoule. Kiran fa notare un dettaglio che conviene fissare: nella formula le entalpie vanno moltiplicate per i coefficienti, e dimenticare il due davanti all'acqua nella combustione del metano porta a un errore di 286 kilojoule, cioè a un terzo del valore.

## Che cosa serve ricordare {#ricordare}

La legge di Hess permette di calcolare l'entalpia di una reazione combinando reazioni note, e le entalpie standard di formazione sono la tabulazione che rende quel calcolo una sottrazione. Le energie di legame danno una stima quando le tabelle tacciono. Lo stato fisico dei prodotti cambia il risultato, e nei combustibili produce la distinzione fra potere calorifico superiore e inferiore. Un combustibile già parzialmente ossidato rende meno per grammo: la tabella dei poteri calorifici è, letta al contrario, una misura di quanto ossigeno ciascuna molecola ha ancora da prendere.

## Domande {#esercizi}

::: esercizio La legge di Hess [avanzato]
Dalle entalpie di combustione del carbonio ($-393{,}5$) e dell'idrogeno ($-285{,}8$) e da quella del metano ($-890{,}5$), ricava l'entalpia di formazione del metano.
>>> soluzione
$\Delta H^\circ_{\mathrm{f}} = -393{,}5 + 2(-285{,}8) - (-890{,}5) = -74{,}6$ kilojoule per mole.
:::

::: esercizio La calce dell'avamposto [avanzato]
Quanta energia serve per decomporre una tonnellata di calcare, con $\Delta H = +179{,}0$ kilojoule per mole?
>>> soluzione
Una tonnellata è $10^6/100{,}09 = 9991$ moli: servono $1{,}79 \times 10^6$ kilojoule, cioè 1,79 gigajoule, circa 497 kilowattora.
:::

::: esercizio Il combustibile per volume [avanzato]
L'idrogeno libera 141,8 megajoule per chilogrammo e il metano 55,5. Confrontali per unità di volume, sapendo che in una bombola a duecento bar e alla temperatura di {{pianeta}} stanno circa 16 chilogrammi d'idrogeno e 128 di metano per metro cubo. Quale combustibile conviene se il vincolo è il volume del serbatoio?
>>> soluzione
L'idrogeno dà $16 \times 141{,}8 \approx 2270$ megajoule al metro cubo, il metano $128 \times 55{,}5 \approx 7100$: per volume il metano rende più del triplo, mentre per massa l'idrogeno rende due volte e mezzo tanto.
:::
