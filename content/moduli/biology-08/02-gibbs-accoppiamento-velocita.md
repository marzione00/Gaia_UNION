---
id: m02
titolo: Energia di Gibbs, accoppiamento e barriere
sottotitolo: Che cosa può avvenire, come si spinge ciò che non avverrebbe, quanto in fretta
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: energia di Gibbs; reazione esoergonica; reazione endoergonica; quoziente di reazione; accoppiamento energetico; idrolisi dell'ATP; energia di attivazione; stato di transizione; legge di Arrhenius
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §6.3-6.4; P. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capp. 3, 17; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezioni L'energia di Gibbs, Accoppiare le reazioni e Velocità ed energia di attivazione
c-gr: g/9.81
---

La base delle stazioni di {{pianeta}} ospita il laboratorio di bioenergetica, dove Hélène Dubois tiene appeso alla parete un cartello con due colonne: «può» e «quanto in fretta».

Il modulo sviluppa la prima colonna e apre la seconda.

## L'energia di Gibbs {#gibbs}

Per sapere se una reazione può avvenire spontaneamente a temperatura e pressione costanti si usa l'**energia di Gibbs**, $G = H - TS$, che combina entalpia ed entropia.

Una reazione è spontanea quando l'energia di Gibbs diminuisce:

$$\Delta G = \Delta H - T\,\Delta S < 0 .$$

Una reazione con energia di Gibbs negativa si dice **esoergonica** e può fornire lavoro; una con energia positiva si dice **endoergonica** e richiede lavoro. All'equilibrio la variazione è nulla.

| Segno di ΔH | Segno di ΔS | Esito |
|---|---|---|
| negativo | positivo | spontanea a ogni temperatura |
| negativo | negativo | spontanea a bassa temperatura |
| positivo | positivo | spontanea ad alta temperatura |
| positivo | negativo | mai spontanea |

La terza riga è quella che spiega perché molte reazioni biosintetiche diventino possibili solo con l'accoppiamento: costruire una molecola complessa riduce l'entropia e richiede energia, quindi cade nella quarta riga, e serve una spinta.

## Le condizioni non standard {#nonstandard}

La variazione di energia di Gibbs dipende dalle concentrazioni.

::: legge Energia di Gibbs in condizioni non standard
$$\Delta G = \Delta G^\circ + RT \ln Q$$
dove $Q$ è il quoziente di reazione, cioè il rapporto fra il prodotto delle concentrazioni dei prodotti e quello dei reagenti, ciascuna elevata al proprio coefficiente. All'equilibrio $Q = K$ e la variazione si annulla, quindi $K = e^{-\Delta G^\circ/(RT)}$.
:::

In biochimica lo stato standard è diverso: il pH vale 7 invece di avere una concentrazione di ioni idrogeno pari a una mole per litro, e il valore corrispondente si indica con un apice in più.

L'idrolisi dell'ATP in ADP e fosfato ha energia di Gibbs standard biochimica di meno 30,5 chilojoule per mole.

Nelle cellule le concentrazioni sono lontanissime da quelle standard. Con circa cinque millimoli per litro di ATP e di fosfato e mezza millimole per litro di ADP, a trentasette gradi:

$$Q = \frac{5\times10^{-4} \times 5\times10^{-3}}{5\times10^{-3}} = 5\times10^{-4}$$

$$\Delta G = -30{,}5 + 8{,}314\times10^{-3} \times 310 \times \ln(5\times10^{-4}) = -30{,}5 - 19{,}6 = -50{,}1 \ \text{kJ/mol}$$

La cellula mantiene il rapporto fra ATP e ADP lontanissimo dall'equilibrio, e quella distanza è la riserva di energia che usa per lavorare.

Un sistema all'equilibrio è incapace di fornire lavoro, quindi la vita si riconosce anche così: molte reazioni tenute lontano dall'equilibrio, gradienti di ioni, potenziali elettrici. Quando la cellula muore, i disequilibri si dissipano.

## L'accoppiamento {#accoppiamento}

Molte reazioni utili sono endoergoniche.

