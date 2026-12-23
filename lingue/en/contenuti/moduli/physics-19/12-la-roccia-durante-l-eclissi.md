---
id: m12
titolo: The rock during the eclipse
sottotitolo: Data recorded by the station at the lighthouse during an eclipse of forty minutes, with the temperature of the air almost motionless and that of the rock falling and rising again, and an analysis that with Newton’s law derives from them the characteristic time, the exchange coefficient and the thickness of the rock that takes part in the exchange, comparing it with the depth of diffusion of heat
tipo: dati
livello: applica
minuti: 35
luogo: sito:faro
concetti: Newton's cooling; thermal inertia; thermal conduction; convection; specific heat and heat capacity
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraphs “Energy transfer: conduction, convection and radiation” and “Experimental activity: cooling of a liquid”; the station’s data are invented
c-s0: Tc+10.0
c-s1: Tc+7.79
c-s2: Tc+6.07
c-s3: Tc+4.72
c-s4: Tc+3.68
c-s5: Tc+2.87
c-s6: Tc+2.23
c-s7: Tc+1.74
c-s8: Tc+1.35
c-s9: Tc+3.27
c-s10: Tc+4.76
c-s11: Tc+5.92
c-s12: Tc+6.82
c-s13: Tc+8.07
c-s14: Tc+8.83
c-hh: 600/10
c-Ca: 60*1200
c-dd: 60*1200/(2900*840)*100
c-ka: 2/(2900*840)*1e7
c-ld: sqrt(2/(2900*840)*1200)*100
c-dg: sqrt(2/(2900*840)*dayH*3600/pi)*100
c-da: sqrt(2/(2900*840)*year*86400/pi)*100
c-dt: sqrt(2/(2900*840)*365.25*86400/pi)
---
## The station at the lighthouse {#faro}

The Pharus Oramar is a ruined stone tower on a headland of black basalt, an hour’s rover journey from {{colonia}}. At its base Itzel Ramírez has installed a small station that measures, every five minutes, the temperature of the air in the shade and that of the surface of a slab of basalt exposed to the sky, with a sensor glued to the rock. The slab is dark, absorbs light well, and at midday is hotter than the air.

On the day of the last eclipse, when the larger moon covered the star for forty minutes, a little after midday, the station recorded the two temperatures. Itzel has copied the data for Lukas Steiner, with time zero at the beginning of totality.

| minutes | air (°C) | rock (°C) |
|---|---|---|
| 0 | {{Tc|1}} | {{s0|1}} |
| 5 | {{Tc|1}} | {{s1|1}} |
| 10 | {{Tc|1}} | {{s2|1}} |
| 15 | {{Tc|1}} | {{s3|1}} |
| 20 | {{Tc|1}} | {{s4|1}} |
| 25 | {{Tc|1}} | {{s5|1}} |
| 30 | {{Tc|1}} | {{s6|1}} |
| 35 | {{Tc|1}} | {{s7|1}} |
| 40 | {{Tc|1}} | {{s8|1}} |
| 45 | {{Tc|1}} | {{s9|1}} |
| 50 | {{Tc|1}} | {{s10|1}} |
| 55 | {{Tc|1}} | {{s11|1}} |
| 60 | {{Tc|1}} | {{s12|1}} |
| 70 | {{Tc|1}} | {{s13|1}} |
| 80 | {{Tc|1}} | {{s14|1}} |

The light returns at minute 40.

## The air that does not notice {#aria}

The first column is surprising in its monotony: for the whole eclipse the air stays at the same temperature, within the resolution of the sensor. Lukas remembers the calculation done at the weather station: the column of air above every square metre has a heat capacity of hundreds of millions of joules per kelvin, and in an hour of eclipse it loses a tiny fraction of a degree. The planet’s air is a reservoir of heat that eclipses barely touch.

## The rock that responds {#roccia}

The rock behaves differently. At the beginning of totality it is ten degrees above the air, because it absorbs the light of the star and gives it up to the air by convection. When the light disappears, its temperature drops towards that of the air; when it returns, it rises again towards the initial difference.

