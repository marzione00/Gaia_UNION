---
id: m20
titolo: Problemi
sottotitolo: Diciassette problemi su tre livelli, dalle unità di pressione alla legge di Boyle, dalla massa molare di un gas sconosciuto alla stechiometria, dalle pressioni parziali alla legge di Graham, dalla camera stagna all'equazione di van der Waals, con i numeri di {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: pressione e sue unità; legge di Boyle; legge di Charles e temperatura assoluta; legge di Avogadro e volume molare; equazione di stato dei gas ideali; densità e massa molare dei gas; stechiometria dei gas; pressioni parziali e frazioni molari; velocità molecolari; effusione e legge di Graham; gas reali e fattore di compressibilità; equazione di van der Waals; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; costanti di van der Waals e fattori di compressibilità da D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004; Libro della galassia, capitolo «Gas e stato aeriforme», esercizi
c-pco2: pBar*co2
c-co2p: 100*co2
---
## I dati {#dati}

Costante dei gas $R = 8{,}314$ joule per mole e per kelvin, cioè 0,08314 litri per bar per mole e per kelvin. Costante di Boltzmann $1{,}381\cdot10^{-23}$ joule per kelvin. Un bar vale $10^5$ pascal; un'atmosfera standard 101 325 pascal, cioè 760 millimetri di mercurio. Masse molari in grammi per mole: idrogeno 2,016, elio 4,003, azoto 28,01, ossigeno 32,00, anidride carbonica 44,01, carbonato di calcio 100,09. Aria di {{pianeta}}: circa {{pBar|1}} bar, {{Tc|0}} gradi, {{co2p|1}} per cento di anidride carbonica, massa molare media 28,5 grammi per mole. Costanti di van der Waals dell'anidride carbonica: $a = 3{,}640$ litri al quadrato per bar per mole al quadrato, $b = 0{,}04267$ litri per mole.

## Come affrontarli {#metodo}

Nei problemi sui gas conviene cominciare scrivendo che cosa resta costante: la quantità di gas, la temperatura, la pressione o il volume. Se due grandezze restano costanti, basta una delle leggi semplici; altrimenti si usa l'equazione di stato, che le contiene tutte. Prima di inserire i numeri, la temperatura va convertita in kelvin, e le unità vanno scelte in modo coerente con il valore di $R$: pascal e metri cubi con 8,314, bar e litri con 0,08314.

Conviene poi controllare ogni risultato con un ragionamento di proporzionalità. Se la pressione cresce a temperatura costante, il volume deve diminuire; se la temperatura cresce a pressione costante, il volume deve aumentare, ma di poco, perché conta la temperatura assoluta. Un volume molare di decine di litri è plausibile a un bar, uno di un litro e mezzo all'aria di {{pianeta}}. Nei problemi sulle miscele, infine, la pressione parziale di un componente si trova moltiplicando la sua frazione molare per la pressione totale; nei problemi sui gas reali conviene confrontare sempre il risultato con quello ideale, per vedere se la correzione ha il verso atteso.

Un'ultima avvertenza riguarda i gas reali. I problemi dei primi due livelli usano il modello ideale, che per l'azoto, l'ossigeno, l'elio e l'argon a temperatura ambiente sbaglia di meno dell'uno per cento fino a qualche decina di bar. Quelli del livello avanzato chiedono in alcuni casi una correzione, con il fattore di compressibilità o con l'equazione di van der Waals: il risultato corretto va sempre confrontato con quello ideale, e la differenza va spiegata con le attrazioni o con il volume delle molecole.

## Livello base {#base}

::: esercizio Le unità della pressione [base]
Esprimi la pressione di 16,0 bar in pascal, in atmosfere e in millimetri di mercurio.
>>> soluzione
$1{,}60\cdot10^6$ pascal; $1{,}60\cdot10^6/101\,325 \approx 15{,}8$ atmosfere; $15{,}8 \times 760 \approx 12\,000$ millimetri di mercurio, dodici metri di mercurio.
:::

