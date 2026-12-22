---
id: m02
titolo: Misurare il calore di una reazione
sottotitolo: Il calorimetro a pressione costante e la bomba calorimetrica del laboratorio della stazione di {{pianeta}}, la costante dello strumento che va determinata prima di ogni campagna di misure, il passaggio dal calore misurato all'entalpia per mole e le due correzioni che separano un numero grezzo da un numero utilizzabile
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: calorimetro a pressione costante; bomba calorimetrica; capacità termica e calore specifico; entalpia e variazione di entalpia; primo principio della termodinamica; reazioni esotermiche ed endotermiche
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 2; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 2C; IUPAC, Compendium of Chemical Terminology (Gold Book), voci «calorimeter» e «enthalpy of combustion»; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «Il calorimetro a pressione costante» e «La bomba calorimetrica»
c-rt: 8.314*T/1000
---
## Il laboratorio della stazione {#laboratorio}

La stazione meteorologica di {{pianeta}}, a un'ora di galleria da {{colonia}}, ospita il laboratorio di calorimetria di Kiran Mehta, perché lì la temperatura dell'ambiente è la più stabile della colonia. Due strumenti occupano il banco: un calorimetro a tazza, che misura il calore delle reazioni in soluzione, e una bomba calorimetrica, che misura quello delle combustioni. Il principio è lo stesso per tutti e due, e Kiran lo enuncia in una frase: si fa avvenire la reazione dentro una massa nota di materia, e si misura di quanto quella materia si scalda.

## Il calorimetro a pressione costante {#tazza}

Il calorimetro più semplice è un recipiente isolato, aperto all'aria, con un termometro e un agitatore: nei laboratori scolastici si fa con due bicchieri di polistirolo infilati uno nell'altro, e per questo si chiama calorimetro a tazza. Essendo aperto, lavora a pressione costante, e quindi il calore che misura è direttamente la variazione di entalpia:

$$\Delta H = q_p = -\,m\,c\,\Delta T ,$$

dove $m$ e $c$ sono la massa e il calore specifico della soluzione e $\Delta T$ la variazione di temperatura misurata. Il segno meno traduce la convenzione: se la soluzione si scalda, il calore è uscito dalle sostanze che reagiscono, e la loro entalpia è diminuita.

Kiran mostra una misura. Cinquanta millilitri d'acido cloridrico 1,00 molare e cinquanta d'idrossido di sodio 1,00 molare, entrambi a 18,0 gradi, vengono versati insieme nella tazza. La temperatura sale a 24,6 gradi. La soluzione pesa circa cento grammi e si può trattare come acqua, con calore specifico 4,186: il calore assorbito dalla soluzione è $100 \times 4{,}186 \times 6{,}6 \approx 2760$ joule, e la reazione ne ha ceduti altrettanti.

Le moli d'acqua formate sono 0,0500, quindi

$$\Delta H = -\frac{2760}{0{,}0500} \approx -55\,000\ \text{joule per mole},$$

cioè circa 55 kilojoule per mole. Il valore di tabella per la neutralizzazione di un acido forte con una base forte è $-57{,}3$ kilojoule per mole: la misura è bassa del quattro per cento, e il motivo è la prima delle due correzioni.

::: figura libro-tazza
{"w":640,"h":270,"items":[{"t":"poly","pts":[[200,80],[230,250],[410,250],[440,80]],"c":"muted","w":2},{"t":"poly","pts":[[215,90],[242,238],[398,238],[425,90]],"c":"ax","w":2},{"t":"poly","pts":[[223,135],[247,225],[393,225],[417,135]],"close":true,"fill":true,"c":"body"},{"t":"rect","p":[190,64,260,18],"c":"muted","r":3},{"t":"line","p":[275,30,275,200],"c":"force4","w":3},{"t":"circle","p":[275,204,6],"c":"force4"},{"t":"line","p":[375,40,375,190],"c":"ax","w":2},{"t":"line","p":[355,190,395,190],"c":"ax","w":2.4},{"t":"text","p":[263,40],"s":"termometro","c":"force4","size":12,"a":"end"},{"t":"text","p":[383,44],"s":"agitatore","c":"ax","size":12,"a":"start"},{"t":"text","p":[460,72],"s":"coperchio","c":"muted","size":12,"a":"start"},{"t":"text","p":[460,120],"s":"due bicchieri di polistirene","c":"muted","size":12,"a":"start"},{"t":"text","p":[325,165],"s":"soluzione","c":"ax","size":13}]}
---
Il calorimetro a pressione costante. La reazione avviene in soluzione acquosa dentro due bicchieri isolanti; un termometro registra la temperatura, un agitatore la rende uniforme. Il coperchio non è a tenuta, e la pressione resta quella atmosferica.
:::

