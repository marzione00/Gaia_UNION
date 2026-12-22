---
id: m06
titolo: The boiling of the Corda spring
sottotitolo: An estimate of the temperature at which the water of a hot spring boils and of its sensitivity to errors in the data; the Clausius–Clapeyron relation, the absolute and relative conditioning with respect to the pressure and the heat of vaporisation, the reversed problem that amplifies errors, and the cooling towards the edge as a contraction
tipo: stima
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: conditioning; residual and forward error; contractions and error estimates; orbits and fixed points
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela” and “Condizionamento: quanto cambia la soluzione se cambia il dato”; the measurements at the spring and the model of the cooling are invented
---
## A basin of hot water {#sorgente}

The Corda spring is a pool of hot water 30 metres wide, at the centre of a basin of mineral deposits, a few kilometres from the colony {{colonia}}. At the centre the water arrives close to boiling, and it cools on its way towards the edge, where the air is on average at 19 degrees. Rings of different colours mark mats of microorganisms, each adapted to a range of temperature, and the centre stays blue: on Earth no photosynthetic organism lives above about 73 degrees. Ludovina Cannavò, a technician of the weather station, brings Benvenuta Lazzarotto’s class with a barometer and a precision thermometer. The question of the day is at what temperature the water of the spring boils, and with what uncertainty it can be predicted.

## The boiling temperature {#ebollizione}

Water boils when the pressure of its vapour equals that of the air. On Earth, at sea level, this happens at 100 degrees; with thinner air it happens earlier. Benvenuta uses the Clausius–Clapeyron relation, which with a constant heat of vaporisation is written
$$\frac1T=\frac1{T_0}-\frac RL\ln\frac p{p_0},$$
where $T$ is the absolute boiling temperature at the pressure $p$, $T_0=373.15$ kelvin is the one at the pressure $p_0=1.013$ bar, $R=8.314$ joules per mole and per kelvin is the gas constant and $L\approx40.7$ kilojoules per mole is the heat of vaporisation of water near 100 degrees.

Ludovina’s barometer reads 0.736 bar. The logarithm of the ratio of the pressures is about $-0.319$, the term $R/L$ about $2.04\cdot10^{-4}$ per kelvin, and the formula gives $T\approx364.3$ kelvin, that is about 91.1 degrees. The thermometer, immersed at the point where the water boils, reads 91.0 degrees. Soravi, a student who comes from the {{villaggio}}, asks whether the difference of a tenth of a degree is an error of the formula or of the measurements. Benvenuta proposes estimating how far each datum can move the result.

## The weight of the pressure {#pressione}

Differentiating the relation with respect to the pressure we obtain the sensitivity
$$\frac{dT}{dp}=\frac{RT^2}{Lp}\approx37\ \text{kelvin per bar}.$$
The barometer has an uncertainty of 0.01 bar, which moves the predicted temperature by about 0.37 degrees. This uncertainty alone is enough to explain the difference of a tenth of a degree.

Benvenuta proposes the relative reading too. The ratio between the relative change in the absolute temperature and the relative change in the pressure is
$$\frac{dT/T}{dp/p}=\frac{RT}L\approx0.074.$$
An error of 1 per cent on the pressure produces an error of less than a tenth of a per cent on the absolute temperature. In the relative sense the problem is very well conditioned: the boiling temperature changes little even when the pressure changes a good deal. Soravi observes that the same number, read in degrees, seems less small, because 0.07 per cent of 364 kelvin is about a quarter of a degree. Benvenuta confirms: to judge conditioning we have to say in which units and with respect to which scale the errors are measured.

## The weight of the heat of vaporisation {#calore}

The heat of vaporisation of water depends a little on temperature: it is about 40.7 kilojoules per mole at 100 degrees and grows slightly going down towards 90. Using the value for 100 degrees is an approximation of the model. Benvenuta estimates the effect of an error of 1 per cent on $L$, that is about 0.4 kilojoules per mole. Differentiating the relation with respect to $L$ we obtain a change in the boiling temperature of about 0.09 degrees.

