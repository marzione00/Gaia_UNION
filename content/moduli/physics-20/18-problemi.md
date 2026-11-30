---
id: m18
titolo: Problemi di termodinamica su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal primo principio di un gas scaldato al sole all'energia libera dell'ossigeno, passando per la camera stagna, la pompa a mano, gli specchi della centrale, i radiatori, le pompe di calore, l'entropia di un cubetto, il mescolamento dell'aria e il rendimento a massima potenza
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: primo principio della termodinamica; lavoro termodinamico; trasformazioni isoterme; trasformazioni adiabatiche; motori termici e rendimento; ciclo di Carnot; frigoriferi e pompe di calore; entropia di Clausius; entropia di mescolamento; produzione di entropia e qualità dell'energia; entalpia ed energia libera di Gibbs
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-p3: 295*(5)^(0.4/1.4)
c-p4: 1e5*0.01*ln(1e5/pPa)
c-p6: (1-T/993)*100
c-p8: 0.9*5.67e-8*(340^4-250^4)
c-p11: -8.314*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-p11w: -8.314*T*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-p12: (1-sqrt(T/993))*100
c-co2p: 100*co2
---
## I dati {#dati}

I problemi usano i dati del pianeta: aria a {{pBar|3}} bar e {{T|0}} K, fatta per il {{co2p|0}} per cento d'anidride carbonica e per il resto d'azoto. Nei moduli l'aria è a 100 kPa e 295 K, con $\gamma = 1{,}4$. Si usano $R = 8{,}314$ J/(mol·K) e $\sigma = 5{,}67 \times 10^{-8}$ W/(m²·K⁴).

## Come verificare un risultato {#verifica}

Tre verifiche aiutano a scoprire gli errori più comuni. Il segno del lavoro: con la convenzione $\Delta U = Q - W$, il lavoro è positivo quando il gas si espande. Le temperature: nei rendimenti e nelle entropie vanno sempre in kelvin. Il limite: nessun rendimento supera quello di Carnot, e nessun coefficiente di prestazione supera il suo limite fra le stesse temperature.

## Livello base {#base}

::: esercizio Il primo principio [base]
Un gas riceve 1200 J di calore e la sua energia interna cresce di 700 J. Quanto lavoro compie?
>>> soluzione
$W = Q - \Delta U = 1200 - 700 = 500$ J.
:::

::: esercizio Il pallone che si scalda [base]
Un pallone si espande di 2 litri contro una pressione esterna costante di 100 kPa. Quanto lavoro compie?
>>> soluzione
$W = p\,\Delta V = 10^5 \times 0{,}002 = 200$ J.
:::

::: esercizio La pompa a cinque bar [base]
Aria a 295 K e 100 kPa viene compressa in modo adiabatico fino a 500 kPa. Quale temperatura raggiunge?
>>> soluzione
$T_2 = 295 \times 5^{0{,}4/1{,}4} \approx {{p3|0}}$ K.
:::

::: esercizio Il rendimento di un motore [base]
Un motore riceve 50 kJ e cede 32 kJ a ogni ciclo. Quanto vale il suo rendimento?
>>> soluzione
$\eta = (50 - 32)/50 = 0{,}36$.
:::

::: esercizio L'entropia del ghiaccio [base]
Quanto cresce l'entropia di 100 g di ghiaccio che fondono a 273 K?
>>> soluzione
$\Delta S = mL/T = 0{,}1 \times 334\,000/273 \approx 122$ J/K.
:::

## Livello medio {#medio}

::: esercizio La camera stagna isoterma [medio]
Un recipiente di 10 litri d'aria a 100 kPa viene espanso lentamente, a temperatura costante, fino alla pressione esterna del pianeta. Quanto lavoro compie l'aria?
>>> soluzione
$W = nRT\ln(V_f/V_i) = p_iV_i\ln(p_i/p_f) \approx {{p4|0}}$ J.
:::