## La costante del calorimetro {#costante}

Il calorimetro stesso si scalda. Il bicchiere, il termometro e l'agitatore assorbono una parte del calore, che non compare nel conto fatto sulla sola soluzione. La loro capacità termica complessiva si chiama costante del calorimetro, $C_{\text{cal}}$, e va misurata prima delle campagne di misura, mescolando due masse d'acqua a temperature diverse e verificando di quanto la temperatura finale si discosti dalla media pesata.

Per il calorimetro della stazione la costante vale 15 joule per kelvin. Il conto corretto diventa

$$q = (m\,c + C_{\text{cal}})\,\Delta T = (418{,}6 + 15) \times 6{,}6 \approx 2860\ \text{joule},$$

e l'entalpia di neutralizzazione risulta $-57$ kilojoule per mole, in accordo con la tabella. Kiran insiste sul punto perché è la differenza fra un esercizio e una misura: il valore grezzo non è sbagliato, è incompleto.

La seconda correzione riguarda le perdite verso l'ambiente. Anche il calorimetro meglio isolato scambia calore con l'aria, e la temperatura, dopo il massimo, comincia a scendere. Per questo la temperatura finale si ottiene estrapolando la curva di raffreddamento indietro fino all'istante del mescolamento, invece di leggere il valore più alto raggiunto.

## Una misura endotermica {#endotermica}

Non tutte le misure vedono la temperatura salire. Kiran scioglie 5,00 grammi di nitrato d'ammonio in cento millilitri d'acqua: la temperatura scende di 3,6 gradi. Le moli sono $5{,}00/80{,}04 = 0{,}0625$, e il calore assorbito dalla reazione è

$$q = (105 \times 4{,}186 + 15) \times 3{,}6 \approx 1640\ \text{joule},$$

cioè $+26$ kilojoule per mole: un valore vicino ai 25,7 delle tabelle. La soluzione si raffredda perché l'energia necessaria a separare gli ioni del reticolo supera quella liberata dalla loro idratazione, e la differenza viene presa dall'acqua stessa. È la reazione dell'impacco freddo della cassetta di pronto soccorso.

## La bomba calorimetrica {#bomba}

Le combustioni richiedono un recipiente chiuso e resistente, perché avvengono in fretta e con un eccesso d'ossigeno a pressione alta. La bomba calorimetrica è un cilindro d'acciaio in cui il campione, in un crogiolo, viene acceso elettricamente con un filo di cotone; il cilindro è immerso in una massa d'acqua nota, dentro un involucro isolato, e un termometro di precisione ne segue la temperatura.

La differenza importante è il volume costante. A volume costante non c'è lavoro di espansione, e il calore misurato è la variazione di energia interna:

$$q_V = \Delta U .$$

Per passare all'entalpia, che è la grandezza tabulata, si usa la relazione del capitolo precedente, $\Delta H = \Delta U + \Delta n_{\text{gas}} RT$, dove alla temperatura del laboratorio di {{pianeta}} il termine $RT$ vale {{rt|2}} kilojoule per mole di gas.

Nella bomba non si calcola la capacità termica sommando quelle dell'acqua, dell'acciaio e degli accessori: si misura in blocco, bruciando una sostanza di riferimento. Lo standard è l'acido benzoico, la cui combustione libera 26,43 kilojoule per grammo. Kiran ne brucia un grammo e la temperatura sale di 2,59 gradi: la capacità termica dell'intero strumento è

$$C = \frac{26{,}43}{2{,}59} \approx 10{,}2\ \text{kilojoule per kelvin}.$$

Da quel momento ogni misura è una moltiplicazione. Bruciando 1,50 grammi di zucchero delle serre la temperatura sale di 2,43 gradi, cioè $2{,}43 \times 10{,}2 = 24{,}8$ kilojoule, pari a 16,5 kilojoule per grammo: il potere calorifico degli zuccheri, che in dietetica si esprime come quattro chilocalorie per grammo.