::: esercizio Il pallone che entra [base]
Un palloncino chiuso contiene 2,0 litri di gas alla pressione esterna di {{pianeta}}, 16 bar. Lo si porta nella colonia, a un bar, alla stessa temperatura. Che volume raggiungerebbe, se la gomma lo permettesse?
>>> soluzione
Per la legge di Boyle $V_2 = V_1 P_1/P_2 = 2{,}0 \times 16/1 = 32$ litri: il palloncino scoppierebbe molto prima.
:::

::: esercizio Il gas scaldato [base]
Un gas occupa 5,0 litri a 19 gradi. Quale volume occupa a 60 gradi, alla stessa pressione?
>>> soluzione
$V_2 = V_1 T_2/T_1 = 5{,}0 \times 333{,}15/292{,}15 \approx 5{,}7$ litri. Controllo: la temperatura in gradi Celsius triplica, il volume cresce del 14 per cento.
:::

::: esercizio Il raddoppio che non c'è [base]
Uno studente sostiene che scaldando un gas da 10 a 20 gradi, a pressione costante, il volume raddoppia. Qual è il fattore corretto?
>>> soluzione
Il rapporto delle temperature assolute: $293{,}15/283{,}15 \approx 1{,}035$. Il volume cresce del 3,5 per cento.
:::

::: esercizio Le moli in bombola [base]
Una bombola da 10 litri contiene aria della colonia a 200 bar e 20 gradi. Quante moli contiene, nel modello ideale?
>>> soluzione
$n = PV/RT = 2\cdot10^7 \times 0{,}010/(8{,}314 \times 293{,}15) \approx 82$ moli.
:::

## Livello medio {#medio}

::: esercizio Il gas sconosciuto [medio]
Mezzo litro di un gas, a un bar e 25 gradi, pesa 0,885 grammi. Calcola la massa molare e indica quali gas potrebbe essere.
>>> soluzione
$M = mRT/(PV) = 0{,}885 \times 0{,}08314 \times 298{,}15/(1{,}00 \times 0{,}500) \approx 43{,}9$ grammi per mole. Potrebbe essere anidride carbonica, 44,01, propano, 44,10, o protossido di azoto, 44,01: la sola massa molare non basta a distinguerli.
:::

::: esercizio Il gas del calcare [medio]
Dieci grammi di carbonato di calcio reagiscono con acido cloridrico in eccesso: $\mathrm{CaCO_3 + 2\,HCl \rightarrow CaCl_2 + H_2O + CO_2}$. Quale volume di anidride carbonica si forma a un bar e 20 gradi, e quale all'aria di {{pianeta}}, a 16 bar e alla stessa temperatura?
>>> soluzione
Si formano $10{,}0/100{,}09 \approx 0{,}0999$ moli di anidride carbonica. A un bar $V = nRT/P \approx 0{,}0999 \times 0{,}08314 \times 293{,}15 \approx 2{,}4$ litri; a 16 bar sedici volte meno, circa 0,15 litri.
:::

::: esercizio Le pressioni dell'aria esterna [medio]
Calcola la pressione parziale dell'anidride carbonica nell'aria di {{pianeta}}, a {{pBar|1}} bar con il {{co2p|1}} per cento in moli, e confrontala con quella terrestre, 0,00042 bar.
>>> soluzione
$P_{\mathrm{CO_2}} = x P \approx {{pco2|2}}$ bar, circa mille volte quella terrestre.
:::

::: esercizio La miscela della bombola [medio]
Una bombola da 20 litri contiene 2,0 moli di elio e 0,50 moli di ossigeno a 20 gradi. Calcola la pressione totale, la pressione parziale dell'ossigeno e la sua frazione molare.
>>> soluzione
$P = nRT/V = 2{,}5 \times 0{,}08314 \times 293{,}15/20 \approx 3{,}05$ bar. La frazione molare dell'ossigeno è $0{,}50/2{,}5 = 0{,}20$, e la sua pressione parziale $0{,}20 \times 3{,}05 \approx 0{,}61$ bar.
:::

::: esercizio Quanto corrono le molecole [medio]
Calcola la velocità quadratica media delle molecole di anidride carbonica e degli atomi di elio a 19 gradi.
>>> soluzione
Anidride carbonica: $\sqrt{3RT/M} = \sqrt{3 \times 8{,}314 \times 292{,}15/0{,}04401} \approx 407$ metri al secondo. Elio: circa 1350 metri al secondo, più di tre volte tanto.
:::

