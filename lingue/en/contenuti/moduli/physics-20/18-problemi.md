---
id: m18
titolo: [titolo] Thermodynamics problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the first law of a gas warmed in the sun to the free energy of oxygen, by way of the airlock, the hand pump, the mirrors of the power station, the radiators, the heat pumps, the entropy of an ice cube, the mixing of the air and the efficiency at maximum power
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: first law of thermodynamics; thermodynamic work; isothermal processes; adiabatic processes; heat engines and efficiency; Carnot cycle; refrigerators and heat pumps; Clausius entropy; entropy of mixing; entropy production and quality of energy; enthalpy and Gibbs free energy
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Exercises”; original problems written for this planet
c-p3: 295*(5)^(0.4/1.4)
c-p4: 1e5*0.01*ln(1e5/pPa)
c-p6: (1-T/993)*100
c-p8: 0.9*5.67e-8*(340^4-250^4)
c-p11: -8.314*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-p11w: -8.314*T*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-p12: (1-sqrt(T/993))*100
c-co2p: 100*co2
---
## The data {#dati}

The problems use the planet’s data: air at {{pBar|3}} bar and {{T|0}} K, which is {{co2p|0}} per cent carbon dioxide and for the rest nitrogen. In the modules the air is at 100 kPa and 295 K, with $\gamma = 1.4$. We use $R = 8.314$ J/(mol·K) and $\sigma = 5.67 \times 10^{-8}$ W/(m²·K⁴).

## How to check a result {#verifica}

Three checks help to discover the most common errors. The sign of the work: with the convention $\Delta U = Q - W$, the work is positive when the gas expands. Temperatures: in efficiencies and in entropies they always go in kelvins. The limit: no efficiency exceeds Carnot’s, and no coefficient of performance exceeds its limit between the same temperatures.

## Basic level {#base}

::: esercizio The first law [base]
A gas receives 1200 J of heat and its internal energy grows by 700 J. How much work does it do?
>>> soluzione
$W = Q - \Delta U = 1200 - 700 = 500$ J.
:::

::: esercizio The balloon that warms up [base]
A balloon expands by 2 litres against a constant external pressure of 100 kPa. How much work does it do?
>>> soluzione
$W = p\,\Delta V = 10^5 \times 0.002 = 200$ J.
:::

::: esercizio The pump at five bar [base]
Air at 295 K and 100 kPa is compressed adiabatically up to 500 kPa. What temperature does it reach?
>>> soluzione
$T_2 = 295 \times 5^{0.4/1.4} \approx {{p3|0}}$ K.
:::

::: esercizio The efficiency of an engine [base]
An engine receives 50 kJ and gives up 32 kJ at every cycle. What is its efficiency?
>>> soluzione
$\eta = (50 - 32)/50 = 0.36$.
:::

::: esercizio The entropy of ice [base]
How much does the entropy of 100 g of ice grow when it melts at 273 K?
>>> soluzione
$\Delta S = mL/T = 0.1 \times 334{,}000/273 \approx 122$ J/K.
:::

## Intermediate level {#medio}

::: esercizio The isothermal airlock [medio]
A vessel of 10 litres of air at 100 kPa is expanded slowly, at constant temperature, to the outside pressure of the planet. How much work does the air do?
>>> soluzione
$W = nRT\ln(V_f/V_i) = p_iV_i\ln(p_i/p_f) \approx {{p4|0}}$ J.
:::

::: esercizio Carnot with the planet’s air [medio]
What Carnot efficiency would an engine have with its head at 993 K, if it gave up its heat directly to surroundings at the average temperature of the planet?
>>> soluzione
$\eta_C = 1 - {{T|0}}/993 \approx {{p6|0}}$ per cent.
:::

::: esercizio The heat pump of the kitchen [medio]
A heat pump heats the kitchen’s water to 330 K taking heat from the air of the modules at 295 K. What is the limit of its coefficient of performance? How much work is needed at least to supply 10 kJ to the water?
>>> soluzione
$\text{COP}_p \le 330/35 \approx 9.4$; the minimum work is $10/9.4 \approx 1.1$ kJ.
:::

::: esercizio The radiator [medio]
How much power per square metre does a radiator at 340 K, with emissivity 0.9, radiate towards a sky with an effective temperature of 250 K?
>>> soluzione
$P/A = \varepsilon\sigma(T^4 - T_s^4) \approx {{p8|0}}$ W/m².
:::

::: esercizio The entropy of the passage [medio]
A kilojoule of heat passes from a body at 993 K to one at 340 K, by conduction. How much entropy is produced?
>>> soluzione
$\Delta S = 1000\,(1/340 - 1/993) \approx 1.93$ J/K.
:::

## Advanced level {#avanzato}

::: esercizio The mixing of the air [avanzato]
Work out the entropy of mixing of one mole of the planet’s air and the minimum work needed to separate its components at the temperature of the planet.
>>> soluzione
$\Delta S = -R\sum x_i\ln x_i \approx {{p11|2}}$ J/K; the minimum work is $T\Delta S \approx {{p11w|0}}$ J per mole.
:::

::: esercizio Maximum power [avanzato]
With the model of Curzon and Ahlborn, what efficiency at maximum power would the engine of the problem on the Carnot efficiency with the planet’s air have?
>>> soluzione
$\eta = 1 - \sqrt{{{T|0}}/993} \approx {{p12|0}}$ per cent.
:::

::: esercizio Oxygen from carbon dioxide [avanzato]
The minimum work to split a mole of carbon dioxide into carbon monoxide and half a mole of oxygen, at room temperature, is about 257 kJ. How much electrical energy is needed at least to produce the oxygen that a person breathes in one day, about 0.84 kg?
>>> soluzione
0.84 kg of oxygen are about 26 moles, which require 52 moles of carbon dioxide: $52 \times 257 \approx 13{,}400$ kJ, about 3.7 kWh.
:::

::: esercizio The isochoric–isobaric cycle [avanzato]
One mole of a diatomic ideal gas goes through a rectangular cycle on the $p$–$V$ plane, between 100 and 200 kPa and between 20 and 40 litres. How much net work does it do in one cycle?
>>> soluzione
The work is the area of the rectangle: $(200 - 100) \times 10^3 \times (0.040 - 0.020) = 2000$ J.
:::

::: esercizio The impossible engine [avanzato]
An inventor claims an engine that, working between 900 K and 300 K, receives 10 kJ and gives up 2.5 kJ at every cycle. Check with entropy whether it is possible.
>>> soluzione
The entropy received is $10{,}000/900 \approx 11.1$ J/K, that given up $2500/300 \approx 8.3$ J/K. The total entropy would decrease at every cycle: the engine is impossible. The efficiency claimed for it, 0.75, exceeds Carnot’s, about 0.67.
:::
