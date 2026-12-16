---
id: m10
titolo: Il forno da calce che non cuoceva
sottotitolo: Un equilibrio eterogeneo contro l'aria del pianeta
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: equilibrio eterogeneo; costante in pressione; quoziente di reazione; costante di equilibrio; energia di Gibbs standard di reazione
fonti: R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 15-3 e 13-5; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voci «CaCO3» e «CaO»; R. S. Boynton, Chemistry and Technology of Lime and Limestone, 2ª edizione, Wiley, 1980, capitolo 7; Libro della galassia, capitolo «Equilibrio chimico», sezione «Equilibri eterogenei»
c-pco2: pBar*co2
---

## Il problema {#problema}

La calce serve a {{colonia}} per le malte, per correggere il pH dei terreni e per catturare l'anidride carbonica in eccesso nei moduli abitativi. Si ottiene scaldando il carbonato di calcio, che sull'altopiano abbonda:

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)} .$$

Il primo forno fu costruito copiando un progetto terrestre, con una camera chiusa riscaldata a 900 gradi. Dopo otto ore di cottura il materiale estratto era carbonato, praticamente immutato. La temperatura era quella giusta, il combustibile era stato consumato, e la reazione non era avvenuta.

## La diagnosi {#diagnosi}

Núria Bastida fu chiamata e fece un conto che occupa mezza pagina del registro.

La costante di equilibrio della reazione, trattandosi di due solidi puri e un gas, vale $K_p = p_{\mathrm{CO_2}}$, cioè la pressione di anidride carbonica all'equilibrio. Dalle tabelle termodinamiche, l'energia di Gibbs standard della reazione a 298 kelvin vale più 130,4 kilojoule per mole, con un'entalpia di più 178,3 e un'entropia di più 160,6 joule per mole e per kelvin.

A 900 gradi, cioè 1173 kelvin, si ricalcola:

$$\Delta G^\circ = 178\,300 - 1173 \times 160{,}6 = -10\,100 \ \text{J/mol} ,$$

quindi

$$K_p = \exp\!\left(\frac{10\,100}{8{,}314 \times 1173}\right) = 2{,}8 \ \text{bar} .$$

A 900 gradi la pressione di equilibrio dell'anidride carbonica è di 2,8 bar. Sulla Terra, dove l'aria ne contiene 4 decimillesimi di bar, il confronto è schiacciante e il calcare si decompone senza difficoltà.

Su {{pianeta}} l'aria ne contiene {{pco2|3}} bar. Il confronto resta a favore della decomposizione, e il margine è molto più stretto.

## Perché allora il forno non cuoceva {#perche}

Il margine stretto spiega la sensibilità, e la causa effettiva fu trovata misurando l'atmosfera dentro il forno.

Nella camera chiusa l'anidride carbonica prodotta dalla decomposizione si accumulava. Partendo dai {{pco2|3}} bar dell'aria del pianeta, bastava decomporre una frazione minima del carbonato perché la pressione salisse ai 2,8 bar di equilibrio. A quel punto il quoziente eguagliava la costante, e la reazione si fermava.

Il conto quantitativo lo conferma. La camera aveva un volume libero di 1,8 metri cubi; portare la pressione parziale da 0,238 a 2,8 bar richiede

$$n = \frac{\Delta p\,V}{RT} = \frac{2{,}56\times10^5 \times 1{,}8}{8{,}314 \times 1173} = 47{,}3 \ \text{moli} ,$$

cioè 4,7 chilogrammi di carbonato decomposto su una carica di tre tonnellate. Lo 0,16 per cento, invisibile all'analisi, e il forno era arrivato al suo equilibrio.

## La correzione {#correzione}

La prima soluzione fu aprire il forno. Un forno da calce terrestre lavora in controcorrente, con l'aria che attraversa il letto e porta via l'anidride carbonica, e il progetto copiato aveva omesso il camino, giudicandolo superfluo.

Aperto il forno all'atmosfera, la pressione parziale dell'anidride carbonica nel gas della camera non può superare la pressione totale del pianeta, cioè {{pBar|3}} bar. Il valore è quattro volte minore della costante a 900 gradi, e il quoziente resta quindi lontano dall'equilibrio quale che sia la portata del ventilatore.

