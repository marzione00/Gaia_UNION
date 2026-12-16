---
id: m19
titolo: Problemi
sottotitolo: Tredici problemi su tre livelli, dalla conversione delle unità di densità alla porosità di una roccia, passando per palloni, fusti, miscele e corone
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: materia, massa e peso; definizione di densità; unità di misura e conversioni; densità dei gas; densità e temperatura; principio di Archimede; galleggiamento e densità relativa; misura della densità di solidi e liquidi; incertezza e cifre significative; propagazione dell'incertezza in un rapporto; densità dei miscugli; tecniche di separazione; conservazione della massa
fonti: problemi originali scritti per questo pianeta; dati di densità da W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016; Libro della galassia, capitolo «Materia, proprietà e densità», esercizi
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-w1: 80*g
c-rn2: pPa*0.02801/(8.314*T)
c-mb: rair*50
c-ma: rair*4/3*pi*0.15^3*1000
---
## I dati {#dati}

Alcuni problemi usano i numeri di {{pianeta}} e dei luoghi intorno a {{colonia}}: la gravità di {{g|2}} metri al secondo quadrato, la pressione di {{pBar|2}} bar, la temperatura di {{Tc|0}} gradi, cioè {{T|1}} kelvin, e un'aria con massa molare media di {{mair|1}} grammi per mole e densità di circa {{rair|3}} chilogrammi per metro cubo. Gli altri sono generali. Quando servono, si usino queste densità in grammi per centimetro cubo: acqua 0,997 alla temperatura della colonia, ghiaccio 0,917, etanolo 0,789, quarzo 2,65, alluminio 2,70, ferro 7,87, rame 8,96, argento 10,49, oro 19,32. La costante dei gas vale 8,314 joule per mole e per kelvin.

## Come affrontarli {#metodo}

Ogni problema di densità si riduce a tre domande. Che cosa si conosce fra massa, volume e densità, e in quali unità? Il problema coinvolge un fluido e una spinta, e in questo caso si confrontano due densità? Le ipotesi implicite, come la temperatura, la regola dei volumi additivi o l'assenza di pori, sono ragionevoli per il materiale in esame? Prima di passare ai numeri conviene scrivere la relazione da usare in forma simbolica e controllare che le unità siano coerenti.

Un risultato va sempre sottoposto a un controllo di plausibilità. Una densità di un solido comune sta fra mezzo grammo e una ventina di grammi per centimetro cubo; quella di un gas a pressioni ordinarie è dell'ordine di un chilogrammo per metro cubo, mille volte meno di un liquido. Una frazione immersa maggiore di uno significa che il corpo affonda, e il problema va riformulato. Le soluzioni che seguono indicano, dove è utile, il controllo usato.

## Livello base {#base}

::: esercizio Conversioni [base]
Esprimi in chilogrammi per metro cubo la densità del rame e in grammi per centimetro cubo quella dell'aria di {{pianeta}}.
>>> soluzione
Rame: $8{,}96 \times 1000 = 8960$ chilogrammi per metro cubo. Aria: {{rair|3}} diviso 1000, cioè circa $9\cdot10^{-4}$ grammi per centimetro cubo. Controllo: un gas è circa mille volte meno denso di un liquido.
:::

::: esercizio Il peso di un colono [base]
Un colono con la tuta ha una massa di 80 chilogrammi. Quanto pesa su {{pianeta}}? Quale massa indicherebbe una bilancia elettronica tarata sulla Terra?
>>> soluzione
Il peso è $80 \times {{g|2}} \approx {{w1|0}}$ newton. La bilancia, che divide per 9,81, indicherebbe ${{w1|0}}/9{,}81 \approx 82$ chilogrammi.
:::

::: esercizio Un lingotto [base]
Un lingotto di 5,0 per 4,0 per 2,0 centimetri ha una massa di 314 grammi. Di quale metallo può trattarsi?
>>> soluzione
Volume 40 centimetri cubi, densità $314/40 \approx 7{,}85$: compatibile con il ferro o con un acciaio comune.
:::

::: esercizio Il ghiaccio nell'etanolo [base]
Un cubetto di ghiaccio galleggia o affonda nell'etanolo puro?
>>> soluzione
Affonda, perché la densità del ghiaccio, 0,917, supera quella dell'etanolo, 0,789. È un modo rapido per distinguere l'etanolo dall'acqua.
:::

## Livello medio {#medio}