::: figura libro-bomba
{"w":640,"h":280,"items":[{"t":"rect","p":[150,50,340,215],"c":"muted","r":8},{"t":"rect","p":[180,80,280,170],"c":"body","r":4},{"t":"rect","p":[270,140,100,90],"c":"muted","r":12},{"t":"line","p":[300,80,300,150],"c":"ax","w":1.6},{"t":"line","p":[340,80,340,150],"c":"ax","w":1.6},{"t":"line","p":[300,180,340,180],"c":"force4","w":2},{"t":"circle","p":[320,200,7],"c":"force"},{"t":"line","p":[220,30,220,200],"c":"force4","w":3},{"t":"circle","p":[220,204,6],"c":"force4"},{"t":"line","p":[420,30,420,215],"c":"ax","w":2},{"t":"line","p":[402,215,438,215],"c":"ax","w":2.4},{"t":"text","p":[212,40],"s":"termometro","c":"force4","size":12,"a":"end"},{"t":"text","p":[428,40],"s":"agitatore","c":"ax","size":12,"a":"start"},{"t":"text","p":[320,40],"s":"fili di accensione","c":"ax","size":12},{"t":"text","p":[505,110],"s":"acqua","c":"force2","size":12,"a":"start"},{"t":"line","p":[460,106,500,106],"c":"force2","w":1.2},{"t":"text","p":[505,170],"s":"bomba d'acciaio","c":"muted","size":12,"a":"start"},{"t":"line","p":[370,166,500,166],"c":"muted","w":1.2},{"t":"text","p":[505,215],"s":"campione e O₂","c":"force","size":12,"a":"start"},{"t":"line","p":[330,206,500,210],"c":"force","w":1.2},{"t":"text","p":[505,255],"s":"camicia isolante","c":"muted","size":12,"a":"start"},{"t":"line","p":[490,250,500,252],"c":"muted","w":1.2}]}
---
Schema della bomba calorimetrica. La combustione avviene nel recipiente d'acciaio chiuso, a volume costante; il calore passa all'acqua circostante, la cui temperatura viene misurata con precisione di millesimi di grado.
:::

## Le correzioni della bomba {#correzioni}

Anche la bomba ha le sue correzioni, e Kiran le elenca perché compaiono in ogni relazione seria. Il filo d'accensione brucia e libera una piccola quantità di calore, da sottrarre. L'azoto eventualmente presente nell'ossigeno forma tracce di acido nitrico, con un contributo da correggere mediante la titolazione dell'acqua di lavaggio della bomba. Il campione deve bruciare completamente, e un residuo di fuliggine nel crogiolo invalida la misura. Infine il calore scambiato con l'ambiente durante i minuti della misura va corretto con l'estrapolazione delle curve, come nel calorimetro a tazza.

## Perché la neutralizzazione dà sempre lo stesso numero {#sempre}

Tiago Ferreira porta in laboratorio una domanda della classe: perché l'entalpia di neutralizzazione di un acido forte con una base forte vale 57,3 kilojoule per mole qualunque acido e qualunque base si usino? Con acido cloridrico e idrossido di sodio, con acido nitrico e idrossido di potassio, con acido cloridrico e idrossido di potassio, il numero è lo stesso entro il mezzo per cento.

Kiran risponde scrivendo l'equazione ionica netta. In soluzione gli acidi forti e le basi forti sono dissociati del tutto, e gli ioni cloruro, nitrato, sodio e potassio restano spettatori: la sola reazione che avviene è

$$\mathrm{H^+(aq) + OH^-(aq) \longrightarrow H_2O(l)} .$$

Un'unica reazione, un unico valore d'entalpia. La misura calorimetrica, in questo caso, prova che gli ioni spettatori restano fuori dalla reazione; se partecipassero, il numero cambierebbe da una coppia all'altra.

La verifica si completa con il caso opposto. Con un acido debole, come l'acido acetico, la neutralizzazione libera meno calore, intorno a 55 kilojoule per mole: la differenza serve a dissociare le molecole di acido che in soluzione erano ancora intere, un processo endotermico. Dal confronto fra i due numeri si può quindi ricavare l'entalpia di dissociazione dell'acido debole, che nessuno strumento misura direttamente. È il primo esempio, in questi moduli, della strada che il capitolo successivo generalizzerà con la legge di Hess: ricavare un'entalpia inaccessibile dalla differenza fra due misurabili.