La sintesi della glutammina dall'acido glutammico e dall'ammonio ha energia di Gibbs standard biochimica di più 14,2 chilojoule per mole: all'equilibrio, a venticinque gradi, il rapporto fra prodotti e reagenti varrebbe

$$K = e^{-14\,200/(8{,}314 \times 298)} = 3{,}2\times10^{-3} ,$$

e la glutammina resterebbe rarissima.

La cellula la produce **accoppiando** la reazione all'idrolisi dell'ATP. L'enzima glutammina sintetasi trasferisce prima un gruppo fosfato dall'ATP all'acido glutammico, formando un intermedio attivato, poi lo sostituisce con l'ammonio.

Il risultato netto è la somma delle due reazioni:

$$\Delta G^{\circ\prime}_{\text{tot}} = +14{,}2 - 30{,}5 = -16{,}3 \ \text{kJ/mol} ,$$

con costante di equilibrio

$$K = e^{16\,300/(8{,}314 \times 298)} = 7{,}2\times10^{2} ,$$

cioè circa settecento: quasi tutto l'acido glutammico può diventare glutammina.

L'accoppiamento richiede un meccanismo chimico che leghi davvero le due reazioni, di solito un intermedio comune come il gruppo fosfato trasferito.

Un enzima che idrolizzasse l'ATP e, separatamente, unisse l'ammonio all'acido glutammico, sprecherebbe l'energia in calore.

Questo è uno dei problemi della chimica prebiotica: per formare legami che in acqua sono sfavoriti, come quelli fra amminoacidi nei peptidi e fra nucleotidi negli acidi nucleici, servono molecole attivate che portino con sé l'energia e la cedano nella reazione stessa.

## La barriera {#barriera}

Che una reazione sia spontanea non dice nulla sulla sua velocità.

Il glucosio e l'ossigeno reagiscono liberando circa 2 870 chilojoule per mole, e lo zucchero in un barattolo dura anni senza bruciare.

Fra reagenti e prodotti c'è una barriera, l'**energia di attivazione**: per reagire, le molecole devono passare per una configurazione intermedia ad alta energia, lo **stato di transizione**, in cui i legami vecchi si rompono e quelli nuovi si formano.

La legge di Arrhenius lega la costante di velocità alla barriera:

$$k = A \, e^{-E_a/(RT)} .$$

Due conseguenze contano.

**La prima.** La velocità cresce in fretta con la temperatura. Con una barriera di cinquanta chilojoule per mole, passare da venticinque a trentacinque gradi la moltiplica per

$$e^{-\frac{50\,000}{8{,}314}\left(\frac{1}{308} - \frac{1}{298}\right)} = 1{,}93 ,$$

cioè quasi la raddoppia.

**La seconda.** Una piccola riduzione della barriera produce un'accelerazione enorme:

$$\frac{k_{\text{cat}}}{k} = e^{\Delta E_a/(RT)} .$$

| Riduzione della barriera (kJ/mol) | Fattore di accelerazione a 25 °C |
|---|---|
| 5,7 | 10 |
| 10 | 56 |
| 20 | 3,2×10³ |
| 50 | 5,8×10⁸ |
| 98 | 1,5×10¹⁷ |

L'ultima riga corrisponde all'accelerazione della orotidina monofosfato decarbossilasi, l'enzima che decarbossila un precursore dell'uracile: senza catalizzatore metà delle molecole reagirebbe in circa settantotto milioni di anni, con l'enzima ogni molecola ne trasforma quaranta al secondo.

La seconda riga della tabella merita una nota mnemonica che Dubois ripete: ogni 5,7 chilojoule per mole in meno moltiplicano la velocità per dieci, a temperatura ambiente.

## Come si legge il cartello alla parete {#cartello}

Il modulo chiude riportando il cartello della parete, perché riassume l'intero capitolo.

| Domanda | Grandezza | Che cosa la cambia | Che cosa non la cambia |
|---|---|---|---|
| può avvenire? | energia di Gibbs | concentrazioni, temperatura | catalizzatori |
| fin dove avviene? | costante di equilibrio | temperatura | catalizzatori |
| quanto in fretta? | energia di attivazione | catalizzatori, temperatura | concentrazioni di equilibrio |