The class compares the contributions. The uncertainty of the barometer weighs about 0.4 degrees, that of the heat of vaporisation about 0.1, the uncertainty of the thermometer about 0.05. To improve the prediction it is best to have a better barometer; refining the value of $L$ is useful only afterwards.

## The reversed problem {#inverso}

Ludovina proposes using the spring as a barometer: by measuring the boiling temperature we could obtain the pressure of the air. Solving the relation for $p$ we obtain
$$p=p_0\exp\!\Big(-\frac LR\Big(\frac1T-\frac1{T_0}\Big)\Big).$$
The relative conditioning of the reversed problem is the inverse of that of the direct one, $L/(RT)\approx13.4$: a relative error on the temperature is multiplied by more than thirteen. An error of a tenth of a degree on the thermometer produces an error of about 0.0027 bar on the pressure, almost a third of the uncertainty of Ludovina’s barometer.

Benvenuta sums up: the same link between two quantities is well conditioned in one direction and amplifies errors in the other. When one quantity varies little as another varies, predicting the first from the second is easy, reconstructing the second from the first is difficult. The thermometer of the spring works as a barometer only if it is very precise.

## From the centre to the edge {#raffreddamento}

Soravi asks how long the water takes to cool below 73 degrees, the limit beyond which photosynthetic organisms do not grow on Earth. Benvenuta proposes a model in steps of one minute: a portion of water that flows from the centre towards the edge loses every minute a tenth of its excess temperature with respect to the air,
$$T_{n+1}=19+0.9\,(T_n-19).$$
It is a contraction with factor 0.9 and fixed point 19 degrees. Starting from 91 degrees the excess is 72 degrees and becomes $72\cdot0.9^n$ after $n$ minutes. To go down to 73 degrees the excess has to be reduced to 54, that is to three quarters: $0.9^n=0.75$ gives $n\approx2.7$ minutes. If the water flows a few metres a minute, the first coloured ring should appear a few metres from the centre, as is observed.

Benvenuta warns that the factor 0.9 is a rough estimate: it depends on the wind, on the depth of the water and on the speed at which it flows. With a factor of 0.85 the time falls to about 1.8 minutes, with 0.95 it rises to about 5.6. In this case the sensitivity of the result to the parameter is strong, and the uncertainty of the model far exceeds that of the measurements.

## What remains {#bilancio}

The estimate shows how the reliability of a calculated number is assessed. We identify the model, derive the sensitivities with respect to each datum, compare the contributions to the uncertainty and decide which measurement to improve. The same link may be well conditioned in one direction and ill conditioned in the other, and a simple model with an uncertain parameter may weigh more than all the instruments.

## Check questions {#controllo}

::: esercizio A more precise barometer [base]
If the barometer has an uncertainty of 0.002 bar, by how much can the predicted boiling temperature move?
>>> soluzione
With a sensitivity of about 37 kelvin per bar, $37\cdot0.002\approx0.07$ degrees.
:::

::: esercizio Cooling down to 50 degrees [base]
With the model $T_{n+1}=19+0.9(T_n-19)$, after how many minutes does water that started from 91 degrees fall below 50?
>>> soluzione
The excess has to go from 72 to 31 degrees: $0.9^n<31/72\approx0.43$. Since $0.9^8\approx0.43$, about 8 minutes are needed.
:::

::: esercizio A thermometer as a barometer [medio]
With a relative conditioning of 13.4, how precise must the thermometer be for the pressure obtained to have an error of at most 0.001 bar?
>>> soluzione
The relative error allowed on the pressure is $0.001/0.736\approx1.36\cdot10^{-3}$. On the absolute temperature a relative error of $1.36\cdot10^{-3}/13.4\approx1.0\cdot10^{-4}$ is needed, that is about $0.037$ kelvin.
:::