## Quale strumento per quale misura {#quale}

| Grandezza | Tazza | Bomba |
|---|---|---|
| condizione | pressione costante | volume costante |
| misura direttamente | $\Delta H$ | $\Delta U$ |
| adatta a | reazioni in soluzione, dissoluzioni, neutralizzazioni | combustioni, alimenti, combustibili |
| costante dello strumento | piccola, da misurare | grande, da misurare con uno standard |
| ordine del calore misurato | da decine a centinaia di joule | da kilojoule a decine di kilojoule |

La scelta dipende dalla reazione. Una neutralizzazione nella bomba sarebbe impossibile da accendere e da controllare; una combustione nella tazza non avverrebbe affatto, perché l'aria di {{pianeta}} è priva d'ossigeno. In entrambi i casi il numero che esce dal laboratorio è lo stesso tipo di numero: joule per mole, pronto per entrare nei calcoli del capitolo successivo.

## Quanto è precisa una misura calorimetrica {#precisione}

L'ultima domanda della classe riguarda l'incertezza. Kiran la scompone nei suoi termini. Il termometro della tazza legge il decimo di grado, e su una variazione di sei gradi vale l'1,5 per cento; quello della bomba legge il millesimo, e su tre gradi vale lo 0,03. La massa della soluzione, misurata con un cilindro graduato, porta un uno per cento; pesata sulla bilancia, meno di un decimo. La costante del calorimetro è nota al cinque per cento nella tazza e all'uno per cento nella bomba, dove si misura con uno standard.

Sommando i contributi, una misura con la tazza vale qualche per cento, una con la bomba qualche parte per mille. È la ragione per cui i valori tabulati delle entalpie di combustione hanno quattro cifre e quelli delle entalpie di soluzione ne hanno tre, e per cui la classe, con la tazza della scuola, deve considerare un buon risultato un accordo entro il cinque per cento.

## Che cosa serve ricordare {#ricordare}

La misura calorimetrica è una moltiplicazione fra una capacità termica e una variazione di temperatura, seguita da una divisione per le moli. Le due insidie sono la capacità termica dello strumento, che va misurata e non stimata, e lo scambio con l'ambiente, che si corregge estrapolando. A pressione costante si ottiene l'entalpia, a volume costante l'energia interna, e il passaggio fra le due richiede soltanto il numero di moli di gas che compaiono o scompaiono.

## Domande {#esercizi}

::: esercizio La neutralizzazione [medio]
In una tazza con costante 20 joule per kelvin si mescolano 60 millilitri d'acido e 60 di base, entrambi 1,00 molari, e la temperatura sale di 6,4 gradi. Quanto vale l'entalpia di neutralizzazione per mole d'acqua formata?
>>> soluzione
$q = (120 \times 4{,}186 + 20) \times 6{,}4 \approx 3340$ joule per 0,0600 moli: circa $-55{,}7$ kilojoule per mole.
:::

::: esercizio La bomba tarata [medio]
Una bomba con capacità termica di 9,80 kilojoule per kelvin brucia 0,850 grammi di un combustibile e la temperatura sale di 3,55 gradi. Qual è il potere calorifico del combustibile?
>>> soluzione
$3{,}55 \times 9{,}80 = 34{,}8$ kilojoule, cioè $34{,}8/0{,}850 \approx 40{,}9$ kilojoule per grammo.
:::

::: esercizio La dissoluzione endotermica [medio]
In una tazza con costante 18 joule per kelvin si sciolgono 4,00 grammi di nitrato d'ammonio, massa molare 80,04, in cento millilitri d'acqua, e la temperatura scende di 2,9 gradi. Quale entalpia di soluzione si ottiene per mole? Il risultato è coerente con il valore di tabella di 25,7 kilojoule per mole?
>>> soluzione
Le moli sono 0,0500; il calore assorbito è $(104 \times 4{,}186 + 18) \times 2{,}9 \approx 1310$ joule, cioè $+26{,}2$ kilojoule per mole. È coerente entro il due per cento.
:::
