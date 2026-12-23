---
id: m02
titolo: The equation that links rate and temperature
sottotitolo: The Arrhenius equation with its pre-exponential factor and its activation energy, the plot that turns it into a straight line, the two-temperature formula used every day and the ten-degree rule, in the research station of {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: Arrhenius equation; pre-exponential factor; activation energy; Arrhenius plot; comparison between two temperatures; ten-degree rule; distribution of molecular energies
fonti: S. Arrhenius, Über die Reaktionsgeschwindigkeit bei der Inversion von Rohrzucker durch Säuren, Zeitschrift für physikalische Chemie 4 (1889) 226-248; K. J. Laidler, The development of the Arrhenius equation, Journal of Chemical Education 61 (1984) 494-498; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; Book of the galaxy, chapter “Temperature and activation”, sections “The Arrhenius equation”, “The Arrhenius plot” and “Comparing two temperatures”
---
## The thermostatted bench {#banco}

The research station of {{pianeta}}, two hours by rover from the colony, has five thermostatted baths in a row, each set to a different temperature. Olof Lindén takes Ingvild Rasch’s class there and points to the five lids: “In here is the same reaction five times. By the end of the morning we’ll have a number that holds for all temperatures, including the ones we haven’t tried.”

## The equation {#equazione}

The dependence of the rate constant on temperature is described by the equation that Svante Arrhenius proposed in 1889:

$$k = A\,e^{-E_a/RT} .$$

The exponential factor is that of the previous module: the fraction of molecules that get over the barrier. The factor $A$, called the pre-exponential factor or frequency factor, gathers all the rest, that is, how many collisions take place per second and what fraction has the right orientation. It has the same units as the rate constant, and for reactions in solution it is typically between $10^{10}$ and $10^{13}$.

Of the two factors, the exponential is the one that changes a lot with temperature; $A$ depends on temperature weakly, and over the interval of an ordinary measurement it is treated as constant.

## The Arrhenius plot {#grafico}

Taking the natural logarithm of the two sides one obtains

$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac{1}{T} ,$$

which is the equation of a straight line, if $\ln k$ is plotted on the vertical axis and $1/T$, with $T$ in kelvins, on the horizontal one. The slope is $-E_a/R$ and the intercept $\ln A$.

Olof shows the data collected on the bench, five temperatures for the same reaction.

| $T$ (K) | $k$ (L mol⁻¹ s⁻¹) | $1/T$ (10⁻³ K⁻¹) | $\ln k$ |
|---|---|---|---|
| 273 | 0.343 | 3.663 | −1.071 |
| 293 | 2.21 | 3.413 | 0.793 |
| 313 | 11.2 | 3.195 | 2.419 |
| 333 | 47.0 | 3.003 | 3.850 |
| 353 | 167 | 2.833 | 5.119 |

The five points lie on a straight line. The slope, calculated between the first and last points, is

$$\frac{5.119 - (-1.071)}{(2.833 - 3.663)\times 10^{-3}} = -7457\ \text{K},$$

and so $E_a = 7457 \times 8.314 = 62{,}000$ joules per mole, that is, 62 kilojoules per mole. The intercept gives $\ln A = 26.2$, that is, $A = 2.4 \times 10^{11}$ litres per mole per second.

::: figura libro-arrhenius
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":1300,"sy":40,"xt":[[0.05,"2.9"],[0.15,"3.0"],[0.25,"3.1"],[0.35,"3.2"],[0.45,"3.3"]],"yt":[[1,"−1"],[2,"0"],[3,"1"],[4,"2"]]},{"t":"text","p":[40,30],"s":"ln k","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1300,"sy":40,"pts":[[0.03,4.242788],[0.4,1.5727417]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[708.3,211.1,5],"c":"force2"},{"t":"text","p":[716.3,205.1],"s":"300 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[568.5,180.1,5],"c":"force2"},{"t":"text","p":[576.5,174.1],"s":"310 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[437.5,151,5],"c":"force2"},{"t":"text","p":[445.5,145],"s":"320 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[314.4,123.7,5],"c":"force2"},{"t":"text","p":[322.4,117.7],"s":"330 K","c":"ax","size":11,"a":"start"},{"t":"circle","p":[198.5,97.9,5],"c":"force2"},{"t":"text","p":[206.5,91.9],"s":"340 K","c":"ax","size":11,"a":"start"},{"t":"text","p":[430,190],"s":"slope = −Eₐ/R","c":"force3","size":12}]}
---
Arrhenius plot for a unimolecular reaction with $E_\mathrm a=60\un{kJ/mol}$ and $A=1\times10^{10}\un{s^{-1}}$ (illustrative values), between $310$ and $340\un{K}$. The horizontal axis carries $1000/T$, to have convenient numbers: the temperature grows towards the left. The slope of the line is $-E_\mathrm a/R$.
:::

## Why the plot is useful {#utile}

The plot has three merits, which Olof lists.

It uses all the points, and so a slightly wrong measurement weighs less; the slope is obtained with a regression instead of from two values alone.

It shows an anomaly at once. If the points curve, the apparent activation energy changes with temperature, and this indicates a mechanism that changes, diffusion control, or a competing reaction.

It makes it possible to predict the constant at temperatures not measured, provided they are within the interval, or just outside it. At the temperature of the surface of {{pianeta}}, 260 kelvins, the straight line predicts $\ln k = -2.48$, that is, $k = 0.085$ litres per mole per second, twenty-six times less than at twenty degrees.

## The two-temperature formula {#due}

When two points are enough, or when the activation energy is known and one wants the constant at another temperature, one uses the form obtained by subtracting the equation at one temperature from the one at the other:

$$\ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) .$$

The factor $A$ has vanished, and it is the reason why this form is used more than the other: $A$ is hard to measure precisely and is almost never needed.

With the data of the bench, between 293 and 313 kelvins: $\ln(k_2/k_1) = (62{,}000/8.314)(1/293 - 1/313) = 1.63$, that is, a ratio of 5.1. The table gives $11.2/2.21 = 5.1$: the agreement is exact, as it must be, because the data were built with the same equation.

## The ten-degree rule {#dieci}

The practical rule that many remember says that a reaction doubles its rate every ten degrees. Where does it come from, and when does it hold?

Imposing $k_2/k_1 = 2$ between 288 and 298 kelvins one obtains $E_a \approx 49$ kilojoules per mole. The rule therefore holds for reactions with an activation energy of around fifty kilojoules per mole, measured around room temperature, and there are many of them; outside those conditions it is wrong.

| $E_a$ (kJ mol⁻¹) | Factor for 10 degrees at 25 °C |
|---|---|
| 20 | 1.31 |
| 50 | 1.97 |
| 80 | 2.95 |
| 120 | 5.07 |

The table also shows the other dependence, which the rule conceals: the same jump of ten degrees is worth more at low temperature than at high, because $1/T$ appears in the exponent. Between 0 and 10 degrees a reaction with 50 kilojoules per mole speeds up 2.18 times; between 90 and 100 degrees, 1.56.

::: figura libro-raddoppio
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[222,""],"sx":3.2,"sy":26,"xt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"],[125,"125"],[150,"150"]],"yt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"]]},{"t":"text","p":[96,30],"s":"increase in rate from 25 to 35 °C","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"activation energy (kJ/mol)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[0,1],[2,1.0265275],[4,1.0537587],[6,1.0817123],[8,1.1104075],[10,1.1398638],[12,1.1701016],[14,1.2011415],[16,1.2330047],[18,1.2657133],[20,1.2992895],[22,1.3337564],[24,1.3691377],[26,1.4054575],[28,1.4427408],[30,1.4810131],[32,1.5203007],[34,1.5606305],[36,1.6020301],[38,1.644528],[40,1.6881533],[42,1.7329358],[44,1.7789062],[46,1.8260962],[48,1.874538],[50,1.9242648],[52,1.9753108],[54,2.0277109],[56,2.081501],[58,2.136718],[60,2.1933998],[62,2.2515853],[64,2.3113142],[66,2.3726277],[68,2.4355676],[70,2.5001771],[72,2.5665006],[74,2.6345835],[76,2.7044724],[78,2.7762153],[80,2.8498614],[82,2.9254612],[84,3.0030664],[86,3.0827302],[88,3.1645074],[90,3.2484539],[92,3.3346273],[94,3.4230867],[96,3.5138927],[98,3.6071075],[100,3.7027951],[102,3.801021],[104,3.9018527],[106,4.0053591],[108,4.1116113],[110,4.2206821],[112,4.3326463],[114,4.4475807],[116,4.5655639],[118,4.686677],[120,4.8110028],[122,4.9386268],[124,5.0696363],[126,5.2041211],[128,5.3421735],[130,5.4838881],[132,5.629362],[134,5.7786949],[136,5.9319893],[138,6.0893503],[140,6.2508856],[142,6.416706],[144,6.5869253],[146,6.76166],[148,6.94103],[150,7.1251583],[152,7.314171],[154,7.5081978]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[0,2],[53,2]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":3.2,"sy":26,"pts":[[53,0],[53,2]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[249.6,198,5],"c":"force4"},{"t":"text","p":[241.6,184],"s":"doubling: Eₐ ≈ 53 kJ/mol","c":"ax","size":11,"a":"end"}]}
---
Factor of increase of the rate constant for a heating from $25$ to $35\,^\circ\mathrm C$, as a function of the activation energy. The doubling of the rule of thumb corresponds to a barrier of about $53\un{kJ/mol}$; reactions with a higher barrier are much more sensitive to temperature.
:::

## What the pre-exponential factor means {#fattore}

Ingvild asks what that enormous number multiplying the exponential really is.

Olof breaks it down. In collision theory, $A$ is the product of two things: the frequency with which two molecules meet in a litre of solution at a given concentration, which is of the order of $10^{11}$ per second per mole per litre, and the steric factor, that is, the fraction of encounters with the right orientation, which goes from one for small, spherical particles to a millionth for large molecules that have to match at a precise point.

Hence a useful reading of the values measured. A pre-exponential factor close to $10^{11}$ indicates a reaction in which almost every collision with enough energy works; a much smaller value indicates that orientation counts, and so a demanding geometry. In the case of the bench, $2.4 \times 10^{11}$ litres per mole per second says that the steric factor is close to one, that is, that the two molecules can meet any way round.

But Olof warns of a limit: $A$ is obtained from the intercept of the straight line, that is, by extrapolating as far as $1/T$ equal to zero, which is an infinite temperature. The extrapolation is very long, and a small error in the slope becomes a large error in the intercept. This is why published activation energies have two or three significant figures, and pre-exponential factors often only the order of magnitude.

## What is worth remembering {#ricordare}

The Arrhenius equation links the rate constant to temperature with two parameters: the pre-exponential factor and the activation energy. The graph of $\ln k$ against $1/T$ is a straight line of slope $-E_a/R$. The two-temperature formula compares two constants without needing $A$. The ten-degree rule is a special case, valid for barriers of around fifty kilojoules per mole and close to room temperature.

## Using the equation backwards {#contrario}

The equation also serves to answer the question that Zeynep Aydın asks herself most often: at what temperature do I have to work to have the cycle I need?

The sum is done with the two-temperature formula, solved for the unknown temperature. If at twenty degrees a cycle lasts ten days and one of six hours is needed, the ratio between the constants has to be forty, and with an activation energy of 62 kilojoules per mole one obtains

$$\frac{1}{T_2} = \frac{1}{T_1} - \frac{R\ln 40}{E_a} = \frac{1}{293} - \frac{8.314 \times 3.69}{62{,}000} ,$$

that is, $T_2 = 343$ kelvins, seventy degrees. It is precisely the temperature at which the reactor works, and the sum shows where that choice comes from: from the cycle time required and from the activation energy measured.

Olof points out the sensitivity of the result. With an activation energy of 45 instead of 62 kilojoules per mole, the same acceleration would require going up to 366 kelvins, ninety-three degrees; with 90 kilojoules per mole 325 kelvins, that is, fifty-two degrees, would be enough. A high barrier makes the reaction slow in the cold and easy to speed up; a low barrier makes it less slow and more stubborn.

It is the reason why the activation energy is measured before designing a plant, instead of being estimated. It decides the working temperature, which in turn decides the consumption, the materials and the safety.

## A warning about units {#unita}

Ingvild closes the morning with the mistake she sees most often in homework. In the Arrhenius equation the temperature is absolute, in kelvins, because it appears as $1/T$ in an exponent: using degrees Celsius gives meaningless results, and at zero degrees gives a division by zero.

The gas constant has to be taken consistently with the activation energy: 8.314 joules per mole per kelvin with $E_a$ in joules per mole, or 8.314 × 10⁻³ kilojoules if one prefers to work in kilojoules. Mixing the two shifts the result by a factor of a thousand, which however is recognised at once.

The horizontal axis of the plot, finally, is the reciprocal of the temperature, and in temperature it grows towards the left: the rightmost point of the plot is the coldest. Anyone who forgets this detail reads the straight line backwards and finds negative activation energies.

## Typical activation energies {#tipiche}

To help them find their bearings, Olof gives the class a scale of values, because an activation energy says a lot about a reaction at once.

| $E_a$ (kJ mol⁻¹) | Behaviour | Examples |
|---|---|---|
| below 20 | almost instantaneous at any temperature | reactions between ions of opposite charge, proton transfers |
| from 40 to 60 | sensitive to temperature, convenient to follow | many reactions in solution, hydrolyses |
| from 80 to 120 | slow in the cold, needs heating | breaking of strong covalent bonds, many decompositions |
| over 200 | at a standstill without a flame or a catalyst | combustions not yet ignited, breaking of molecular nitrogen |

The scale also explains what can and cannot be done on {{pianeta}}. The reactions of the first row work in the open; those of the second need a heated room; those of the third need a reactor; those of the last need a catalyst, and it is the reason why Olof’s laboratory exists.

The students notice a difference from the enthalpy of reaction. The enthalpy is calculated from the tables of formation, while the activation energy has to be measured for every reaction, with the bench of the five baths or with something equivalent. It is an experimental quantity through and through.

## Questions {#esercizi}

::: esercizio The activation energy from the slope [medio]
An Arrhenius plot has a slope of $-5200$ kelvins. What is the activation energy?
>>> soluzione
$E_a = 5200 \times 8.314 = 43{,}200$ joules per mole, that is, 43.2 kilojoules per mole.
:::

::: esercizio The ratio between two temperatures [medio]
With $E_a = 75$ kilojoules per mole, how many times does the constant grow in going from 290 to 310 kelvins?
>>> soluzione
$\ln(k_2/k_1) = (75{,}000/8.314)(1/290 - 1/310) = 2.01$, so the ratio is 7.4.
:::