Il forno, aperto e con un tiraggio modesto, cominciò a cuocere. La resa restava però bassa: dopo otto ore il cuore dei blocchi più grossi era ancora carbonato, e l'analisi dava il sessantadue per cento di conversione invece del novantacinque richiesto.

## Il fronte dentro il blocco {#fronte}

La seconda diagnosi riguarda ciò che accade dentro un blocco di calcare invece che nella camera.

La decomposizione comincia dalla superficie e avanza verso l'interno, lasciando dietro di sé uno strato poroso di ossido. L'anidride carbonica prodotta al fronte deve attraversare quello strato per uscire, e il passaggio richiede una differenza di pressione. Al fronte, quindi, la pressione parziale è più alta che nella camera, e tanto più alta quanto più spesso è lo strato da attraversare.

Quando la pressione al fronte raggiunge la costante, il fronte si ferma, e il blocco resta con un nucleo intatto. La misura su blocchi sezionati diede, a 900 gradi, un nucleo di sette centimetri di diametro sui blocchi da venti, in accordo con una pressione al fronte vicina ai 2,8 bar.

## La scelta finale {#scelta}

Due rimedi erano possibili: ridurre la pezzatura, oppure alzare la temperatura.

Ridurre la pezzatura accorcia il cammino del gas, e costa una frantumazione in più e una maggiore perdita di carico nel letto. Alzare la temperatura aumenta la costante, allargando il margine fra la pressione al fronte e il valore di equilibrio. A 1000 gradi, cioè 1273 kelvin,

$$\Delta G^\circ = 178\,300 - 1273 \times 160{,}6 = -26\,100 \ \text{J/mol} ,$$

da cui $K_p = \exp(26\,100/(8{,}314 \times 1273)) = 11{,}8$ bar, quattro volte il valore a 900 gradi.

Il forno attuale adotta entrambi i rimedi in misura parziale: lavora a 1010 gradi, con pezzatura ridotta a dieci centimetri e un ventilatore da 0,9 metri cubi al minuto, e produce 1,2 tonnellate di calce al giorno con una conversione del novantasette per cento. Il consumo di combustibile è del diciotto per cento superiore a quello previsto dal progetto originale, e questa è la cifra che la correzione è costata.

Il registro chiude la pagina con l'osservazione di Núria: il progetto terrestre funzionava perché l'aria della Terra è quasi priva di anidride carbonica e la sua pressione totale è una volta e mezza quella locale, e quelle erano ipotesi che il progetto taceva. Le ipotesi taciute sono quelle che si pagano.

## Domande {#esercizi}

::: esercizio La costante dell'equilibrio eterogeneo [base]
Perché la costante di questa reazione contiene solo la pressione dell'anidride carbonica?
>>> soluzione
Perché il carbonato e l'ossido sono solidi puri, la cui attività vale uno per definizione dello stato standard. Nella costante restano quindi soltanto le specie gassose o disciolte.
:::

::: esercizio La frazione che basta [medio]
Perché bastava decomporre lo 0,16 per cento della carica per fermare il forno?
>>> soluzione
Perché il volume libero del forno è piccolo rispetto alla carica, quindi poche decine di moli di gas bastano a portare la pressione parziale al valore di equilibrio. Raggiunto quel valore il quoziente eguaglia la costante e la reazione si arresta.
:::

::: esercizio La temperatura scelta [avanzato]
Calcola $K_p$ a 1100 gradi e verifica che il margine cresca ancora.
>>> soluzione
A 1373 kelvin, $\Delta G^\circ = 178\,300 - 1373 \times 160{,}6 = -42\,200$ J/mol, quindi $K_p = \exp(42\,200/(8{,}314 \times 1373)) = 40{,}4$ bar. Il margine sui 0,238 bar dell'aria è di oltre centocinquanta volte.
:::

::: esercizio L'ipotesi taciuta [medio]
Quale ipotesi conteneva il progetto terrestre senza dichiararla, e come si sarebbe potuta scoprire prima?
>>> soluzione
Che l'aria contenga una quantità trascurabile di anidride carbonica. Si sarebbe scoperta confrontando il quoziente di reazione nelle condizioni locali con la costante, cioè facendo il conto prima di costruire.
:::