::: esercizio La densità dell'azoto [medio]
Calcola la densità dell'azoto puro alla temperatura e alla pressione di {{colonia}}, con massa molare 28,01 grammi per mole, e confrontala con quella dell'aria della colonia.
>>> soluzione
$\rho = pM/(RT) \approx {{rn2|3}}$ chilogrammi per metro cubo, minore di quella dell'aria, {{rair|3}}, perché l'aria contiene anidride carbonica, più pesante. Controllo: il rapporto fra le densità coincide con il rapporto fra le masse molari, 28,01 e {{mair|1}}.
:::

::: esercizio La pesata idrostatica [medio]
Un campione ha massa 245,0 grammi in aria e 151,2 grammi immerso in acqua a 0,997. Calcola la densità e la sua incertezza, se ogni pesata è incerta di 0,1 grammi.
>>> soluzione
La perdita è 93,8 grammi, il volume circa 94,1 centimetri cubi, la densità $245{,}0/93{,}8 \times 0{,}997 \approx 2{,}60$. L'incertezza della perdita è circa 0,14 grammi, cioè lo 0,15%, e domina: la densità vale $2{,}604 \pm 0{,}004$.
:::

::: esercizio La lega d'oro [medio]
Una lega d'oro e d'argento ha densità 17,0. Con la regola dei volumi additivi, qual è la frazione in massa d'oro?
>>> soluzione
$w = (1/17{,}0 - 1/10{,}49)/(1/19{,}32 - 1/10{,}49) \approx (0{,}05882 - 0{,}09533)/(0{,}05176 - 0{,}09533) \approx 0{,}84$.
:::

::: esercizio La zattera [medio]
Una zattera di legno con densità 0,60 e volume 0,50 metri cubi galleggia sul lago. Quale carico massimo può portare senza affondare?
>>> soluzione
Completamente sommersa sposta 500 chilogrammi d'acqua; la sua massa è 300 chilogrammi. Il carico massimo è circa 200 chilogrammi, su qualunque pianeta.
:::

::: esercizio Il pallone sonda [medio]
Un pallone sonda di 50 metri cubi pieno di gas leggero deve sollevare involucro e strumenti. Quanta massa d'aria sposta a {{colonia}}?
>>> soluzione
Sposta circa ${{rair|3}} \times 50 \approx {{mb|1}}$ chilogrammi d'aria. La massa totale di gas, involucro e strumenti deve restare sotto questo valore perché il pallone salga.
:::

## Livello avanzato {#avanzato}

::: esercizio La sabbia mista [avanzato]
Una sabbia di quarzo e magnetite, con densità dei granuli 2,65 e 5,18, ha una densità dei granuli di 3,40. Calcola la frazione in volume e quella in massa di magnetite.
>>> soluzione
Con le frazioni in volume: $3{,}40 = 2{,}65 + \varphi(5{,}18 - 2{,}65)$, quindi $\varphi \approx 0{,}30$. In massa: $w = 0{,}30 \times 5{,}18/3{,}40 \approx 0{,}45$. Controllo: il componente più denso pesa più di quanto occupi.
:::

::: esercizio L'acqua che gela nel tubo [avanzato]
Un tubo chiuso contiene un litro d'acqua a zero gradi, con densità 0,99984. Di quanto aumenta il volume quando gela tutto?
>>> soluzione
La massa, 999,8 grammi, si conserva. Il ghiaccio occupa $999{,}8/0{,}917 \approx 1090$ centimetri cubi, circa 90 in più: un aumento del 9%, che il tubo non può accogliere.
:::

::: esercizio La porosità [avanzato]
Un mattone ha massa secca 2,10 chilogrammi, satura 2,31 e immersa 1,24. Calcola la porosità aperta e la densità apparente.
>>> soluzione
Porosità aperta: $(2{,}31 - 2{,}10)/(2{,}31 - 1{,}24) \approx 0{,}196$, circa il 20%. Volume esterno circa 1,07 litri, densità apparente $2{,}10/1{,}07 \approx 1{,}96$ chilogrammi per litro.
:::

::: esercizio L'aria nel pallone da gioco [avanzato]
Un pallone da gioco di 15 centimetri di raggio contiene aria della colonia alla pressione esterna. Quanta massa d'aria contiene, e conviene tenerne conto pesandolo con una bilancia da cucina?
>>> soluzione
Il volume è circa 14,1 litri e la massa d'aria circa {{ma|1}} grammi. La spinta dell'aria esterna compensa questa massa, quindi la bilancia misura soltanto l'involucro: l'aria interna conta se il pallone è gonfiato a una pressione maggiore di quella esterna.
:::
