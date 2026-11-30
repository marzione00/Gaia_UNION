---
id: m18
titolo: Problemi di gas su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla conversione delle temperature alle moli di una tenda, passando per i palloni sonda, il termometro a gas, le perdite dei moduli, l'altezza di scala, la fuga dell'idrogeno, l'equazione di van der Waals, la diffusione nelle cuccette e la calotta stagionale
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: scale termometriche; equazione del gas ideale; leggi dei gas; mole e numero di Avogadro; pressioni parziali; velocità quadratica media; equipartizione dell'energia; distribuzione barometrica; diffusione; gas reali; teoria cinetica della pressione
fonti: Libro della galassia, capitolo «Gas ideali», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p1f: 1.8*Tc+32
c-p2: 100000*2/(8.314*288)
c-p4n: sqrt(3*8.314*293/0.028)
c-p4o: sqrt(3*8.314*293/0.032)
c-p8: 70/80*273.15
c-p8c: 70/80*273.15-273.15
c-p9: 2.5*8.314*293/1000
c-p10: 60/(0.5787*sqrt(1.4*287*293)*5e-6)/3600
c-p10h: 60/(0.5787*sqrt(1.4*287*293)*5e-6)*ln(2)/3600
c-p11: pPa/100*exp(-15/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p12: sqrt(3*8.314*400/0.002)/1000
c-p12r: vesc/(sqrt(3*8.314*400/0.002)/1000)
c-p13i: 8.314*293/5e-4/1e5
c-p13w: (8.314*293/(5e-4-4.27e-5)-0.364/(5e-4)^2)/1e5
c-p14: 4/(2*1.6e-5)/3600
c-p15: 0.17*pPa/g
---
## I dati {#dati}

I problemi usano i dati del pianeta: gravità {{g|2}} m/s², aria a {{pBar|3}} bar e {{Tc|0}} °C, quasi tutta anidride carbonica, con una densità di circa {{ra|3}} kg/m³ e un'altezza di scala di circa {{H|1}} km. La velocità di fuga è di {{vesc|2}} km/s. Nei moduli l'aria è simile a quella terrestre, a 100 kPa e 20 °C. Si usano $R = 8{,}314$ J/(mol·K) e $k_B = 1{,}381 \times 10^{-23}$ J/K.

## Come verificare un risultato {#verifica}

Tre controlli evitano gli errori più comuni. Le temperature: in ogni formula moltiplicata o divisa la temperatura va in kelvin. Le pressioni: nell'equazione dei gas va la pressione assoluta, in pascal, e il volume in metri cubi. Gli ordini di grandezza: una mole di gas a pressione ordinaria occupa una ventina di litri, e un risultato lontano da questa scala va ricontrollato.

## Livello base {#base}

::: esercizio La temperatura del pianeta [base]
Esprimi la temperatura media del pianeta, {{Tc|0}} °C, in kelvin e in gradi Fahrenheit.
>>> soluzione
$T = {{Tc|0}} + 273{,}15 \approx {{T|0}}$ K; in Fahrenheit, $1{,}8 \times ({{Tc|0}}) + 32 \approx {{p1f|0}}$ °F.
:::

::: esercizio L'aria della tenda [base]
Una tenda pressurizzata da emergenza ha un volume di 2 m³, con aria a 100 kPa e 15 °C. Quante moli d'aria contiene?
>>> soluzione
$n = pV/(RT) = 100\,000 \times 2/(8{,}314 \times 288) \approx {{p2|0}}$ moli.
:::

::: esercizio La siringa [base]
Una siringa contiene 60 mL d'aria a 100 kPa. Chiudendo l'uscita e premendo lo stantuffo fino a 20 mL, a temperatura costante, quale pressione si raggiunge?
>>> soluzione
Per la legge di Boyle $p_2 = p_1V_1/V_2 = 100 \times 60/20 = 300$ kPa.
:::

::: esercizio Azoto e ossigeno [base]
Calcola la velocità quadratica media dell'azoto e dell'ossigeno nei moduli, a 293 K.
>>> soluzione
$\sqrt{3RT/M}$: circa {{p4n|0}} m/s per l'azoto e {{p4o|0}} m/s per l'ossigeno.
:::

::: esercizio L'ossigeno di una miscela [base]
Un ambiente è tenuto a 70 kPa con il 30 per cento d'ossigeno. Quanto vale la pressione parziale dell'ossigeno?
>>> soluzione
$0{,}30 \times 70 = 21$ kPa, come nei moduli a 100 kPa.
:::

## Livello medio {#medio}

::: esercizio La densità dell'aria esterna [medio]
Ricava la densità dell'aria del pianeta dall'equazione dei gas, con una massa molare di circa 44 g/mol.
>>> soluzione
$\rho = pM/(RT) \approx {{ra|3}}$ kg/m³.
:::

::: esercizio Il pallone in quota [medio]
Un pallone sonda contiene 1 m³ d'elio al suolo. Che volume occupa salendo di un'altezza di scala, se la temperatura resta la stessa?
>>> soluzione
La pressione si riduce di un fattore $e$, e il volume cresce dello stesso fattore: circa 2,7 m³.
:::

::: esercizio Il termometro a gas [medio]
Un termometro a gas a volume costante segna 80,0 kPa nel ghiaccio fondente. Portato all'aperto, segna 70,0 kPa. Quale temperatura misura?
>>> soluzione
$T = 273{,}15 \times 70/80 \approx {{p8|0}}$ K, cioè circa {{p8c|0}} °C.
:::

::: esercizio L'energia dell'azoto [medio]
Quanta energia interna ha una mole d'azoto a 293 K, secondo l'equipartizione?
>>> soluzione
Con tre modi di traslazione e due di rotazione, $U = \tfrac{5}{2}RT \approx {{p9|2}}$ kJ.
:::

::: esercizio La perdita del magazzino [medio]
Un magazzino pressurizzato di 60 m³ ha una falla con un'area efficace di 5 mm². Con una velocità di scarico $c^* \approx 199$ m/s, quanto valgono il tempo caratteristico e il tempo di dimezzamento della pressione?
>>> soluzione
$\tau = V/(Ac^*) \approx {{p10|1}}$ ore; il dimezzamento richiede $\tau \ln 2 \approx {{p10h|1}}$ ore.
:::

## Livello avanzato {#avanzato}

::: esercizio La pressione a quindici chilometri [avanzato]
Con un'atmosfera a temperatura costante, quale pressione si trova a 15 km di quota?
>>> soluzione
$p = p_0 e^{-z/H} \approx {{p11|2}}$ hPa.
:::

::: esercizio L'idrogeno nell'alta atmosfera [avanzato]
Nell'alta atmosfera la temperatura è di circa 400 K. Calcola la velocità quadratica media dell'idrogeno molecolare e confrontala con la velocità di fuga. Il pianeta lo trattiene?
>>> soluzione
$\sqrt{3RT/M} \approx {{p12|2}}$ km/s; la velocità di fuga è circa {{p12r|1}} volte più grande, meno del fattore sei della regola empirica. L'idrogeno sfugge.
:::

::: esercizio Van der Waals in bombola [avanzato]
Una mole d'anidride carbonica occupa 0,5 litri a 293 K. Calcola la pressione con l'equazione ideale e con quella di van der Waals, con $a = 0{,}364$ Pa·m⁶/mol² e $b = 4{,}27 \times 10^{-5}$ m³/mol.
>>> soluzione
Ideale: $p = RT/V \approx {{p13i|1}}$ bar. Van der Waals: $p = RT/(V-b) - a/V^2 \approx {{p13w|1}}$ bar. Le attrazioni abbassano la pressione di circa un quinto.
:::

::: esercizio La cuccetta senza ventilatore [avanzato]
Nei moduli il coefficiente di diffusione dell'anidride carbonica nell'aria è di circa $1{,}6 \times 10^{-5}$ m²/s. In quanto tempo l'anidride carbonica espirata da chi dorme diffonderebbe per 2 metri, senza correnti d'aria?
>>> soluzione
$t \approx x^2/(2D) = 4/(3{,}2 \times 10^{-5})$ s, circa {{p14|0}} ore. Senza ventilatori l'anidride carbonica ristagnerebbe intorno al viso di chi dorme.
:::

::: esercizio Il peso della calotta [avanzato]
La pressione media al suolo varia ogni anno del 17 per cento per la brina d'anidride carbonica sulle calotte. Quanti chilogrammi di gas per metro quadrato di superficie planetaria corrispondono a quella variazione?
>>> soluzione
$\Delta m/A = \Delta p/g \approx {{p15|0}}$ kg/m².
:::