Lukas looks at the difference between the rock and the air in the first forty minutes: 10.0 degrees, then 7.8, 6.1, 4.7, 3.7 and so on. In every interval of five minutes the difference is reduced by the same factor, about 0.78. It is the signature of [Newton’s cooling](unit:physics-19#s-6-11): the difference in temperature falls exponentially, $\Delta T(t) = \Delta T_0\,e^{-t/\tau}$.

The halving time can be read from the table: the difference goes from 10 to 5 degrees in about 14 minutes. The characteristic time is $\tau = t_{1/2}/\ln 2 \approx 20$ minutes. In a graph of the logarithm of the difference as a function of time, the points of totality lie on a straight line with slope $-1/\tau$.

After the return of the light, the difference rises again towards ten degrees with the same characteristic time. The same process, the exchange of heat between the rock and the air, governs both the descent and the rise.

## The exchange coefficient {#scambio}

Before the eclipse, the rock was in equilibrium: it absorbed the light of the star and gave it up to the air. The station’s light sensor measured, at midday, about 600 W/m² absorbed by the dark rock. In equilibrium the power absorbed is equal to that given up by convection, $h\,\Delta T$, and so

$$h \approx \frac{600}{10} \approx {{hh|0}}\ \text{W/(m}^2\text{K)}.$$

It is the same order of magnitude as the values used by Wanjiru Kamau for suits and for leaves: in the planet’s dense air convection is very effective. In this calculation the radiation of the rock towards the clouds, almost at the same temperature, is neglected.

## How much rock takes part {#spessore}

The characteristic time of Newton’s cooling is the ratio between the heat capacity and the conductance of the exchange: $\tau = C/(hA)$. For one square metre of surface, the heat capacity that warms up and cools down is

$$C \approx h\,\tau \approx 60 \times 1200 \approx {{Ca|0}}\ \text{J/(m}^2\text{K)}.$$

Basalt has a density of about 2900 kg/m³ and a specific heat of about 840 J/(kg·K). The capacity found corresponds to a layer of rock about {{dd|1}} centimetres thick. During the eclipse, therefore, only the first centimetres of the slab change temperature appreciably.

Lukas compares the result with another estimate. In a material with conductivity $k$, heat penetrates in a time $t$ to a depth of the order of $\sqrt{\kappa t}$, where $\kappa = k/(\rho c)$ is the thermal diffusivity. For basalt, with $k \approx 2$ W/(m·K), the diffusivity is about {{ka|1}} × 10⁻⁷ m²/s, and in twenty minutes heat penetrates about {{ld|1}} centimetres. The two estimates coincide: the layer that responds to the eclipse is the one that heat manages to reach by conduction in the time of the eclipse.

## The day and the year {#cicli}

Lukas extends the reasoning to longer cycles. If in twenty minutes heat penetrates three centimetres, how far does it penetrate in a day or in a year? For a heating that repeats itself with a period $P$, the typical depth reached by the oscillation of the temperature is $\sqrt{\kappa P/\pi}$, and below a few times that depth the rock stays almost at the average temperature.

The planet’s day lasts {{dayH|1}} hours, and the daily oscillation penetrates the basalt to about {{dg|0}} centimetres. The year lasts just {{year|1}} Earth days, and the seasonal oscillation penetrates about {{da|0}} centimetres. Below a metre of rock the temperature is almost constant in time, and grows only with depth, because of the heat that rises from the interior.

On Earth, with a year of 365 days, the same formula gives for the seasonal oscillation a depth of about {{dt|1}} metres in rock. It is the reason why cellars dug a few metres deep have almost the same temperature in summer and in winter: the layer of earth above them damps the seasons, as here a few centimetres of basalt damp an eclipse.

## The limits of the analysis {#limiti}

Itzel warns that the analysis is simplified. The rock is an extended body, with a temperature that varies with depth: the surface responds more quickly than the deep layers, and a more precise model would treat the conduction inside the slab. The exchange coefficient changes with the wind, which during an eclipse may drop. Finally the clouds radiate towards the rock, and their temperature is not known precisely. With these cautions, the data tell a simple story well: the dense air does not notice the eclipse, the rock does, and its response follows Newton’s law.

## Summary {#riassunto}

During an eclipse of forty minutes the planet’s air stays at the same temperature, thanks to the enormous heat capacity of the atmospheric column. The surface of a dark rock, instead, cools exponentially towards the temperature of the air, and rises again with the same characteristic time when the light returns: it is Newton’s cooling, with a characteristic time of about twenty minutes. From the difference in temperature at midday we obtain an exchange coefficient of about 60 W/(m²·K). From the characteristic time we obtain the heat capacity of the layer that takes part, a few centimetres of rock, in agreement with the depth of diffusion of heat.

## Check questions {#controllo}

::: esercizio The constant factor [base]
Verify that the ratio between two successive differences in temperature, during totality, is about constant. Use minutes 0, 5 and 10.
>>> soluzione
$7.79/10.0 \approx 0.78$ and $6.07/7.79 \approx 0.78$: the ratio is constant, as in an exponential decay.
:::

::: esercizio The characteristic time [medio]
Derive the characteristic time from the ratio between the differences at minute 0 and at minute 40.
>>> soluzione
$\Delta T_{40}/\Delta T_0 = 1.35/10.0 = e^{-40/\tau}$, from which $\tau = 40/\ln(7.4) \approx 20$ minutes.
:::

::: esercizio A metal slab [avanzato]
In place of the basalt, the station measures a steel slab one centimetre thick, insulated beneath, with $\rho c \approx 3.7 \times 10^6$ J/(m³·K). With the same exchange coefficient, what characteristic time is expected?
>>> soluzione
The thin slab is all at the same temperature: $C = 3.7 \times 10^6 \times 0.01 = 37{,}000$ J/(m²·K), and $\tau = C/h \approx 620$ s, about ten minutes.
:::