::: esercizio Carnot con l'aria del pianeta [medio]
Quale rendimento di Carnot avrebbe un motore con la testa a 993 K che cedesse il calore direttamente a un ambiente alla temperatura media del pianeta?
>>> soluzione
$\eta_C = 1 - {{T|0}}/993 \approx {{p6|0}}$ per cento.
:::

::: esercizio La pompa di calore della cucina [medio]
Una pompa di calore scalda l'acqua della cucina a 330 K prendendo calore dall'aria dei moduli a 295 K. Quanto vale il limite del suo coefficiente di prestazione? Quanto lavoro minimo serve per fornire 10 kJ all'acqua?
>>> soluzione
$\text{COP}_p \le 330/35 \approx 9{,}4$; il lavoro minimo è $10/9{,}4 \approx 1{,}1$ kJ.
:::

::: esercizio Il radiatore [medio]
Quanta potenza per metro quadrato irraggia un radiatore a 340 K, con emissività 0,9, verso un cielo con una temperatura efficace di 250 K?
>>> soluzione
$P/A = \varepsilon\sigma(T^4 - T_s^4) \approx {{p8|0}}$ W/m².
:::

::: esercizio L'entropia del passaggio [medio]
Un kilojoule di calore passa da un corpo a 993 K a uno a 340 K, per conduzione. Quanta entropia si produce?
>>> soluzione
$\Delta S = 1000\,(1/340 - 1/993) \approx 1{,}93$ J/K.
:::

## Livello avanzato {#avanzato}

::: esercizio Il mescolamento dell'aria [avanzato]
Calcola l'entropia di mescolamento di una mole d'aria del pianeta e il lavoro minimo per separarne i componenti alla temperatura del pianeta.
>>> soluzione
$\Delta S = -R\sum x_i\ln x_i \approx {{p11|2}}$ J/K; il lavoro minimo è $T\Delta S \approx {{p11w|0}}$ J per mole.
:::

::: esercizio La massima potenza [avanzato]
Con il modello di Curzon e Ahlborn, quale rendimento a massima potenza avrebbe il motore del problema sul rendimento di Carnot con l'aria del pianeta?
>>> soluzione
$\eta = 1 - \sqrt{{{T|0}}/993} \approx {{p12|0}}$ per cento.
:::

::: esercizio L'ossigeno dall'anidride carbonica [avanzato]
Il lavoro minimo per scindere una mole d'anidride carbonica in monossido di carbonio e mezza mole d'ossigeno, a temperatura ambiente, è di circa 257 kJ. Quanta energia elettrica minima serve per produrre l'ossigeno che una persona respira in un giorno, circa 0,84 kg?
>>> soluzione
0,84 kg d'ossigeno sono circa 26 moli, che richiedono 52 moli d'anidride carbonica: $52 \times 257 \approx 13\,400$ kJ, circa 3,7 kWh.
:::

::: esercizio Il ciclo isocoro-isobaro [avanzato]
Una mole di gas ideale biatomico percorre un ciclo rettangolare sul piano $p$–$V$, fra 100 e 200 kPa e fra 20 e 40 litri. Quanto lavoro netto compie in un ciclo?
>>> soluzione
Il lavoro è l'area del rettangolo: $(200 - 100) \times 10^3 \times (0{,}040 - 0{,}020) = 2000$ J.
:::

::: esercizio Il motore impossibile [avanzato]
Un inventore dichiara un motore che, lavorando fra 900 K e 300 K, riceve 10 kJ e cede 2,5 kJ a ogni ciclo. Verifica con l'entropia se è possibile.
>>> soluzione
L'entropia ricevuta è $10\,000/900 \approx 11{,}1$ J/K, quella ceduta $2500/300 \approx 8{,}3$ J/K. L'entropia totale diminuirebbe a ogni ciclo: il motore è impossibile. Il suo rendimento dichiarato, 0,75, supera quello di Carnot, circa 0,67.
:::