::: esercizio Il gas che passa dal foro [medio]
Un gas sconosciuto impiega 3,32 volte più tempo dell'elio per uscire da un forellino, nelle stesse condizioni. Qual è la sua massa molare?
>>> soluzione
Per la legge di Graham il rapporto dei tempi è la radice del rapporto delle masse molari: $M = 4{,}003 \times 3{,}32^2 \approx 44{,}1$ grammi per mole.
:::

::: esercizio Il pallone in quota [medio]
Un pallone sonda contiene 3,0 metri cubi di gas a 16 bar e 19 gradi. Quale volume raggiunge dove la pressione è 2,0 bar e la temperatura −20 gradi?
>>> soluzione
$V_2 = V_1 (P_1/P_2)(T_2/T_1) = 3{,}0 \times 8 \times 253{,}15/292{,}15 \approx 21$ metri cubi.
:::

## Livello avanzato {#avanzato}

::: esercizio Van der Waals [avanzato]
Una mole di anidride carbonica occupa un litro a 19 gradi. Calcola la pressione con l'equazione ideale e con quella di van der Waals.
>>> soluzione
Ideale: $P = RT/V = 0{,}08314 \times 292{,}15 \approx 24{,}3$ bar. Van der Waals: $P = RT/(V-b) - a/V^2 = 24{,}29/0{,}9573 - 3{,}640 \approx 21{,}7$ bar, circa l'11 per cento in meno, perché le attrazioni prevalgono.
:::

::: esercizio Svuotare la camera stagna [avanzato]
Una camera stagna di 8,0 metri cubi, piena d'aria esterna a {{pBar|1}} bar e 19 gradi, deve essere portata a un bar con le pompe prima del lavaggio con l'aria della colonia. Quante moli e quanti chilogrammi di gas devono essere tolti?
>>> soluzione
All'inizio $n = PV/RT \approx 1{,}6\cdot10^6 \times 8{,}0/(8{,}314 \times 292{,}6) \approx 5260$ moli; a un bar ne restano circa 330. Si tolgono circa 4930 moli, con una massa di $4930 \times 0{,}0285 \approx 140$ chilogrammi.
:::

::: esercizio La spinta dell'idrogeno [avanzato]
Un pallone di 10 metri cubi è riempito di idrogeno alla pressione e alla temperatura dell'aria di {{pianeta}}, 16 bar e 19 gradi. Calcola la massa d'aria spostata, la massa dell'idrogeno e la massa che il pallone può sollevare, involucro compreso.
>>> soluzione
L'aria ha densità $PM/RT \approx 18{,}7$ chilogrammi per metro cubo, e il pallone ne sposta circa 187 chilogrammi. L'idrogeno, circa 6570 moli, pesa circa 13 chilogrammi. Il pallone può sollevare circa 174 chilogrammi: sulla Terra, con lo stesso volume, circa 11.
:::

::: esercizio La bombola d'azoto reale [avanzato]
Una bombola da 50 litri contiene azoto a 200 bar e 20 gradi, dove il fattore di compressibilità vale 1,036. Calcola le moli con la correzione e senza, e la differenza in grammi.
>>> soluzione
Senza correzione $n = PV/RT \approx 410$ moli; con la correzione $n = PV/(ZRT) \approx 396$ moli. La differenza, circa 14 moli, vale circa 400 grammi d'azoto: il modello ideale sopravvaluta il contenuto.
:::

::: esercizio Molecole in un centimetro cubo [avanzato]
Calcola il numero di molecole in un centimetro cubo d'aria di {{pianeta}}, con $N/V = P/(k_B T)$, e confrontalo con quello dell'aria terrestre al livello del mare, circa $2{,}5\cdot10^{19}$.
>>> soluzione
$N/V = 1{,}598\cdot10^6/(1{,}381\cdot10^{-23} \times 292{,}6) \approx 4{,}0\cdot10^{26}$ per metro cubo, cioè $4{,}0\cdot10^{20}$ per centimetro cubo: circa sedici volte l'aria terrestre.
:::