La colonna di destra è quella che le classi dimenticano: un catalizzatore cambia la velocità e lascia intatto il punto di arrivo.

Questo è il contenuto del modulo seguente, e la ragione per cui gli enzimi non possono fare miracoli termodinamici.

## I numeri degli impianti della colonia {#impianti}

Dubois usa due reazioni degli impianti di {{colonia}} come esempi, perché le classi ne conoscono gli odori e i rumori.

**L'elettrolisi dell'acqua.** La reazione che separa acqua in idrogeno e ossigeno ha energia di Gibbs standard di più 237 chilojoule per mole: è endoergonica, e l'impianto la spinge con l'elettricità.

**La sintesi dell'ammoniaca.** La reazione fra azoto e idrogeno ha energia di Gibbs standard di meno 33 chilojoule per mole a venticinque gradi: è esoergonica, e l'impianto la conduce a quattrocento gradi perché a temperatura ambiente sarebbe troppo lenta.

Il secondo caso è l'esempio migliore della distinzione fra le due colonne del cartello.

| Temperatura | ΔG° (kJ/mol) | K | Velocità relativa |
|---|---|---|---|
| 25 °C | −33 | 6,1×10⁵ | 1 |
| 200 °C | −6 | 4,6 | 7,8×10³ |
| 400 °C | +23 | 1,6×10⁻² | 7,3×10⁵ |

L'ultima colonna assume una barriera di sessanta chilojoule per mole, il valore tipico per la reazione sul ferro catalitico dell'impianto.

La colonna della costante peggiora con la temperatura, quella della velocità migliora, e l'impianto lavora a quattrocento gradi perché una resa piccola ottenuta in fretta rende più di una resa grande che richiederebbe secoli.

La resa si recupera con la pressione, duecento bar nell'impianto della colonia, perché la reazione riduce il numero di moli di gas.

Il caso mostra che la scelta delle condizioni di un processo è sempre un compromesso fra le due colonne, e che nessuna delle due da sola basta a decidere.

Gli organismi risolvono lo stesso problema in modo diverso: invece di scaldare, abbassano la barriera con un enzima, e tengono la temperatura dove la termodinamica è favorevole.

La nitrogenasi, l'enzima che fissa l'azoto, lavora a temperatura ambiente e consuma sedici molecole di ATP per ogni molecola di azoto fissata, cioè paga in energia chimica quello che l'impianto paga in calore e pressione.

Il confronto quantitativo è istruttivo: sedici ATP valgono circa ottocento chilojoule per mole di azoto, mentre l'impianto industriale ne consuma circa quattrocentottanta. L'enzima è quindi meno efficiente dell'impianto in termini di energia, e lavora in condizioni che nessun impianto potrebbe sostenere.

## Perché l'accoppiamento richiede un intermedio {#intermedio}

Il punto più difficile del modulo riguarda il meccanismo, e vale la pena di svilupparlo con un esempio contabile.

Si immagini un enzima che catalizzi due reazioni nello stesso sito, senza legarle: idrolizza l'ATP quando trova ATP, e unisce ammonio e acido glutammico quando trova quei due.

Il bilancio energetico complessivo della soluzione resta lo stesso dell'accoppiamento vero, perché le energie di Gibbs si sommano comunque.

Il risultato però cambia del tutto, e la ragione è che le due reazioni raggiungono equilibri separati.

| Situazione | Equilibrio raggiunto |
|---|---|
| reazioni separate | ciascuna al proprio equilibrio: ATP idrolizzato, glutammina rarissima |
| reazioni accoppiate da un intermedio | un solo equilibrio, con la somma delle energie |

La differenza è quella fra due conti correnti separati e un conto unico: con due conti, l'uno in attivo e l'altro in passivo, nessuna somma algebrica permette di pagare.

Il meccanismo che unisce i conti è l'intermedio comune. L'acido glutammico fosforilato esiste soltanto perché l'ATP gli ha ceduto il fosfato, e cede il fosfato soltanto quando l'ammonio arriva.

Finché quell'intermedio non si forma, la cellula non ha speso nulla; una volta formato, il percorso verso il prodotto è l'unico disponibile, perché l'idrolisi diretta dell'intermedio nel sito attivo è impedita dalla geometria.

Questa condizione, che un enzima impedisca la via di fuga energeticamente più facile, è il vero lavoro della catalisi accoppiata, e il quaderno delle barriere la registra come il punto che distingue un enzima da un catalizzatore qualunque.

## Che cosa succede alla costante con la temperatura {#vantHoff}

La costante di equilibrio dipende dalla temperatura, e la dipendenza si ricava dalla definizione dell'energia di Gibbs.

$$\ln K = -\frac{\Delta H^\circ}{RT} + \frac{\Delta S^\circ}{R}$$

La relazione, nota come equazione di van 't Hoff, dice che il logaritmo della costante è lineare nell'inverso della temperatura, con pendenza data dall'entalpia.

| Segno di ΔH° | Effetto di un aumento di temperatura |
|---|---|
| negativo, reazione esotermica | la costante diminuisce |
| positivo, reazione endotermica | la costante aumenta |
| nullo | la costante resta invariata |

La prima riga è quella che spiega il comportamento della sintesi dell'ammoniaca e di quasi tutte le reazioni di sintesi industriale: scaldare accelera e peggiora la resa.

Il conto per l'ammoniaca, con entalpia di meno 92 chilojoule per mole:

$$\ln \frac{K_{673}}{K_{298}} = -\frac{-92\,000}{8{,}314}\left(\frac{1}{673} - \frac{1}{298}\right) = -20{,}7 ,$$

quindi la costante cala di un fattore $e^{20{,}7} = 9{,}8\times10^{8}$ passando da venticinque a quattrocento gradi.

Il valore spiega da solo perché l'impianto lavori a duecento bar: la pressione recupera parte di quello che la temperatura toglie.

Per le reazioni biologiche l'effetto conta meno, perché l'intervallo di temperatura è ristretto, e conta invece moltissimo per le reazioni dell'ambiente.

La metanogenesi, con entalpia di meno 165 chilojoule per mole, ha una costante che fra zero e cento gradi cala di oltre otto ordini di grandezza, e questa è una delle ragioni per cui i metanogeni prosperano al freddo.

## Domande {#esercizi}

::: esercizio La costante dall'energia [base]
Una reazione ha energia di Gibbs standard di meno 20 kJ/mol a 25 gradi. Quale costante di equilibrio?
>>> soluzione
$K = e^{20\,000/(8{,}314 \times 298)} = 3{,}2\times10^{3}$.
:::

::: esercizio L'accoppiamento che basta [medio]
Una reazione endoergonica ha energia di Gibbs standard di più 25 kJ/mol. Basta l'idrolisi di una molecola di ATP a renderla spontanea in condizioni standard biochimiche?
>>> soluzione
La somma vale $+25 - 30{,}5 = -5{,}5$ kJ/mol, quindi sì, con una costante di equilibrio di circa 9,2. Il margine è però piccolo, e in condizioni cellulari reali l'idrolisi dell'ATP fornisce circa 50 kJ/mol, quindi la reazione procede largamente.
:::

::: esercizio La barriera dall'accelerazione [avanzato]
Un catalizzatore minerale accelera una reazione di 4 000 volte a 100 gradi. Di quanto abbassa la barriera, e che cosa si può dire del confronto con un enzima?
>>> soluzione
$\Delta E_a = RT \ln 4\,000 = 8{,}314 \times 373 \times 8{,}29 = 25{,}7$ kilojoule per mole. Il valore è modesto rispetto ai 98 chilojoule per mole della decarbossilasi, e la differenza misura quanto un sito attivo proteico faccia di più di una superficie minerale: lega il substrato in una geometria precisa, stabilizza le cariche dello stato di transizione e esclude l'acqua.
:::
